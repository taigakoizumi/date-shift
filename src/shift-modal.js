import { Modal, Notice, setIcon } from "obsidian";
import {
  addDays,
  formatIsoDate,
  getNextMonday,
  getTodayLocalDate,
  getWeekdayShort,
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
} from "./shift-engine.js";
import {
  applyShiftToFile,
  readCurrentFileContent,
  undoShiftInFile,
} from "./undo-manager.js";

function renderLucideIcon(el, name) {
  if (typeof setIcon === "function") {
    try {
      setIcon(el, name);
    } catch {
      // Ignore if icon unavailable
    }
  }
}

export class DateShiftModal extends Modal {
  constructor(app, plugin, options = {}) {
    super(app);
    this.plugin = plugin;
    this.options = options;

    this.sampleMode = Boolean(options.sampleMode);
    this.targetFile = options.file || null;
    this.selectionRange = options.selectionRange || null;
    this.cursorLine = typeof options.cursorLine === "number" ? options.cursorLine : 0;

    this.snapshotContent = "";
    this.sectionRange = null;
    this.scope = this.selectionRange ? "selection" : "note";
    this.sampleUndoStack = [];
    this.conflictDetected = false;

    // Shift controls
    this.mode = options.initialMode === "anchor" ? "anchor" : "shift";
    this.amount =
      typeof options.initialAmount === "number"
        ? options.initialAmount
        : plugin.settings.defaultAmount;
    this.unit = options.initialUnit || "days";
    this.weekendMode = plugin.settings.weekendMode;
    this.excludeCompleted = plugin.settings.excludeCompleted;
    this.preserveIntervals = plugin.settings.preserveIntervals;
    this.fieldFilters = {
      ...DEFAULT_FIELD_FILTERS,
      wikilink: plugin.settings.includeWikilinks,
    };

    // Anchor controls
    this.anchorRef = "earliest";
    this.anchorTargetDate = "";

    // Preview controls
    this.showSkipped = true;
    this.occurrences = [];
    this.plan = null;
  }

  async onOpen() {
    this.modalEl.addClass("ds-modal");
    this.contentEl.addClass("ds-modal-content");

    if (this.sampleMode) {
      this.loadSampleState();
    } else if (this.targetFile) {
      await this.loadNoteState();
    }

    this.recomputePlan({ initAnchorDate: true });
    this.render();
  }

  onClose() {
    this.contentEl.empty();
  }

  loadSampleState() {
    const { sample } = this.plugin.getLocaleBundle();
    this.sampleMode = true;
    this.conflictDetected = false;
    this.snapshotContent = sample.markdown;
    this.selectionRange = null;
    this.scope = "note";
    this.sectionRange = findSectionRange(this.snapshotContent, 0);
    this.sampleUndoStack = [];
    this.mode = this.options.initialMode === "anchor" ? "anchor" : "shift";
    this.amount = 7;
    this.unit = "days";
    this.anchorTargetDate = "";
  }

  async loadNoteState() {
    if (!this.targetFile) {
      this.snapshotContent = "";
      this.sectionRange = null;
      return;
    }
    this.conflictDetected = false;
    this.snapshotContent = await readCurrentFileContent(this.app, this.targetFile);
    this.sectionRange = findSectionRange(this.snapshotContent, this.cursorLine);
  }

  getActiveScanRange() {
    if (this.scope === "selection" && this.selectionRange) {
      return this.selectionRange;
    }
    if (this.scope === "section" && this.sectionRange) {
      return this.sectionRange;
    }
    return null;
  }

  recomputePlan({ initAnchorDate = false } = {}) {
    const range = this.getActiveScanRange();
    this.occurrences = scanDatesInMarkdown(this.snapshotContent, range);

    if (initAnchorDate || !this.anchorTargetDate) {
      const probe = buildDateShiftPlan(this.occurrences, {
        mode: "shift",
        amount: 7,
        unit: "days",
        excludeCompleted: this.excludeCompleted,
        fieldFilters: this.fieldFilters,
      });
      const baseAnchor = probe.anchorInfo.chosen || probe.anchorInfo.earliest;
      if (baseAnchor) {
        this.anchorTargetDate = formatIsoDate(addDays(baseAnchor.date, 7));
      } else {
        this.anchorTargetDate = formatIsoDate(getTodayLocalDate());
      }
    }

    this.plan = buildDateShiftPlan(this.occurrences, {
      mode: this.mode,
      amount: this.amount,
      unit: this.unit,
      weekendMode: this.weekendMode,
      excludeCompleted: this.excludeCompleted,
      preserveIntervals: this.preserveIntervals,
      fieldFilters: this.fieldFilters,
      anchorRef: this.anchorRef,
      anchorTargetDate: this.anchorTargetDate,
    });
  }

  canUndoCurrent() {
    if (this.sampleMode) return this.sampleUndoStack.length > 0;
    if (!this.targetFile) return false;
    return this.plugin.undoManager.count(this.targetFile.path) > 0;
  }

  async handleUndo() {
    const { t } = this.plugin.getLocaleBundle();
    if (this.sampleMode) {
      const prev = this.sampleUndoStack.pop();
      if (!prev) {
        new Notice(t.noticeUndoEmpty);
        return;
      }
      this.snapshotContent = prev;
      this.recomputePlan({ initAnchorDate: true });
      new Notice(t.noticeUndoOk);
      this.render();
      return;
    }

    if (!this.targetFile) {
      new Notice(t.noticeUndoEmpty);
      return;
    }

    const res = await undoShiftInFile(this.app, this.plugin.undoManager, this.targetFile);
    if (!res.ok) {
      new Notice(res.reason === "conflict" ? t.noticeUndoConflict : t.noticeUndoEmpty);
      return;
    }
    new Notice(t.noticeUndoOk);
    await this.loadNoteState();
    this.recomputePlan({ initAnchorDate: true });
    this.render();
  }

  async handleApply() {
    const { t } = this.plugin.getLocaleBundle();
    if (!this.plan) return;

    const stats = computePlanStats(this.plan.items, this.plan.anchorInfo);
    if (stats.selectedCount === 0) {
      new Notice(t.noticeNoChangesSelected);
      return;
    }

    const { text: nextContent, changedCount, affectedLines } = applyDateShiftPlan(
      this.snapshotContent,
      this.plan.items
    );

    if (changedCount === 0) {
      new Notice(t.noticeNoChangesSelected);
      return;
    }

    if (this.sampleMode) {
      this.sampleUndoStack.push(this.snapshotContent);
      this.snapshotContent = nextContent;
      this.recomputePlan({ initAnchorDate: true });
      new Notice(t.noticeSampleApplied(changedCount));
      this.render();
      return;
    }

    if (!this.targetFile) return;

    const res = await applyShiftToFile(
      this.app,
      this.plugin.undoManager,
      this.targetFile,
      this.snapshotContent,
      nextContent,
      `${changedCount} dates`
    );

    if (!res.ok) {
      if (res.reason === "conflict") {
        new Notice(t.noticeConflict);
        await this.loadNoteState();
        this.conflictDetected = true;
        this.recomputePlan({ initAnchorDate: true });
        this.render();
      }
      return;
    }

    new Notice(t.noticeApplied(changedCount, affectedLines));
    this.close();
  }

  render() {
    const { contentEl } = this;
    const { locale, t, sample } = this.plugin.getLocaleBundle();
    contentEl.empty();

    const shell = contentEl.createDiv({ cls: "ds-shell" });
    this.renderHeader(shell, t, sample);

    const body = shell.createDiv({ cls: "ds-body" });

    if (this.sampleMode) {
      this.renderSampleBanner(body, t);
    }

    if (this.conflictDetected) {
      this.renderConflictBanner(body, t);
    }

    if (!this.sampleMode && !this.targetFile) {
      this.renderNoNoteState(body, t);
      return;
    }

    this.renderControlsCard(body, t);
    this.renderPreviewCard(body, t, locale);
    this.renderFooter(shell, t);
  }

  renderHeader(container, t, sample) {
    const header = container.createDiv({ cls: "ds-header" });
    const titleGroup = header.createDiv({ cls: "ds-title-group" });
    const titleRow = titleGroup.createDiv({ cls: "ds-title-row" });

    const icon = titleRow.createSpan({ cls: "ds-title-icon" });
    renderLucideIcon(icon, "calendar-clock");
    titleRow.createSpan({ cls: "ds-title-text", text: t.pluginName });

    const noteTitle = this.sampleMode
      ? sample.noteTitle
      : this.targetFile
        ? this.targetFile.basename
        : null;
    if (noteTitle) {
      titleRow.createSpan({ cls: "ds-note-pill", text: noteTitle });
    }
    titleGroup.createDiv({ cls: "ds-subtitle", text: t.modalSubtitle });

    const actions = header.createDiv({ cls: "ds-header-actions" });

    // Scope selector (when a real note is open)
    if (!this.sampleMode && this.targetFile) {
      const scopeSelect = actions.createEl("select", { cls: "ds-select" });
      if (this.selectionRange) {
        const optSel = scopeSelect.createEl("option", {
          value: "selection",
          text: t.scopeSelection(this.selectionRange.lineCount || 1),
        });
        if (this.scope === "selection") optSel.selected = true;
      }
      const optSec = scopeSelect.createEl("option", {
        value: "section",
        text: t.scopeSection(this.sectionRange ? this.sectionRange.heading : ""),
      });
      if (this.scope === "section") optSec.selected = true;

      const optNote = scopeSelect.createEl("option", {
        value: "note",
        text: t.scopeWholeNote,
      });
      if (this.scope === "note") optNote.selected = true;

      scopeSelect.addEventListener("change", () => {
        this.scope = scopeSelect.value;
        this.recomputePlan({ initAnchorDate: true });
        this.render();
      });
    }

    if (this.canUndoCurrent()) {
      const undoBtn = actions.createEl("button", {
        cls: "ds-btn ds-btn-ghost",
        attr: { type: "button", title: t.btnUndoTooltip },
      });
      const uIcon = undoBtn.createSpan({ cls: "ds-btn-icon" });
      renderLucideIcon(uIcon, "undo-2");
      undoBtn.createSpan({ text: t.btnUndo });
      undoBtn.addEventListener("click", () => this.handleUndo());
    }

    if (!this.sampleMode) {
      const sampleBtn = actions.createEl("button", {
        cls: "ds-btn ds-btn-ghost",
        text: t.btnTrySample,
        attr: { type: "button" },
      });
      sampleBtn.addEventListener("click", () => {
        this.loadSampleState();
        this.recomputePlan({ initAnchorDate: true });
        this.render();
      });
    }
  }

  renderSampleBanner(container, t) {
    const banner = container.createDiv({ cls: "ds-banner ds-banner-sample" });
    const textWrap = banner.createDiv({ cls: "ds-banner-text" });
    textWrap.createEl("strong", { text: t.sampleBannerTitle });
    textWrap.createSpan({ text: ` — ${t.sampleBannerDesc}` });

    const resetBtn = banner.createEl("button", {
      cls: "ds-btn ds-btn-small",
      text: t.sampleResetBtn,
      attr: { type: "button" },
    });
    resetBtn.addEventListener("click", () => {
      this.loadSampleState();
      this.recomputePlan({ initAnchorDate: true });
      this.render();
    });
  }

  renderConflictBanner(container, t) {
    const banner = container.createDiv({ cls: "ds-banner ds-banner-warn" });
    banner.createDiv({ cls: "ds-banner-text", text: t.conflictBanner });
    const reloadBtn = banner.createEl("button", {
      cls: "ds-btn ds-btn-small",
      text: t.btnReloadNote,
      attr: { type: "button" },
    });
    reloadBtn.addEventListener("click", async () => {
      await this.loadNoteState();
      this.recomputePlan({ initAnchorDate: true });
      this.render();
    });
  }

  renderNoNoteState(container, t) {
    const empty = container.createDiv({ cls: "ds-empty-state" });
    const icon = empty.createDiv({ cls: "ds-empty-icon" });
    renderLucideIcon(icon, "calendar-clock");
    empty.createDiv({ cls: "ds-empty-title", text: t.noActiveNoteTitle });
    empty.createDiv({ cls: "ds-empty-desc", text: t.noActiveNoteDesc });
    const btn = empty.createEl("button", {
      cls: "ds-btn ds-btn-primary",
      text: t.btnTrySample,
      attr: { type: "button" },
    });
    btn.addEventListener("click", () => {
      this.loadSampleState();
      this.recomputePlan({ initAnchorDate: true });
      this.render();
    });
  }

  renderControlsCard(container, t) {
    const card = container.createDiv({ cls: "ds-card" });
    const head = card.createDiv({ cls: "ds-card-head" });
    head.createDiv({ cls: "ds-card-title", text: t.stepConfigure });

    // Mode switch segmented control
    const modeTabs = head.createDiv({ cls: "ds-segmented" });
    const btnShiftMode = modeTabs.createEl("button", {
      cls: `ds-seg-btn${this.mode === "shift" ? " is-active" : ""}`,
      text: t.modeShift,
      attr: { type: "button" },
    });
    btnShiftMode.addEventListener("click", () => {
      if (this.mode === "shift") return;
      this.mode = "shift";
      this.recomputePlan();
      this.render();
    });

    const btnAnchorMode = modeTabs.createEl("button", {
      cls: `ds-seg-btn${this.mode === "anchor" ? " is-active" : ""}`,
      text: t.modeAnchor,
      attr: { type: "button" },
    });
    btnAnchorMode.addEventListener("click", () => {
      if (this.mode === "anchor") return;
      this.mode = "anchor";
      this.recomputePlan({ initAnchorDate: !this.anchorTargetDate });
      this.render();
    });

    if (this.mode === "shift") {
      this.renderRelativeControls(card, t);
    } else {
      this.renderAnchorControls(card, t);
    }

    // Options row (Weekend handling + Checkboxes)
    const optsRow = card.createDiv({ cls: "ds-options-row" });

    const wkWrap = optsRow.createEl("label", { cls: "ds-inline-label" });
    wkWrap.createSpan({ text: t.weekendLabel });
    const wkSelect = wkWrap.createEl("select", { cls: "ds-select ds-select-compact" });
    [
      ["include", t.weekendInclude],
      ["roll", t.weekendRoll],
      ["business", t.weekendBusiness],
    ].forEach(([val, label]) => {
      const opt = wkSelect.createEl("option", { value: val, text: label });
      if (val === this.weekendMode) opt.selected = true;
    });
    wkSelect.addEventListener("change", () => {
      this.weekendMode = wkSelect.value;
      this.recomputePlan();
      this.render();
    });

    const checkGroup = optsRow.createDiv({ cls: "ds-check-group" });

    const completedLbl = checkGroup.createEl("label", { cls: "ds-check-label" });
    const completedCb = completedLbl.createEl("input", { attr: { type: "checkbox" } });
    completedCb.checked = this.excludeCompleted;
    completedLbl.createSpan({ text: t.optExcludeCompleted });
    completedCb.addEventListener("change", () => {
      this.excludeCompleted = completedCb.checked;
      this.recomputePlan();
      this.render();
    });

    const intervalLbl = checkGroup.createEl("label", { cls: "ds-check-label" });
    const intervalCb = intervalLbl.createEl("input", { attr: { type: "checkbox" } });
    intervalCb.checked = this.preserveIntervals;
    intervalLbl.createSpan({ text: t.optPreserveIntervals });
    intervalCb.addEventListener("change", () => {
      this.preserveIntervals = intervalCb.checked;
      this.recomputePlan();
      this.render();
    });

    // Date field filter pills
    const filterRow = card.createDiv({ cls: "ds-field-filter-row" });
    filterRow.createSpan({ cls: "ds-field-label", text: t.fieldFiltersLabel });
    const pills = filterRow.createDiv({ cls: "ds-filter-pills" });

    const fieldItems = [
      ["due", t.filterDue],
      ["scheduled", t.filterScheduled],
      ["start", t.filterStart],
      ["plain", t.filterPlain],
      ["wikilink", t.filterWikilink],
      ["meta", t.filterMeta],
      ["frontmatter", t.filterFrontmatter],
    ];
    for (const [key, label] of fieldItems) {
      const active = Boolean(this.fieldFilters[key]);
      const pill = pills.createEl("button", {
        cls: `ds-chip-toggle${active ? " is-active" : ""}`,
        text: label,
        attr: { type: "button", "aria-pressed": String(active) },
      });
      pill.addEventListener("click", () => {
        this.fieldFilters[key] = !this.fieldFilters[key];
        this.recomputePlan();
        this.render();
      });
    }
  }

  renderRelativeControls(card, t) {
    const presetRow = card.createDiv({ cls: "ds-preset-row" });
    const presetGroup = presetRow.createDiv({ cls: "ds-preset-group" });

    const presets = [
      { amount: -1, unit: "months", label: t.presetMinus1m },
      { amount: -7, unit: "days", label: t.presetMinus1w },
      { amount: -3, unit: "days", label: t.presetMinus3d },
      { amount: -1, unit: "days", label: t.presetMinus1d },
      { amount: 1, unit: "days", label: t.presetPlus1d },
      { amount: 3, unit: "days", label: t.presetPlus3d },
      { amount: 7, unit: "days", label: t.presetPlus1w },
      { amount: 1, unit: "months", label: t.presetPlus1m },
    ];

    for (const p of presets) {
      const isMatch =
        (this.unit === p.unit && this.amount === p.amount) ||
        (p.unit === "days" && p.amount === 7 && this.unit === "weeks" && this.amount === 1) ||
        (p.unit === "days" && p.amount === -7 && this.unit === "weeks" && this.amount === -1);

      const btn = presetGroup.createEl("button", {
        cls: `ds-preset-btn${p.amount > 0 ? " is-pos" : " is-neg"}${isMatch ? " is-active" : ""}`,
        text: p.label,
        attr: { type: "button" },
      });
      btn.addEventListener("click", () => {
        this.amount = p.amount;
        this.unit = p.unit;
        this.recomputePlan();
        this.render();
      });
    }

    const customWrap = presetRow.createDiv({ cls: "ds-custom-wrap" });
    customWrap.createSpan({ cls: "ds-field-label", text: t.customLabel });
    const numInput = customWrap.createEl("input", {
      cls: "ds-number-input",
      attr: { type: "number", step: "1", min: "-3650", max: "3650" },
    });
    numInput.value = String(this.amount);
    numInput.addEventListener("input", () => {
      const val = Number(numInput.value);
      if (Number.isFinite(val)) {
        this.amount = Math.trunc(val);
        this.recomputePlan();
        this.refreshPreviewAndFooter();
      }
    });

    const unitSelect = customWrap.createEl("select", { cls: "ds-select ds-select-compact" });
    [
      ["days", t.unitDays],
      ["weeks", t.unitWeeks],
      ["months", t.unitMonths],
    ].forEach(([val, label]) => {
      const opt = unitSelect.createEl("option", { value: val, text: label });
      if (val === this.unit) opt.selected = true;
    });
    unitSelect.addEventListener("change", () => {
      this.unit = unitSelect.value;
      this.recomputePlan();
      this.render();
    });
  }

  renderAnchorControls(card, t) {
    const anchorInfo = this.plan ? this.plan.anchorInfo : { earliest: null, latest: null };
    const anchorRow = card.createDiv({ cls: "ds-anchor-row" });

    const refWrap = anchorRow.createEl("label", { cls: "ds-inline-label" });
    refWrap.createSpan({ text: t.anchorRefLabel });
    const refSelect = refWrap.createEl("select", { cls: "ds-select ds-select-compact" });
    const optEarly = refSelect.createEl("option", {
      value: "earliest",
      text: t.anchorEarliest(anchorInfo.earliest ? anchorInfo.earliest.rawDate : ""),
    });
    if (this.anchorRef === "earliest") optEarly.selected = true;

    const optLate = refSelect.createEl("option", {
      value: "latest",
      text: t.anchorLatest(anchorInfo.latest ? anchorInfo.latest.rawDate : ""),
    });
    if (this.anchorRef === "latest") optLate.selected = true;

    refSelect.addEventListener("change", () => {
      this.anchorRef = refSelect.value;
      this.recomputePlan();
      this.render();
    });

    const targetWrap = anchorRow.createEl("label", { cls: "ds-inline-label" });
    targetWrap.createSpan({ text: t.anchorTargetLabel });
    const dateInput = targetWrap.createEl("input", {
      cls: "ds-date-input",
      attr: { type: "date" },
    });
    dateInput.value = this.anchorTargetDate;
    dateInput.addEventListener("change", () => {
      this.anchorTargetDate = dateInput.value;
      this.recomputePlan();
      this.render();
    });

    const quickDates = anchorRow.createDiv({ cls: "ds-btn-group" });
    const today = getTodayLocalDate();
    const quickBtns = [
      [t.btnToday, formatIsoDate(today)],
      [t.btnTomorrow, formatIsoDate(addDays(today, 1))],
      [t.btnNextMonday, formatIsoDate(getNextMonday(today))],
    ];
    for (const [label, iso] of quickBtns) {
      const b = quickDates.createEl("button", {
        cls: "ds-btn ds-btn-ghost ds-btn-small",
        text: label,
        attr: { type: "button" },
      });
      b.addEventListener("click", () => {
        this.anchorTargetDate = iso;
        this.recomputePlan();
        this.render();
      });
    }

    if (this.plan && this.plan.anchorInfo.chosen && this.plan.anchorTargetDate) {
      const infoBar = card.createDiv({ cls: "ds-anchor-info" });
      infoBar.setText(t.anchorDeltaInfo(this.plan.effectiveDeltaDays));
    }
  }

  refreshPreviewAndFooter() {
    const { locale, t } = this.plugin.getLocaleBundle();
    const body = this.contentEl.querySelector(".ds-body");
    const shell = this.contentEl.querySelector(".ds-shell");
    if (!body || !shell) return;

    const oldPreview = body.querySelector(".ds-preview-card");
    if (oldPreview) oldPreview.remove();
    this.renderPreviewCard(body, t, locale);

    const oldFooter = shell.querySelector(".ds-footer");
    if (oldFooter) oldFooter.remove();
    this.renderFooter(shell, t);
  }

  renderPreviewCard(container, t, locale) {
    const card = container.createDiv({ cls: "ds-card ds-preview-card" });
    const plan = this.plan;
    const stats = plan ? computePlanStats(plan.items, plan.anchorInfo) : null;

    const head = card.createDiv({ cls: "ds-card-head" });
    head.createDiv({ cls: "ds-card-title", text: t.stepPreview });

    const statBar = card.createDiv({ cls: "ds-stat-bar" });
    if (stats) {
      statBar.createSpan({ cls: "ds-stat-pill ds-stat-accent", text: t.statWillShift(stats.selectedCount) });
      if (stats.completedSkipped > 0) {
        statBar.createSpan({ cls: "ds-stat-pill ds-stat-muted", text: t.statCompletedSkipped(stats.completedSkipped) });
      }
      if (stats.weekendAdjustedCount > 0) {
        statBar.createSpan({ cls: "ds-stat-pill ds-stat-warn", text: t.statWeekendAdjusted(stats.weekendAdjustedCount) });
      }
      if (stats.eligibleCount > 1 && this.preserveIntervals) {
        statBar.createSpan({ cls: "ds-stat-pill ds-stat-green", text: t.statIntervalSpan(stats.spanDays) });
      }
    }

    const headActions = head.createDiv({ cls: "ds-btn-group" });
    if (plan && plan.items.some((i) => i.eligible)) {
      const selAll = headActions.createEl("button", {
        cls: "ds-btn ds-btn-ghost ds-btn-small",
        text: t.btnSelectAll,
        attr: { type: "button" },
      });
      selAll.addEventListener("click", () => {
        plan.items.forEach((item) => {
          if (item.eligible && item.newRawDate !== item.rawDate) item.selected = true;
        });
        this.refreshPreviewAndFooter();
      });

      const deselAll = headActions.createEl("button", {
        cls: "ds-btn ds-btn-ghost ds-btn-small",
        text: t.btnDeselectAll,
        attr: { type: "button" },
      });
      deselAll.addEventListener("click", () => {
        plan.items.forEach((item) => {
          item.selected = false;
        });
        this.refreshPreviewAndFooter();
      });
    }

    if (plan && plan.items.some((i) => !i.eligible)) {
      const skipLbl = headActions.createEl("label", { cls: "ds-check-label" });
      const skipCb = skipLbl.createEl("input", { attr: { type: "checkbox" } });
      skipCb.checked = this.showSkipped;
      skipLbl.createSpan({ text: t.showSkippedLabel });
      skipCb.addEventListener("change", () => {
        this.showSkipped = skipCb.checked;
        this.refreshPreviewAndFooter();
      });
    }

    const visibleItems = plan
      ? plan.items.filter((item) => item.eligible || this.showSkipped)
      : [];

    if (visibleItems.length === 0) {
      const empty = card.createDiv({ cls: "ds-inline-notice" });
      empty.setText(t.noDatesFound);
      return;
    }

    const wrap = card.createDiv({ cls: "ds-table-wrap" });
    const table = wrap.createEl("table", { cls: "ds-table" });

    const thead = table.createEl("thead");
    const hr = thead.createEl("tr");
    hr.createEl("th", { cls: "ds-col-check", text: t.colApply });
    hr.createEl("th", { cls: "ds-col-line", text: t.colLine });
    hr.createEl("th", { cls: "ds-col-task", text: t.colTask });
    hr.createEl("th", { cls: "ds-col-type", text: t.colField });
    hr.createEl("th", { cls: "ds-col-change", text: t.colChange });

    const tbody = table.createEl("tbody");
    for (const item of visibleItems) {
      const changed = item.eligible && item.newRawDate !== item.rawDate;
      const tr = tbody.createEl("tr", {
        cls: `ds-row${!item.eligible ? " is-skipped" : item.selected ? " is-active" : " is-unchecked"}`,
      });

      const tdCheck = tr.createEl("td", { cls: "ds-col-check" });
      if (changed) {
        const cb = tdCheck.createEl("input", { attr: { type: "checkbox" } });
        cb.checked = item.selected;
        cb.addEventListener("change", () => {
          item.selected = cb.checked;
          this.refreshPreviewAndFooter();
        });
      } else {
        tdCheck.createSpan({ cls: "ds-muted-dash", text: "—" });
      }

      tr.createEl("td", { cls: "ds-col-line", text: `L${item.lineNumber}` });

      const tdTask = tr.createEl("td", { cls: "ds-col-task" });
      this.renderHighlightedLine(tdTask, item);

      const tdType = tr.createEl("td", { cls: "ds-col-type" });
      tdType.createSpan({ cls: `ds-type-badge ds-type-${item.group}`, text: item.badge });

      const tdChange = tr.createEl("td", { cls: "ds-col-change" });
      if (!item.eligible) {
        tdChange.createSpan({
          cls: "ds-skip-badge",
          text: item.skipReason === "completed" ? t.badgeCompleted : t.badgeFiltered,
        });
      } else if (!changed) {
        tdChange.createSpan({ cls: "ds-skip-badge", text: t.badgeNoChange });
      } else {
        const diffPill = tdChange.createDiv({ cls: "ds-date-diff" });
        const oldWd = getWeekdayShort(item.date, locale);
        const newWd = getWeekdayShort(item.newDate, locale);
        diffPill.createSpan({ cls: "ds-date-old", text: `${item.rawDate} (${oldWd})` });
        diffPill.createSpan({ cls: "ds-date-arrow", text: "→" });
        diffPill.createSpan({ cls: "ds-date-new", text: `${item.newRawDate} (${newWd})` });

        const deltaSign = item.deltaDays > 0 ? `+${item.deltaDays}d` : `${item.deltaDays}d`;
        diffPill.createSpan({ cls: "ds-delta-tag", text: deltaSign });

        if (item.weekendAdjusted) {
          diffPill.createSpan({ cls: "ds-wknd-tag", text: t.badgeWeekendRolled });
        }
      }
    }
  }

  renderHighlightedLine(container, item) {
    const rawLine = item.lineText;
    const leadingTrim = rawLine.length - rawLine.trimStart().length;
    const line = rawLine.trim();
    const wrap = container.createDiv({ cls: "ds-line-preview" });
    const idx = item.localStart - leadingTrim;
    if (idx < 0 || idx + item.rawDate.length > line.length || line.slice(idx, idx + item.rawDate.length) !== item.rawDate) {
      wrap.setText(line);
      return;
    }
    const before = line.slice(0, idx);
    const after = line.slice(idx + item.rawDate.length);
    if (before) wrap.createSpan({ text: before });
    wrap.createSpan({ cls: "ds-inline-date-hl", text: item.rawDate });
    if (after) wrap.createSpan({ text: after });
  }

  renderFooter(container, t) {
    const footer = container.createDiv({ cls: "ds-footer" });
    const summaryWrap = footer.createDiv({ cls: "ds-footer-summary" });

    const stats = this.plan ? computePlanStats(this.plan.items, this.plan.anchorInfo) : null;
    const canApply = Boolean(stats && stats.selectedCount > 0 && !this.conflictDetected);

    summaryWrap.createDiv({
      cls: "ds-footer-main",
      text: t.footerSummary(stats ? stats.selectedCount : 0, stats ? stats.affectedLineCount : 0),
    });
    if (stats && stats.completedSkipped > 0) {
      summaryWrap.createDiv({
        cls: "ds-footer-sub",
        text: t.footerSkippedNote(stats.completedSkipped),
      });
    }

    const actions = footer.createDiv({ cls: "ds-footer-actions" });
    const cancelBtn = actions.createEl("button", {
      cls: "ds-btn",
      text: this.sampleMode ? t.btnClose : t.btnCancel,
      attr: { type: "button" },
    });
    cancelBtn.addEventListener("click", () => this.close());

    const applyBtn = actions.createEl("button", {
      cls: "ds-btn ds-btn-primary",
      text: this.sampleMode ? t.btnApplySample : t.btnApply,
      attr: { type: "button" },
    });
    applyBtn.disabled = !canApply;
    applyBtn.addEventListener("click", () => this.handleApply());
  }
}
