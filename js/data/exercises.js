// Muscle groups and the fractional credit each exercise contributes to them.
// One set of Incline DB Press counts as 1.0 chest sets and 0.5 triceps sets.
// Every fraction is editable in Settings.
//
// Kept deliberately coarse: a group earns its place only if you would actually
// program work for it. Muscles that only ever come along for the ride (forearms
// under every curl, front delts under every press) inflated the list without
// ever changing a training decision, so they are not tracked.
//
// Targets are budgeted against a real week rather than picked per muscle in
// isolation: three sessions of ~18 sets, at roughly 1.5 credits per real set,
// is about 80-85 credits to spend. Ordered by priority, so the top of the
// screen is the work that matters most.
export const MUSCLES = [
  { id: 'chest',      name: 'Chest',      target: 12 },
  { id: 'biceps',     name: 'Biceps',     target: 12 },
  { id: 'triceps',    name: 'Triceps',    target: 12 },
  { id: 'side_delts', name: 'Side Delts', target: 10 },
  { id: 'back',       name: 'Back',       target: 9 },
  { id: 'rear_delts', name: 'Rear Delts', target: 6 },
  { id: 'quads',      name: 'Quads',      target: 8 },
  { id: 'hamstrings', name: 'Hamstrings', target: 6 },
  { id: 'glutes',     name: 'Glutes',     target: 6 },
];

export const MUSCLE_NAME = Object.fromEntries(MUSCLES.map(m => [m.id, m.name]));

// Every exercise in the Hevy export.
export const EXERCISES = [
  { name: 'Incline Bench Press (Dumbbell)',        muscles: { chest: 1, triceps: 0.5 } },
  { name: 'Chest Fly (Machine)',                   muscles: { chest: 1 } },
  // No hamstrings: they barely lengthen under load in a leg press, and studies
  // find no meaningful hamstring growth from it.
  { name: 'Leg Press (Machine)',                   muscles: { quads: 1, glutes: 0.5 } },
  { name: 'Lat Pulldown (Cable)',                  muscles: { back: 1, biceps: 0.5 } },
  { name: 'Seated Incline Curl (Dumbbell)',        muscles: { biceps: 1 } },
  { name: 'Lateral Raise (Cable)',                 muscles: { side_delts: 1 } },
  { name: 'Leg Extension (Machine)',               muscles: { quads: 1 } },
  { name: 'Overhead Triceps Extension (Cable)',    muscles: { triceps: 1 } },
  { name: 'Bicep Curl (Cable)',                    muscles: { biceps: 1 } },
  { name: 'Lying Leg Curl (Machine)',              muscles: { hamstrings: 1 } },
  { name: 'Iso-Lateral Row (Machine)',             muscles: { back: 1, biceps: 0.5, rear_delts: 0.25 } },
  // Mostly glute medius, so it does not earn a full glute set.
  { name: 'Hip Abduction (Machine)',               muscles: { glutes: 0.5 } },
  { name: 'Face Pull',                             muscles: { rear_delts: 1, back: 0.25 } },
  { name: 'Triceps Pushdown',                      muscles: { triceps: 1 } },
  { name: 'Dead Bug',                              muscles: {} },
  { name: 'Seated Dip Machine',                    muscles: { triceps: 1, chest: 0.5 } },
  { name: 'Iso-Lateral Chest Press (Machine)',     muscles: { chest: 1, triceps: 0.5 } },
  { name: 'Triceps Pressdown',                     muscles: { triceps: 1 } },
  { name: 'Rear Delt Reverse Fly (Machine)',       muscles: { rear_delts: 1, back: 0.25 } },
  // Not credited to Back: shrugs add nothing to lat width, and Traps is not a
  // tracked group, so it counts toward nothing.
  { name: 'Shrug (Cable)',                         muscles: {} },
  { name: 'Seated Leg Curl (Machine)',             muscles: { hamstrings: 1 } },
  { name: 'Bicep Curl (Barbell)',                  muscles: { biceps: 1 } },
  { name: 'Chest Supported Incline Row (Dumbbell)',muscles: { back: 1, biceps: 0.5, rear_delts: 0.5 } },
  { name: 'Back Extension (Weighted Hyperextension)', muscles: { glutes: 0.75, hamstrings: 0.75 } },
  { name: 'Lunge (Dumbbell)',                      muscles: { quads: 1, glutes: 1, hamstrings: 0.25 } },
  // Mostly front delts (untracked). Pressing overhead does little for the chest.
  { name: 'Shoulder Press (Dumbbell)',             muscles: { side_delts: 0.5, triceps: 0.5 } },
  { name: 'Preacher Curl (Barbell)',               muscles: { biceps: 1 } },
  { name: 'Lat Pulldown (Machine)',                muscles: { back: 1, biceps: 0.5 } },
  // Back here means lats and upper back, which a deadlift only holds still, so
  // it earns half. The trap bar's upright torso shifts work toward the quads.
  { name: 'Deadlift (Trap bar)',                   muscles: { back: 0.5, glutes: 1, hamstrings: 0.5, quads: 0.75 } },
  { name: 'Pull Up',                               muscles: { back: 1, biceps: 0.5 } },
  { name: 'Cable Core Pallof Press',               muscles: {} },
  // Calves are not a tracked group.
  { name: 'Calf Press (Machine)',                  muscles: {} },
];

// For an exercise with no mapping - one created in the app or brought in by an
// import - guess from its name, so it counts toward something before anyone
// has mapped it by hand. A mapping set in Settings always wins. Most specific
// patterns first: "leg curl" must hit hamstrings before "curl" hits biceps.
const GUESSES = [
  [/calf|calves|shrug|dead ?bug|plank|crunch|pallof|sit.?up|leg raise|knee raise|russian twist|wood ?chop|ab wheel|rollout|\bcore\b|\babs?\b|oblique|wrist|forearm|adduct/, {}],
  [/leg curl|hamstring curl|nordic|glute.?ham/, { hamstrings: 1 }],
  [/romanian|\brdl\b|stiff.?leg|good ?morning/, { hamstrings: 1, glutes: 0.5 }],
  [/hyperextension|back extension/, { glutes: 0.75, hamstrings: 0.75 }],
  [/deadlift/, { back: 0.5, glutes: 1, hamstrings: 0.5, quads: 0.75 }],
  [/swing/, { glutes: 1, hamstrings: 0.5 }],
  [/hip thrust|glute bridge|glute kickback|cable kickback|\bglute/, { glutes: 1 }],
  [/abduct/, { glutes: 0.5 }],
  [/leg extension/, { quads: 1 }],
  [/lunge|split squat|step.?up/, { quads: 1, glutes: 1 }],
  [/squat|leg press|hack/, { quads: 1, glutes: 0.5 }],
  [/\bdips?\b/, { triceps: 1, chest: 0.5 }],
  [/tricep|pushdown|pressdown|skull|kickback|close.?grip|french press/, { triceps: 1 }],
  [/curl/, { biceps: 1 }],
  [/rear delt|reverse fly|reverse flye|reverse pec|face pull/, { rear_delts: 1, back: 0.25 }],
  [/lateral raise|side raise|upright row|y.?raise/, { side_delts: 1 }],
  [/pullover|straight.?arm/, { back: 1 }],
  [/pulldown|pull.?ups?\b|chin.?ups?\b|\blat\b/, { back: 1, biceps: 0.5 }],
  [/\brows?\b|rowing/, { back: 1, biceps: 0.5, rear_delts: 0.25 }],
  [/shoulder press|overhead press|military|arnold|\bohp\b/, { side_delts: 0.5, triceps: 0.5 }],
  [/\bfly\b|\bflye|pec deck|crossover/, { chest: 1 }],
  [/bench|chest press|push.?ups?\b|press/, { chest: 1, triceps: 0.5 }],
];

export function guessMuscles(name) {
  const n = String(name).toLowerCase();
  for (const [re, muscles] of GUESSES) if (re.test(n)) return { ...muscles };
  return {};
}
