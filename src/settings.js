import { PluginSettingTab, Setting } from "obsidian";

export const DEFAULT_SETTINGS = {
  language: "auto",
  defaultAmount: 7,
  weekendMode: "include",
  excludeCompleted: true,
  preserveIntervals: true,
  includeWikilinks: false,
};

export function sanitizeSettings(raw) {
  const src = raw && typeof raw === "object" ? raw : {};
  const validLangs = ["auto", "en", "zh", "de", "ru", "ja"];
  const validWeekend = ["include", "roll", "business"];
  const parsedAmount = Number(src.defaultAmount);
  return {
    language: validLangs.includes(src.language) ? src.language : DEFAULT_SETTINGS.language,
    defaultAmount:
      Number.isFinite(parsedAmount) && Math.abs(parsedAmount) <= 3650
        ? Math.trunc(parsedAmount)
        : DEFAULT_SETTINGS.defaultAmount,
    weekendMode: validWeekend.includes(src.weekendMode)
      ? src.weekendMode
      : DEFAULT_SETTINGS.weekendMode,
    excludeCompleted:
      typeof src.excludeCompleted === "boolean"
        ? src.excludeCompleted
        : DEFAULT_SETTINGS.excludeCompleted,
    preserveIntervals:
      typeof src.preserveIntervals === "boolean"
        ? src.preserveIntervals
        : DEFAULT_SETTINGS.preserveIntervals,
    includeWikilinks:
      typeof src.includeWikilinks === "boolean"
        ? src.includeWikilinks
        : DEFAULT_SETTINGS.includeWikilinks,
  };
}

export class DateShiftSettingTab extends PluginSettingTab {
  constructor(app, plugin) {
    super(app, plugin);
    this.plugin = plugin;
  }

  display() {
    const { containerEl } = this;
    const { t } = this.plugin.getLocaleBundle();
    containerEl.empty();

    new Setting(containerEl).setName(t.settingsGeneralHeading).setHeading();

    new Setting(containerEl)
      .setName(t.settingsLanguageName)
      .setDesc(t.settingsLanguageDesc)
      .addDropdown((dd) =>
        dd
          .addOption("auto", t.settingsLanguageAuto)
          .addOption("en", "English")
          .addOption("zh", "简体中文")
          .addOption("de", "Deutsch")
          .addOption("ru", "Русский")
          .addOption("ja", "日本語")
          .setValue(this.plugin.settings.language)
          .onChange(async (value) => {
            this.plugin.settings.language = value;
            await this.plugin.saveSettings();
            this.display();
          })
      );

    new Setting(containerEl).setName(t.settingsDefaultsHeading).setHeading();

    new Setting(containerEl)
      .setName(t.settingsDefaultAmountName)
      .setDesc(t.settingsDefaultAmountDesc)
      .addText((text) =>
        text
          .setValue(String(this.plugin.settings.defaultAmount))
          .onChange(async (value) => {
            const num = Number(value);
            if (Number.isFinite(num) && Math.abs(num) <= 3650) {
              this.plugin.settings.defaultAmount = Math.trunc(num);
              await this.plugin.saveSettings();
            }
          })
      );

    new Setting(containerEl)
      .setName(t.settingsWeekendModeName)
      .setDesc(t.settingsWeekendModeDesc)
      .addDropdown((dd) =>
        dd
          .addOption("include", t.weekendInclude)
          .addOption("roll", t.weekendRoll)
          .addOption("business", t.weekendBusiness)
          .setValue(this.plugin.settings.weekendMode)
          .onChange(async (value) => {
            this.plugin.settings.weekendMode = value;
            await this.plugin.saveSettings();
          })
      );

    new Setting(containerEl)
      .setName(t.settingsExcludeCompletedName)
      .setDesc(t.settingsExcludeCompletedDesc)
      .addToggle((toggle) =>
        toggle.setValue(this.plugin.settings.excludeCompleted).onChange(async (value) => {
          this.plugin.settings.excludeCompleted = value;
          await this.plugin.saveSettings();
        })
      );

    new Setting(containerEl)
      .setName(t.settingsPreserveIntervalsName)
      .setDesc(t.settingsPreserveIntervalsDesc)
      .addToggle((toggle) =>
        toggle.setValue(this.plugin.settings.preserveIntervals).onChange(async (value) => {
          this.plugin.settings.preserveIntervals = value;
          await this.plugin.saveSettings();
        })
      );

    new Setting(containerEl)
      .setName(t.settingsIncludeWikilinksName)
      .setDesc(t.settingsIncludeWikilinksDesc)
      .addToggle((toggle) =>
        toggle.setValue(this.plugin.settings.includeWikilinks).onChange(async (value) => {
          this.plugin.settings.includeWikilinks = value;
          await this.plugin.saveSettings();
        })
      );
  }
}
