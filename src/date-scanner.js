import { parseIsoDate } from "./date-math.js";

const FENCE_RE = /^(\s*)(`{3,}|~{3,})/;
const HEADING_RE = /^\s{0,3}(#{1,6})\s+(.+?)\s*#*\s*$/;
const COMPLETED_TASK_RE = /^\s*(?:>\s*)*(?:[-*+]|\d+[.)])\s+\[[xX]\]/;
const CANCELLED_TASK_RE = /^\s*(?:>\s*)*(?:[-*+]|\d+[.)])\s+\[-\]/;
const ANY_TASK_RE = /^\s*(?:>\s*)*(?:[-*+]|\d+[.)])\s+\[([^\]]?)\]/;
const FRONTMATTER_DATE_KEY_RE = /^\s*(due|scheduled|start|date|deadline|target)\s*:\s*/i;

const DATE_RE = /\d{4}-\d{2}-\d{2}/g;

const TASKS_PREFIX_MAP = [
  { re: /(?:📅|📆|🗓️?)\s*$/u, kind: "tasks-due", group: "due", badge: "📅" },
  { re: /⏳\s*$/u, kind: "tasks-scheduled", group: "scheduled", badge: "⏳" },
  { re: /🛫\s*$/u, kind: "tasks-start", group: "start", badge: "🛫" },
  { re: /➕\s*$/u, kind: "tasks-created", group: "meta", badge: "➕" },
  { re: /✅\s*$/u, kind: "tasks-done", group: "meta", badge: "✅" },
  { re: /❌\s*$/u, kind: "tasks-cancelled", group: "meta", badge: "❌" },
];

const DATAVIEW_PREFIX_MAP = [
  { re: /[\[(]\s*due\s*::\s*$/i, kind: "dataview-due", group: "due", badge: "due::" },
  { re: /[\[(]\s*scheduled\s*::\s*$/i, kind: "dataview-scheduled", group: "scheduled", badge: "scheduled::" },
  { re: /[\[(]\s*start\s*::\s*$/i, kind: "dataview-start", group: "start", badge: "start::" },
  { re: /[\[(]\s*created\s*::\s*$/i, kind: "dataview-created", group: "meta", badge: "created::" },
  { re: /[\[(]\s*(?:completion|done)\s*::\s*$/i, kind: "dataview-done", group: "meta", badge: "done::" },
  { re: /[\[(]\s*cancelled\s*::\s*$/i, kind: "dataview-cancelled", group: "meta", badge: "cancelled::" },
];

export const DEFAULT_FIELD_FILTERS = {
  due: true,
  scheduled: true,
  start: true,
  plain: true,
  wikilink: false,
  meta: false,
  frontmatter: false,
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
      text: text.slice(pos, end),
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

export function findSectionRange(text, cursorLine) {
  const lines = computeLineStarts(String(text || ""));
  if (lines.length === 0) return { startOffset: 0, endOffset: 0, startLine: 0, endLine: 0, heading: "" };

  const clamped = Math.max(0, Math.min(lines.length - 1, Number(cursorLine) || 0));

  // Find frontmatter end so we don't confuse YAML with headings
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
        title: hMatch[2].trim(),
      });
    }
  }

  // Find nearest heading at or above cursorLine
  let current = null;
  for (const h of headingLines) {
    if (h.line <= clamped) current = h;
    else break;
  }

  if (!current) {
    const nextHeading = headingLines[0];
    const startLine = fmEndLine + 1;
    const endLine = nextHeading ? nextHeading.line - 1 : lines.length - 1;
    const safeStart = Math.min(startLine, lines.length - 1);
    const safeEnd = Math.max(safeStart, endLine);
    return {
      startOffset: lines[safeStart].start,
      endOffset: lines[safeEnd].end,
      startLine: safeStart,
      endLine: safeEnd,
      heading: "",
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
    heading: current.title,
  };
}

export function scanDatesInMarkdown(text, range = null) {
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

    // Quick bounds check against selection/section range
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
        isCancelledLine,
      });
    }
  }

  return occurrences;
}
