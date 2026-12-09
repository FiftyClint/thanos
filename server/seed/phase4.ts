import type { InsertExercise } from "@shared/schema";
import { phase3Exercises } from "./phase3";

/**
 * PHASE 4 - BULK - 16 weeks, 2027 season. Week 1 = Monday 11/23/2026.
 *
 * Janicki hybrid, revised 12/3/2026. Eric Janicki's execution and exercise
 * picks at about 100 direct sets a week across 6 days, with the volume tilted
 * toward chest and arms and away from back.
 *
 *   - 2 hard sets per exercise (a few lagging movements get 3).
 *   - Isolation: every set to technical failure (rep speed slows to a third).
 *   - Compounds: 1-2 reps short.
 *   - Every rep: 3-5 s lowering, 0.5-1 s pause in the stretch, 1 s up.
 *   - No drop sets, no supersets. Lengthened partials only on the last set
 *     where the notes say so.
 *   - Ramp ("potentiation") sets are not working sets.
 *
 * Weekly direct sets: chest 12, side delts 12, rear delts 4, lats 12 (4 from
 * pullovers), upper back 4, quads 14, hamstrings 12, calves 8, biceps 10,
 * triceps 10, abs 4. Flat all 16 weeks; week 1 runs at RIR 3.
 *
 * Where a movement already exists in Phases 1-3 it keeps the SAME NAME, so the
 * name fallback in server/lib/autofill.ts carries the working weight across.
 */

/**
 * Eric Janicki demonstration clips, timestamped to where he performs each
 * movement. Found with Gemini from Clint's 20 reference videos (12/8/2026).
 */
const VIDEOS: Record<string, string> = {
  "Seated Leg Curl": "https://www.youtube.com/watch?v=7AxBFqmKybs&t=254s",
  "Hack Squat": "https://www.youtube.com/watch?v=RFnPmzFdifA&t=488s",
  "Leg Press": "https://www.youtube.com/watch?v=RFnPmzFdifA&t=421s",
  "Leg Extension": "https://www.youtube.com/watch?v=0zAemTJTSGs&t=1533s",
  "Bar-Supported DB Deficit RDL": "https://www.youtube.com/watch?v=7AxBFqmKybs&t=1521s",
  "Sissy Hack Squat": "https://www.youtube.com/watch?v=t68Bhgkrgu0&t=12s",
  "Machine Chest Press": "https://www.youtube.com/watch?v=ycTTCmiSnl4&t=22s",
  "Mid-Chest Cable Fly": "https://www.youtube.com/watch?v=ycTTCmiSnl4&t=258s",
  "Bench-Supported Low-to-High Cable Fly": "https://www.youtube.com/watch?v=Rqywpn-Ya98&t=373s",
  "Seated Upper-Chest Cable Fly (90 deg bench)": "https://www.youtube.com/watch?v=UXg4bUgj7FE&t=685s",
  "Lying Bench Cable Lateral Raise": "https://www.youtube.com/watch?v=2tUQEn8yD4Q&t=308s",
  "Single-Arm Behind-Body Cable Lateral Raise": "https://www.youtube.com/watch?v=CyrLobwT2Wg&t=1157s",
  "Leaning Single-Arm Cable Lateral Raise": "https://www.youtube.com/watch?v=CyrLobwT2Wg&t=240s",
  "Single-Arm Cross-Body Cable Rear-Delt Fly": "https://www.youtube.com/watch?v=OBEws-PPOQU&t=931s",
  "Unilateral Reverse Fly (sideways on pec deck)": "https://www.youtube.com/watch?v=CyrLobwT2Wg&t=552s",
  "1-Arm Cable Lat Pulldown": "https://www.youtube.com/watch?v=9Ik0aDUWFaw&t=233s",
  "Neutral / Semi-Pronated Pulldown (shoulder-width)": "https://www.youtube.com/watch?v=OBEws-PPOQU&t=512s",
  "Chest-Supported Low Row (elbow to hip)": "https://www.youtube.com/watch?v=yqBpmnYDk0U&t=213s",
  "Bench-Supported Cable Pullover": "https://www.youtube.com/watch?v=yqBpmnYDk0U&t=366s",
  "Incline DB Curl": "https://www.youtube.com/watch?v=brt5bMRTXPc&t=268s",
  "Bench-Supported Bayesian Cable Curl": "https://www.youtube.com/watch?v=OBEws-PPOQU&t=1256s",
  "Cable Curl": "https://www.youtube.com/watch?v=7hYaNt3651o&t=1681s",
  "Bench-Supported Cable Triceps Pushdown": "https://www.youtube.com/watch?v=brt5bMRTXPc&t=425s",
  "Cable Crunch": "https://www.youtube.com/watch?v=6dAztmzkflk&t=105s",
};

type Row = Omit<InsertExercise, "program">;

interface Slot {
  name: string;
  /** Backup movement when the gym does not have the first choice. */
  alternate?: string;
  sets: number;
  reps: string;
  rir: string;
  rest: string;
  tempo?: string;
  inputType: string;
  notes?: string;
}

/** Janicki tempo on every rep: 3-5 s down, 0.5-1 s stretch pause, 1 s up. */
const TEMPO = "4-1-1-0";
/** Calves: 2 s dead stop at the bottom. */
const CALF = "3-2-1-0";

function working(day: number, slots: Slot[]): Row[] {
  const rows: Row[] = [
    {
      day,
      order: 0,
      number: "1",
      name: "Stomach Vacuum",
      defaultSets: 3,
      repRange: "30-45s",
      tempo: "—",
      rir: "skill",
      restSeconds: "30s",
      notes: "EVERY DAY, FIRST. Posing practice. NOT counted as volume.",
      alternate: "",
      videoUrl: "https://youtube.com/shorts/rmllHP_DHvQ",
      inputType: "timed",
      isSupersetPart: false,
      supersetGroup: null,
      segment: "working",
    },
  ];

  slots.forEach((slot, i) => {
    rows.push({
      day,
      order: i + 1,
      number: String(i + 2),
      name: slot.name,
      defaultSets: slot.sets,
      repRange: slot.reps,
      tempo: slot.tempo ?? TEMPO,
      rir: slot.rir,
      restSeconds: slot.rest,
      notes: slot.notes ?? "",
      alternate: slot.alternate ?? "",
      videoUrl: VIDEOS[slot.name] ?? "",
      inputType: slot.inputType,
      isSupersetPart: false,
      supersetGroup: null,
      segment: "working",
    });
  });

  return rows;
}

/**
 * Warm-up and cool-down blocks reused from Phase 3, moved onto the Phase 4 day
 * and with the two ramp sets pointed at that day's main compound.
 */
function warmupCooldown(fromDay: number, toDay: number, rampName: string, rampInputType = "weight_reps"): Row[] {
  return phase3Exercises
    .filter((e) => e.day === fromDay && (e.segment === "warmup" || e.segment === "cooldown"))
    .map((e) => {
      const isRamp = /RAMP SET/.test(e.name);
      return {
        ...e,
        day: toDay,
        name: isRamp ? `${rampName} — RAMP SET` : e.name,
        inputType: isRamp ? rampInputType : e.inputType,
        notes: isRamp ? (e.number === "R1" ? "Light. Groove the pattern." : "Moderate.") : e.notes,
      };
    });
}

const BACK_BRACE = "** BACK BRACE ** Straight sets, never supersetted.";
const FAIL = "Every set to technical failure.";
const PARTIALS = "Last set: lengthened partials once full reps stop.";

export const phase4Exercises: Row[] = [
  // ===== DAY 1 — Monday — Legs A (quads) + biceps =====
  ...warmupCooldown(4, 1, "Hack Squat"),
  ...working(1, [
    { name: "Seated Leg Curl", sets: 3, reps: "8-12", rir: "0", rest: "90s", inputType: "weight_reps", notes: `Lean the torso forward for the hip stretch. ${FAIL}` },
    { name: "Hack Squat", alternate: "Leg Press", sets: 2, reps: "6-10", rir: "1-2", rest: "180s", inputType: "weight_reps", notes: `PRIORITY QUADS. Feet low and narrow, heels elevated, full depth. ${BACK_BRACE}` },
    { name: "Leg Press", sets: 2, reps: "8-12", rir: "1-2", rest: "150s", inputType: "weight_reps", notes: `Feet low and narrow. ${BACK_BRACE}` },
    { name: "Leg Extension", sets: 3, reps: "8-12", rir: "0", rest: "60s", inputType: "weight_reps", notes: `Rolled towel behind the knees, hips anchored. ${FAIL} ${PARTIALS}` },
    { name: "Bar-Supported DB Deficit RDL", alternate: "RDL", sets: 2, reps: "8-10", rir: "1-2", rest: "120s", inputType: "weight_reps_db", notes: "Thighs braced against a fixed bar. Hinge to a full hamstring stretch." },
    { name: "Standing Calf Raise", sets: 4, reps: "10-15", rir: "0", rest: "20s", tempo: CALF, inputType: "weight_reps", notes: `2 s dead stop at the bottom. 15-20 s rest. ${FAIL}` },
    { name: "Incline DB Curl", sets: 3, reps: "8-12", rir: "0", rest: "90s", inputType: "weight_reps_db", notes: `45 degree bench, reach over the top for the stretch. ${FAIL}` },
    { name: "Bench-Supported Bayesian Cable Curl", sets: 2, reps: "8-12", rir: "0", rest: "60s", inputType: "weight_reps", notes: `${FAIL} ${PARTIALS}` },
  ]),

  // ===== DAY 2 — Tuesday — Push A (mid chest, side delts) =====
  ...warmupCooldown(3, 2, "Machine Chest Press"),
  ...working(2, [
    { name: "Lying Bench Cable Lateral Raise", alternate: "Single-Arm Behind-Body Cable Lateral Raise", sets: 2, reps: "10-12", rir: "0", rest: "60s", inputType: "weight_reps_unilateral", notes: `Cable 6-12 in above the bench, cuff or torque handle. ${FAIL}` },
    { name: "Machine Chest Press", alternate: "Split-Handle Converging Machine Press", sets: 2, reps: "6-10", rir: "1-2", rest: "150s", inputType: "weight_reps", notes: `Rounded pad behind the mid-back so the shoulder blades wrap it. ${PARTIALS}` },
    { name: "Weighted Dip", alternate: "Dip Machine", sets: 2, reps: "6-10", rir: "1-2", rest: "120s", inputType: "bodyweight_reps_weighted", notes: "Lean forward for chest. Deep stretch, 3 s hold at the bottom." },
    { name: "Mid-Chest Cable Fly", alternate: "Pec Deck", sets: 2, reps: "8-12", rir: "0", rest: "90s", inputType: "weight_reps", notes: FAIL },
    { name: "Single-Arm Behind-Body Cable Lateral Raise", sets: 2, reps: "10-15", rir: "0", rest: "60s", inputType: "weight_reps_unilateral", notes: `Braced against an incline bench angled away from the stack. ${FAIL}` },
    { name: "Machine Lateral Raise", sets: 2, reps: "10-15", rir: "0", rest: "60s", inputType: "weight_reps", notes: FAIL },
    { name: "Cable Crunch", sets: 2, reps: "10-15", rir: "0", rest: "60s", inputType: "weight_reps", notes: "Kneeling, high to low, underhand grip. Tuck the hips." },
  ]),

  // ===== DAY 3 — Wednesday — Pull A (lats) + triceps =====
  ...warmupCooldown(2, 3, "1-Arm Cable Lat Pulldown", "weight_reps_unilateral"),
  ...working(3, [
    { name: "1-Arm Cable Lat Pulldown", sets: 2, reps: "6-10", rir: "1", rest: "90s", inputType: "weight_reps_unilateral", notes: "PRIORITY LAT. Sagittal plane, off-hand braced. Elbow to the hip crest." },
    { name: "Chest-Supported Low Row (elbow to hip)", sets: 2, reps: "8-10", rir: "1", rest: "120s", inputType: "weight_reps", notes: "Reach over the pad for the stretch, drive the elbows to the hips." },
    { name: "Bench-Supported Cable Pullover", alternate: "Machine / Cable Pullover", sets: 2, reps: "10-12", rir: "0", rest: "60s", inputType: "weight_reps", notes: `Ribcage locked to the bench, elbows tucked. ${FAIL}` },
    { name: "Chest-Supported Upper-Back Row (elbows 45-70 deg)", sets: 2, reps: "8-12", rir: "1", rest: "120s", inputType: "weight_reps", notes: "Elbows 45-60 degrees. Turtle-shell over the pad at the bottom." },
    { name: "Single-Arm Cross-Body Cable Rear-Delt Fly", sets: 2, reps: "12-15", rir: "0", rest: "60s", inputType: "weight_reps_unilateral", notes: `Stop when the arm is in line with the torso. ${FAIL}` },
    { name: "Bench-Supported Cable Triceps Pushdown", sets: 3, reps: "8-12", rir: "0", rest: "60s", inputType: "weight_reps", notes: `60 degree bench rolled against the stack. ${FAIL} ${PARTIALS}` },
    { name: "Overhead Cable Triceps Extension", sets: 2, reps: "8-12", rir: "0", rest: "90s", inputType: "weight_reps", notes: `Seated on a high incline, elbows tucked. ${FAIL}` },
  ]),

  // ===== DAY 4 — Thursday — Legs B (hamstrings + quads) + biceps =====
  ...warmupCooldown(4, 4, "Sissy Hack Squat"),
  ...working(4, [
    { name: "Seated Leg Curl", sets: 2, reps: "8-12", rir: "0", rest: "90s", inputType: "weight_reps", notes: `Lean forward. ${FAIL}` },
    { name: "Lying Leg Curl", sets: 3, reps: "8-12", rir: "0", rest: "90s", inputType: "weight_reps", notes: `Pad under the quads. ${FAIL}` },
    { name: "Bar-Supported DB Deficit RDL", alternate: "RDL", sets: 2, reps: "8-10", rir: "1-2", rest: "120s", inputType: "weight_reps_db", notes: "PRIORITY HAMSTRINGS. Thighs braced against a fixed bar." },
    { name: "Sissy Hack Squat", alternate: "Pendulum Squat or narrow Hack Squat", sets: 2, reps: "8-12", rir: "1-2", rest: "150s", inputType: "weight_reps", notes: "Wedge under the feet, knees far over the toes. No Smith machine squat anywhere in this program." },
    { name: "DB Bulgarian Split Squat", sets: 2, reps: "8-12", rir: "1-2", rest: "90s", inputType: "weight_reps_unilateral_db", notes: "Per leg." },
    { name: "Leg Extension", sets: 3, reps: "8-12", rir: "0", rest: "60s", inputType: "weight_reps", notes: `Rolled towel behind the knees. ${FAIL} ${PARTIALS}` },
    { name: "Seated Calf Raise", sets: 4, reps: "12-15", rir: "0", rest: "20s", tempo: CALF, inputType: "weight_reps", notes: `2 s dead stop at the bottom. 15-20 s rest. ${FAIL}` },
    { name: "Preacher Curl (EZ or machine)", alternate: "Single-Arm DB Preacher Curl", sets: 3, reps: "8-12", rir: "0", rest: "90s", inputType: "weight_reps", notes: FAIL },
    { name: "Cable Curl", sets: 2, reps: "8-12", rir: "0", rest: "60s", inputType: "weight_reps", notes: `Elbows pinned back. ${FAIL} ${PARTIALS}` },
  ]),

  // ===== DAY 5 — Friday — Push B (upper chest, side delts) =====
  ...warmupCooldown(3, 5, "Low-Incline Smith Press"),
  ...working(5, [
    { name: "Leaning Single-Arm Cable Lateral Raise", sets: 2, reps: "10-15", rir: "0", rest: "60s", inputType: "weight_reps_unilateral", notes: FAIL },
    { name: "Low-Incline Smith Press", alternate: "Plate-Loaded Incline Press", sets: 2, reps: "6-10", rir: "1-2", rest: "150s", inputType: "weight_reps", notes: `20 degree bench. Upper chest. ${PARTIALS}` },
    { name: "Bench-Supported Low-to-High Cable Fly", sets: 2, reps: "8-12", rir: "0", rest: "90s", inputType: "weight_reps", notes: `Scoop the elbows up and in. ${FAIL}` },
    { name: "Seated Upper-Chest Cable Fly (90 deg bench)", sets: 2, reps: "10-12", rir: "0", rest: "90s", inputType: "weight_reps", notes: FAIL },
    { name: "Chest-Supported Incline DB Lateral Raise", sets: 2, reps: "10-15", rir: "0", rest: "60s", inputType: "weight_reps_db", notes: `45-60 degree bench. Lead out, not up. ${FAIL}` },
    { name: "Machine Lateral Raise", sets: 2, reps: "10-15", rir: "0", rest: "60s", inputType: "weight_reps", notes: FAIL },
    { name: "Cable Crunch", sets: 2, reps: "10-15", rir: "0", rest: "60s", inputType: "weight_reps", notes: "Kneeling, high to low, underhand grip." },
  ]),

  // ===== DAY 6 — Saturday — Pull B (lats + thickness, rear delts) + triceps =====
  ...warmupCooldown(2, 6, "Chest-Supported Low Row (elbow to hip)"),
  ...working(6, [
    { name: "Chest-Supported Low Row (elbow to hip)", sets: 2, reps: "8-10", rir: "1", rest: "120s", inputType: "weight_reps", notes: "PRIORITY LAT. Reach over the pad, elbows to the hips." },
    { name: "Neutral / Semi-Pronated Pulldown (shoulder-width)", sets: 2, reps: "8-10", rir: "1", rest: "120s", inputType: "weight_reps", notes: "Full stretch at the top." },
    { name: "Bench-Supported Cable Pullover", alternate: "Machine / Cable Pullover", sets: 2, reps: "10-12", rir: "0", rest: "60s", inputType: "weight_reps", notes: FAIL },
    { name: "Chest-Supported T-Bar Row (rounded pad)", alternate: "Chest-Supported Upper-Back Row (elbows 45-70 deg)", sets: 2, reps: "8-10", rir: "1", rest: "120s", inputType: "weight_reps", notes: "Elbows 45-60 degrees, chest stays on the pad." },
    { name: "Unilateral Reverse Fly (sideways on pec deck)", sets: 2, reps: "12-15", rir: "0", rest: "60s", inputType: "weight_reps_unilateral", notes: `Off-hand braced. Stop when the arm lines up with the torso. ${FAIL}` },
    { name: "Dip Machine", alternate: "Parallel Bar Dip (upright)", sets: 3, reps: "8-12", rir: "0", rest: "90s", inputType: "weight_reps", notes: `Upright torso for triceps. Controlled lowering, deep stretch. ${FAIL}` },
    { name: "Incline DB Overhead Triceps Extension", sets: 2, reps: "8-12", rir: "0", rest: "60s", inputType: "weight_reps_db", notes: `High incline, elbows tucked. ${FAIL}` },
  ]),
];
