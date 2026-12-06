/**
 * Phase 4 — 16-week bulk, 2027 season. Week 1 is Monday 11/23/2026.
 *
 * Program revised 12/3/2026 to the Janicki hybrid: Eric Janicki's execution
 * (2 hard sets per exercise, isolation to failure every set, compounds 1-2
 * reps short, 3-5 s lowering with a stretch pause) and exercise selection, at
 * about 100 direct sets a week across 6 days. Volume is flat across the block;
 * progression is load at the top of the rep range with clean form and no joint
 * pain, and better range of motion or execution counts as progress too.
 *
 *   Week 1       re-entry, every hypertrophy set at RIR 3
 *   Weeks 2-16   Build
 *
 * There are no scheduled deloads. Deloads stay fatigue-triggered (see
 * server/lib/fatigue.ts), with the cut-only confound check switched off
 * because the bulk runs in a surplus.
 */

export const BULK_WEEKS = 16;
export const REENTRY_WEEK = 1;
export const REENTRY_RIR = "3";

export function bulkPhaseLabel(week: number): string {
  if (week > BULK_WEEKS) return "Reassess";
  if (week <= REENTRY_WEEK) return "Re-entry";
  return "Build";
}

/** A vacuum or other skill/mobility row is not hypertrophy work. */
function isHypertrophySet(e: { segment?: string; rir?: string }): boolean {
  return e.segment === "working" && /\d/.test(e.rir ?? "");
}

export function applyBulkRules<
  T extends { notes: string | null; defaultSets: number; rir?: string; segment?: string },
>(exercises: T[], week: number): T[] {
  return exercises.map((e) =>
    week === REENTRY_WEEK && isHypertrophySet(e) ? { ...e, rir: REENTRY_RIR } : e,
  );
}
