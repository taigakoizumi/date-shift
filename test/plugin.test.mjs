import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import vm from "node:vm";

function plain(val) {
  return JSON.parse(JSON.stringify(val));
}

function loadBuiltPlugin(language = "en") {
  const code = readFileSync("main.js", "utf8");
  const notices = [];
  const ribbonIcons = [];
  const commands = [];
  const settingTabs = [];
  const registeredEvents = [];

  class MarkdownView {}
  class Modal {
    constructor(app) {
      this.app = app;
      this.modalEl = { addClass() {} };
      this.contentEl = { addClass() {}, empty() {} };
    }
    open() {}
    close() {}
  }
  class Notice {
    constructor(message) {
      this.message = message;
      notices.push(message);
    }
  }
  class PluginSettingTab {
    constructor(app, plugin) {
      this.app = app;
      this.plugin = plugin;
    }
  }
  class Setting {
    setName() { return this; }
    setDesc() { return this; }
    setHeading() { return this; }
    addDropdown() { return this; }
    addToggle() { return this; }
    addText() { return this; }
  }
  class Plugin {
    constructor(app, manifest) {
      this.app = app || {
        workspace: {
          on: (evt, cb) => {
            registeredEvents.push({ evt, cb });
            return { evt, cb };
          },
          getActiveViewOfType: () => null,
          getActiveFile: () => null,
        },
        vault: {
          read: async () => "",
          process: async () => {},
        },
      };
      this.manifest = manifest || { id: "date-shift" };
    }
    async loadData() { return null; }
    async saveData() {}
    addRibbonIcon(icon, title, callback) {
      ribbonIcons.push({ icon, title, callback });
    }
    addCommand(cmd) {
      commands.push(cmd);
    }
    addSettingTab(tab) {
      settingTabs.push(tab);
    }
    registerEvent(ref) {
      return ref;
    }
  }

  const moduleObj = { exports: {} };
  const context = {
    require(id) {
      if (id === "obsidian") {
        return {
          MarkdownView,
          Modal,
          Notice,
          Plugin,
          PluginSettingTab,
          Setting,
          getLanguage: () => language,
          setIcon: () => {},
        };
      }
      throw new Error(`Unexpected require: ${id}`);
    },
    module: moduleObj,
    exports: moduleObj.exports,
    console,
    navigator: { language },
  };
  context.globalThis = context;

  vm.runInNewContext(code, context, { filename: "main.js" });

  const PluginClass = moduleObj.exports.default || moduleObj.exports;
  return {
    PluginClass,
    internal: PluginClass._internal,
    MarkdownView,
    notices,
    ribbonIcons,
    commands,
    settingTabs,
    registeredEvents,
  };
}

test("manifest, package, versions, and 5-language dictionaries stay aligned", () => {
  const manifest = JSON.parse(readFileSync("manifest.json", "utf8"));
  const pkg = JSON.parse(readFileSync("package.json", "utf8"));
  const versions = JSON.parse(readFileSync("versions.json", "utf8"));

  assert.equal(manifest.id, "date-shift");
  assert.equal(manifest.name, "Date Shift");
  assert.equal(manifest.version, pkg.version);
  assert.equal(manifest.minAppVersion, "1.8.7");
  assert.equal(versions[manifest.version], manifest.minAppVersion);
  assert.equal(manifest.isDesktopOnly, false);
  assert.equal(manifest.description.endsWith("."), true);
  assert.equal(/obsidian|plugin/i.test(manifest.description), false);
  assert.equal(pkg.dependencies, undefined);

  const { internal } = loadBuiltPlugin("en");
  assert.deepEqual(Object.keys(internal.MESSAGES).sort(), ["de", "en", "ja", "ru", "zh"]);

  const enKeys = Object.keys(internal.MESSAGES.en).sort();
  for (const locale of internal.SUPPORTED_LOCALES) {
    const dict = internal.MESSAGES[locale];
    assert.deepEqual(Object.keys(dict).sort(), enKeys, `key mismatch for ${locale}`);
    for (const key of enKeys) {
      assert.equal(typeof dict[key], typeof internal.MESSAGES.en[key], `${locale}.${key}`);
      assert.ok(dict[key], `${locale}.${key}`);
    }

    const sample = internal.SAMPLE_DATA[locale];
    assert.ok(sample, `sample missing for ${locale}`);
    const occs = internal.scanDatesInMarkdown(sample.markdown);
    const plan = internal.buildDateShiftPlan(occs, { mode: "shift", amount: 7, unit: "days" });
    assert.equal(plan.stats.selectedCount, 3, `${locale} sample active tasks`);
    assert.equal(plan.stats.completedSkipped, 1, `${locale} sample completed task skipped`);
  }

  assert.equal(internal.resolveLocale("auto", () => "ja-JP"), "ja");
  assert.equal(internal.resolveLocale("auto", () => "zh-Hans"), "zh");
  assert.equal(internal.resolveLocale("auto", () => "de"), "de");
  assert.equal(internal.resolveLocale("auto", () => "ru-RU"), "ru");
  assert.equal(internal.resolveLocale("auto", () => "es"), "en");
});

test("calendar math validates leap years, month clamping, weekend roll, and business days", () => {
  const { internal } = loadBuiltPlugin("en");

  assert.ok(internal.parseIsoDate("2024-02-29"));
  assert.equal(internal.parseIsoDate("2026-02-29"), null);
  assert.equal(internal.parseIsoDate("2026-02-30"), null);
  assert.equal(internal.parseIsoDate("2026-13-01"), null);

  assert.equal(internal.formatIsoDate(internal.addMonths(internal.parseIsoDate("2026-01-31"), 1)), "2026-02-28");
  assert.equal(internal.formatIsoDate(internal.addMonths(internal.parseIsoDate("2024-01-31"), 1)), "2024-02-29");
  assert.equal(internal.formatIsoDate(internal.addMonths(internal.parseIsoDate("2026-03-31"), -1)), "2026-02-28");

  // 2026-12-19 is Saturday, 2026-12-20 is Sunday
  assert.equal(internal.isWeekend(internal.parseIsoDate("2026-12-19")), true);
  assert.equal(internal.isWeekend(internal.parseIsoDate("2026-12-20")), true);
  assert.equal(internal.isWeekend(internal.parseIsoDate("2026-12-18")), false);

  const rollFwd = internal.rollOffWeekend(internal.parseIsoDate("2026-12-19"), 1);
  assert.equal(rollFwd.adjusted, true);
  assert.equal(internal.formatIsoDate(rollFwd.date), "2026-12-21"); // Monday

  const rollBack = internal.rollOffWeekend(internal.parseIsoDate("2026-12-20"), -1);
  assert.equal(rollBack.adjusted, true);
  assert.equal(internal.formatIsoDate(rollBack.date), "2026-12-18"); // Friday

  // Business days: Fri 2026-12-18 + 1 business day = Mon 2026-12-21; + 3 = Wed 2026-12-23
  assert.equal(
    internal.formatIsoDate(internal.addBusinessDays(internal.parseIsoDate("2026-12-18"), 1)),
    "2026-12-21"
  );
  assert.equal(
    internal.formatIsoDate(internal.addBusinessDays(internal.parseIsoDate("2026-12-18"), 3)),
    "2026-12-23"
  );
  assert.equal(
    internal.formatIsoDate(internal.addBusinessDays(internal.parseIsoDate("2026-12-21"), -1)),
    "2026-12-18"
  );
});

test("core user scenario: shifts selected Japanese Tasks +7 days cleanly while preserving formatting", () => {
  const { internal } = loadBuiltPlugin("ja");

  const input = [
    "- [ ] 資料作成 📅 2026-12-18",
    "- [ ] 内容確認 📅 2026-12-20",
    "- [ ] 最終提出 📅 2026-12-22",
  ].join("\n");

  const occs = internal.scanDatesInMarkdown(input);
  assert.equal(occs.length, 3);
  assert.deepEqual(plain(occs.map((o) => o.kind)), ["tasks-due", "tasks-due", "tasks-due"]);

  const plan = internal.buildDateShiftPlan(occs, { mode: "shift", amount: 7, unit: "days" });
  const { text, changedCount, affectedLines } = internal.applyDateShiftPlan(input, plan.items);

  assert.equal(changedCount, 3);
  assert.equal(affectedLines, 3);
  assert.equal(
    text,
    [
      "- [ ] 資料作成 📅 2026-12-25",
      "- [ ] 内容確認 📅 2026-12-27",
      "- [ ] 最終提出 📅 2026-12-29",
    ].join("\n")
  );
});

test("weekend exclusion (roll and business modes) and relative interval preservation", () => {
  const { internal } = loadBuiltPlugin("en");

  const tasks = [
    "- [ ] Draft 📅 2026-12-18",  // Fri
    "- [ ] Review 📅 2026-12-20", // Sun
    "- [ ] Submit 📅 2026-12-22", // Tue
  ].join("\n");
  const occs = internal.scanDatesInMarkdown(tasks);

  // Roll mode (+7d): 12-25 (Fri), 12-27 (Sun) -> rolled to 12-28 (Mon), 12-29 (Tue)
  const rollPlan = internal.buildDateShiftPlan(occs, {
    mode: "shift",
    amount: 7,
    unit: "days",
    weekendMode: "roll",
  });
  assert.deepEqual(plain(rollPlan.items.map((i) => i.newRawDate)), [
    "2026-12-25",
    "2026-12-28",
    "2026-12-29",
  ]);
  assert.equal(rollPlan.items[1].weekendAdjusted, true);
  assert.equal(rollPlan.stats.weekendAdjustedCount, 1);

  // Business days mode (+1 business day): Fri 12-18 -> Mon 12-21, Sun 12-20 -> Mon 12-21, Tue 12-22 -> Wed 12-23
  const bizPlan = internal.buildDateShiftPlan(occs, {
    mode: "shift",
    amount: 1,
    unit: "days",
    weekendMode: "business",
  });
  assert.deepEqual(plain(bizPlan.items.map((i) => i.newRawDate)), [
    "2026-12-21",
    "2026-12-21",
    "2026-12-23",
  ]);

  // Month shift with preserveIntervals=true vs false on Jan 30 & Jan 31
  const monthTasks = "- [ ] A 📅 2026-01-30\n- [ ] B 📅 2026-01-31";
  const mOccs = internal.scanDatesInMarkdown(monthTasks);

  const preservePlan = internal.buildDateShiftPlan(mOccs, {
    mode: "shift",
    amount: 1,
    unit: "months",
    preserveIntervals: true,
  });
  assert.deepEqual(plain(preservePlan.items.map((i) => i.newRawDate)), ["2026-02-28", "2026-03-01"]);

  const indepPlan = internal.buildDateShiftPlan(mOccs, {
    mode: "shift",
    amount: 1,
    unit: "months",
    preserveIntervals: false,
  });
  assert.deepEqual(plain(indepPlan.items.map((i) => i.newRawDate)), ["2026-02-28", "2026-02-28"]);
});

test("anchor rebase repositions all tasks relative to earliest or latest date", () => {
  const { internal } = loadBuiltPlugin("en");

  const tasks = [
    "- [ ] Step 1 📅 2026-12-18",
    "- [ ] Step 2 📅 2026-12-20",
    "- [ ] Step 3 📅 2026-12-22",
  ].join("\n");
  const occs = internal.scanDatesInMarkdown(tasks);

  // Rebase earliest (2026-12-18) -> 2027-01-05 (+18 days)
  const earliestPlan = internal.buildDateShiftPlan(occs, {
    mode: "anchor",
    anchorRef: "earliest",
    anchorTargetDate: "2027-01-05",
  });
  assert.equal(earliestPlan.effectiveDeltaDays, 18);
  assert.deepEqual(plain(earliestPlan.items.map((i) => i.newRawDate)), [
    "2027-01-05",
    "2027-01-07",
    "2027-01-09",
  ]);

  // Rebase latest (2026-12-22) -> 2027-01-15 (+24 days)
  const latestPlan = internal.buildDateShiftPlan(occs, {
    mode: "anchor",
    anchorRef: "latest",
    anchorTargetDate: "2027-01-15",
  });
  assert.equal(latestPlan.effectiveDeltaDays, 24);
  assert.deepEqual(plain(latestPlan.items.map((i) => i.newRawDate)), [
    "2027-01-11",
    "2027-01-13",
    "2027-01-15",
  ]);
});

test("scanner supports Tasks emojis, Dataview fields, completed exclusion, section scope, and skips code/frontmatter", () => {
  const { internal } = loadBuiltPlugin("en");

  const note = [
    "---",
    "created: 2026-12-01",
    "due: 2026-12-18",
    "---",
    "",
    "## Project A",
    "- [x] Completed task 📅 2026-12-15 ✅ 2026-12-15",
    "- [ ] Active task 🛫 2026-12-16 ⏳ 2026-12-17 📅 2026-12-18 ➕ 2026-12-10",
    "- [ ] Dataview task [due:: 2026-12-20] [scheduled:: 2026-12-19]",
    "- Meeting on 2026-12-21 with [[2026-12-21]] and `2026-12-21`",
    "",
    "```markdown",
    "- [ ] Code sample 📅 2026-12-25",
    "```",
    "",
    "## Project B",
    "- [ ] Separate project 📅 2026-12-30",
  ].join("\n");

  // Section range for cursor on line 7 (inside Project A) must exclude Project B
  const secRange = internal.findSectionRange(note, 7);
  assert.equal(secRange.heading, "Project A");

  const occs = internal.scanDatesInMarkdown(note, secRange);
  // Must NOT include frontmatter created/due, code fence 2026-12-25, inline code `2026-12-21`, or Project B 2026-12-30
  assert.equal(occs.some((o) => o.rawDate === "2026-12-01"), false);
  assert.equal(occs.some((o) => o.rawDate === "2026-12-25"), false);
  assert.equal(occs.some((o) => o.rawDate === "2026-12-30"), false);

  const plan = internal.buildDateShiftPlan(occs, { mode: "shift", amount: 3, unit: "days" });
  const { text, changedCount } = internal.applyDateShiftPlan(note, plan.items);

  // Expected shifted: 🛫 12-16, ⏳ 12-17, 📅 12-18, [due:: 12-20], [scheduled:: 12-19], plain 12-21 = 6 dates!
  assert.equal(changedCount, 6);
  assert.equal(text.includes("- [x] Completed task 📅 2026-12-15 ✅ 2026-12-15"), true, "completed untouched");
  assert.equal(text.includes("🛫 2026-12-19 ⏳ 2026-12-20 📅 2026-12-21 ➕ 2026-12-10"), true, "created untouched");
  assert.equal(text.includes("[due:: 2026-12-23] [scheduled:: 2026-12-22]"), true, "dataview shifted");
  assert.equal(text.includes("- Meeting on 2026-12-24 with [[2026-12-21]] and `2026-12-21`"), true, "wikilink & inline code untouched by default");
  assert.equal(text.includes("- [ ] Code sample 📅 2026-12-25"), true, "code block untouched");
  assert.equal(text.includes("- [ ] Separate project 📅 2026-12-30"), true, "other section untouched");
});

test("E2E new-vault flow: onload, quick shift +7d on selection, undo, and external-edit conflict protection", async () => {
  const { PluginClass, internal, MarkdownView, ribbonIcons, commands, settingTabs, notices } =
    loadBuiltPlugin("ja");

  let editorText = [
    "# プロジェクト",
    "- [ ] 資料作成 📅 2026-12-18",
    "- [ ] 内容確認 📅 2026-12-20",
    "- [ ] 別件 📅 2026-12-28",
  ].join("\n");

  const fakeFile = { path: "Project.md", basename: "Project" };
  const selStart = editorText.indexOf("- [ ] 資料作成");
  const selEnd = editorText.indexOf("\n- [ ] 別件");

  const offsetToPos = (offset) => {
    const before = editorText.slice(0, offset).split("\n");
    return { line: before.length - 1, ch: before[before.length - 1].length };
  };
  const posToOffset = (pos) => {
    const lines = editorText.split("\n");
    let off = 0;
    for (let i = 0; i < pos.line; i += 1) off += lines[i].length + 1;
    return off + pos.ch;
  };

  const fakeEditor = {
    getValue: () => editorText,
    getLine: (n) => editorText.split("\n")[n] || "",
    lastLine: () => editorText.split("\n").length - 1,
    somethingSelected: () => true,
    getCursor: (which) => (which === "to" ? offsetToPos(selEnd) : offsetToPos(selStart)),
    posToOffset,
    replaceRange: (text) => {
      editorText = text;
    },
  };

  const fakeView = new MarkdownView();
  fakeView.file = fakeFile;
  fakeView.editor = fakeEditor;

  const fakeApp = {
    workspace: {
      on: () => ({}),
      getActiveViewOfType: (cls) => (cls === MarkdownView ? fakeView : null),
      getActiveFile: () => fakeFile,
    },
    vault: {
      read: async () => editorText,
      process: async (_f, fn) => {
        editorText = fn(editorText);
      },
    },
  };

  const plugin = new PluginClass(fakeApp, { id: "date-shift" });
  await plugin.onload();

  assert.equal(ribbonIcons.length, 1);
  assert.equal(commands.length, 6);
  assert.equal(settingTabs.length, 1);

  const original = editorText;
  const shiftedOk = await plugin.quickShiftActive(7, "days");
  assert.equal(shiftedOk, true);
  assert.equal(editorText.includes("- [ ] 資料作成 📅 2026-12-25"), true);
  assert.equal(editorText.includes("- [ ] 内容確認 📅 2026-12-27"), true);
  assert.equal(editorText.includes("- [ ] 別件 📅 2026-12-28"), true, "unselected line untouched");
  assert.equal(plugin.undoManager.count(fakeFile.path), 1);

  // Undo restores exact original content
  const undoOk = await plugin.undoActiveNoteShift();
  assert.equal(undoOk, true);
  assert.equal(editorText, original);

  // External edit conflict protection on Undo
  await plugin.quickShiftActive(1, "days");
  const externalEdit = editorText + "\n外部編集";
  editorText = externalEdit;

  notices.length = 0;
  const blocked = await plugin.undoActiveNoteShift();
  assert.equal(blocked, false);
  assert.equal(editorText, externalEdit, "external edit preserved");
  assert.equal(notices.length, 1);
});

test("interactive sample mode shifts and undoes strictly in memory without touching vault", async () => {
  const { PluginClass, internal } = loadBuiltPlugin("ja");
  let vaultWrites = 0;
  const fakeApp = {
    workspace: { on: () => ({}), getActiveViewOfType: () => null, getActiveFile: () => null },
    vault: {
      read: async () => "",
      process: async () => { vaultWrites += 1; },
    },
  };
  const plugin = new PluginClass(fakeApp, { id: "date-shift" });
  await plugin.onload();

  const modal = new internal.DateShiftModal(fakeApp, plugin, { sampleMode: true });
  modal.render = () => {};
  await modal.onOpen();

  const before = modal.snapshotContent;
  await modal.handleApply();
  assert.equal(modal.snapshotContent.includes("2026-12-25"), true);
  assert.equal(modal.snapshotContent.includes("2026-12-15"), true, "completed sample task untouched");
  assert.equal(vaultWrites, 0);

  await modal.handleUndo();
  assert.equal(modal.snapshotContent, before);
  assert.equal(vaultWrites, 0);
});

test("static review audit passes for JS, CSS, and build artifacts", () => {
  const mainJs = readFileSync("main.js", "utf8");
  const stylesCss = readFileSync("styles.css", "utf8");

  assert.equal(existsSync("src/main.js"), true);
  assert.equal(existsSync("main.js"), true);
  assert.equal(existsSync("styles.css"), true);
  assert.equal(existsSync("manifest.json"), true);

  for (const forbidden of [
    /\bfetch\s*\(/,
    /\bXMLHttpRequest\b/,
    /\brequestUrl\b/,
    /\bWebSocket\b/,
    /\binnerHTML\b/,
    /\bouterHTML\b/,
    /\binsertAdjacentHTML\b/,
    /\beval\s*\(/,
    /\bnew Function\b/,
  ]) {
    assert.equal(forbidden.test(mainJs), false, `Unexpected pattern ${forbidden} in main.js`);
  }

  assert.equal(/\bgetLanguage\b/.test(mainJs), true, "main.js should use Obsidian getLanguage()");
  assert.equal(/\bclip-path\b/.test(stylesCss), false, "styles.css must not use clip-path");
  assert.equal(
    /\bui-(sans-serif|serif|monospace|rounded)\b/.test(stylesCss),
    false,
    "styles.css must not use extended system font keywords"
  );

  const readme = readFileSync("README.md", "utf8");
  assert.equal(readme.includes("docs/screenshot.png"), true, "README must reference docs/screenshot.png");
  assert.equal(existsSync("docs/screenshot.png"), true, "docs/screenshot.png must exist");
  assert.equal(existsSync("docs/screenshot-ja.png"), true, "docs/screenshot-ja.png must exist");
  assert.equal(existsSync("docs/screenshot-anchor.png"), true, "docs/screenshot-anchor.png must exist");
});
