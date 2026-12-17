import {
  addBusinessDays,
  addDays,
  addMonths,
  compareDates,
  diffBusinessDays,
  diffDays,
  formatIsoDate,
  isWeekend,
  parseIsoDate,
  rollOffWeekend,
} from "./date-math.js";
import { DEFAULT_FIELD_FILTERS } from "./date-scanner.js";

export function evaluateEligibility(occ, config) {
  const filters = { ...DEFAULT_FIELD_FILTERS, ...(config.fieldFilters || {}) };
  if (!filters[occ.group]) {
    return { eligible: false, skipReason: "filtered" };
  }
  if (config.excludeCompleted !== false && (occ.isCompletedLine || occ.isCancelledLine)) {
    return { eligible: false, skipReason: "completed" };
  }
  return { eligible: true, skipReason: null };
}

export function findAnchorInfo(occurrences, config) {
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
    eligibleCount: eligible.length,
  };
}

export function buildDateShiftPlan(occurrences, config = {}) {
  const mode = config.mode === "anchor" ? "anchor" : "shift";
  const unit = config.unit === "weeks" || config.unit === "months" ? config.unit : "days";
  const amount = Number.isFinite(Number(config.amount)) ? Math.trunc(Number(config.amount)) : 0;
  const weekendMode =
    config.weekendMode === "roll" || config.weekendMode === "business"
      ? config.weekendMode
      : "include";
  const preserveIntervals = config.preserveIntervals !== false;
  const excludeCompleted = config.excludeCompleted !== false;

  const anchorInfo = findAnchorInfo(occurrences, config);
  const anchorTargetDate = mode === "anchor" ? parseIsoDate(config.anchorTargetDate) : null;

  // Compute reference shift values for interval-preserving operations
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
      excludeCompleted,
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
        relativeDays: relFromAnchor,
      };
    }

    let candidateDate = occ.date;
    let weekendAdjusted = false;

    if (mode === "anchor") {
      if (!anchorInfo.chosen || !anchorTargetDate) {
        candidateDate = occ.date;
      } else if (weekendMode === "business") {
        // Preserve business-day offset from anchor
        const anchorBase = isWeekend(anchorTargetDate)
          ? rollOffWeekend(anchorTargetDate, direction).date
          : anchorTargetDate;
        const bizOffset = diffBusinessDays(anchorInfo.chosen.date, occ.date);
        candidateDate = addBusinessDays(anchorBase, bizOffset);
        if (isWeekend(anchorTargetDate) && occ.id === anchorInfo.chosen.id) {
          weekendAdjusted = true;
        }
      } else {
        // Uniform calendar shift preserving exact relative spacing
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
      // Relative shift mode
      if (amount === 0) {
        if (weekendMode === "roll" && isWeekend(occ.date)) {
          const rolled = rollOffWeekend(occ.date, 1);
          candidateDate = rolled.date;
          weekendAdjusted = rolled.adjusted;
        } else {
          candidateDate = occ.date;
        }
      } else if (weekendMode === "business" && unit !== "months") {
        // Business-day shift (1w = 5 business days, 1d = 1 business day)
        const bizSteps = unit === "weeks" ? amount * 5 : amount;
        candidateDate = addBusinessDays(occ.date, bizSteps);
        weekendAdjusted = diffDays(occ.date, candidateDate) !== (unit === "weeks" ? amount * 7 : amount);
      } else if (unit === "months") {
        const rawMoved =
          preserveIntervals && anchorInfo.earliest
            ? addDays(occ.date, effectiveDeltaDays)
            : addMonths(occ.date, amount);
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
      relativeDays: relFromAnchor,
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
    stats,
  };
}

export function computePlanStats(items, anchorInfo = null) {
  let totalDetected = items.length;
  let eligibleCount = 0;
  let selectedCount = 0;
  let completedSkipped = 0;
  let filteredSkipped = 0;
  let weekendAdjustedCount = 0;
  const affectedLines = new Set();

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
    spanDays: anchorInfo ? anchorInfo.spanDays : 0,
  };
}

export function applyDateShiftPlan(sourceText, planItems) {
  const active = planItems
    .filter((item) => item.selected && item.newRawDate && item.newRawDate !== item.rawDate)
    .slice()
    .sort((a, b) => b.startOffset - a.startOffset);

  if (active.length === 0) {
    return { text: sourceText, changedCount: 0, affectedLines: 0 };
  }

  let out = String(sourceText || "");
  const affectedLines = new Set();

  for (const item of active) {
    // Safety verification: confirm slice still matches expected original date string
    if (out.slice(item.startOffset, item.endOffset) !== item.rawDate) {
      continue;
    }
    out = out.slice(0, item.startOffset) + item.newRawDate + out.slice(item.endOffset);
    affectedLines.add(item.lineIndex);
  }

  return {
    text: out,
    changedCount: active.length,
    affectedLines: affectedLines.size,
  };
}
