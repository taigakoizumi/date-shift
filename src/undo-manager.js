import { MarkdownView } from "obsidian";

const MAX_UNDO_PER_FILE = 20;

export class DateShiftUndoManager {
  constructor() {
    this.stacks = new Map();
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
}

export function getActiveEditorForFile(app, file) {
  if (!app || !app.workspace || typeof app.workspace.getActiveViewOfType !== "function") {
    return null;
  }
  const view = app.workspace.getActiveViewOfType(MarkdownView);
  if (!view || !view.file || view.file.path !== file.path || !view.editor) {
    return null;
  }
  if (typeof view.editor.getValue === "function") {
    return view.editor;
  }
  return null;
}

export async function readCurrentFileContent(app, file) {
  const editor = getActiveEditorForFile(app, file);
  if (editor) return editor.getValue();
  return app.vault.read(file);
}

export async function applyShiftToFile(app, undoManager, file, snapshotContent, nextContent, summary) {
  if (nextContent === snapshotContent) {
    return { ok: true, changed: false, content: snapshotContent };
  }

  const activeEditor = getActiveEditorForFile(app, file);
  if (
    activeEditor &&
    typeof activeEditor.replaceRange === "function" &&
    typeof activeEditor.lastLine === "function"
  ) {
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
      timestamp: Date.now(),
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
    timestamp: Date.now(),
  });
  return { ok: true, changed: true, content: nextContent, via: "vault" };
}

export async function undoShiftInFile(app, undoManager, file) {
  const entry = undoManager.peek(file.path);
  if (!entry) {
    return { ok: false, reason: "empty" };
  }

  const activeEditor = getActiveEditorForFile(app, file);
  if (
    activeEditor &&
    typeof activeEditor.replaceRange === "function" &&
    typeof activeEditor.lastLine === "function"
  ) {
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
