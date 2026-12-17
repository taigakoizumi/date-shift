var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/main.js
var main_exports = {};
__export(main_exports, {
  default: () => DateShiftPlugin
});
module.exports = __toCommonJS(main_exports);
var import_obsidian4 = require("obsidian");

// src/i18n.js
var SUPPORTED_LOCALES = ["en", "zh", "de", "ru", "ja"];
var MESSAGES = {
  en: {
    pluginName: "Date Shift",
    cmdOpenModal: "Shift dates in selection or note",
    cmdQuickPlus1d: "Quick shift +1 day",
    cmdQuickPlus7d: "Quick shift +7 days (1 week)",
    cmdOpenAnchor: "Rebase dates to anchor date",
    cmdUndoLast: "Undo last date shift",
    cmdTrySample: "Try interactive sample",
    ribbonTooltip: "Date Shift: Batch-shift task and schedule dates",
    contextMenuShift: "Date Shift: Shift dates...",
    modalSubtitle: "Reschedule tasks and timelines together while preserving relative intervals",
    sampleBannerTitle: "Interactive sample mode",
    sampleBannerDesc: "Experiment safely in memory. No note in your vault will be modified.",
    sampleResetBtn: "Reset sample",
    btnTrySample: "Try sample",
    btnUndo: "Undo",
    btnUndoTooltip: "Undo the last Date Shift in this note",
    btnClose: "Close",
    btnCancel: "Cancel",
    btnApply: "Apply date shift",
    btnApplySample: "Preview shifted sample",
    btnReloadNote: "Reload note",
    scopeSelection: (lines) => `Selection (${lines} ${lines === 1 ? "line" : "lines"})`,
    scopeSection: (heading) => heading ? `Section: ${heading}` : "Current section",
    scopeWholeNote: "Whole note",
    noActiveNoteTitle: "No active Markdown note",
    noActiveNoteDesc: "Open a Markdown note containing tasks or dates, or try the interactive sample.",
    stepConfigure: "1. Shift amount & options",
    modeShift: "Relative shift",
    modeAnchor: "Rebase to anchor date",
    presetsLabel: "Quick presets",
    presetMinus1m: "-1 mo",
    presetMinus1w: "-1 wk",
    presetMinus3d: "-3 d",
    presetMinus1d: "-1 d",
    presetPlus1d: "+1 d",
    presetPlus3d: "+3 d",
    presetPlus1w: "+1 wk",
    presetPlus1m: "+1 mo",
    customLabel: "Custom",
    unitDays: "days",
    unitWeeks: "weeks",
    unitMonths: "months",
    anchorRefLabel: "Anchor reference",
    anchorEarliest: (d) => d ? `Earliest date (${d})` : "Earliest date",
    anchorLatest: (d) => d ? `Latest date (${d})` : "Latest date",
    anchorTargetLabel: "Move anchor to",
    btnToday: "Today",
    btnTomorrow: "Tomorrow",
    btnNextMonday: "Next Mon",
    anchorDeltaInfo: (days) => days === 0 ? "Anchor unchanged (0 days)" : `Shifting all dates by ${days > 0 ? `+${days}` : days} ${Math.abs(days) === 1 ? "day" : "days"} (relative intervals preserved)`,
    weekendLabel: "Weekends",
    weekendInclude: "Include weekends",
    weekendRoll: "Exclude weekends (roll to Mon/Fri)",
    weekendBusiness: "Business days only (skip Sat/Sun)",
    optExcludeCompleted: "Exclude completed tasks",
    optPreserveIntervals: "Preserve relative intervals",
    fieldFiltersLabel: "Target date formats",
    filterDue: "\u{1F4C5} Due",
    filterScheduled: "\u23F3 Scheduled",
    filterStart: "\u{1F6EB} Start",
    filterPlain: "ISO dates",
    filterWikilink: "[[Daily links]]",
    filterMeta: "\u2795/\u2705 Meta",
    filterFrontmatter: "Frontmatter",
    stepPreview: "2. Before / after preview",
    btnSelectAll: "Select all",
    btnDeselectAll: "Deselect all",
    showSkippedLabel: "Show skipped",
    statWillShift: (n) => `${n} ${n === 1 ? "date" : "dates"} will shift`,
    statCompletedSkipped: (n) => `${n} completed skipped`,
    statWeekendAdjusted: (n) => `${n} rolled off weekend`,
    statIntervalSpan: (days) => `Span: ${days}d preserved`,
    colApply: "Apply",
    colLine: "Line",
    colTask: "Task / content",
    colField: "Type",
    colChange: "Before \u2192 After",
    badgeCompleted: "Completed \xB7 skipped",
    badgeFiltered: "Filtered \xB7 skipped",
    badgeWeekendRolled: "weekday",
    badgeNoChange: "No change",
    noDatesFound: "No matching dates found in this scope. Try switching scope or enabling more date formats.",
    footerSummary: (dates, lines) => dates > 0 ? `Will update ${dates} ${dates === 1 ? "date" : "dates"} across ${lines} ${lines === 1 ? "line" : "lines"}` : "No date changes selected",
    footerSkippedNote: (completed) => completed > 0 ? `${completed} completed ${completed === 1 ? "task" : "tasks"} protected` : "",
    conflictBanner: "This note was modified externally while Date Shift was open. Reload before applying.",
    noticeApplied: (dates, lines) => `Shifted ${dates} ${dates === 1 ? "date" : "dates"} across ${lines} ${lines === 1 ? "line" : "lines"}.`,
    noticeSampleApplied: (dates) => `Sample shifted in memory: ${dates} ${dates === 1 ? "date" : "dates"} updated (no vault file changed).`,
    noticeQuickNone: "No eligible dates found to shift in the current selection or note.",
    noticeNoChangesSelected: "Select at least one date change to apply.",
    noticeConflict: "Aborted because the note changed externally. Reloaded latest content.",
    noticeUndoOk: "Reverted the last Date Shift.",
    noticeUndoEmpty: "No Date Shift history available for this note.",
    noticeUndoConflict: "Could not undo because the note was modified after the shift.",
    settingsGeneralHeading: "General",
    settingsLanguageName: "Interface language",
    settingsLanguageDesc: "Choose a display language or follow your app language automatically.",
    settingsLanguageAuto: "Auto (follow app language)",
    settingsDefaultsHeading: "Default shift behavior",
    settingsDefaultAmountName: "Default quick shift days",
    settingsDefaultAmountDesc: "Initial day offset when opening the Date Shift modal.",
    settingsWeekendModeName: "Default weekend handling",
    settingsWeekendModeDesc: "Choose whether to include weekends, roll weekend landings to Monday/Friday, or count business days only.",
    settingsExcludeCompletedName: "Exclude completed tasks by default",
    settingsExcludeCompletedDesc: "Keep dates on checked tasks (- [x]) unchanged unless explicitly included.",
    settingsPreserveIntervalsName: "Preserve relative date intervals by default",
    settingsPreserveIntervalsDesc: "Maintain uniform spacing between tasks during month shifts and anchor rebasing.",
    settingsIncludeWikilinksName: "Include [[YYYY-MM-DD]] daily links by default",
    settingsIncludeWikilinksDesc: "Also shift ISO dates inside WikiLinks such as [[2026-12-18]]."
  },
  ja: {
    pluginName: "Date Shift",
    cmdOpenModal: "\u9078\u629E\u7BC4\u56F2\u30FB\u30CE\u30FC\u30C8\u5185\u306E\u65E5\u4ED8\u3092\u4E00\u62EC\u79FB\u52D5",
    cmdQuickPlus1d: "\u65E5\u4ED8\u3092 +1\u65E5 \u30AF\u30A4\u30C3\u30AF\u79FB\u52D5",
    cmdQuickPlus7d: "\u65E5\u4ED8\u3092 +7\u65E5\uFF081\u9031\u9593\uFF09\u30AF\u30A4\u30C3\u30AF\u79FB\u52D5",
    cmdOpenAnchor: "\u7279\u5B9A\u306E\u65E5\u4ED8\u3092\u57FA\u6E96\u306B\u5168\u4F53\u3092\u518D\u914D\u7F6E",
    cmdUndoLast: "\u76F4\u524D\u306E\u65E5\u4ED8\u79FB\u52D5\u3092\u5143\u306B\u623B\u3059",
    cmdTrySample: "\u30A4\u30F3\u30BF\u30E9\u30AF\u30C6\u30A3\u30D6\u30B5\u30F3\u30D7\u30EB\u3092\u8A66\u3059",
    ribbonTooltip: "Date Shift: \u30BF\u30B9\u30AF\u30FB\u4E88\u5B9A\u306E\u65E5\u4ED8\u3092\u4E00\u62EC\u79FB\u52D5",
    contextMenuShift: "Date Shift: \u65E5\u4ED8\u3092\u4E00\u62EC\u79FB\u52D5...",
    modalSubtitle: "\u76F8\u5BFE\u7684\u306A\u9593\u9694\u3092\u4FDD\u3063\u305F\u307E\u307E\u3001\u30BF\u30B9\u30AF\u3084\u4E88\u5B9A\u306E\u65E5\u4ED8\u3092\u307E\u3068\u3081\u3066\u518D\u8ABF\u6574",
    sampleBannerTitle: "\u4F53\u9A13\u30B5\u30F3\u30D7\u30EB\u30E2\u30FC\u30C9",
    sampleBannerDesc: "\u30E1\u30E2\u30EA\u4E0A\u3067\u5B89\u5168\u306B\u8A66\u305B\u307E\u3059\u3002Vault\u5185\u306E\u30CE\u30FC\u30C8\u306F\u4E00\u5207\u5909\u66F4\u3055\u308C\u307E\u305B\u3093\u3002",
    sampleResetBtn: "\u30B5\u30F3\u30D7\u30EB\u3092\u521D\u671F\u5316",
    btnTrySample: "\u30B5\u30F3\u30D7\u30EB\u3092\u8A66\u3059",
    btnUndo: "\u5143\u306B\u623B\u3059",
    btnUndoTooltip: "\u3053\u306E\u30CE\u30FC\u30C8\u306E\u76F4\u524D\u306E\u65E5\u4ED8\u79FB\u52D5\u3092\u5143\u306B\u623B\u3059",
    btnClose: "\u9589\u3058\u308B",
    btnCancel: "\u30AD\u30E3\u30F3\u30BB\u30EB",
    btnApply: "\u65E5\u4ED8\u79FB\u52D5\u3092\u9069\u7528",
    btnApplySample: "\u30B5\u30F3\u30D7\u30EB\u306B\u9069\u7528\u3057\u3066\u78BA\u8A8D",
    btnReloadNote: "\u30CE\u30FC\u30C8\u3092\u518D\u8AAD\u8FBC",
    scopeSelection: (lines) => `\u9078\u629E\u7BC4\u56F2\uFF08${lines}\u884C\uFF09`,
    scopeSection: (heading) => heading ? `\u898B\u51FA\u3057\u914D\u4E0B: ${heading}` : "\u73FE\u5728\u306E\u30BB\u30AF\u30B7\u30E7\u30F3",
    scopeWholeNote: "\u30CE\u30FC\u30C8\u5168\u4F53",
    noActiveNoteTitle: "\u30A2\u30AF\u30C6\u30A3\u30D6\u306AMarkdown\u30CE\u30FC\u30C8\u304C\u3042\u308A\u307E\u305B\u3093",
    noActiveNoteDesc: "\u30BF\u30B9\u30AF\u3084\u65E5\u4ED8\u3092\u542B\u3080Markdown\u30CE\u30FC\u30C8\u3092\u958B\u304F\u304B\u3001\u4F53\u9A13\u30B5\u30F3\u30D7\u30EB\u3067\u52D5\u4F5C\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
    stepConfigure: "1. \u79FB\u52D5\u91CF\u3068\u30AA\u30D7\u30B7\u30E7\u30F3",
    modeShift: "\u76F8\u5BFE\u79FB\u52D5\uFF08\xB1\u65E5\u6570\u30FB\u9031\u30FB\u6708\uFF09",
    modeAnchor: "\u57FA\u6E96\u65E5\u306B\u5408\u308F\u305B\u3066\u518D\u914D\u7F6E",
    presetsLabel: "\u30AF\u30A4\u30C3\u30AF\u79FB\u52D5",
    presetMinus1m: "-1\u304B\u6708",
    presetMinus1w: "-1\u9031\u9593",
    presetMinus3d: "-3\u65E5",
    presetMinus1d: "-1\u65E5",
    presetPlus1d: "+1\u65E5",
    presetPlus3d: "+3\u65E5",
    presetPlus1w: "+1\u9031\u9593",
    presetPlus1m: "+1\u304B\u6708",
    customLabel: "\u4EFB\u610F\u6307\u5B9A",
    unitDays: "\u65E5",
    unitWeeks: "\u9031\u9593",
    unitMonths: "\u304B\u6708",
    anchorRefLabel: "\u57FA\u6E96\u306B\u3059\u308B\u65E5\u4ED8",
    anchorEarliest: (d) => d ? `\u6700\u3082\u65E9\u3044\u65E5\u4ED8\uFF08${d}\uFF09` : "\u6700\u3082\u65E9\u3044\u65E5\u4ED8",
    anchorLatest: (d) => d ? `\u6700\u3082\u9045\u3044\u65E5\u4ED8\uFF08${d}\uFF09` : "\u6700\u3082\u9045\u3044\u65E5\u4ED8",
    anchorTargetLabel: "\u79FB\u52D5\u5148\u306E\u57FA\u6E96\u65E5",
    btnToday: "\u4ECA\u65E5",
    btnTomorrow: "\u660E\u65E5",
    btnNextMonday: "\u6B21\u306E\u6708\u66DC",
    anchorDeltaInfo: (days) => days === 0 ? "\u57FA\u6E96\u65E5\u306F\u5909\u66F4\u306A\u3057\uFF080\u65E5\uFF09" : `\u76F8\u5BFE\u9593\u9694\u3092\u7DAD\u6301\u3057\u3066\u5168\u4F53\u3092 ${days > 0 ? `+${days}` : days}\u65E5 \u79FB\u52D5\u3057\u307E\u3059`,
    weekendLabel: "\u571F\u65E5\u306E\u6271\u3044",
    weekendInclude: "\u571F\u65E5\u3092\u542B\u3081\u308B",
    weekendRoll: "\u571F\u65E5\u3092\u9664\u5916\uFF08\u6708\u66DC\u30FB\u91D1\u66DC\u3078\u88DC\u6B63\uFF09",
    weekendBusiness: "\u55B6\u696D\u65E5\u306E\u307F\u3067\u8A08\u7B97\uFF08\u571F\u65E5\u30B9\u30AD\u30C3\u30D7\uFF09",
    optExcludeCompleted: "\u5B8C\u4E86\u6E08\u307F\u30BF\u30B9\u30AF\u3092\u9664\u5916",
    optPreserveIntervals: "\u76F8\u5BFE\u7684\u306A\u65E5\u4ED8\u9593\u9694\u3092\u7DAD\u6301",
    fieldFiltersLabel: "\u5BFE\u8C61\u306E\u65E5\u4ED8\u5F62\u5F0F",
    filterDue: "\u{1F4C5} \u671F\u9650",
    filterScheduled: "\u23F3 \u4E88\u5B9A",
    filterStart: "\u{1F6EB} \u958B\u59CB",
    filterPlain: "ISO\u65E5\u4ED8",
    filterWikilink: "[[\u65E5\u4ED8\u30EA\u30F3\u30AF]]",
    filterMeta: "\u2795/\u2705 \u4F5C\u6210\u30FB\u5B8C\u4E86\u65E5",
    filterFrontmatter: "\u30D5\u30ED\u30F3\u30C8\u30DE\u30BF\u30FC",
    stepPreview: "2. \u5909\u66F4\u524D\u5F8C\u306E\u30D7\u30EC\u30D3\u30E5\u30FC",
    btnSelectAll: "\u3059\u3079\u3066\u9078\u629E",
    btnDeselectAll: "\u3059\u3079\u3066\u89E3\u9664",
    showSkippedLabel: "\u9664\u5916\u9805\u76EE\u3092\u8868\u793A",
    statWillShift: (n) => `${n}\u4EF6\u306E\u65E5\u4ED8\u3092\u79FB\u52D5`,
    statCompletedSkipped: (n) => `\u5B8C\u4E86\u6E08\u307F ${n}\u4EF6\u3092\u9664\u5916`,
    statWeekendAdjusted: (n) => `\u571F\u65E5\u88DC\u6B63 ${n}\u4EF6`,
    statIntervalSpan: (days) => `\u671F\u9593\u5E45 ${days}\u65E5\u3092\u7DAD\u6301`,
    colApply: "\u9069\u7528",
    colLine: "\u884C",
    colTask: "\u30BF\u30B9\u30AF\u30FB\u5185\u5BB9",
    colField: "\u7A2E\u5225",
    colChange: "\u5909\u66F4\u524D \u2192 \u5909\u66F4\u5F8C",
    badgeCompleted: "\u5B8C\u4E86\u6E08\u307F\u30FB\u9664\u5916",
    badgeFiltered: "\u5BFE\u8C61\u5916\u30FB\u9664\u5916",
    badgeWeekendRolled: "\u5E73\u65E5\u88DC\u6B63",
    badgeNoChange: "\u5909\u66F4\u306A\u3057",
    noDatesFound: "\u3053\u306E\u7BC4\u56F2\u306B\u5BFE\u8C61\u3068\u306A\u308B\u65E5\u4ED8\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3002\u5BFE\u8C61\u7BC4\u56F2\u3084\u65E5\u4ED8\u5F62\u5F0F\u306E\u9078\u629E\u3092\u5909\u66F4\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
    footerSummary: (dates, lines) => dates > 0 ? `${lines}\u884C\u30FB${dates}\u4EF6\u306E\u65E5\u4ED8\u3092\u66F4\u65B0\u3057\u307E\u3059` : "\u9069\u7528\u3059\u308B\u65E5\u4ED8\u5909\u66F4\u304C\u3042\u308A\u307E\u305B\u3093",
    footerSkippedNote: (completed) => completed > 0 ? `\u5B8C\u4E86\u6E08\u307F\u30BF\u30B9\u30AF ${completed}\u4EF6\u306F\u4FDD\u8B77\u3055\u308C\u307E\u3059` : "",
    conflictBanner: "\u30D7\u30EC\u30D3\u30E5\u30FC\u4E2D\u306B\u30CE\u30FC\u30C8\u304C\u5916\u90E8\u3067\u5909\u66F4\u3055\u308C\u307E\u3057\u305F\u3002\u9069\u7528\u524D\u306B\u30CE\u30FC\u30C8\u3092\u518D\u8AAD\u8FBC\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
    noticeApplied: (dates, lines) => `${lines}\u884C\u30FB${dates}\u4EF6\u306E\u65E5\u4ED8\u3092\u79FB\u52D5\u3057\u307E\u3057\u305F\u3002`,
    noticeSampleApplied: (dates) => `\u30B5\u30F3\u30D7\u30EB\u4E0A\u306E ${dates}\u4EF6\u306E\u65E5\u4ED8\u3092\u79FB\u52D5\u3057\u307E\u3057\u305F\uFF08\u5B9F\u30CE\u30FC\u30C8\u672A\u5909\u66F4\uFF09\u3002`,
    noticeQuickNone: "\u9078\u629E\u7BC4\u56F2\u307E\u305F\u306F\u30CE\u30FC\u30C8\u5185\u306B\u79FB\u52D5\u5BFE\u8C61\u306E\u65E5\u4ED8\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3002",
    noticeNoChangesSelected: "\u9069\u7528\u3059\u308B\u65E5\u4ED8\u5909\u66F4\u30921\u4EF6\u4EE5\u4E0A\u9078\u629E\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
    noticeConflict: "\u30CE\u30FC\u30C8\u304C\u5916\u90E8\u3067\u5909\u66F4\u3055\u308C\u305F\u305F\u3081\u9069\u7528\u3092\u4E2D\u6B62\u3057\u307E\u3057\u305F\u3002\u6700\u65B0\u5185\u5BB9\u3092\u8AAD\u307F\u8FBC\u307F\u307E\u3057\u305F\u3002",
    noticeUndoOk: "\u76F4\u524D\u306E\u65E5\u4ED8\u79FB\u52D5\u3092\u5143\u306B\u623B\u3057\u307E\u3057\u305F\u3002",
    noticeUndoEmpty: "\u3053\u306E\u30CE\u30FC\u30C8\u306B\u5143\u306B\u623B\u305B\u308B\u65E5\u4ED8\u79FB\u52D5\u5C65\u6B74\u306F\u3042\u308A\u307E\u305B\u3093\u3002",
    noticeUndoConflict: "\u79FB\u52D5\u5F8C\u306B\u30CE\u30FC\u30C8\u304C\u7DE8\u96C6\u3055\u308C\u305F\u305F\u3081\u3001\u5B89\u5168\u306E\u305F\u3081\u5143\u306B\u623B\u305B\u307E\u305B\u3093\u3067\u3057\u305F\u3002",
    settingsGeneralHeading: "\u4E00\u822C",
    settingsLanguageName: "\u8868\u793A\u8A00\u8A9E",
    settingsLanguageDesc: "UI\u306E\u8868\u793A\u8A00\u8A9E\u3092\u9078\u629E\u3057\u307E\u3059\uFF08\u521D\u671F\u8A2D\u5B9A\u3067\u306F\u30A2\u30D7\u30EA\u306E\u8A00\u8A9E\u306B\u8FFD\u5F93\u3057\u307E\u3059\uFF09\u3002",
    settingsLanguageAuto: "\u81EA\u52D5\uFF08\u30A2\u30D7\u30EA\u8A00\u8A9E\u306B\u8FFD\u5F93\uFF09",
    settingsDefaultsHeading: "\u65E2\u5B9A\u306E\u79FB\u52D5\u8A2D\u5B9A",
    settingsDefaultAmountName: "\u521D\u671F\u306E\u79FB\u52D5\u65E5\u6570",
    settingsDefaultAmountDesc: "Date Shift\u30E2\u30FC\u30C0\u30EB\u3092\u958B\u3044\u305F\u3068\u304D\u306E\u521D\u671F\u65E5\u6570\u30AA\u30D5\u30BB\u30C3\u30C8\u3067\u3059\u3002",
    settingsWeekendModeName: "\u65E2\u5B9A\u306E\u571F\u65E5\u306E\u6271\u3044",
    settingsWeekendModeDesc: "\u571F\u65E5\u3092\u542B\u3081\u308B\u304B\u3001\u6708\u66DC\u30FB\u91D1\u66DC\u3078\u88DC\u6B63\u3059\u308B\u304B\u3001\u55B6\u696D\u65E5\u306E\u307F\u3067\u79FB\u52D5\u3059\u308B\u304B\u3092\u9078\u3073\u307E\u3059\u3002",
    settingsExcludeCompletedName: "\u5B8C\u4E86\u6E08\u307F\u30BF\u30B9\u30AF\u3092\u65E2\u5B9A\u3067\u9664\u5916",
    settingsExcludeCompletedDesc: "\u5B8C\u4E86\u30C1\u30A7\u30C3\u30AF\uFF08- [x]\uFF09\u306E\u4ED8\u3044\u305F\u30BF\u30B9\u30AF\u306E\u65E5\u4ED8\u3092\u81EA\u52D5\u3067\u4FDD\u8B77\u3057\u307E\u3059\u3002",
    settingsPreserveIntervalsName: "\u76F8\u5BFE\u7684\u306A\u65E5\u4ED8\u9593\u9694\u3092\u65E2\u5B9A\u3067\u7DAD\u6301",
    settingsPreserveIntervalsDesc: "\u6708\u5358\u4F4D\u306E\u79FB\u52D5\u3084\u57FA\u6E96\u65E5\u518D\u914D\u7F6E\u3067\u30BF\u30B9\u30AF\u540C\u58EB\u306E\u65E5\u6570\u9593\u9694\u3092\u5D29\u3055\u305A\u7DAD\u6301\u3057\u307E\u3059\u3002",
    settingsIncludeWikilinksName: "[[YYYY-MM-DD]] \u65E5\u4ED8\u30EA\u30F3\u30AF\u3092\u65E2\u5B9A\u3067\u5BFE\u8C61\u306B\u542B\u3081\u308B",
    settingsIncludeWikilinksDesc: "WikiLink\u5185\u306EISO\u65E5\u4ED8\uFF08\u4F8B: [[2026-12-18]]\uFF09\u3082\u65E2\u5B9A\u3067\u79FB\u52D5\u5BFE\u8C61\u306B\u3057\u307E\u3059\u3002"
  },
  zh: {
    pluginName: "Date Shift",
    cmdOpenModal: "\u6279\u91CF\u79FB\u52A8\u9009\u4E2D\u5185\u5BB9\u6216\u7B14\u8BB0\u4E2D\u7684\u65E5\u671F",
    cmdQuickPlus1d: "\u5FEB\u901F\u5C06\u65E5\u671F\u987A\u5EF6 +1 \u5929",
    cmdQuickPlus7d: "\u5FEB\u901F\u5C06\u65E5\u671F\u987A\u5EF6 +7 \u5929\uFF081 \u5468\uFF09",
    cmdOpenAnchor: "\u6309\u57FA\u51C6\u65E5\u671F\u91CD\u65B0\u6392\u5217\u6240\u6709\u65E5\u671F",
    cmdUndoLast: "\u64A4\u9500\u4E0A\u4E00\u6B21\u65E5\u671F\u79FB\u52A8",
    cmdTrySample: "\u8BD5\u7528\u4EA4\u4E92\u793A\u4F8B",
    ribbonTooltip: "Date Shift: \u6279\u91CF\u79FB\u52A8\u4EFB\u52A1\u548C\u65E5\u7A0B\u65E5\u671F",
    contextMenuShift: "Date Shift: \u6279\u91CF\u79FB\u52A8\u65E5\u671F...",
    modalSubtitle: "\u5728\u4FDD\u6301\u4EFB\u52A1\u76F8\u5BF9\u95F4\u9694\u7684\u524D\u63D0\u4E0B\u6279\u91CF\u8C03\u6574\u65E5\u671F",
    sampleBannerTitle: "\u4EA4\u4E92\u793A\u4F8B\u6A21\u5F0F",
    sampleBannerDesc: "\u4EC5\u5728\u5185\u5B58\u4E2D\u5B89\u5168\u6F14\u793A\uFF0C\u4E0D\u4F1A\u4FEE\u6539\u4ED3\u5E93\u4E2D\u7684\u4EFB\u4F55\u7B14\u8BB0\u3002",
    sampleResetBtn: "\u91CD\u7F6E\u793A\u4F8B",
    btnTrySample: "\u8BD5\u7528\u793A\u4F8B",
    btnUndo: "\u64A4\u9500",
    btnUndoTooltip: "\u64A4\u9500\u6B64\u7B14\u8BB0\u4E2D\u7684\u4E0A\u4E00\u6B21\u65E5\u671F\u79FB\u52A8",
    btnClose: "\u5173\u95ED",
    btnCancel: "\u53D6\u6D88",
    btnApply: "\u5E94\u7528\u65E5\u671F\u79FB\u52A8",
    btnApplySample: "\u9884\u89C8\u5E94\u7528\u540E\u7684\u793A\u4F8B",
    btnReloadNote: "\u91CD\u65B0\u52A0\u8F7D\u7B14\u8BB0",
    scopeSelection: (lines) => `\u9009\u4E2D\u5185\u5BB9\uFF08${lines} \u884C\uFF09`,
    scopeSection: (heading) => heading ? `\u5F53\u524D\u5C0F\u8282: ${heading}` : "\u5F53\u524D\u5C0F\u8282",
    scopeWholeNote: "\u6574\u7BC7\u7B14\u8BB0",
    noActiveNoteTitle: "\u6CA1\u6709\u6253\u5F00\u7684 Markdown \u7B14\u8BB0",
    noActiveNoteDesc: "\u8BF7\u5148\u6253\u5F00\u5305\u542B\u4EFB\u52A1\u6216\u65E5\u671F\u7684 Markdown \u7B14\u8BB0\uFF0C\u6216\u8BD5\u7528\u4EA4\u4E92\u793A\u4F8B\u3002",
    stepConfigure: "1. \u79FB\u52A8\u5E45\u5EA6\u4E0E\u9009\u9879",
    modeShift: "\u76F8\u5BF9\u79FB\u52A8",
    modeAnchor: "\u6309\u57FA\u51C6\u65E5\u671F\u91CD\u6392",
    presetsLabel: "\u5FEB\u6377\u9884\u8BBE",
    presetMinus1m: "-1 \u6708",
    presetMinus1w: "-1 \u5468",
    presetMinus3d: "-3 \u5929",
    presetMinus1d: "-1 \u5929",
    presetPlus1d: "+1 \u5929",
    presetPlus3d: "+3 \u5929",
    presetPlus1w: "+1 \u5468",
    presetPlus1m: "+1 \u6708",
    customLabel: "\u81EA\u5B9A\u4E49",
    unitDays: "\u5929",
    unitWeeks: "\u5468",
    unitMonths: "\u4E2A\u6708",
    anchorRefLabel: "\u57FA\u51C6\u65E5\u671F\u6765\u6E90",
    anchorEarliest: (d) => d ? `\u6700\u65E9\u65E5\u671F\uFF08${d}\uFF09` : "\u6700\u65E9\u65E5\u671F",
    anchorLatest: (d) => d ? `\u6700\u665A\u65E5\u671F\uFF08${d}\uFF09` : "\u6700\u665A\u65E5\u671F",
    anchorTargetLabel: "\u76EE\u6807\u57FA\u51C6\u65E5",
    btnToday: "\u4ECA\u5929",
    btnTomorrow: "\u660E\u5929",
    btnNextMonday: "\u4E0B\u5468\u4E00",
    anchorDeltaInfo: (days) => days === 0 ? "\u57FA\u51C6\u65E5\u672A\u53D8\u5316\uFF080 \u5929\uFF09" : `\u4FDD\u6301\u76F8\u5BF9\u95F4\u9694\uFF0C\u6574\u4F53\u79FB\u52A8 ${days > 0 ? `+${days}` : days} \u5929`,
    weekendLabel: "\u5468\u672B\u5904\u7406",
    weekendInclude: "\u5305\u542B\u5468\u672B",
    weekendRoll: "\u6392\u9664\u5468\u672B\uFF08\u987A\u5EF6\u81F3\u5468\u4E00/\u5468\u4E94\uFF09",
    weekendBusiness: "\u4EC5\u6309\u5DE5\u4F5C\u65E5\u8BA1\u7B97\uFF08\u8DF3\u8FC7\u5468\u516D\u65E5\uFF09",
    optExcludeCompleted: "\u6392\u9664\u5DF2\u5B8C\u6210\u4EFB\u52A1",
    optPreserveIntervals: "\u4FDD\u6301\u76F8\u5BF9\u65E5\u671F\u95F4\u9694",
    fieldFiltersLabel: "\u76EE\u6807\u65E5\u671F\u683C\u5F0F",
    filterDue: "\u{1F4C5} \u622A\u6B62",
    filterScheduled: "\u23F3 \u8BA1\u5212",
    filterStart: "\u{1F6EB} \u5F00\u59CB",
    filterPlain: "ISO \u65E5\u671F",
    filterWikilink: "[[\u65E5\u671F\u94FE\u63A5]]",
    filterMeta: "\u2795/\u2705 \u521B\u5EFA/\u5B8C\u6210",
    filterFrontmatter: "Frontmatter",
    stepPreview: "2. \u53D8\u66F4\u524D\u540E\u9884\u89C8",
    btnSelectAll: "\u5168\u9009",
    btnDeselectAll: "\u5168\u90E8\u53D6\u6D88",
    showSkippedLabel: "\u663E\u793A\u5DF2\u8DF3\u8FC7\u9879",
    statWillShift: (n) => `\u5C06\u79FB\u52A8 ${n} \u4E2A\u65E5\u671F`,
    statCompletedSkipped: (n) => `\u5DF2\u8DF3\u8FC7 ${n} \u4E2A\u5DF2\u5B8C\u6210\u9879`,
    statWeekendAdjusted: (n) => `\u5468\u672B\u987A\u5EF6 ${n} \u9879`,
    statIntervalSpan: (days) => `\u4FDD\u6301 ${days} \u5929\u8DE8\u5EA6`,
    colApply: "\u5E94\u7528",
    colLine: "\u884C",
    colTask: "\u4EFB\u52A1 / \u5185\u5BB9",
    colField: "\u7C7B\u578B",
    colChange: "\u53D8\u66F4\u524D \u2192 \u53D8\u66F4\u540E",
    badgeCompleted: "\u5DF2\u5B8C\u6210 \xB7 \u8DF3\u8FC7",
    badgeFiltered: "\u5DF2\u8FC7\u6EE4 \xB7 \u8DF3\u8FC7",
    badgeWeekendRolled: "\u5DE5\u4F5C\u65E5",
    badgeNoChange: "\u65E0\u53D8\u5316",
    noDatesFound: "\u5F53\u524D\u8303\u56F4\u5185\u672A\u627E\u5230\u5339\u914D\u7684\u65E5\u671F\uFF0C\u8BF7\u5207\u6362\u8303\u56F4\u6216\u52FE\u9009\u66F4\u591A\u65E5\u671F\u683C\u5F0F\u3002",
    footerSummary: (dates, lines) => dates > 0 ? `\u5C06\u66F4\u65B0 ${lines} \u884C\u4E2D\u7684 ${dates} \u4E2A\u65E5\u671F` : "\u672A\u9009\u62E9\u4EFB\u4F55\u65E5\u671F\u66F4\u6539",
    footerSkippedNote: (completed) => completed > 0 ? `\u5DF2\u4FDD\u62A4 ${completed} \u4E2A\u5DF2\u5B8C\u6210\u4EFB\u52A1` : "",
    conflictBanner: "\u9884\u89C8\u671F\u95F4\u7B14\u8BB0\u5728\u5916\u90E8\u88AB\u4FEE\u6539\uFF0C\u8BF7\u91CD\u65B0\u52A0\u8F7D\u540E\u518D\u5E94\u7528\u3002",
    noticeApplied: (dates, lines) => `\u5DF2\u79FB\u52A8 ${lines} \u884C\u4E2D\u7684 ${dates} \u4E2A\u65E5\u671F\u3002`,
    noticeSampleApplied: (dates) => `\u5DF2\u5728\u5185\u5B58\u4E2D\u66F4\u65B0\u793A\u4F8B\u4E2D\u7684 ${dates} \u4E2A\u65E5\u671F\uFF08\u672A\u4FEE\u6539\u7B14\u8BB0\uFF09\u3002`,
    noticeQuickNone: "\u5F53\u524D\u9009\u4E2D\u5185\u5BB9\u6216\u7B14\u8BB0\u4E2D\u6CA1\u6709\u53EF\u79FB\u52A8\u7684\u65E5\u671F\u3002",
    noticeNoChangesSelected: "\u8BF7\u81F3\u5C11\u9009\u62E9\u4E00\u9879\u65E5\u671F\u66F4\u6539\u3002",
    noticeConflict: "\u7B14\u8BB0\u5DF2\u5728\u5916\u90E8\u66F4\u6539\uFF0C\u5DF2\u53D6\u6D88\u5199\u5165\u5E76\u91CD\u65B0\u52A0\u8F7D\u6700\u65B0\u5185\u5BB9\u3002",
    noticeUndoOk: "\u5DF2\u64A4\u9500\u4E0A\u4E00\u6B21\u65E5\u671F\u79FB\u52A8\u3002",
    noticeUndoEmpty: "\u6B64\u7B14\u8BB0\u6CA1\u6709\u53EF\u64A4\u9500\u7684\u65E5\u671F\u79FB\u52A8\u8BB0\u5F55\u3002",
    noticeUndoConflict: "\u79FB\u52A8\u540E\u7B14\u8BB0\u5DF2\u88AB\u4FEE\u6539\uFF0C\u4E3A\u5B89\u5168\u8D77\u89C1\u65E0\u6CD5\u64A4\u9500\u3002",
    settingsGeneralHeading: "\u5E38\u89C4",
    settingsLanguageName: "\u754C\u9762\u8BED\u8A00",
    settingsLanguageDesc: "\u9009\u62E9\u663E\u793A\u8BED\u8A00\u6216\u81EA\u52A8\u8DDF\u968F\u5E94\u7528\u8BED\u8A00\u3002",
    settingsLanguageAuto: "\u81EA\u52A8\uFF08\u8DDF\u968F\u5E94\u7528\u8BED\u8A00\uFF09",
    settingsDefaultsHeading: "\u9ED8\u8BA4\u79FB\u52A8\u8BBE\u7F6E",
    settingsDefaultAmountName: "\u9ED8\u8BA4\u79FB\u52A8\u5929\u6570",
    settingsDefaultAmountDesc: "\u6253\u5F00 Date Shift \u7A97\u53E3\u65F6\u7684\u521D\u59CB\u5929\u6570\u504F\u79FB\u91CF\u3002",
    settingsWeekendModeName: "\u9ED8\u8BA4\u5468\u672B\u5904\u7406\u65B9\u5F0F",
    settingsWeekendModeDesc: "\u9009\u62E9\u5305\u542B\u5468\u672B\u3001\u5C06\u5468\u672B\u8C03\u6574\u81F3\u5DE5\u4F5C\u65E5\u6216\u4EC5\u6309\u5DE5\u4F5C\u65E5\u8BA1\u7B97\u3002",
    settingsExcludeCompletedName: "\u9ED8\u8BA4\u6392\u9664\u5DF2\u5B8C\u6210\u4EFB\u52A1",
    settingsExcludeCompletedDesc: "\u9ED8\u8BA4\u4FDD\u6301\u5DF2\u52FE\u9009\u4EFB\u52A1\uFF08- [x]\uFF09\u4E2D\u7684\u65E5\u671F\u4E0D\u53D8\u3002",
    settingsPreserveIntervalsName: "\u9ED8\u8BA4\u4FDD\u6301\u76F8\u5BF9\u65E5\u671F\u95F4\u9694",
    settingsPreserveIntervalsDesc: "\u6309\u6708\u79FB\u52A8\u6216\u57FA\u51C6\u65E5\u91CD\u6392\u65F6\u4FDD\u6301\u5404\u4EFB\u52A1\u4E4B\u95F4\u7684\u76F8\u5BF9\u5929\u6570\u95F4\u9694\u3002",
    settingsIncludeWikilinksName: "\u9ED8\u8BA4\u5305\u542B [[YYYY-MM-DD]] \u65E5\u671F\u94FE\u63A5",
    settingsIncludeWikilinksDesc: "\u540C\u65F6\u79FB\u52A8\u53CC\u94FE\u4E2D\u7684 ISO \u65E5\u671F\uFF08\u5982 [[2026-12-18]]\uFF09\u3002"
  },
  de: {
    pluginName: "Date Shift",
    cmdOpenModal: "Daten in Auswahl oder Notiz verschieben",
    cmdQuickPlus1d: "Schnell um +1 Tag verschieben",
    cmdQuickPlus7d: "Schnell um +7 Tage (1 Woche) verschieben",
    cmdOpenAnchor: "Daten an Ankerdatum neu ausrichten",
    cmdUndoLast: "Letzte Datumsverschiebung r\xFCckg\xE4ngig machen",
    cmdTrySample: "Interaktives Beispiel testen",
    ribbonTooltip: "Date Shift: Aufgaben- und Termindaten gesammelt verschieben",
    contextMenuShift: "Date Shift: Daten verschieben...",
    modalSubtitle: "Aufgaben und Zeitpl\xE4ne gesammelt verschieben und Abst\xE4nde bewahren",
    sampleBannerTitle: "Interaktiver Beispielmodus",
    sampleBannerDesc: "Sicher im Speicher testen. Keine Notiz im Vault wird ver\xE4ndert.",
    sampleResetBtn: "Beispiel zur\xFCcksetzen",
    btnTrySample: "Beispiel testen",
    btnUndo: "R\xFCckg\xE4ngig",
    btnUndoTooltip: "Letzte Datumsverschiebung in dieser Notiz r\xFCckg\xE4ngig machen",
    btnClose: "Schlie\xDFen",
    btnCancel: "Abbrechen",
    btnApply: "Verschiebung anwenden",
    btnApplySample: "Beispielvorschau aktualisieren",
    btnReloadNote: "Notiz neu laden",
    scopeSelection: (lines) => `Auswahl (${lines} ${lines === 1 ? "Zeile" : "Zeilen"})`,
    scopeSection: (heading) => heading ? `Abschnitt: ${heading}` : "Aktueller Abschnitt",
    scopeWholeNote: "Gesamte Notiz",
    noActiveNoteTitle: "Keine aktive Markdown-Notiz",
    noActiveNoteDesc: "\xD6ffne eine Markdown-Notiz mit Aufgaben oder Daten, oder teste das Beispiel.",
    stepConfigure: "1. Verschiebung & Optionen",
    modeShift: "Relative Verschiebung",
    modeAnchor: "An Ankerdatum ausrichten",
    presetsLabel: "Schnellwahl",
    presetMinus1m: "-1 Mon",
    presetMinus1w: "-1 Wo",
    presetMinus3d: "-3 T",
    presetMinus1d: "-1 T",
    presetPlus1d: "+1 T",
    presetPlus3d: "+3 T",
    presetPlus1w: "+1 Wo",
    presetPlus1m: "+1 Mon",
    customLabel: "Benutzerdef.",
    unitDays: "Tage",
    unitWeeks: "Wochen",
    unitMonths: "Monate",
    anchorRefLabel: "Ankerbezug",
    anchorEarliest: (d) => d ? `Fr\xFChestes Datum (${d})` : "Fr\xFChestes Datum",
    anchorLatest: (d) => d ? `Sp\xE4testes Datum (${d})` : "Sp\xE4testes Datum",
    anchorTargetLabel: "Anker verschieben auf",
    btnToday: "Heute",
    btnTomorrow: "Morgen",
    btnNextMonday: "N\xE4chster Mo",
    anchorDeltaInfo: (days) => days === 0 ? "Anker unver\xE4ndert (0 Tage)" : `Verschiebt alle Daten um ${days > 0 ? `+${days}` : days} ${Math.abs(days) === 1 ? "Tag" : "Tage"} (Abst\xE4nde bleiben erhalten)`,
    weekendLabel: "Wochenenden",
    weekendInclude: "Wochenenden einschlie\xDFen",
    weekendRoll: "Wochenenden meiden (auf Mo/Fr legen)",
    weekendBusiness: "Nur Werktage z\xE4hlen (Sa/So \xFCberspringen)",
    optExcludeCompleted: "Erledigte Aufgaben ausschlie\xDFen",
    optPreserveIntervals: "Relative Abst\xE4nde bewahren",
    fieldFiltersLabel: "Ziel-Datumsformate",
    filterDue: "\u{1F4C5} F\xE4llig",
    filterScheduled: "\u23F3 Geplant",
    filterStart: "\u{1F6EB} Start",
    filterPlain: "ISO-Daten",
    filterWikilink: "[[Tageslinks]]",
    filterMeta: "\u2795/\u2705 Meta",
    filterFrontmatter: "Frontmatter",
    stepPreview: "2. Vorher-/Nachher-Vorschau",
    btnSelectAll: "Alle w\xE4hlen",
    btnDeselectAll: "Alle abw\xE4hlen",
    showSkippedLabel: "\xDCbersprungene zeigen",
    statWillShift: (n) => `${n} ${n === 1 ? "Datum wird" : "Daten werden"} verschoben`,
    statCompletedSkipped: (n) => `${n} erledigt \xFCbersprungen`,
    statWeekendAdjusted: (n) => `${n} auf Werktag gelegt`,
    statIntervalSpan: (days) => `Spanne: ${days} T bewahrt`,
    colApply: "Anwenden",
    colLine: "Zeile",
    colTask: "Aufgabe / Inhalt",
    colField: "Typ",
    colChange: "Vorher \u2192 Nachher",
    badgeCompleted: "Erledigt \xB7 \xFCbersprungen",
    badgeFiltered: "Gefiltert \xB7 \xFCbersprungen",
    badgeWeekendRolled: "Werktag",
    badgeNoChange: "Unver\xE4ndert",
    noDatesFound: "Keine passenden Daten in diesem Bereich gefunden.",
    footerSummary: (dates, lines) => dates > 0 ? `Aktualisiert ${dates} ${dates === 1 ? "Datum" : "Daten"} in ${lines} ${lines === 1 ? "Zeile" : "Zeilen"}` : "Keine Datums\xE4nderungen ausgew\xE4hlt",
    footerSkippedNote: (completed) => completed > 0 ? `${completed} erledigte ${completed === 1 ? "Aufgabe" : "Aufgaben"} gesch\xFCtzt` : "",
    conflictBanner: "Diese Notiz wurde extern ge\xE4ndert. Lade sie vor dem Anwenden neu.",
    noticeApplied: (dates, lines) => `${dates} ${dates === 1 ? "Datum" : "Daten"} in ${lines} ${lines === 1 ? "Zeile" : "Zeilen"} verschoben.`,
    noticeSampleApplied: (dates) => `Beispiel im Speicher aktualisiert: ${dates} ${dates === 1 ? "Datum" : "Daten"} verschoben.`,
    noticeQuickNone: "Keine verschiebbaren Daten in Auswahl oder Notiz gefunden.",
    noticeNoChangesSelected: "W\xE4hle mindestens eine Datums\xE4nderung aus.",
    noticeConflict: "Abgebrochen: Die Notiz wurde extern ge\xE4ndert. Aktueller Stand geladen.",
    noticeUndoOk: "Letzte Datumsverschiebung r\xFCckg\xE4ngig gemacht.",
    noticeUndoEmpty: "Kein Verlauf zum R\xFCckg\xE4ngigmachen f\xFCr diese Notiz vorhanden.",
    noticeUndoConflict: "R\xFCckg\xE4ngig nicht m\xF6glich: Die Notiz wurde danach bearbeitet.",
    settingsGeneralHeading: "Allgemein",
    settingsLanguageName: "Sprache der Oberfl\xE4che",
    settingsLanguageDesc: "W\xE4hle eine Anzeigesprache oder folge automatisch der App-Sprache.",
    settingsLanguageAuto: "Automatisch (App-Sprache)",
    settingsDefaultsHeading: "Standardverhalten",
    settingsDefaultAmountName: "Standard-Tagesverschiebung",
    settingsDefaultAmountDesc: "Anf\xE4nglicher Tagesversatz beim \xD6ffnen von Date Shift.",
    settingsWeekendModeName: "Standard-Wochenendbehandlung",
    settingsWeekendModeDesc: "W\xE4hle zwischen Einschlie\xDFen, Ausweichen auf Mo/Fr oder reinen Werktagen.",
    settingsExcludeCompletedName: "Erledigte Aufgaben standardm\xE4\xDFig ausschlie\xDFen",
    settingsExcludeCompletedDesc: "Daten in abgehakten Aufgaben (- [x]) standardm\xE4\xDFig nicht ver\xE4ndern.",
    settingsPreserveIntervalsName: "Relative Abst\xE4nde standardm\xE4\xDFig bewahren",
    settingsPreserveIntervalsDesc: "Tagesabst\xE4nde bei Monatsverschiebung und Anker-Neuausrichtung beibehalten.",
    settingsIncludeWikilinksName: "[[YYYY-MM-DD]]-Links standardm\xE4\xDFig einbeziehen",
    settingsIncludeWikilinksDesc: "ISO-Daten in WikiLinks wie [[2026-12-18]] ebenfalls verschieben."
  },
  ru: {
    pluginName: "Date Shift",
    cmdOpenModal: "\u0421\u0434\u0432\u0438\u043D\u0443\u0442\u044C \u0434\u0430\u0442\u044B \u0432 \u0432\u044B\u0434\u0435\u043B\u0435\u043D\u0438\u0438 \u0438\u043B\u0438 \u0437\u0430\u043C\u0435\u0442\u043A\u0435",
    cmdQuickPlus1d: "\u0411\u044B\u0441\u0442\u0440\u044B\u0439 \u0441\u0434\u0432\u0438\u0433 \u043D\u0430 +1 \u0434\u0435\u043D\u044C",
    cmdQuickPlus7d: "\u0411\u044B\u0441\u0442\u0440\u044B\u0439 \u0441\u0434\u0432\u0438\u0433 \u043D\u0430 +7 \u0434\u043D\u0435\u0439 (1 \u043D\u0435\u0434\u0435\u043B\u044F)",
    cmdOpenAnchor: "\u041F\u0435\u0440\u0435\u0441\u0442\u0440\u043E\u0438\u0442\u044C \u0434\u0430\u0442\u044B \u043E\u0442 \u043E\u043F\u043E\u0440\u043D\u043E\u0439 \u0434\u0430\u0442\u044B",
    cmdUndoLast: "\u041E\u0442\u043C\u0435\u043D\u0438\u0442\u044C \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0439 \u0441\u0434\u0432\u0438\u0433 \u0434\u0430\u0442",
    cmdTrySample: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0438\u043D\u0442\u0435\u0440\u0430\u043A\u0442\u0438\u0432\u043D\u044B\u0439 \u043F\u0440\u0438\u043C\u0435\u0440",
    ribbonTooltip: "Date Shift: \u041C\u0430\u0441\u0441\u043E\u0432\u044B\u0439 \u0441\u0434\u0432\u0438\u0433 \u0434\u0430\u0442 \u0437\u0430\u0434\u0430\u0447 \u0438 \u043F\u043B\u0430\u043D\u043E\u0432",
    contextMenuShift: "Date Shift: \u0421\u0434\u0432\u0438\u043D\u0443\u0442\u044C \u0434\u0430\u0442\u044B...",
    modalSubtitle: "\u041F\u0435\u0440\u0435\u043D\u043E\u0441 \u0437\u0430\u0434\u0430\u0447 \u0438 \u0440\u0430\u0441\u043F\u0438\u0441\u0430\u043D\u0438\u0439 \u0441 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u0435\u043C \u043E\u0442\u043D\u043E\u0441\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0445 \u0438\u043D\u0442\u0435\u0440\u0432\u0430\u043B\u043E\u0432",
    sampleBannerTitle: "\u0418\u043D\u0442\u0435\u0440\u0430\u043A\u0442\u0438\u0432\u043D\u044B\u0439 \u043F\u0440\u0438\u043C\u0435\u0440",
    sampleBannerDesc: "\u0411\u0435\u0437\u043E\u043F\u0430\u0441\u043D\u0430\u044F \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u0432 \u043F\u0430\u043C\u044F\u0442\u0438. \u0417\u0430\u043C\u0435\u0442\u043A\u0438 \u0432 \u0445\u0440\u0430\u043D\u0438\u043B\u0438\u0449\u0435 \u043D\u0435 \u0438\u0437\u043C\u0435\u043D\u044F\u044E\u0442\u0441\u044F.",
    sampleResetBtn: "\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u043F\u0440\u0438\u043C\u0435\u0440",
    btnTrySample: "\u041F\u0440\u0438\u043C\u0435\u0440",
    btnUndo: "\u041E\u0442\u043C\u0435\u043D\u0438\u0442\u044C",
    btnUndoTooltip: "\u041E\u0442\u043C\u0435\u043D\u0438\u0442\u044C \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0439 \u0441\u0434\u0432\u0438\u0433 \u0434\u0430\u0442 \u0432 \u044D\u0442\u043E\u0439 \u0437\u0430\u043C\u0435\u0442\u043A\u0435",
    btnClose: "\u0417\u0430\u043A\u0440\u044B\u0442\u044C",
    btnCancel: "\u041E\u0442\u043C\u0435\u043D\u0430",
    btnApply: "\u041F\u0440\u0438\u043C\u0435\u043D\u0438\u0442\u044C \u0441\u0434\u0432\u0438\u0433",
    btnApplySample: "\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C \u043F\u0440\u0438\u043C\u0435\u0440",
    btnReloadNote: "\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C \u0437\u0430\u043C\u0435\u0442\u043A\u0443",
    scopeSelection: (lines) => `\u0412\u044B\u0434\u0435\u043B\u0435\u043D\u0438\u0435 (${lines} \u0441\u0442\u0440\u043E\u043A)`,
    scopeSection: (heading) => heading ? `\u0420\u0430\u0437\u0434\u0435\u043B: ${heading}` : "\u0422\u0435\u043A\u0443\u0449\u0438\u0439 \u0440\u0430\u0437\u0434\u0435\u043B",
    scopeWholeNote: "\u0412\u0441\u044F \u0437\u0430\u043C\u0435\u0442\u043A\u0430",
    noActiveNoteTitle: "\u041D\u0435\u0442 \u043E\u0442\u043A\u0440\u044B\u0442\u043E\u0439 Markdown-\u0437\u0430\u043C\u0435\u0442\u043A\u0438",
    noActiveNoteDesc: "\u041E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u0437\u0430\u043C\u0435\u0442\u043A\u0443 \u0441 \u0437\u0430\u0434\u0430\u0447\u0430\u043C\u0438 \u0438\u043B\u0438 \u0434\u0430\u0442\u0430\u043C\u0438 \u043B\u0438\u0431\u043E \u043F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u0438\u043D\u0442\u0435\u0440\u0430\u043A\u0442\u0438\u0432\u043D\u044B\u0439 \u043F\u0440\u0438\u043C\u0435\u0440.",
    stepConfigure: "1. \u0421\u0434\u0432\u0438\u0433 \u0438 \u043F\u0430\u0440\u0430\u043C\u0435\u0442\u0440\u044B",
    modeShift: "\u041E\u0442\u043D\u043E\u0441\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0439 \u0441\u0434\u0432\u0438\u0433",
    modeAnchor: "\u041E\u0442 \u043E\u043F\u043E\u0440\u043D\u043E\u0439 \u0434\u0430\u0442\u044B",
    presetsLabel: "\u0411\u044B\u0441\u0442\u0440\u044B\u0439 \u0432\u044B\u0431\u043E\u0440",
    presetMinus1m: "-1 \u043C\u0435\u0441",
    presetMinus1w: "-1 \u043D\u0435\u0434",
    presetMinus3d: "-3 \u0434\u043D",
    presetMinus1d: "-1 \u0434\u043D",
    presetPlus1d: "+1 \u0434\u043D",
    presetPlus3d: "+3 \u0434\u043D",
    presetPlus1w: "+1 \u043D\u0435\u0434",
    presetPlus1m: "+1 \u043C\u0435\u0441",
    customLabel: "\u0421\u0432\u043E\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435",
    unitDays: "\u0434\u043D.",
    unitWeeks: "\u043D\u0435\u0434.",
    unitMonths: "\u043C\u0435\u0441.",
    anchorRefLabel: "\u041E\u043F\u043E\u0440\u043D\u0430\u044F \u0434\u0430\u0442\u0430",
    anchorEarliest: (d) => d ? `\u0421\u0430\u043C\u0430\u044F \u0440\u0430\u043D\u043D\u044F\u044F (${d})` : "\u0421\u0430\u043C\u0430\u044F \u0440\u0430\u043D\u043D\u044F\u044F",
    anchorLatest: (d) => d ? `\u0421\u0430\u043C\u0430\u044F \u043F\u043E\u0437\u0434\u043D\u044F\u044F (${d})` : "\u0421\u0430\u043C\u0430\u044F \u043F\u043E\u0437\u0434\u043D\u044F\u044F",
    anchorTargetLabel: "\u041F\u0435\u0440\u0435\u043D\u0435\u0441\u0442\u0438 \u043D\u0430",
    btnToday: "\u0421\u0435\u0433\u043E\u0434\u043D\u044F",
    btnTomorrow: "\u0417\u0430\u0432\u0442\u0440\u0430",
    btnNextMonday: "\u0421\u043B\u0435\u0434. \u043F\u043D",
    anchorDeltaInfo: (days) => days === 0 ? "\u041E\u043F\u043E\u0440\u043D\u0430\u044F \u0434\u0430\u0442\u0430 \u0431\u0435\u0437 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0439 (0 \u0434\u043D.)" : `\u0421\u0434\u0432\u0438\u0433 \u0432\u0441\u0435\u0445 \u0434\u0430\u0442 \u043D\u0430 ${days > 0 ? `+${days}` : days} \u0434\u043D. (\u0438\u043D\u0442\u0435\u0440\u0432\u0430\u043B\u044B \u0441\u043E\u0445\u0440\u0430\u043D\u044F\u044E\u0442\u0441\u044F)`,
    weekendLabel: "\u0412\u044B\u0445\u043E\u0434\u043D\u044B\u0435",
    weekendInclude: "\u0412\u043A\u043B\u044E\u0447\u0430\u0442\u044C \u0432\u044B\u0445\u043E\u0434\u043D\u044B\u0435",
    weekendRoll: "\u0418\u0441\u043A\u043B\u044E\u0447\u0430\u0442\u044C \u0432\u044B\u0445\u043E\u0434\u043D\u044B\u0435 (\u043D\u0430 \u043F\u043D/\u043F\u0442)",
    weekendBusiness: "\u0422\u043E\u043B\u044C\u043A\u043E \u0440\u0430\u0431\u043E\u0447\u0438\u0435 \u0434\u043D\u0438 (\u0431\u0435\u0437 \u0441\u0431/\u0432\u0441)",
    optExcludeCompleted: "\u0418\u0441\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u043D\u044B\u0435 \u0437\u0430\u0434\u0430\u0447\u0438",
    optPreserveIntervals: "\u0421\u043E\u0445\u0440\u0430\u043D\u044F\u0442\u044C \u043E\u0442\u043D\u043E\u0441\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0435 \u0438\u043D\u0442\u0435\u0440\u0432\u0430\u043B\u044B",
    fieldFiltersLabel: "\u0424\u043E\u0440\u043C\u0430\u0442\u044B \u0434\u0430\u0442",
    filterDue: "\u{1F4C5} \u0421\u0440\u043E\u043A",
    filterScheduled: "\u23F3 \u041F\u043B\u0430\u043D",
    filterStart: "\u{1F6EB} \u0421\u0442\u0430\u0440\u0442",
    filterPlain: "ISO-\u0434\u0430\u0442\u044B",
    filterWikilink: "[[\u0421\u0441\u044B\u043B\u043A\u0438 \u0434\u0430\u0442]]",
    filterMeta: "\u2795/\u2705 \u041C\u0435\u0442\u0430",
    filterFrontmatter: "Frontmatter",
    stepPreview: "2. \u041F\u0440\u0435\u0434\u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440 \u0434\u043E \u0438 \u043F\u043E\u0441\u043B\u0435",
    btnSelectAll: "\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u0432\u0441\u0435",
    btnDeselectAll: "\u0421\u043D\u044F\u0442\u044C \u0432\u0441\u0435",
    showSkippedLabel: "\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u043F\u0440\u043E\u043F\u0443\u0449\u0435\u043D\u043D\u044B\u0435",
    statWillShift: (n) => `\u0411\u0443\u0434\u0435\u0442 \u0441\u0434\u0432\u0438\u043D\u0443\u0442\u043E \u0434\u0430\u0442: ${n}`,
    statCompletedSkipped: (n) => `\u0412\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u043D\u044B\u0445 \u043F\u0440\u043E\u043F\u0443\u0449\u0435\u043D\u043E: ${n}`,
    statWeekendAdjusted: (n) => `\u041F\u0435\u0440\u0435\u043D\u0435\u0441\u0435\u043D\u043E \u0441 \u0432\u044B\u0445\u043E\u0434\u043D\u044B\u0445: ${n}`,
    statIntervalSpan: (days) => `\u0418\u043D\u0442\u0435\u0440\u0432\u0430\u043B ${days} \u0434\u043D. \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D`,
    colApply: "\u041F\u0440\u0438\u043C.",
    colLine: "\u0421\u0442\u0440.",
    colTask: "\u0417\u0430\u0434\u0430\u0447\u0430 / \u0441\u0442\u0440\u043E\u043A\u0430",
    colField: "\u0422\u0438\u043F",
    colChange: "\u0411\u044B\u043B\u043E \u2192 \u0421\u0442\u0430\u043B\u043E",
    badgeCompleted: "\u0412\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u043E \xB7 \u043F\u0440\u043E\u043F\u0443\u0441\u043A",
    badgeFiltered: "\u0424\u0438\u043B\u044C\u0442\u0440 \xB7 \u043F\u0440\u043E\u043F\u0443\u0441\u043A",
    badgeWeekendRolled: "\u0431\u0443\u0434\u043D\u0438\u0439",
    badgeNoChange: "\u0411\u0435\u0437 \u0438\u0437\u043C.",
    noDatesFound: "\u0412 \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u043E\u0439 \u043E\u0431\u043B\u0430\u0441\u0442\u0438 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E \u043F\u043E\u0434\u0445\u043E\u0434\u044F\u0449\u0438\u0445 \u0434\u0430\u0442.",
    footerSummary: (dates, lines) => dates > 0 ? `\u0411\u0443\u0434\u0435\u0442 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u043E \u0434\u0430\u0442: ${dates} (\u0441\u0442\u0440\u043E\u043A: ${lines})` : "\u0418\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F \u0434\u0430\u0442 \u043D\u0435 \u0432\u044B\u0431\u0440\u0430\u043D\u044B",
    footerSkippedNote: (completed) => completed > 0 ? `\u0417\u0430\u0449\u0438\u0449\u0435\u043D\u043E \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u043D\u044B\u0445 \u0437\u0430\u0434\u0430\u0447: ${completed}` : "",
    conflictBanner: "\u0417\u0430\u043C\u0435\u0442\u043A\u0430 \u0431\u044B\u043B\u0430 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0430 \u0438\u0437\u0432\u043D\u0435. \u041F\u0435\u0440\u0435\u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u0435 \u0437\u0430\u043C\u0435\u0442\u043A\u0443 \u043F\u0435\u0440\u0435\u0434 \u043F\u0440\u0438\u043C\u0435\u043D\u0435\u043D\u0438\u0435\u043C.",
    noticeApplied: (dates, lines) => `\u0421\u0434\u0432\u0438\u043D\u0443\u0442\u043E \u0434\u0430\u0442: ${dates} (\u0441\u0442\u0440\u043E\u043A: ${lines}).`,
    noticeSampleApplied: (dates) => `\u041F\u0440\u0438\u043C\u0435\u0440 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D \u0432 \u043F\u0430\u043C\u044F\u0442\u0438 (\u0441\u0434\u0432\u0438\u043D\u0443\u0442\u043E \u0434\u0430\u0442: ${dates}).`,
    noticeQuickNone: "\u041D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E \u043F\u043E\u0434\u0445\u043E\u0434\u044F\u0449\u0438\u0445 \u0434\u0430\u0442 \u0434\u043B\u044F \u0431\u044B\u0441\u0442\u0440\u043E\u0433\u043E \u0441\u0434\u0432\u0438\u0433\u0430.",
    noticeNoChangesSelected: "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0445\u043E\u0442\u044F \u0431\u044B \u043E\u0434\u043D\u043E \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0435 \u0434\u0430\u0442\u044B.",
    noticeConflict: "\u0421\u0434\u0432\u0438\u0433 \u043E\u0442\u043C\u0435\u043D\u0435\u043D: \u0437\u0430\u043C\u0435\u0442\u043A\u0430 \u0438\u0437\u043C\u0435\u043D\u0438\u043B\u0430\u0441\u044C \u0438\u0437\u0432\u043D\u0435. \u0417\u0430\u0433\u0440\u0443\u0436\u0435\u043D\u0430 \u0430\u043A\u0442\u0443\u0430\u043B\u044C\u043D\u0430\u044F \u0432\u0435\u0440\u0441\u0438\u044F.",
    noticeUndoOk: "\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0439 \u0441\u0434\u0432\u0438\u0433 \u0434\u0430\u0442 \u043E\u0442\u043C\u0435\u043D\u0435\u043D.",
    noticeUndoEmpty: "\u041D\u0435\u0442 \u0438\u0441\u0442\u043E\u0440\u0438\u0438 \u0441\u0434\u0432\u0438\u0433\u043E\u0432 \u0434\u0430\u0442 \u0434\u043B\u044F \u044D\u0442\u043E\u0439 \u0437\u0430\u043C\u0435\u0442\u043A\u0438.",
    noticeUndoConflict: "\u041E\u0442\u043C\u0435\u043D\u0430 \u043D\u0435\u0432\u043E\u0437\u043C\u043E\u0436\u043D\u0430: \u0437\u0430\u043C\u0435\u0442\u043A\u0430 \u0431\u044B\u043B\u0430 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0430 \u043F\u043E\u0441\u043B\u0435 \u0441\u0434\u0432\u0438\u0433\u0430.",
    settingsGeneralHeading: "\u041E\u0431\u0449\u0438\u0435",
    settingsLanguageName: "\u042F\u0437\u044B\u043A \u0438\u043D\u0442\u0435\u0440\u0444\u0435\u0439\u0441\u0430",
    settingsLanguageDesc: "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u044F\u0437\u044B\u043A \u043E\u0442\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u044F \u0438\u043B\u0438 \u0441\u043B\u0435\u0434\u0443\u0439\u0442\u0435 \u044F\u0437\u044B\u043A\u0443 \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u044F.",
    settingsLanguageAuto: "\u0410\u0432\u0442\u043E (\u044F\u0437\u044B\u043A \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u044F)",
    settingsDefaultsHeading: "\u041F\u0430\u0440\u0430\u043C\u0435\u0442\u0440\u044B \u0441\u0434\u0432\u0438\u0433\u0430 \u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E",
    settingsDefaultAmountName: "\u0421\u0434\u0432\u0438\u0433 \u0432 \u0434\u043D\u044F\u0445 \u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E",
    settingsDefaultAmountDesc: "\u041D\u0430\u0447\u0430\u043B\u044C\u043D\u043E\u0435 \u0447\u0438\u0441\u043B\u043E \u0434\u043D\u0435\u0439 \u043F\u0440\u0438 \u043E\u0442\u043A\u0440\u044B\u0442\u0438\u0438 \u043E\u043A\u043D\u0430 Date Shift.",
    settingsWeekendModeName: "\u041E\u0431\u0440\u0430\u0431\u043E\u0442\u043A\u0430 \u0432\u044B\u0445\u043E\u0434\u043D\u044B\u0445 \u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E",
    settingsWeekendModeDesc: "\u0412\u043A\u043B\u044E\u0447\u0430\u0442\u044C \u0432\u044B\u0445\u043E\u0434\u043D\u044B\u0435, \u043F\u0435\u0440\u0435\u043D\u043E\u0441\u0438\u0442\u044C \u0438\u0445 \u043D\u0430 \u043F\u043D/\u043F\u0442 \u0438\u043B\u0438 \u0441\u0447\u0438\u0442\u0430\u0442\u044C \u0442\u043E\u043B\u044C\u043A\u043E \u0440\u0430\u0431\u043E\u0447\u0438\u0435 \u0434\u043D\u0438.",
    settingsExcludeCompletedName: "\u0418\u0441\u043A\u043B\u044E\u0447\u0430\u0442\u044C \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u043D\u044B\u0435 \u0437\u0430\u0434\u0430\u0447\u0438 \u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E",
    settingsExcludeCompletedDesc: "\u041D\u0435 \u0438\u0437\u043C\u0435\u043D\u044F\u0442\u044C \u0434\u0430\u0442\u044B \u0432 \u043E\u0442\u043C\u0435\u0447\u0435\u043D\u043D\u044B\u0445 \u0437\u0430\u0434\u0430\u0447\u0430\u0445 (- [x]).",
    settingsPreserveIntervalsName: "\u0421\u043E\u0445\u0440\u0430\u043D\u044F\u0442\u044C \u043E\u0442\u043D\u043E\u0441\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0435 \u0438\u043D\u0442\u0435\u0440\u0432\u0430\u043B\u044B \u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E",
    settingsPreserveIntervalsDesc: "\u0421\u043E\u0445\u0440\u0430\u043D\u044F\u0442\u044C \u0438\u043D\u0442\u0435\u0440\u0432\u0430\u043B\u044B \u043C\u0435\u0436\u0434\u0443 \u0437\u0430\u0434\u0430\u0447\u0430\u043C\u0438 \u043F\u0440\u0438 \u0441\u0434\u0432\u0438\u0433\u0435 \u043D\u0430 \u043C\u0435\u0441\u044F\u0446\u044B \u0438 \u043E\u0442 \u043E\u043F\u043E\u0440\u043D\u043E\u0439 \u0434\u0430\u0442\u044B.",
    settingsIncludeWikilinksName: "\u0412\u043A\u043B\u044E\u0447\u0430\u0442\u044C [[YYYY-MM-DD]] \u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E",
    settingsIncludeWikilinksDesc: "\u0422\u0430\u043A\u0436\u0435 \u0441\u0434\u0432\u0438\u0433\u0430\u0442\u044C ISO-\u0434\u0430\u0442\u044B \u0432\u043D\u0443\u0442\u0440\u0438 \u0441\u0441\u044B\u043B\u043E\u043A [[2026-12-18]]."
  }
};
var SAMPLE_DATA = {
  ja: {
    noteTitle: "\u30D7\u30ED\u30B8\u30A7\u30AF\u30C8\u9032\u884C\u8868\uFF08\u30B5\u30F3\u30D7\u30EB\uFF09",
    markdown: [
      "## \u65B0\u898F\u4F01\u753B\u30D7\u30ED\u30B8\u30A7\u30AF\u30C8",
      "",
      "- [x] \u30AD\u30C3\u30AF\u30AA\u30D5\u4F1A\u8B70 \u{1F4C5} 2026-12-15 \u2705 2026-12-15",
      "- [ ] \u8CC7\u6599\u4F5C\u6210 \u{1F4C5} 2026-12-18",
      "- [ ] \u5185\u5BB9\u78BA\u8A8D \u{1F4C5} 2026-12-20",
      "- [ ] \u6700\u7D42\u63D0\u51FA \u{1F4C5} 2026-12-22"
    ].join("\n")
  },
  en: {
    noteTitle: "Launch Checklist (Sample)",
    markdown: [
      "## Product Launch Sprint",
      "",
      "- [x] Kickoff meeting \u{1F4C5} 2026-12-15 \u2705 2026-12-15",
      "- [ ] Draft proposal \u{1F4C5} 2026-12-18",
      "- [ ] Review draft \u{1F4C5} 2026-12-20",
      "- [ ] Final submission \u{1F4C5} 2026-12-22"
    ].join("\n")
  },
  zh: {
    noteTitle: "\u9879\u76EE\u6392\u671F\uFF08\u793A\u4F8B\uFF09",
    markdown: [
      "## \u65B0\u529F\u80FD\u53D1\u5E03\u8BA1\u5212",
      "",
      "- [x] \u542F\u52A8\u4F1A\u8BAE \u{1F4C5} 2026-12-15 \u2705 2026-12-15",
      "- [ ] \u64B0\u5199\u65B9\u6848 \u{1F4C5} 2026-12-18",
      "- [ ] \u5185\u5BB9\u8BC4\u5BA1 \u{1F4C5} 2026-12-20",
      "- [ ] \u6700\u7EC8\u63D0\u4EA4 \u{1F4C5} 2026-12-22"
    ].join("\n")
  },
  de: {
    noteTitle: "Projektplan (Beispiel)",
    markdown: [
      "## Projekt-Meilensteine",
      "",
      "- [x] Kickoff-Meeting \u{1F4C5} 2026-12-15 \u2705 2026-12-15",
      "- [ ] Entwurf erstellen \u{1F4C5} 2026-12-18",
      "- [ ] Inhalt pr\xFCfen \u{1F4C5} 2026-12-20",
      "- [ ] Finale Abgabe \u{1F4C5} 2026-12-22"
    ].join("\n")
  },
  ru: {
    noteTitle: "\u041F\u043B\u0430\u043D \u043F\u0440\u043E\u0435\u043A\u0442\u0430 (\u043F\u0440\u0438\u043C\u0435\u0440)",
    markdown: [
      "## \u042D\u0442\u0430\u043F\u044B \u0437\u0430\u043F\u0443\u0441\u043A\u0430",
      "",
      "- [x] \u0421\u0442\u0430\u0440\u0442\u043E\u0432\u0430\u044F \u0432\u0441\u0442\u0440\u0435\u0447\u0430 \u{1F4C5} 2026-12-15 \u2705 2026-12-15",
      "- [ ] \u041F\u043E\u0434\u0433\u043E\u0442\u043E\u0432\u0438\u0442\u044C \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u044B \u{1F4C5} 2026-12-18",
      "- [ ] \u041F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C \u0441\u043E\u0434\u0435\u0440\u0436\u0430\u043D\u0438\u0435 \u{1F4C5} 2026-12-20",
      "- [ ] \u0424\u0438\u043D\u0430\u043B\u044C\u043D\u0430\u044F \u0441\u0434\u0430\u0447\u0430 \u{1F4C5} 2026-12-22"
    ].join("\n")
  }
};
function resolveLocale(settingValue, getObsidianLanguage) {
  if (SUPPORTED_LOCALES.includes(settingValue)) {
    return settingValue;
  }
  let raw = "";
  if (typeof getObsidianLanguage === "function") {
    try {
      raw = String(getObsidianLanguage() || "");
    } catch {
      raw = "";
    }
  }
  if (!raw && typeof navigator !== "undefined" && navigator.language) {
    raw = String(navigator.language);
  }
  const lowered = raw.trim().toLowerCase();
  if (lowered.startsWith("ja")) return "ja";
  if (lowered.startsWith("zh")) return "zh";
  if (lowered.startsWith("de")) return "de";
  if (lowered.startsWith("ru")) return "ru";
  return "en";
}
function getLocaleBundle(settingValue, getObsidianLanguage) {
  const locale = resolveLocale(settingValue, getObsidianLanguage);
  return {
    locale,
    t: MESSAGES[locale] || MESSAGES.en,
    sample: SAMPLE_DATA[locale] || SAMPLE_DATA.en
  };
}

// src/date-math.js
var MS_PER_DAY = 864e5;
var WEEKDAYS = {
  en: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
  ja: ["\u65E5", "\u6708", "\u706B", "\u6C34", "\u6728", "\u91D1", "\u571F"],
  zh: ["\u5468\u65E5", "\u5468\u4E00", "\u5468\u4E8C", "\u5468\u4E09", "\u5468\u56DB", "\u5468\u4E94", "\u5468\u516D"],
  de: ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"],
  ru: ["\u0412\u0441", "\u041F\u043D", "\u0412\u0442", "\u0421\u0440", "\u0427\u0442", "\u041F\u0442", "\u0421\u0431"]
};
function isLeapYear(year) {
  return year % 4 === 0 && year % 100 !== 0 || year % 400 === 0;
}
function daysInMonth(year, month) {
  switch (month) {
    case 2:
      return isLeapYear(year) ? 29 : 28;
    case 4:
    case 6:
    case 9:
    case 11:
      return 30;
    default:
      return 31;
  }
}
function parseIsoDate(str) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(str || "").trim());
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (month < 1 || month > 12) return null;
  const maxDay = daysInMonth(year, month);
  if (day < 1 || day > maxDay) return null;
  return { year, month, day };
}
function formatIsoDate(date) {
  const y = String(date.year).padStart(4, "0");
  const m = String(date.month).padStart(2, "0");
  const d = String(date.day).padStart(2, "0");
  return `${y}-${m}-${d}`;
}
function toEpochDay(date) {
  return Math.floor(Date.UTC(date.year, date.month - 1, date.day) / MS_PER_DAY);
}
function fromEpochDay(epochDay) {
  const dt = new Date(epochDay * MS_PER_DAY);
  return {
    year: dt.getUTCFullYear(),
    month: dt.getUTCMonth() + 1,
    day: dt.getUTCDate()
  };
}
function compareDates(a, b) {
  return toEpochDay(a) - toEpochDay(b);
}
function diffDays(fromDate, toDate) {
  return toEpochDay(toDate) - toEpochDay(fromDate);
}
function addDays(date, days) {
  return fromEpochDay(toEpochDay(date) + Math.trunc(days));
}
function addMonths(date, months) {
  const totalMonths = date.year * 12 + (date.month - 1) + Math.trunc(months);
  const year = Math.floor(totalMonths / 12);
  const month = (totalMonths % 12 + 12) % 12 + 1;
  const day = Math.min(date.day, daysInMonth(year, month));
  return { year, month, day };
}
function getDayOfWeek(date) {
  const dt = new Date(Date.UTC(date.year, date.month - 1, date.day));
  return dt.getUTCDay();
}
function isWeekend(date) {
  const dow = getDayOfWeek(date);
  return dow === 0 || dow === 6;
}
function rollOffWeekend(date, direction = 1) {
  const dow = getDayOfWeek(date);
  if (dow !== 0 && dow !== 6) {
    return { date, adjusted: false };
  }
  if (direction < 0) {
    const back = dow === 6 ? -1 : -2;
    return { date: addDays(date, back), adjusted: true };
  }
  const fwd = dow === 6 ? 2 : 1;
  return { date: addDays(date, fwd), adjusted: true };
}
function addBusinessDays(date, businessDays) {
  const steps = Math.trunc(businessDays);
  if (steps === 0) {
    return date;
  }
  const dir = steps > 0 ? 1 : -1;
  let remaining = Math.abs(steps);
  let cursor = date;
  while (remaining > 0) {
    cursor = addDays(cursor, dir);
    if (!isWeekend(cursor)) {
      remaining -= 1;
    }
  }
  return cursor;
}
function diffBusinessDays(fromDate, toDate) {
  const total = diffDays(fromDate, toDate);
  if (total === 0) return 0;
  const dir = total > 0 ? 1 : -1;
  let cursor = fromDate;
  let count = 0;
  const limit = Math.abs(total);
  for (let i = 0; i < limit; i += 1) {
    cursor = addDays(cursor, dir);
    if (!isWeekend(cursor)) {
      count += dir;
    }
  }
  return count;
}
function getWeekdayShort(date, locale = "en") {
  const names = WEEKDAYS[locale] || WEEKDAYS.en;
  return names[getDayOfWeek(date)];
}
function getTodayLocalDate(now = /* @__PURE__ */ new Date()) {
  return {
    year: now.getFullYear(),
    month: now.getMonth() + 1,
    day: now.getDate()
  };
}
function getNextMonday(fromDate) {
  const dow = getDayOfWeek(fromDate);
  const delta = dow === 1 ? 7 : (8 - dow) % 7;
  return addDays(fromDate, delta);
}

// src/date-scanner.js
var FENCE_RE = /^(\s*)(`{3,}|~{3,})/;
var HEADING_RE = /^\s{0,3}(#{1,6})\s+(.+?)\s*#*\s*$/;
var COMPLETED_TASK_RE = /^\s*(?:>\s*)*(?:[-*+]|\d+[.)])\s+\[[xX]\]/;
var CANCELLED_TASK_RE = /^\s*(?:>\s*)*(?:[-*+]|\d+[.)])\s+\[-\]/;
var ANY_TASK_RE = /^\s*(?:>\s*)*(?:[-*+]|\d+[.)])\s+\[([^\]]?)\]/;
var FRONTMATTER_DATE_KEY_RE = /^\s*(due|scheduled|start|date|deadline|target)\s*:\s*/i;
var DATE_RE = /\d{4}-\d{2}-\d{2}/g;
var TASKS_PREFIX_MAP = [
  { re: /(?:📅|📆|🗓️?)\s*$/u, kind: "tasks-due", group: "due", badge: "\u{1F4C5}" },
  { re: /⏳\s*$/u, kind: "tasks-scheduled", group: "scheduled", badge: "\u23F3" },
  { re: /🛫\s*$/u, kind: "tasks-start", group: "start", badge: "\u{1F6EB}" },
  { re: /➕\s*$/u, kind: "tasks-created", group: "meta", badge: "\u2795" },
  { re: /✅\s*$/u, kind: "tasks-done", group: "meta", badge: "\u2705" },
  { re: /❌\s*$/u, kind: "tasks-cancelled", group: "meta", badge: "\u274C" }
];
var DATAVIEW_PREFIX_MAP = [
  { re: /[\[(]\s*due\s*::\s*$/i, kind: "dataview-due", group: "due", badge: "due::" },
  { re: /[\[(]\s*scheduled\s*::\s*$/i, kind: "dataview-scheduled", group: "scheduled", badge: "scheduled::" },
  { re: /[\[(]\s*start\s*::\s*$/i, kind: "dataview-start", group: "start", badge: "start::" },
  { re: /[\[(]\s*created\s*::\s*$/i, kind: "dataview-created", group: "meta", badge: "created::" },
  { re: /[\[(]\s*(?:completion|done)\s*::\s*$/i, kind: "dataview-done", group: "meta", badge: "done::" },
  { re: /[\[(]\s*cancelled\s*::\s*$/i, kind: "dataview-cancelled", group: "meta", badge: "cancelled::" }
];
var DEFAULT_FIELD_FILTERS = {
  due: true,
  scheduled: true,
  start: true,
  plain: true,
  wikilink: false,
  meta: false,
  frontmatter: false
};
function computeLineStarts(text) {
  const lines = [];
  let pos = 0;
  while (pos <= text.length) {
    let end = text.indexOf("\n", pos);
    let nextPos;
    if (end === -1) {
      end = text.length;
      nextPos = text.length + 1;
    } else {
      nextPos = end + 1;
      if (end > pos && text[end - 1] === "\r") {
        end -= 1;
      }
    }
    lines.push({
      index: lines.length,
      start: pos,
      end,
      text: text.slice(pos, end)
    });
    pos = nextPos;
  }
  return lines;
}
function getInlineCodeRanges(lineText) {
  const ranges = [];
  let i = 0;
  while (i < lineText.length) {
    if (lineText[i] === "`") {
      let tickLen = 1;
      while (i + tickLen < lineText.length && lineText[i + tickLen] === "`") {
        tickLen += 1;
      }
      const closer = "`".repeat(tickLen);
      const closeIdx = lineText.indexOf(closer, i + tickLen);
      if (closeIdx !== -1) {
        ranges.push([i, closeIdx + tickLen]);
        i = closeIdx + tickLen;
        continue;
      }
      i += tickLen;
      continue;
    }
    i += 1;
  }
  return ranges;
}
function isInsideRanges(pos, len, ranges) {
  const end = pos + len;
  for (const [rs, re] of ranges) {
    if (pos >= rs && end <= re) return true;
  }
  return false;
}
function isInsideWikilink(lineText, matchStart, matchEnd) {
  const before = lineText.slice(0, matchStart);
  const openIdx = before.lastIndexOf("[[");
  if (openIdx === -1) return false;
  const closeBefore = before.lastIndexOf("]]");
  if (closeBefore > openIdx) return false;
  const after = lineText.slice(matchEnd);
  return after.includes("]]");
}
function classifyOccurrence(lineText, matchStart, matchEnd, inFrontmatter) {
  if (inFrontmatter) {
    if (FRONTMATTER_DATE_KEY_RE.test(lineText.slice(0, matchStart))) {
      return { kind: "frontmatter", group: "frontmatter", badge: "YAML" };
    }
    return null;
  }
  const before = lineText.slice(0, matchStart);
  for (const rule of TASKS_PREFIX_MAP) {
    if (rule.re.test(before)) {
      return { kind: rule.kind, group: rule.group, badge: rule.badge };
    }
  }
  for (const rule of DATAVIEW_PREFIX_MAP) {
    if (rule.re.test(before)) {
      return { kind: rule.kind, group: rule.group, badge: rule.badge };
    }
  }
  if (isInsideWikilink(lineText, matchStart, matchEnd)) {
    return { kind: "wikilink", group: "wikilink", badge: "[[]]" };
  }
  return { kind: "plain", group: "plain", badge: "ISO" };
}
function isWordBoundaryForIsoDate(lineText, start, end) {
  const prev = start > 0 ? lineText[start - 1] : "";
  const next = end < lineText.length ? lineText[end] : "";
  if (/[0-9-]/.test(prev)) return false;
  if (/[0-9]/.test(next)) return false;
  return true;
}
function findSectionRange(text, cursorLine) {
  const lines = computeLineStarts(String(text || ""));
  if (lines.length === 0) return { startOffset: 0, endOffset: 0, startLine: 0, endLine: 0, heading: "" };
  const clamped = Math.max(0, Math.min(lines.length - 1, Number(cursorLine) || 0));
  let fmEndLine = -1;
  if (lines[0].text.trim() === "---") {
    for (let i = 1; i < lines.length; i += 1) {
      const t = lines[i].text.trim();
      if (t === "---" || t === "...") {
        fmEndLine = i;
        break;
      }
    }
  }
  let activeFence = null;
  const headingLines = [];
  for (let i = fmEndLine + 1; i < lines.length; i += 1) {
    const raw = lines[i].text;
    const fMatch = raw.match(FENCE_RE);
    if (fMatch) {
      const marker = fMatch[2];
      const ch = marker[0];
      if (!activeFence) {
        activeFence = { ch, len: marker.length };
      } else if (activeFence.ch === ch && marker.length >= activeFence.len && raw.trim().replace(new RegExp(`^\\${ch}+$`), "") === "") {
        activeFence = null;
      }
      continue;
    }
    if (activeFence) continue;
    const hMatch = raw.match(HEADING_RE);
    if (hMatch) {
      headingLines.push({
        line: i,
        level: hMatch[1].length,
        title: hMatch[2].trim()
      });
    }
  }
  let current = null;
  for (const h of headingLines) {
    if (h.line <= clamped) current = h;
    else break;
  }
  if (!current) {
    const nextHeading = headingLines[0];
    const startLine = fmEndLine + 1;
    const endLine2 = nextHeading ? nextHeading.line - 1 : lines.length - 1;
    const safeStart = Math.min(startLine, lines.length - 1);
    const safeEnd = Math.max(safeStart, endLine2);
    return {
      startOffset: lines[safeStart].start,
      endOffset: lines[safeEnd].end,
      startLine: safeStart,
      endLine: safeEnd,
      heading: ""
    };
  }
  let endLine = lines.length - 1;
  for (const h of headingLines) {
    if (h.line > current.line && h.level <= current.level) {
      endLine = h.line - 1;
      break;
    }
  }
  return {
    startOffset: lines[current.line].start,
    endOffset: lines[endLine].end,
    startLine: current.line,
    endLine,
    heading: current.title
  };
}
function scanDatesInMarkdown(text, range = null) {
  const source = String(text || "");
  const lines = computeLineStarts(source);
  const rangeStart = range && typeof range.startOffset === "number" ? range.startOffset : 0;
  const rangeEnd = range && typeof range.endOffset === "number" ? range.endOffset : source.length;
  let fmEndLine = -1;
  if (lines.length > 0 && lines[0].text.trim() === "---") {
    for (let i = 1; i < lines.length; i += 1) {
      const t = lines[i].text.trim();
      if (t === "---" || t === "...") {
        fmEndLine = i;
        break;
      }
    }
  }
  const occurrences = [];
  let activeFence = null;
  let nextId = 1;
  for (const line of lines) {
    const inFrontmatter = fmEndLine > 0 && line.index > 0 && line.index < fmEndLine;
    if (!inFrontmatter) {
      const fMatch = line.text.match(FENCE_RE);
      if (fMatch) {
        const marker = fMatch[2];
        const ch = marker[0];
        if (!activeFence) {
          activeFence = { ch, len: marker.length };
        } else if (activeFence.ch === ch && marker.length >= activeFence.len && line.text.trim().replace(new RegExp(`^\\${ch}+$`), "") === "") {
          activeFence = null;
        }
        continue;
      }
      if (activeFence) continue;
    }
    if (line.end < rangeStart || line.start > rangeEnd) continue;
    const inlineCodeRanges = inFrontmatter ? [] : getInlineCodeRanges(line.text);
    const isCompletedLine = !inFrontmatter && COMPLETED_TASK_RE.test(line.text);
    const isCancelledLine = !inFrontmatter && CANCELLED_TASK_RE.test(line.text);
    const isTaskLine = !inFrontmatter && ANY_TASK_RE.test(line.text);
    DATE_RE.lastIndex = 0;
    let m;
    while ((m = DATE_RE.exec(line.text)) !== null) {
      const localStart = m.index;
      const localEnd = m.index + m[0].length;
      const absStart = line.start + localStart;
      const absEnd = line.start + localEnd;
      if (absStart < rangeStart || absEnd > rangeEnd) continue;
      if (!isWordBoundaryForIsoDate(line.text, localStart, localEnd)) continue;
      if (!inFrontmatter && isInsideRanges(localStart, m[0].length, inlineCodeRanges)) continue;
      const parsed = parseIsoDate(m[0]);
      if (!parsed) continue;
      const info = classifyOccurrence(line.text, localStart, localEnd, inFrontmatter);
      if (!info) continue;
      occurrences.push({
        id: `occ-${nextId++}`,
        lineIndex: line.index,
        lineNumber: line.index + 1,
        lineText: line.text,
        startOffset: absStart,
        endOffset: absEnd,
        localStart,
        localEnd,
        rawDate: m[0],
        date: parsed,
        kind: info.kind,
        group: info.group,
        badge: info.badge,
        isTaskLine,
        isCompletedLine,
        isCancelledLine
      });
    }
  }
  return occurrences;
}

// src/shift-engine.js
function evaluateEligibility(occ, config) {
  const filters = { ...DEFAULT_FIELD_FILTERS, ...config.fieldFilters || {} };
  if (!filters[occ.group]) {
    return { eligible: false, skipReason: "filtered" };
  }
  if (config.excludeCompleted !== false && (occ.isCompletedLine || occ.isCancelledLine)) {
    return { eligible: false, skipReason: "completed" };
  }
  return { eligible: true, skipReason: null };
}
function findAnchorInfo(occurrences, config) {
  const eligible = occurrences.filter((occ) => evaluateEligibility(occ, config).eligible);
  if (eligible.length === 0) {
    return { earliest: null, latest: null, chosen: null, spanDays: 0, eligibleCount: 0 };
  }
  let earliest = eligible[0];
  let latest = eligible[0];
  for (const occ of eligible) {
    if (compareDates(occ.date, earliest.date) < 0) earliest = occ;
    if (compareDates(occ.date, latest.date) > 0) latest = occ;
  }
  const anchorRef = config.anchorRef || "earliest";
  let chosen = earliest;
  if (anchorRef === "latest") {
    chosen = latest;
  } else if (anchorRef === "specific" && config.anchorOccurrenceId) {
    const found = eligible.find((o) => o.id === config.anchorOccurrenceId);
    if (found) chosen = found;
  }
  return {
    earliest,
    latest,
    chosen,
    spanDays: diffDays(earliest.date, latest.date),
    eligibleCount: eligible.length
  };
}
function buildDateShiftPlan(occurrences, config = {}) {
  const mode = config.mode === "anchor" ? "anchor" : "shift";
  const unit = config.unit === "weeks" || config.unit === "months" ? config.unit : "days";
  const amount = Number.isFinite(Number(config.amount)) ? Math.trunc(Number(config.amount)) : 0;
  const weekendMode = config.weekendMode === "roll" || config.weekendMode === "business" ? config.weekendMode : "include";
  const preserveIntervals = config.preserveIntervals !== false;
  const excludeCompleted = config.excludeCompleted !== false;
  const anchorInfo = findAnchorInfo(occurrences, config);
  const anchorTargetDate = mode === "anchor" ? parseIsoDate(config.anchorTargetDate) : null;
  let effectiveDeltaDays = 0;
  let effectiveBusinessDelta = 0;
  let direction = 1;
  if (mode === "anchor") {
    if (anchorInfo.chosen && anchorTargetDate) {
      effectiveDeltaDays = diffDays(anchorInfo.chosen.date, anchorTargetDate);
      effectiveBusinessDelta = diffBusinessDays(anchorInfo.chosen.date, anchorTargetDate);
      direction = effectiveDeltaDays < 0 ? -1 : 1;
    }
  } else {
    direction = amount < 0 ? -1 : 1;
    if (unit === "days") {
      effectiveDeltaDays = amount;
      effectiveBusinessDelta = amount;
    } else if (unit === "weeks") {
      effectiveDeltaDays = amount * 7;
      effectiveBusinessDelta = amount * 5;
    } else if (unit === "months") {
      if (anchorInfo.earliest) {
        const shiftedEarliest = addMonths(anchorInfo.earliest.date, amount);
        effectiveDeltaDays = diffDays(anchorInfo.earliest.date, shiftedEarliest);
        effectiveBusinessDelta = diffBusinessDays(anchorInfo.earliest.date, shiftedEarliest);
      }
    }
  }
  const baseDate = anchorInfo.chosen ? anchorInfo.chosen.date : anchorInfo.earliest ? anchorInfo.earliest.date : null;
  const items = occurrences.map((occ) => {
    const { eligible, skipReason } = evaluateEligibility(occ, {
      ...config,
      excludeCompleted
    });
    const relFromAnchor = baseDate ? diffDays(baseDate, occ.date) : 0;
    if (!eligible) {
      return {
        ...occ,
        eligible: false,
        skipReason,
        selected: false,
        newDate: occ.date,
        newRawDate: occ.rawDate,
        deltaDays: 0,
        weekendAdjusted: false,
        relativeDays: relFromAnchor
      };
    }
    let candidateDate = occ.date;
    let weekendAdjusted = false;
    if (mode === "anchor") {
      if (!anchorInfo.chosen || !anchorTargetDate) {
        candidateDate = occ.date;
      } else if (weekendMode === "business") {
        const anchorBase = isWeekend(anchorTargetDate) ? rollOffWeekend(anchorTargetDate, direction).date : anchorTargetDate;
        const bizOffset = diffBusinessDays(anchorInfo.chosen.date, occ.date);
        candidateDate = addBusinessDays(anchorBase, bizOffset);
        if (isWeekend(anchorTargetDate) && occ.id === anchorInfo.chosen.id) {
          weekendAdjusted = true;
        }
      } else {
        const rawMoved = addDays(occ.date, effectiveDeltaDays);
        if (weekendMode === "roll") {
          const rolled = rollOffWeekend(rawMoved, direction);
          candidateDate = rolled.date;
          weekendAdjusted = rolled.adjusted;
        } else {
          candidateDate = rawMoved;
        }
      }
    } else {
      if (amount === 0) {
        if (weekendMode === "roll" && isWeekend(occ.date)) {
          const rolled = rollOffWeekend(occ.date, 1);
          candidateDate = rolled.date;
          weekendAdjusted = rolled.adjusted;
        } else {
          candidateDate = occ.date;
        }
      } else if (weekendMode === "business" && unit !== "months") {
        const bizSteps = unit === "weeks" ? amount * 5 : amount;
        candidateDate = addBusinessDays(occ.date, bizSteps);
        weekendAdjusted = diffDays(occ.date, candidateDate) !== (unit === "weeks" ? amount * 7 : amount);
      } else if (unit === "months") {
        const rawMoved = preserveIntervals && anchorInfo.earliest ? addDays(occ.date, effectiveDeltaDays) : addMonths(occ.date, amount);
        if (weekendMode === "roll" || weekendMode === "business") {
          const rolled = rollOffWeekend(rawMoved, direction);
          candidateDate = rolled.date;
          weekendAdjusted = rolled.adjusted;
        } else {
          candidateDate = rawMoved;
        }
      } else {
        const calDelta = unit === "weeks" ? amount * 7 : amount;
        const rawMoved = addDays(occ.date, calDelta);
        if (weekendMode === "roll") {
          const rolled = rollOffWeekend(rawMoved, direction);
          candidateDate = rolled.date;
          weekendAdjusted = rolled.adjusted;
        } else {
          candidateDate = rawMoved;
        }
      }
    }
    const newRawDate = formatIsoDate(candidateDate);
    const actualDelta = diffDays(occ.date, candidateDate);
    const changed = newRawDate !== occ.rawDate;
    return {
      ...occ,
      eligible: true,
      skipReason: null,
      selected: changed,
      newDate: candidateDate,
      newRawDate,
      deltaDays: actualDelta,
      weekendAdjusted,
      relativeDays: relFromAnchor
    };
  });
  const stats = computePlanStats(items, anchorInfo);
  return {
    mode,
    unit,
    amount,
    weekendMode,
    preserveIntervals,
    excludeCompleted,
    anchorInfo,
    anchorTargetDate,
    effectiveDeltaDays,
    items,
    stats
  };
}
function computePlanStats(items, anchorInfo = null) {
  let totalDetected = items.length;
  let eligibleCount = 0;
  let selectedCount = 0;
  let completedSkipped = 0;
  let filteredSkipped = 0;
  let weekendAdjustedCount = 0;
  const affectedLines = /* @__PURE__ */ new Set();
  for (const item of items) {
    if (item.eligible) {
      eligibleCount += 1;
      if (item.selected && item.newRawDate !== item.rawDate) {
        selectedCount += 1;
        affectedLines.add(item.lineIndex);
        if (item.weekendAdjusted) weekendAdjustedCount += 1;
      }
    } else if (item.skipReason === "completed") {
      completedSkipped += 1;
    } else {
      filteredSkipped += 1;
    }
  }
  return {
    totalDetected,
    eligibleCount,
    selectedCount,
    affectedLineCount: affectedLines.size,
    completedSkipped,
    filteredSkipped,
    weekendAdjustedCount,
    spanDays: anchorInfo ? anchorInfo.spanDays : 0
  };
}
function applyDateShiftPlan(sourceText, planItems) {
  const active = planItems.filter((item) => item.selected && item.newRawDate && item.newRawDate !== item.rawDate).slice().sort((a, b) => b.startOffset - a.startOffset);
  if (active.length === 0) {
    return { text: sourceText, changedCount: 0, affectedLines: 0 };
  }
  let out = String(sourceText || "");
  const affectedLines = /* @__PURE__ */ new Set();
  for (const item of active) {
    if (out.slice(item.startOffset, item.endOffset) !== item.rawDate) {
      continue;
    }
    out = out.slice(0, item.startOffset) + item.newRawDate + out.slice(item.endOffset);
    affectedLines.add(item.lineIndex);
  }
  return {
    text: out,
    changedCount: active.length,
    affectedLines: affectedLines.size
  };
}

// src/undo-manager.js
var import_obsidian = require("obsidian");
var MAX_UNDO_PER_FILE = 20;
var DateShiftUndoManager = class {
  constructor() {
    this.stacks = /* @__PURE__ */ new Map();
  }
  push(entry) {
    const list = this.stacks.get(entry.filePath) || [];
    list.push(entry);
    if (list.length > MAX_UNDO_PER_FILE) {
      list.shift();
    }
    this.stacks.set(entry.filePath, list);
  }
  peek(filePath) {
    const list = this.stacks.get(filePath);
    if (!list || list.length === 0) return null;
    return list[list.length - 1];
  }
  pop(filePath) {
    const list = this.stacks.get(filePath);
    if (!list || list.length === 0) return null;
    return list.pop();
  }
  count(filePath) {
    const list = this.stacks.get(filePath);
    return list ? list.length : 0;
  }
  clear() {
    this.stacks.clear();
  }
};
function getActiveEditorForFile(app, file) {
  if (!app || !app.workspace || typeof app.workspace.getActiveViewOfType !== "function") {
    return null;
  }
  const view = app.workspace.getActiveViewOfType(import_obsidian.MarkdownView);
  if (!view || !view.file || view.file.path !== file.path || !view.editor) {
    return null;
  }
  if (typeof view.editor.getValue === "function") {
    return view.editor;
  }
  return null;
}
async function readCurrentFileContent(app, file) {
  const editor = getActiveEditorForFile(app, file);
  if (editor) return editor.getValue();
  return app.vault.read(file);
}
async function applyShiftToFile(app, undoManager, file, snapshotContent, nextContent, summary) {
  if (nextContent === snapshotContent) {
    return { ok: true, changed: false, content: snapshotContent };
  }
  const activeEditor = getActiveEditorForFile(app, file);
  if (activeEditor && typeof activeEditor.replaceRange === "function" && typeof activeEditor.lastLine === "function") {
    if (activeEditor.getValue() !== snapshotContent) {
      return { ok: false, reason: "conflict" };
    }
    const lastLine = activeEditor.lastLine();
    const lastLineText = typeof activeEditor.getLine === "function" ? activeEditor.getLine(lastLine) || "" : "";
    activeEditor.replaceRange(
      nextContent,
      { line: 0, ch: 0 },
      { line: lastLine, ch: lastLineText.length }
    );
    const actualAfter = activeEditor.getValue();
    undoManager.push({
      filePath: file.path,
      beforeContent: snapshotContent,
      afterContent: actualAfter,
      summary,
      timestamp: Date.now()
    });
    return { ok: true, changed: true, content: actualAfter, via: "editor" };
  }
  let conflict = false;
  await app.vault.process(file, (current) => {
    if (current !== snapshotContent) {
      conflict = true;
      return current;
    }
    return nextContent;
  });
  if (conflict) {
    return { ok: false, reason: "conflict" };
  }
  undoManager.push({
    filePath: file.path,
    beforeContent: snapshotContent,
    afterContent: nextContent,
    summary,
    timestamp: Date.now()
  });
  return { ok: true, changed: true, content: nextContent, via: "vault" };
}
async function undoShiftInFile(app, undoManager, file) {
  const entry = undoManager.peek(file.path);
  if (!entry) {
    return { ok: false, reason: "empty" };
  }
  const activeEditor = getActiveEditorForFile(app, file);
  if (activeEditor && typeof activeEditor.replaceRange === "function" && typeof activeEditor.lastLine === "function") {
    if (activeEditor.getValue() !== entry.afterContent) {
      return { ok: false, reason: "conflict" };
    }
    const lastLine = activeEditor.lastLine();
    const lastLineText = typeof activeEditor.getLine === "function" ? activeEditor.getLine(lastLine) || "" : "";
    activeEditor.replaceRange(
      entry.beforeContent,
      { line: 0, ch: 0 },
      { line: lastLine, ch: lastLineText.length }
    );
    undoManager.pop(file.path);
    return { ok: true, entry, via: "editor" };
  }
  let conflict = false;
  await app.vault.process(file, (current) => {
    if (current !== entry.afterContent) {
      conflict = true;
      return current;
    }
    return entry.beforeContent;
  });
  if (conflict) {
    return { ok: false, reason: "conflict" };
  }
  undoManager.pop(file.path);
  return { ok: true, entry, via: "vault" };
}

// src/settings.js
var import_obsidian2 = require("obsidian");
var DEFAULT_SETTINGS = {
  language: "auto",
  defaultAmount: 7,
  weekendMode: "include",
  excludeCompleted: true,
  preserveIntervals: true,
  includeWikilinks: false
};
function sanitizeSettings(raw) {
  const src = raw && typeof raw === "object" ? raw : {};
  const validLangs = ["auto", "en", "zh", "de", "ru", "ja"];
  const validWeekend = ["include", "roll", "business"];
  const parsedAmount = Number(src.defaultAmount);
  return {
    language: validLangs.includes(src.language) ? src.language : DEFAULT_SETTINGS.language,
    defaultAmount: Number.isFinite(parsedAmount) && Math.abs(parsedAmount) <= 3650 ? Math.trunc(parsedAmount) : DEFAULT_SETTINGS.defaultAmount,
    weekendMode: validWeekend.includes(src.weekendMode) ? src.weekendMode : DEFAULT_SETTINGS.weekendMode,
    excludeCompleted: typeof src.excludeCompleted === "boolean" ? src.excludeCompleted : DEFAULT_SETTINGS.excludeCompleted,
    preserveIntervals: typeof src.preserveIntervals === "boolean" ? src.preserveIntervals : DEFAULT_SETTINGS.preserveIntervals,
    includeWikilinks: typeof src.includeWikilinks === "boolean" ? src.includeWikilinks : DEFAULT_SETTINGS.includeWikilinks
  };
}
var DateShiftSettingTab = class extends import_obsidian2.PluginSettingTab {
  constructor(app, plugin) {
    super(app, plugin);
    this.plugin = plugin;
  }
  display() {
    const { containerEl } = this;
    const { t } = this.plugin.getLocaleBundle();
    containerEl.empty();
    new import_obsidian2.Setting(containerEl).setName(t.settingsGeneralHeading).setHeading();
    new import_obsidian2.Setting(containerEl).setName(t.settingsLanguageName).setDesc(t.settingsLanguageDesc).addDropdown(
      (dd) => dd.addOption("auto", t.settingsLanguageAuto).addOption("en", "English").addOption("zh", "\u7B80\u4F53\u4E2D\u6587").addOption("de", "Deutsch").addOption("ru", "\u0420\u0443\u0441\u0441\u043A\u0438\u0439").addOption("ja", "\u65E5\u672C\u8A9E").setValue(this.plugin.settings.language).onChange(async (value) => {
        this.plugin.settings.language = value;
        await this.plugin.saveSettings();
        this.display();
      })
    );
    new import_obsidian2.Setting(containerEl).setName(t.settingsDefaultsHeading).setHeading();
    new import_obsidian2.Setting(containerEl).setName(t.settingsDefaultAmountName).setDesc(t.settingsDefaultAmountDesc).addText(
      (text) => text.setValue(String(this.plugin.settings.defaultAmount)).onChange(async (value) => {
        const num = Number(value);
        if (Number.isFinite(num) && Math.abs(num) <= 3650) {
          this.plugin.settings.defaultAmount = Math.trunc(num);
          await this.plugin.saveSettings();
        }
      })
    );
    new import_obsidian2.Setting(containerEl).setName(t.settingsWeekendModeName).setDesc(t.settingsWeekendModeDesc).addDropdown(
      (dd) => dd.addOption("include", t.weekendInclude).addOption("roll", t.weekendRoll).addOption("business", t.weekendBusiness).setValue(this.plugin.settings.weekendMode).onChange(async (value) => {
        this.plugin.settings.weekendMode = value;
        await this.plugin.saveSettings();
      })
    );
    new import_obsidian2.Setting(containerEl).setName(t.settingsExcludeCompletedName).setDesc(t.settingsExcludeCompletedDesc).addToggle(
      (toggle) => toggle.setValue(this.plugin.settings.excludeCompleted).onChange(async (value) => {
        this.plugin.settings.excludeCompleted = value;
        await this.plugin.saveSettings();
      })
    );
    new import_obsidian2.Setting(containerEl).setName(t.settingsPreserveIntervalsName).setDesc(t.settingsPreserveIntervalsDesc).addToggle(
      (toggle) => toggle.setValue(this.plugin.settings.preserveIntervals).onChange(async (value) => {
        this.plugin.settings.preserveIntervals = value;
        await this.plugin.saveSettings();
      })
    );
    new import_obsidian2.Setting(containerEl).setName(t.settingsIncludeWikilinksName).setDesc(t.settingsIncludeWikilinksDesc).addToggle(
      (toggle) => toggle.setValue(this.plugin.settings.includeWikilinks).onChange(async (value) => {
        this.plugin.settings.includeWikilinks = value;
        await this.plugin.saveSettings();
      })
    );
  }
};

// src/shift-modal.js
var import_obsidian3 = require("obsidian");
function renderLucideIcon(el, name) {
  if (typeof import_obsidian3.setIcon === "function") {
    try {
      (0, import_obsidian3.setIcon)(el, name);
    } catch {
    }
  }
}
var DateShiftModal = class extends import_obsidian3.Modal {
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
    this.mode = options.initialMode === "anchor" ? "anchor" : "shift";
    this.amount = typeof options.initialAmount === "number" ? options.initialAmount : plugin.settings.defaultAmount;
    this.unit = options.initialUnit || "days";
    this.weekendMode = plugin.settings.weekendMode;
    this.excludeCompleted = plugin.settings.excludeCompleted;
    this.preserveIntervals = plugin.settings.preserveIntervals;
    this.fieldFilters = {
      ...DEFAULT_FIELD_FILTERS,
      wikilink: plugin.settings.includeWikilinks
    };
    this.anchorRef = "earliest";
    this.anchorTargetDate = "";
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
        fieldFilters: this.fieldFilters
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
      anchorTargetDate: this.anchorTargetDate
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
        new import_obsidian3.Notice(t.noticeUndoEmpty);
        return;
      }
      this.snapshotContent = prev;
      this.recomputePlan({ initAnchorDate: true });
      new import_obsidian3.Notice(t.noticeUndoOk);
      this.render();
      return;
    }
    if (!this.targetFile) {
      new import_obsidian3.Notice(t.noticeUndoEmpty);
      return;
    }
    const res = await undoShiftInFile(this.app, this.plugin.undoManager, this.targetFile);
    if (!res.ok) {
      new import_obsidian3.Notice(res.reason === "conflict" ? t.noticeUndoConflict : t.noticeUndoEmpty);
      return;
    }
    new import_obsidian3.Notice(t.noticeUndoOk);
    await this.loadNoteState();
    this.recomputePlan({ initAnchorDate: true });
    this.render();
  }
  async handleApply() {
    const { t } = this.plugin.getLocaleBundle();
    if (!this.plan) return;
    const stats = computePlanStats(this.plan.items, this.plan.anchorInfo);
    if (stats.selectedCount === 0) {
      new import_obsidian3.Notice(t.noticeNoChangesSelected);
      return;
    }
    const { text: nextContent, changedCount, affectedLines } = applyDateShiftPlan(
      this.snapshotContent,
      this.plan.items
    );
    if (changedCount === 0) {
      new import_obsidian3.Notice(t.noticeNoChangesSelected);
      return;
    }
    if (this.sampleMode) {
      this.sampleUndoStack.push(this.snapshotContent);
      this.snapshotContent = nextContent;
      this.recomputePlan({ initAnchorDate: true });
      new import_obsidian3.Notice(t.noticeSampleApplied(changedCount));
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
        new import_obsidian3.Notice(t.noticeConflict);
        await this.loadNoteState();
        this.conflictDetected = true;
        this.recomputePlan({ initAnchorDate: true });
        this.render();
      }
      return;
    }
    new import_obsidian3.Notice(t.noticeApplied(changedCount, affectedLines));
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
    const noteTitle = this.sampleMode ? sample.noteTitle : this.targetFile ? this.targetFile.basename : null;
    if (noteTitle) {
      titleRow.createSpan({ cls: "ds-note-pill", text: noteTitle });
    }
    titleGroup.createDiv({ cls: "ds-subtitle", text: t.modalSubtitle });
    const actions = header.createDiv({ cls: "ds-header-actions" });
    if (!this.sampleMode && this.targetFile) {
      const scopeSelect = actions.createEl("select", { cls: "ds-select" });
      if (this.selectionRange) {
        const optSel = scopeSelect.createEl("option", {
          value: "selection",
          text: t.scopeSelection(this.selectionRange.lineCount || 1)
        });
        if (this.scope === "selection") optSel.selected = true;
      }
      const optSec = scopeSelect.createEl("option", {
        value: "section",
        text: t.scopeSection(this.sectionRange ? this.sectionRange.heading : "")
      });
      if (this.scope === "section") optSec.selected = true;
      const optNote = scopeSelect.createEl("option", {
        value: "note",
        text: t.scopeWholeNote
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
        attr: { type: "button", title: t.btnUndoTooltip }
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
        attr: { type: "button" }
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
    textWrap.createSpan({ text: ` \u2014 ${t.sampleBannerDesc}` });
    const resetBtn = banner.createEl("button", {
      cls: "ds-btn ds-btn-small",
      text: t.sampleResetBtn,
      attr: { type: "button" }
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
      attr: { type: "button" }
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
      attr: { type: "button" }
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
    const modeTabs = head.createDiv({ cls: "ds-segmented" });
    const btnShiftMode = modeTabs.createEl("button", {
      cls: `ds-seg-btn${this.mode === "shift" ? " is-active" : ""}`,
      text: t.modeShift,
      attr: { type: "button" }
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
      attr: { type: "button" }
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
    const optsRow = card.createDiv({ cls: "ds-options-row" });
    const wkWrap = optsRow.createEl("label", { cls: "ds-inline-label" });
    wkWrap.createSpan({ text: t.weekendLabel });
    const wkSelect = wkWrap.createEl("select", { cls: "ds-select ds-select-compact" });
    [
      ["include", t.weekendInclude],
      ["roll", t.weekendRoll],
      ["business", t.weekendBusiness]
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
      ["frontmatter", t.filterFrontmatter]
    ];
    for (const [key, label] of fieldItems) {
      const active = Boolean(this.fieldFilters[key]);
      const pill = pills.createEl("button", {
        cls: `ds-chip-toggle${active ? " is-active" : ""}`,
        text: label,
        attr: { type: "button", "aria-pressed": String(active) }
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
      { amount: 1, unit: "months", label: t.presetPlus1m }
    ];
    for (const p of presets) {
      const isMatch = this.unit === p.unit && this.amount === p.amount || p.unit === "days" && p.amount === 7 && this.unit === "weeks" && this.amount === 1 || p.unit === "days" && p.amount === -7 && this.unit === "weeks" && this.amount === -1;
      const btn = presetGroup.createEl("button", {
        cls: `ds-preset-btn${p.amount > 0 ? " is-pos" : " is-neg"}${isMatch ? " is-active" : ""}`,
        text: p.label,
        attr: { type: "button" }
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
      attr: { type: "number", step: "1", min: "-3650", max: "3650" }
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
      ["months", t.unitMonths]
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
      text: t.anchorEarliest(anchorInfo.earliest ? anchorInfo.earliest.rawDate : "")
    });
    if (this.anchorRef === "earliest") optEarly.selected = true;
    const optLate = refSelect.createEl("option", {
      value: "latest",
      text: t.anchorLatest(anchorInfo.latest ? anchorInfo.latest.rawDate : "")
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
      attr: { type: "date" }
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
      [t.btnNextMonday, formatIsoDate(getNextMonday(today))]
    ];
    for (const [label, iso] of quickBtns) {
      const b = quickDates.createEl("button", {
        cls: "ds-btn ds-btn-ghost ds-btn-small",
        text: label,
        attr: { type: "button" }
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
        attr: { type: "button" }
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
        attr: { type: "button" }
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
    const visibleItems = plan ? plan.items.filter((item) => item.eligible || this.showSkipped) : [];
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
        cls: `ds-row${!item.eligible ? " is-skipped" : item.selected ? " is-active" : " is-unchecked"}`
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
        tdCheck.createSpan({ cls: "ds-muted-dash", text: "\u2014" });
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
          text: item.skipReason === "completed" ? t.badgeCompleted : t.badgeFiltered
        });
      } else if (!changed) {
        tdChange.createSpan({ cls: "ds-skip-badge", text: t.badgeNoChange });
      } else {
        const diffPill = tdChange.createDiv({ cls: "ds-date-diff" });
        const oldWd = getWeekdayShort(item.date, locale);
        const newWd = getWeekdayShort(item.newDate, locale);
        diffPill.createSpan({ cls: "ds-date-old", text: `${item.rawDate} (${oldWd})` });
        diffPill.createSpan({ cls: "ds-date-arrow", text: "\u2192" });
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
      text: t.footerSummary(stats ? stats.selectedCount : 0, stats ? stats.affectedLineCount : 0)
    });
    if (stats && stats.completedSkipped > 0) {
      summaryWrap.createDiv({
        cls: "ds-footer-sub",
        text: t.footerSkippedNote(stats.completedSkipped)
      });
    }
    const actions = footer.createDiv({ cls: "ds-footer-actions" });
    const cancelBtn = actions.createEl("button", {
      cls: "ds-btn",
      text: this.sampleMode ? t.btnClose : t.btnCancel,
      attr: { type: "button" }
    });
    cancelBtn.addEventListener("click", () => this.close());
    const applyBtn = actions.createEl("button", {
      cls: "ds-btn ds-btn-primary",
      text: this.sampleMode ? t.btnApplySample : t.btnApply,
      attr: { type: "button" }
    });
    applyBtn.disabled = !canApply;
    applyBtn.addEventListener("click", () => this.handleApply());
  }
};

// src/main.js
function extractSelectionRange(editor) {
  if (!editor || typeof editor.somethingSelected !== "function" || !editor.somethingSelected() || typeof editor.getCursor !== "function" || typeof editor.posToOffset !== "function") {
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
    lineCount: to.line - from.line + 1
  };
}
var DateShiftPlugin = class extends import_obsidian4.Plugin {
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
      callback: () => this.openShiftModal()
    });
    this.addCommand({
      id: "quick-shift-plus-1d",
      name: t.cmdQuickPlus1d,
      callback: () => this.quickShiftActive(1, "days")
    });
    this.addCommand({
      id: "quick-shift-plus-7d",
      name: t.cmdQuickPlus7d,
      callback: () => this.quickShiftActive(7, "days")
    });
    this.addCommand({
      id: "rebase-to-anchor",
      name: t.cmdOpenAnchor,
      callback: () => this.openShiftModal({ initialMode: "anchor" })
    });
    this.addCommand({
      id: "undo-last-shift",
      name: t.cmdUndoLast,
      callback: () => this.undoActiveNoteShift()
    });
    this.addCommand({
      id: "try-sample",
      name: t.cmdTrySample,
      callback: () => this.openSampleModal()
    });
    this.registerEvent(
      this.app.workspace.on("editor-menu", (menu, editor, info) => {
        const file = info && info.file ? info.file : this.app.workspace.getActiveFile();
        if (!file || !editor || typeof editor.getValue !== "function") return;
        const selectionRange = extractSelectionRange(editor);
        const cursor = typeof editor.getCursor === "function" ? editor.getCursor() : { line: 0 };
        const text = editor.getValue();
        const hasDateInContext = selectionRange ? scanDatesInMarkdown(text, selectionRange).length > 0 : scanDatesInMarkdown(text, findSectionRange(text, cursor.line)).length > 0;
        if (!hasDateInContext) return;
        const bundle = this.getLocaleBundle();
        menu.addItem((item) => {
          item.setTitle(bundle.t.contextMenuShift).setIcon("calendar-clock").onClick(() => {
            new DateShiftModal(this.app, this, {
              file,
              selectionRange,
              cursorLine: cursor.line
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
    return getLocaleBundle(this.settings ? this.settings.language : "auto", import_obsidian4.getLanguage);
  }
  async saveSettings() {
    await this.saveData(this.settings);
  }
  openShiftModal(extraOptions = {}) {
    const view = typeof this.app.workspace.getActiveViewOfType === "function" ? this.app.workspace.getActiveViewOfType(import_obsidian4.MarkdownView) : null;
    const file = view && view.file || this.app.workspace.getActiveFile();
    const editor = view ? view.editor : null;
    const selectionRange = extractSelectionRange(editor);
    const cursorLine = editor && typeof editor.getCursor === "function" ? editor.getCursor().line : 0;
    new DateShiftModal(this.app, this, {
      file,
      selectionRange,
      cursorLine,
      ...extraOptions
    }).open();
  }
  openSampleModal() {
    new DateShiftModal(this.app, this, { sampleMode: true }).open();
  }
  async quickShiftActive(amount, unit = "days") {
    const { t } = this.getLocaleBundle();
    const view = typeof this.app.workspace.getActiveViewOfType === "function" ? this.app.workspace.getActiveViewOfType(import_obsidian4.MarkdownView) : null;
    const file = view && view.file || this.app.workspace.getActiveFile();
    if (!file) {
      new import_obsidian4.Notice(t.noticeQuickNone);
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
        wikilink: this.settings.includeWikilinks
      }
    });
    const { text: nextContent, changedCount, affectedLines } = applyDateShiftPlan(
      snapshot,
      plan.items
    );
    if (changedCount === 0) {
      new import_obsidian4.Notice(t.noticeQuickNone);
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
      new import_obsidian4.Notice(t.noticeConflict);
      return false;
    }
    new import_obsidian4.Notice(t.noticeApplied(changedCount, affectedLines));
    return true;
  }
  async undoActiveNoteShift() {
    const { t } = this.getLocaleBundle();
    const file = this.app.workspace.getActiveFile();
    if (!file) {
      new import_obsidian4.Notice(t.noticeUndoEmpty);
      return false;
    }
    const res = await undoShiftInFile(this.app, this.undoManager, file);
    if (!res.ok) {
      new import_obsidian4.Notice(res.reason === "conflict" ? t.noticeUndoConflict : t.noticeUndoEmpty);
      return false;
    }
    new import_obsidian4.Notice(t.noticeUndoOk);
    return true;
  }
};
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
  DateShiftModal
};
