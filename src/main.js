import { MarkdownView, Notice, Plugin, getLanguage } from "obsidian";
import {
  MESSAGES,
  SAMPLE_DATA,
  SUPPORTED_LOCALES,
  getLocaleBundle,
  resolveLocale,
} from "./i18n.js";
import {
  addBusinessDays,
  addDays,
  addMonths,
  compareDates,
  daysInMonth,
  diffBusinessDays,
  diffDays,
  formatIsoDate,
  getDayOfWeek,
  getNextMonday,
  getTodayLocalDate,
  getWeekdayShort,
  isLeapYear,
  isWeekend,
  parseIsoDate,
  rollOffWeekend,
} from "./date-math.js";
import {
  DEFAULT_FIELD_FILTERS,
  findSectionRange,
  scanDatesInMarkdown,
} from "./date-scanner.js";
import {
  applyDateShiftPlan,
  buildDateShiftPlan,
  computePlanStats,
  evaluateEligibility,
  findAnchorInfo,
} from "./shift-engine.js";
import {
  DateShiftUndoManager,
  applyShiftToFile,
  readCurrentFileContent,
  undoShiftInFile,
} from "./undo-manager.js";
import {
  DEFAULT_SETTINGS,
  DateShiftSettingTab,
  sanitizeSettings,
} from "./settings.js";
import { DateShiftModal } from "./shift-modal.js";

function extractSelectionRange(editor) {
  if (
    !editor ||
    typeof editor.somethingSelected !== "function" ||
    !editor.somethingSelected() ||
    typeof editor.getCursor !== "function" ||
    typeof editor.posToOffset !== "function"
  ) {
    return null;
  }
  const from = editor.getCursor("from");
  const to = editor.getCursor("to");
  if (!from || !to) return null;
  const startOffset = editor.posToOffset(from);
  const endOffset = editor.posToOffset(to);
  if (endOffset <= startOffset) return null;
  return {
    startOffset,
    endOffset,
    startLine: from.line,
    endLine: to.line,
    lineCount: to.line - from.line + 1,
  };
}

export default class DateShiftPlugin extends Plugin {
  async onload() {
    this.settings = sanitizeSettings(await this.loadData());
    this.undoManager = new DateShiftUndoManager();

    const { t } = this.getLocaleBundle();

    this.addRibbonIcon("calendar-clock", t.ribbonTooltip, () => {
      this.openShiftModal();
    });

    this.addCommand({
      id: "shift-dates",
      name: t.cmdOpenModal,
      callback: () => this.openShiftModal(),
    });

    this.addCommand({
      id: "quick-shift-plus-1d",
      name: t.cmdQuickPlus1d,
      callback: () => this.quickShiftActive(1, "days"),
    });

    this.addCommand({
      id: "quick-shift-plus-7d",
      name: t.cmdQuickPlus7d,
      callback: () => this.quickShiftActive(7, "days"),
    });

    this.addCommand({
      id: "rebase-to-anchor",
      name: t.cmdOpenAnchor,
      callback: () => this.openShiftModal({ initialMode: "anchor" }),
    });

    this.addCommand({
      id: "undo-last-shift",
      name: t.cmdUndoLast,
      callback: () => this.undoActiveNoteShift(),
    });

    this.addCommand({
      id: "try-sample",
      name: t.cmdTrySample,
      callback: () => this.openSampleModal(),
    });

    this.registerEvent(
      this.app.workspace.on("editor-menu", (menu, editor, info) => {
        const file = info && info.file ? info.file : this.app.workspace.getActiveFile();
        if (!file || !editor || typeof editor.getValue !== "function") return;

        const selectionRange = extractSelectionRange(editor);
        const cursor = typeof editor.getCursor === "function" ? editor.getCursor() : { line: 0 };
        const text = editor.getValue();

        const hasDateInContext = selectionRange
          ? scanDatesInMarkdown(text, selectionRange).length > 0
          : scanDatesInMarkdown(text, findSectionRange(text, cursor.line)).length > 0;

        if (!hasDateInContext) return;

        const bundle = this.getLocaleBundle();
        menu.addItem((item) => {
          item
            .setTitle(bundle.t.contextMenuShift)
            .setIcon("calendar-clock")
            .onClick(() => {
              new DateShiftModal(this.app, this, {
                file,
                selectionRange,
                cursorLine: cursor.line,
              }).open();
            });
        });
      })
    );

    this.addSettingTab(new DateShiftSettingTab(this.app, this));
  }

  onunload() {
    if (this.undoManager) {
      this.undoManager.clear();
    }
  }

  getLocaleBundle() {
    return getLocaleBundle(this.settings ? this.settings.language : "auto", getLanguage);
  }

  async saveSettings() {
    await this.saveData(this.settings);
  }

  openShiftModal(extraOptions = {}) {
    const view =
      typeof this.app.workspace.getActiveViewOfType === "function"
        ? this.app.workspace.getActiveViewOfType(MarkdownView)
        : null;
    const file = (view && view.file) || this.app.workspace.getActiveFile();
    const editor = view ? view.editor : null;
    const selectionRange = extractSelectionRange(editor);
    const cursorLine =
      editor && typeof editor.getCursor === "function" ? editor.getCursor().line : 0;

    new DateShiftModal(this.app, this, {
      file,
      selectionRange,
      cursorLine,
      ...extraOptions,
    }).open();
  }

  openSampleModal() {
    new DateShiftModal(this.app, this, { sampleMode: true }).open();
  }

  async quickShiftActive(amount, unit = "days") {
    const { t } = this.getLocaleBundle();
    const view =
      typeof this.app.workspace.getActiveViewOfType === "function"
        ? this.app.workspace.getActiveViewOfType(MarkdownView)
        : null;
    const file = (view && view.file) || this.app.workspace.getActiveFile();
    if (!file) {
      new Notice(t.noticeQuickNone);
      return false;
    }

    const editor = view ? view.editor : null;
    const selectionRange = extractSelectionRange(editor);
    const snapshot = await readCurrentFileContent(this.app, file);
    const occurrences = scanDatesInMarkdown(snapshot, selectionRange);

    const plan = buildDateShiftPlan(occurrences, {
      mode: "shift",
      amount,
      unit,
      weekendMode: this.settings.weekendMode,
      excludeCompleted: this.settings.excludeCompleted,
      preserveIntervals: this.settings.preserveIntervals,
      fieldFilters: {
        ...DEFAULT_FIELD_FILTERS,
        wikilink: this.settings.includeWikilinks,
      },
    });

    const { text: nextContent, changedCount, affectedLines } = applyDateShiftPlan(
      snapshot,
      plan.items
    );

    if (changedCount === 0) {
      new Notice(t.noticeQuickNone);
      return false;
    }

    const res = await applyShiftToFile(
      this.app,
      this.undoManager,
      file,
      snapshot,
      nextContent,
      `${amount > 0 ? `+${amount}` : amount}${unit[0]} (${changedCount})`
    );

    if (!res.ok) {
      new Notice(t.noticeConflict);
      return false;
    }

    new Notice(t.noticeApplied(changedCount, affectedLines));
    return true;
  }

  async undoActiveNoteShift() {
    const { t } = this.getLocaleBundle();
    const file = this.app.workspace.getActiveFile();
    if (!file) {
      new Notice(t.noticeUndoEmpty);
      return false;
    }
    const res = await undoShiftInFile(this.app, this.undoManager, file);
    if (!res.ok) {
      new Notice(res.reason === "conflict" ? t.noticeUndoConflict : t.noticeUndoEmpty);
      return false;
    }
    new Notice(t.noticeUndoOk);
    return true;
  }
}

DateShiftPlugin._internal = {
  MESSAGES,
  SAMPLE_DATA,
  SUPPORTED_LOCALES,
  DEFAULT_SETTINGS,
  DEFAULT_FIELD_FILTERS,
  resolveLocale,
  getLocaleBundle,
  sanitizeSettings,
  isLeapYear,
  daysInMonth,
  parseIsoDate,
  formatIsoDate,
  compareDates,
  diffDays,
  addDays,
  addMonths,
  getDayOfWeek,
  isWeekend,
  rollOffWeekend,
  addBusinessDays,
  diffBusinessDays,
  getWeekdayShort,
  getTodayLocalDate,
  getNextMonday,
  findSectionRange,
  scanDatesInMarkdown,
  evaluateEligibility,
  findAnchorInfo,
  buildDateShiftPlan,
  computePlanStats,
  applyDateShiftPlan,
  DateShiftUndoManager,
  applyShiftToFile,
  readCurrentFileContent,
  undoShiftInFile,
  DateShiftModal,
};
