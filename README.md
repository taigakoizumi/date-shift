# Date Shift

Batch-shift task and schedule dates forward or backward in Obsidian — with **Obsidian Tasks & Dataview support**, **weekend exclusion**, **completed-task protection**, **anchor-date rebasing**, **before/after preview**, and **Undo**.

Completely **standalone** (zero external plugins, zero network requests), desktop & mobile friendly, and available in **English**, **Simplified Chinese (简体中文)**, **German (Deutsch)**, **Russian (Русский)**, and **Japanese (日本語)**.

![Date Shift relative shift preview with weekend adjustment and completed-task protection](docs/screenshot.png)

---

## Why Date Shift?

When a project slips by a week — or gets rescheduled to a new kickoff date — updating every `📅 YYYY-MM-DD` due date, `⏳` scheduled date, and `🛫` start date by hand is tedious and error-prone. **Date Shift** shifts an entire selection, heading section, or note in one step while keeping your relative task intervals intact.

### Example

Select your tasks and click **`+1 wk`** (`+7 days`):

```markdown
- [ ] Draft proposal 📅 2026-12-18
- [ ] Review draft 📅 2026-12-20
- [ ] Final submission 📅 2026-12-22
```

Result:

```markdown
- [ ] Draft proposal 📅 2026-12-25
- [ ] Review draft 📅 2026-12-27
- [ ] Final submission 📅 2026-12-29
```

---

## Rebase to an anchor date

Switch to **Rebase to anchor date** to move an entire timeline to a new start date (**Earliest date**) or final deadline (**Latest date**). Date Shift calculates the exact offset automatically and preserves every relative interval between tasks:

![Date Shift anchor-date rebase preview](docs/screenshot-anchor.png)

---

## Features

- **Quick presets & custom offsets**: One-click `-1 mo`, `-1 wk`, `-3 d`, `-1 d`, `+1 d`, `+3 d`, `+1 wk`, `+1 mo`, plus any custom number of **days**, **weeks**, or **months**.
- **Weekend exclusion (3 modes)**:
  - **Include weekends**: Exact calendar arithmetic.
  - **Exclude weekends (roll to Mon/Fri)**: Shifts normally and automatically rolls Saturday/Sunday landings to Monday (forward) or Friday (backward), clearly tagged `weekday` in the preview.
  - **Business days only (skip Sat/Sun)**: Counts only Monday–Friday so `Fri + 1 day → Mon`.
- **Preserve relative intervals**: Keeps uniform spacing between tasks during anchor-date rebasing and month shifts (for example, shifting `Jan 30` and `Jan 31` by `+1 month` keeps the 1-day gap as `Feb 28` and `Mar 01` instead of colliding).
- **Completed-task protection**: Completed (`- [x]`) and cancelled (`- [-]`) tasks are excluded by default so historical records stay untouched.
- **Obsidian Tasks, Dataview & plain ISO support**:
  - Tasks emojis: `📅` (Due), `⏳` (Scheduled), `🛫` (Start) enabled by default; `➕` (Created), `✅` (Done), `❌` (Cancelled) safely excluded by default.
  - Dataview / inline fields: `[due:: ...]`, `[scheduled:: ...]`, `[start:: ...]`.
  - Plain `YYYY-MM-DD` dates in lists, schedules, and tables, plus optional toggles for `[[YYYY-MM-DD]]` daily links and YAML frontmatter (`due`, `scheduled`, `start`, `date`).
  - Automatically skips fenced code blocks and inline code spans.
- **Selective before/after preview & scope switcher**: Switch seamlessly between **Selection**, **Current section**, and **Whole note**; inspect every `Before (Weekday) → After (Weekday)` diff and uncheck any individual date before applying.
- **Undo & external-edit conflict protection**: Works with native editor `Ctrl/Cmd+Z` as well as **`Date Shift: Undo last date shift`**, refusing to overwrite if the note was modified externally.
- **Interactive sample mode**: Run **`Date Shift: Try interactive sample`** to test shifting safely in memory with zero vault modifications.

---

## Commands & Entry Points

- **Ribbon icon**: Click the calendar-clock icon in the left ribbon to open Date Shift.
- **Editor context menu**: Right-click selected tasks (or a section containing dates) and choose **Date Shift: Shift dates...**.
- **Command palette**:

| Command | Action |
| :--- | :--- |
| `Date Shift: Shift dates in selection or note` | Open the interactive Date Shift modal with before/after preview |
| `Date Shift: Quick shift +1 day` | Immediately shift eligible dates in the current selection (or note) by +1 day |
| `Date Shift: Quick shift +7 days (1 week)` | Immediately shift eligible dates in the current selection (or note) by +7 days |
| `Date Shift: Rebase dates to anchor date` | Open Date Shift directly in **Rebase to anchor date** mode |
| `Date Shift: Undo last date shift` | Safely revert the most recent Date Shift operation in the active note |
| `Date Shift: Try interactive sample` | Explore Date Shift safely in memory without modifying any note |

---

## Support development

Date Shift is free and open source under the MIT License. If it saves you time rescheduling tasks, you can support ongoing maintenance here:

- [Buy Me a Coffee](https://buymeacoffee.com/taigakoizumi)

---

## 日本語概要

**Date Shift** は、**選択したタスクや予定の日付を相対間隔を保ったまままとめて移動・再配置できるプラグイン**です（他プラグイン不要・完全オフライン・モバイル対応・5 言語対応）。Tasks・TaskNotes・Dataview・Todays Home・Day Wrap などと組み合わせて使えます。

![Date Shift 日本語ライトテーマ画面](docs/screenshot-ja.png)

- **ワンタップ＆任意移動**：`±1日`・`±3日`・`±1週間`・`±1か月` のプリセットに加え、任意の日数・週数・月数を指定できます。`+1日` / `+7日` のクイック移動コマンドも備えています。
- **特定の日付を基準に全体を再配置**：最も早い日付または最も遅い日付を新しい基準日に指定すると、タスク同士の相対的な日付間隔を維持したまま全体を一括移動します。
- **土日除外・営業日計算**：土日を含める／土日を月曜・金曜へ補正／営業日（月〜金）のみでカウントの 3 方式を選べます。
- **完了済みタスク・作成日の保護**：完了済みタスク（`- [x]`）や作成日（`➕`）・完了日（`✅`）は初期設定で安全に除外され、コードブロックやインラインコード内の日付も誤って変更しません。
- **変更前後のプレビュー＆Undo対応**：曜日付きの `変更前 → 変更後` を1件ずつ確認・個別選択してから適用でき、エディタ標準の Undo と専用 Undo コマンド（外部編集競合保護付き）に対応しています。

---

## Development

```bash
npm ci
npm run build
npm test
```

The test suite uses only the Node.js standard library (`node:test`).

## License

[MIT](LICENSE)
