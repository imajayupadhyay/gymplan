export const START_DATE = '2026-04-20';
export const TOTAL_WEEKS = 12;

export const WORKOUT_TYPES = ['push', 'pull', 'legs'];

export const WORKOUT_META = {
  push: { label: 'Push Day', description: 'Chest · Shoulders · Triceps', emoji: '🔥', color: 'orange' },
  pull: { label: 'Pull Day', description: 'Back · Biceps · Rear Delts', emoji: '💪', color: 'indigo' },
  legs: { label: 'Leg Day', description: 'Quads · Hamstrings · Calves', emoji: '⚡', color: 'green' },
};

export const PHASE_LABELS = {
  Foundation: { weeks: [1, 2, 3, 4], color: 'blue', tip: 'Focus on form and mind-muscle connection.' },
  Intermediate: { weeks: [5, 6, 7, 8], color: 'amber', tip: 'Push the weights — progressive overload is key.' },
  Advanced: { weeks: [9, 10, 11, 12], color: 'red', tip: 'Peak phase — go heavy and chase those PRs.' },
};

export function getPhase(weekNum) {
  if (weekNum <= 4) return 'Foundation';
  if (weekNum <= 8) return 'Intermediate';
  return 'Advanced';
}

export const WORKOUT_PLAN = {
  1: {
    push: {
      label: 'Push Day',
      phase: 'Foundation',
      tip: 'First push session — nail your form on bench press before adding weight.',
      exercises: [
        { id: 'p1-bench', name: 'Barbell Bench Press', sets: 3, reps: '8-10', rest: '90s', note: 'Control the descent — 2 seconds down, explode up' },
        { id: 'p1-ohp', name: 'Overhead Press', sets: 3, reps: '8-10', rest: '90s', note: 'Keep core braced, don\'t flare elbows' },
        { id: 'p1-lateral', name: 'Lateral Raise', sets: 3, reps: '12-15', rest: '60s', note: 'Light weight, lead with your elbows' },
        { id: 'p1-tripd', name: 'Tricep Pushdown', sets: 3, reps: '12-15', rest: '60s', note: 'Keep elbows pinned to your sides' },
        { id: 'p1-pushup', name: 'Push-ups', sets: 3, reps: '10-15', rest: '60s', note: 'Full range — chest touches floor' },
      ],
    },
    pull: {
      label: 'Pull Day',
      phase: 'Foundation',
      tip: 'Deadlift is king for mass — brace your core hard off the floor.',
      exercises: [
        { id: 'l1-dead', name: 'Deadlift', sets: 3, reps: '5', rest: '2min', note: 'Hinge at hips, bar stays close to body' },
        { id: 'l1-latpd', name: 'Lat Pulldown', sets: 3, reps: '10-12', rest: '90s', note: 'Pull to upper chest, squeeze lats at bottom' },
        { id: 'l1-srow', name: 'Seated Cable Row', sets: 3, reps: '10-12', rest: '90s', note: 'Drive elbows back, keep chest up' },
        { id: 'l1-dbcurl', name: 'Dumbbell Bicep Curl', sets: 3, reps: '10-12', rest: '60s', note: 'No swinging — slow and controlled' },
        { id: 'l1-facepull', name: 'Face Pull', sets: 3, reps: '15', rest: '60s', note: 'Pull to eye level, externally rotate at top' },
      ],
    },
    legs: {
      label: 'Leg Day',
      phase: 'Foundation',
      tip: 'Squat deep — below parallel for full quad and glute activation.',
      exercises: [
        { id: 'g1-squat', name: 'Barbell Squat', sets: 3, reps: '8-10', rest: '2min', note: 'Feet shoulder-width, knees track over toes' },
        { id: 'g1-lpress', name: 'Leg Press', sets: 3, reps: '12', rest: '90s', note: 'Full range, don\'t lock out at top' },
        { id: 'g1-rdl', name: 'Romanian Deadlift', sets: 3, reps: '10-12', rest: '90s', note: 'Feel the hamstring stretch at bottom' },
        { id: 'g1-lcurl', name: 'Leg Curl', sets: 3, reps: '12-15', rest: '60s', note: 'Curl fully, pause and squeeze' },
        { id: 'g1-calf', name: 'Calf Raise', sets: 3, reps: '15-20', rest: '60s', note: 'Full stretch at bottom, pause at top' },
        { id: 'g1-lext', name: 'Leg Extension', sets: 3, reps: '12', rest: '60s', note: 'Control the descent on every rep' },
      ],
    },
  },

  2: {
    push: {
      label: 'Push Day',
      phase: 'Foundation',
      tip: 'Switch to incline today — hits upper chest for a fuller look.',
      exercises: [
        { id: 'p2-bench', name: 'Barbell Bench Press', sets: 3, reps: '10', rest: '90s', note: 'Add 2.5kg vs last week if form was solid' },
        { id: 'p2-incline', name: 'Incline DB Press', sets: 3, reps: '10-12', rest: '90s', note: '30-45° angle, press straight up' },
        { id: 'p2-lateral', name: 'Lateral Raise', sets: 3, reps: '15', rest: '60s', note: 'Raise to just below shoulder height' },
        { id: 'p2-triext', name: 'Tricep Overhead Extension', sets: 3, reps: '12', rest: '60s', note: 'Long head stretch — keep elbows close' },
        { id: 'p2-mchest', name: 'Machine Chest Press', sets: 3, reps: '12', rest: '60s', note: 'Squeeze hard at full extension' },
      ],
    },
    pull: {
      label: 'Pull Day',
      phase: 'Foundation',
      tip: 'DB rows build unilateral back strength — don\'t rush the reps.',
      exercises: [
        { id: 'l2-dead', name: 'Deadlift', sets: 3, reps: '5', rest: '2min', note: 'Same weight as last week — focus on bar speed' },
        { id: 'l2-latpd', name: 'Lat Pulldown', sets: 3, reps: '12', rest: '90s', note: 'Wide grip, pull to clavicle level' },
        { id: 'l2-dbrow', name: 'Dumbbell Row', sets: 3, reps: '10-12', rest: '90s', note: 'Brace on bench, pull to hip not chest' },
        { id: 'l2-hamcurl', name: 'Hammer Curl', sets: 3, reps: '12', rest: '60s', note: 'Neutral grip — great for brachialis' },
        { id: 'l2-facepull', name: 'Face Pull', sets: 3, reps: '15', rest: '60s', note: 'Shoulder health staple — never skip it' },
      ],
    },
    legs: {
      label: 'Leg Day',
      phase: 'Foundation',
      tip: 'Goblet squat teaches you to sit into the hole — great form trainer.',
      exercises: [
        { id: 'g2-squat', name: 'Barbell Squat', sets: 3, reps: '10', rest: '2min', note: 'Slightly higher rep — focus on depth' },
        { id: 'g2-lpress', name: 'Leg Press', sets: 3, reps: '12-15', rest: '90s', note: 'Feet higher for more glute/ham activation' },
        { id: 'g2-rdl', name: 'Romanian Deadlift', sets: 3, reps: '10', rest: '90s', note: 'Hinge deep, feel the hamstring load' },
        { id: 'g2-lcurl', name: 'Leg Curl', sets: 3, reps: '12', rest: '60s', note: 'Slow eccentric on the way down' },
        { id: 'g2-calf', name: 'Standing Calf Raise', sets: 3, reps: '20', rest: '60s', note: 'Calves need high reps to grow' },
        { id: 'g2-goblet', name: 'Goblet Squat', sets: 3, reps: '12', rest: '60s', note: 'Hold DB at chest, sit deep between legs' },
      ],
    },
  },

  3: {
    push: {
      label: 'Push Day',
      phase: 'Foundation',
      tip: 'Skull crushers isolate triceps — use a weight you can control fully.',
      exercises: [
        { id: 'p3-bench', name: 'Barbell Bench Press', sets: 3, reps: '10-12', rest: '90s', note: 'Building volume — higher reps this week' },
        { id: 'p3-ohp', name: 'Overhead Press', sets: 3, reps: '10', rest: '90s', note: 'Lock out fully at top for shoulder stability' },
        { id: 'p3-incline', name: 'Incline DB Press', sets: 3, reps: '10', rest: '90s', note: 'Neutral grip option to reduce wrist strain' },
        { id: 'p3-clateral', name: 'Cable Lateral Raise', sets: 3, reps: '15', rest: '60s', note: 'Cable keeps tension throughout the range' },
        { id: 'p3-skull', name: 'Skull Crushers', sets: 3, reps: '10-12', rest: '60s', note: 'Lower bar to forehead slowly, press up fast' },
      ],
    },
    pull: {
      label: 'Pull Day',
      phase: 'Foundation',
      tip: 'Barbell curls this week — heavier than dumbbells for strength gains.',
      exercises: [
        { id: 'l3-dead', name: 'Deadlift', sets: 3, reps: '5', rest: '2min', note: 'Try adding 5kg from week 1 if form allows' },
        { id: 'l3-latpd', name: 'Lat Pulldown', sets: 3, reps: '12', rest: '90s', note: 'Try close-grip for more bicep involvement' },
        { id: 'l3-crow', name: 'Cable Row', sets: 3, reps: '12', rest: '90s', note: 'Straight bar handle — elbows tight to body' },
        { id: 'l3-bbcurl', name: 'Barbell Curl', sets: 3, reps: '10-12', rest: '60s', note: 'Stand tall, supinate wrist at top' },
        { id: 'l3-facepull', name: 'Face Pull', sets: 3, reps: '15', rest: '60s', note: 'Keep upper arms parallel to floor' },
        { id: 'l3-rearfly', name: 'Rear Delt Fly', sets: 3, reps: '15', rest: '60s', note: 'Hinged forward, squeeze shoulder blades' },
      ],
    },
    legs: {
      label: 'Leg Day',
      phase: 'Foundation',
      tip: 'Walking lunges build balance and unilateral leg strength — great for mass.',
      exercises: [
        { id: 'g3-squat', name: 'Barbell Squat', sets: 3, reps: '10-12', rest: '2min', note: 'Most reps so far — maintain perfect form' },
        { id: 'g3-lpress', name: 'Leg Press', sets: 3, reps: '12', rest: '90s', note: 'Go deeper this week for full quad stretch' },
        { id: 'g3-lcurl', name: 'Leg Curl', sets: 3, reps: '12-15', rest: '60s', note: 'Don\'t let hips rise off pad' },
        { id: 'g3-lext', name: 'Leg Extension', sets: 3, reps: '12', rest: '60s', note: 'Flex hard at top, slow on the way down' },
        { id: 'g3-calf', name: 'Calf Raise', sets: 4, reps: '15-20', rest: '60s', note: 'Extra set this week — calves are stubborn' },
        { id: 'g3-lunge', name: 'Walking Lunges', sets: 3, reps: '12 each leg', rest: '90s', note: 'Step forward, knee just above floor' },
      ],
    },
  },

  4: {
    push: {
      label: 'Push Day',
      phase: 'Foundation',
      tip: 'End of Foundation — lock in your best weights for next phase.',
      exercises: [
        { id: 'p4-bench', name: 'Barbell Bench Press', sets: 4, reps: '8', rest: '2min', note: 'Heaviest you\'ve gone — note your top weight' },
        { id: 'p4-ohp', name: 'Overhead Press', sets: 3, reps: '10', rest: '90s', note: 'Controlled tempo — no hip drive yet' },
        { id: 'p4-dbshould', name: 'DB Shoulder Press', sets: 3, reps: '10-12', rest: '90s', note: 'Seated — isolates shoulders better' },
        { id: 'p4-lateral', name: 'Lateral Raise', sets: 3, reps: '15', rest: '60s', note: 'Slow and controlled — squeeze at top' },
        { id: 'p4-tripd', name: 'Tricep Pushdown', sets: 4, reps: '12', rest: '60s', note: 'Extra set — finish strong this month' },
      ],
    },
    pull: {
      label: 'Pull Day',
      phase: 'Foundation',
      tip: 'Heaviest deadlift of the month — set a benchmark for Month 2.',
      exercises: [
        { id: 'l4-dead', name: 'Deadlift', sets: 4, reps: '5', rest: '2min', note: 'Extra set — log your best set weight' },
        { id: 'l4-latpd', name: 'Lat Pulldown', sets: 3, reps: '12', rest: '90s', note: 'Full stretch at top, hard squeeze at bottom' },
        { id: 'l4-dbrow', name: 'Dumbbell Row', sets: 4, reps: '10', rest: '90s', note: 'Try going slightly heavier than week 2' },
        { id: 'l4-incdbcurl', name: 'Incline DB Curl', sets: 3, reps: '12', rest: '60s', note: 'Arms hang back — great long head stretch' },
        { id: 'l4-facepull', name: 'Face Pull', sets: 3, reps: '15', rest: '60s', note: 'End every pull day with this — protects shoulders' },
      ],
    },
    legs: {
      label: 'Leg Day',
      phase: 'Foundation',
      tip: 'Solidify your squat — note your best set for reference in Month 2.',
      exercises: [
        { id: 'g4-squat', name: 'Barbell Squat', sets: 4, reps: '8', rest: '2min', note: 'Go slightly heavier — full depth still required' },
        { id: 'g4-lpress', name: 'Leg Press', sets: 4, reps: '12', rest: '90s', note: 'Extra set today — build that volume' },
        { id: 'g4-rdl', name: 'Romanian Deadlift', sets: 3, reps: '10', rest: '90s', note: 'Hamstring benchmark — log the weight' },
        { id: 'g4-lcurl', name: 'Leg Curl', sets: 3, reps: '12', rest: '60s', note: 'Controlled eccentric — 3 seconds down' },
        { id: 'g4-calf', name: 'Calf Raise', sets: 4, reps: '20', rest: '60s', note: 'Your calves are adapting — push the weight' },
      ],
    },
  },

  5: {
    push: {
      label: 'Push Day',
      phase: 'Intermediate',
      tip: 'Month 2 starts — 4 sets now. Expect soreness from the volume jump.',
      exercises: [
        { id: 'p5-bench', name: 'Barbell Bench Press', sets: 4, reps: '8-10', rest: '2min', note: 'Use Month 1 best weight + 2.5kg as target' },
        { id: 'p5-ohp', name: 'Overhead Press', sets: 4, reps: '8-10', rest: '90s', note: 'Four sets — push the shoulder strength' },
        { id: 'p5-incline', name: 'Incline DB Press', sets: 3, reps: '10-12', rest: '90s', note: 'Upper chest is a priority for mass' },
        { id: 'p5-clateral', name: 'Cable Lateral Raise', sets: 4, reps: '15', rest: '60s', note: 'Cable version keeps tension — go lighter' },
        { id: 'p5-cgbench', name: 'Close-Grip Bench Press', sets: 3, reps: '10', rest: '90s', note: 'Hands shoulder-width — great tricep mass builder' },
      ],
    },
    pull: {
      label: 'Pull Day',
      phase: 'Intermediate',
      tip: 'Add pull-ups if you can do 5+ — bodyweight is brutal for back mass.',
      exercises: [
        { id: 'l5-dead', name: 'Deadlift', sets: 4, reps: '5', rest: '2min', note: 'Month 2 — aim for 5-10kg more than Month 1 best' },
        { id: 'l5-pullup', name: 'Pull-up / Lat Pulldown', sets: 4, reps: '8-10', rest: '90s', note: 'Pull-ups if possible, lat pulldown if not' },
        { id: 'l5-crow', name: 'Cable Row', sets: 4, reps: '10-12', rest: '90s', note: 'Keep torso still — isolate the back' },
        { id: 'l5-bbcurl', name: 'Barbell Curl', sets: 4, reps: '10', rest: '60s', note: 'Heavier than Month 1 — progressive overload' },
        { id: 'l5-facepull', name: 'Face Pull', sets: 4, reps: '15', rest: '60s', note: 'Shoulder health is non-negotiable' },
        { id: 'l5-rearfly', name: 'Rear Delt Fly', sets: 3, reps: '15', rest: '60s', note: 'Machine or DB — both work fine' },
      ],
    },
    legs: {
      label: 'Leg Day',
      phase: 'Intermediate',
      tip: 'Front squats teach you to keep upright — great quad emphasis.',
      exercises: [
        { id: 'g5-squat', name: 'Barbell Squat', sets: 4, reps: '8-10', rest: '2min', note: 'Beat Month 1 best weight today' },
        { id: 'g5-lpress', name: 'Leg Press', sets: 4, reps: '10-12', rest: '90s', note: 'Heavier than last month — aim for progression' },
        { id: 'g5-rdl', name: 'Romanian Deadlift', sets: 4, reps: '10', rest: '90s', note: 'Heavier than Month 1 — hamstrings are growing' },
        { id: 'g5-lcurl', name: 'Leg Curl', sets: 4, reps: '10-12', rest: '60s', note: 'Extra set this month — more hamstring volume' },
        { id: 'g5-lext', name: 'Leg Extension', sets: 3, reps: '12-15', rest: '60s', note: 'Great finisher for quad pump' },
        { id: 'g5-calf', name: 'Standing Calf Raise', sets: 4, reps: '15-20', rest: '60s', note: 'Four sets now — calves need volume' },
      ],
    },
  },

  6: {
    push: {
      label: 'Push Day',
      phase: 'Intermediate',
      tip: 'Cable flyes — constant tension throughout makes them very effective.',
      exercises: [
        { id: 'p6-bench', name: 'Barbell Bench Press', sets: 4, reps: '8', rest: '2min', note: 'Heavier again — progressive overload is the goal' },
        { id: 'p6-sdbshould', name: 'Seated DB Shoulder Press', sets: 4, reps: '10', rest: '90s', note: 'Seated stabilizes — lets you push more weight' },
        { id: 'p6-incline', name: 'Incline DB Press', sets: 4, reps: '10', rest: '90s', note: 'Four sets — build that upper chest shelf' },
        { id: 'p6-cfly', name: 'Cable Fly', sets: 3, reps: '12-15', rest: '60s', note: 'Arms slightly bent, squeeze at crossover point' },
        { id: 'p6-dips', name: 'Tricep Dips', sets: 3, reps: 'to failure', rest: '90s', note: 'Lean forward slightly for more chest; upright = more tricep' },
        { id: 'p6-lateral', name: 'Lateral Raise', sets: 3, reps: '12', rest: '60s', note: 'Superset with front raise if feeling strong' },
      ],
    },
    pull: {
      label: 'Pull Day',
      phase: 'Intermediate',
      tip: 'Straight-arm pulldown torches lats — keep arms straight throughout.',
      exercises: [
        { id: 'l6-dead', name: 'Deadlift', sets: 4, reps: '5', rest: '2min', note: 'Week 6 — should be feeling strong on the pull' },
        { id: 'l6-pullup', name: 'Pull-up', sets: 4, reps: '6-8', rest: '90s', note: 'Add a band if needed — full range required' },
        { id: 'l6-csdbrow', name: 'Chest-Supported DB Row', sets: 4, reps: '10-12', rest: '90s', note: 'Chest on incline bench — zero momentum possible' },
        { id: 'l6-hamcurl', name: 'Hammer Curl', sets: 4, reps: '12', rest: '60s', note: 'Brachialis growth makes bicep look bigger' },
        { id: 'l6-facepull', name: 'Face Pull', sets: 4, reps: '15', rest: '60s', note: 'Rotator cuff health — always do this' },
        { id: 'l6-sapd', name: 'Straight-Arm Pulldown', sets: 3, reps: '12', rest: '60s', note: 'Great lat isolation at end of session' },
      ],
    },
    legs: {
      label: 'Leg Day',
      phase: 'Intermediate',
      tip: 'Hack squats hit quads differently — great variation for full development.',
      exercises: [
        { id: 'g6-squat', name: 'Barbell Squat', sets: 4, reps: '8', rest: '2min', note: 'Keep grinding the progression' },
        { id: 'g6-hack', name: 'Hack Squat', sets: 3, reps: '10-12', rest: '90s', note: 'Machine or barbell hack — quad focused' },
        { id: 'g6-lpress', name: 'Leg Press', sets: 4, reps: '12', rest: '90s', note: 'Four sets — build leg volume' },
        { id: 'g6-rdl', name: 'Romanian Deadlift', sets: 4, reps: '10', rest: '90s', note: 'Heaviest RDL yet — feel that hamstring load' },
        { id: 'g6-llcurl', name: 'Lying Leg Curl', sets: 4, reps: '12', rest: '60s', note: 'Different angle than seated — both are useful' },
        { id: 'g6-scalf', name: 'Seated Calf Raise', sets: 4, reps: '15', rest: '60s', note: 'Seated hits soleus — different to standing' },
      ],
    },
  },

  7: {
    push: {
      label: 'Push Day',
      phase: 'Intermediate',
      tip: 'Arnold press hits all three deltoid heads — great for full shoulder development.',
      exercises: [
        { id: 'p7-bench', name: 'Barbell Bench Press', sets: 4, reps: '6-8', rest: '2min', note: 'Heavier — rep range drops for strength' },
        { id: 'p7-ohp', name: 'Overhead Press', sets: 4, reps: '8', rest: '90s', note: 'Shoulder strength benchmark — log it' },
        { id: 'p7-ibbp', name: 'Incline Barbell Press', sets: 4, reps: '8-10', rest: '90s', note: 'Heavier than incline DB — load it up' },
        { id: 'p7-arnold', name: 'Arnold Press', sets: 3, reps: '12', rest: '90s', note: 'Rotate palms inward to outward through the press' },
        { id: 'p7-skull', name: 'Skull Crushers', sets: 4, reps: '10', rest: '60s', note: 'EZ bar reduces wrist strain' },
        { id: 'p7-lateral', name: 'Lateral Raise', sets: 4, reps: '15', rest: '60s', note: 'Four sets — deltoids need volume' },
      ],
    },
    pull: {
      label: 'Pull Day',
      phase: 'Intermediate',
      tip: 'Pendlay rows are explosive and brutal — great for thickness.',
      exercises: [
        { id: 'l7-dead', name: 'Deadlift', sets: 4, reps: '4-5', rest: '2min', note: 'Going heavy — 90% of max effort' },
        { id: 'l7-latpd', name: 'Lat Pulldown', sets: 4, reps: '8', rest: '90s', note: 'Weighted version if at gym — go heavier' },
        { id: 'l7-pendlay', name: 'Pendlay Row', sets: 4, reps: '8-10', rest: '90s', note: 'Dead stop each rep from floor — explosive pull' },
        { id: 'l7-preacher', name: 'Preacher Curl', sets: 4, reps: '10-12', rest: '60s', note: 'Isolates short head — huge bicep peak builder' },
        { id: 'l7-facepull', name: 'Face Pull', sets: 4, reps: '15', rest: '60s', note: 'Shoulder longevity — never skip' },
        { id: 'l7-rearfly', name: 'Rear Delt Fly', sets: 4, reps: '15', rest: '60s', note: 'Rear delts are chronically undertrained — fix that' },
      ],
    },
    legs: {
      label: 'Leg Day',
      phase: 'Intermediate',
      tip: 'Bulgarian split squats are hard but incredible for quad and glute mass.',
      exercises: [
        { id: 'g7-squat', name: 'Barbell Squat', sets: 4, reps: '6-8', rest: '2min', note: 'Heavier squat — building strength now' },
        { id: 'g7-lpress', name: 'Leg Press', sets: 4, reps: '10', rest: '90s', note: 'Challenge yourself — this should be hard' },
        { id: 'g7-bss', name: 'Bulgarian Split Squat', sets: 3, reps: '10 each', rest: '90s', note: 'Rear foot elevated — knee doesn\'t touch floor' },
        { id: 'g7-lcurl', name: 'Leg Curl', sets: 4, reps: '10-12', rest: '60s', note: 'Stronger hammies = better squat' },
        { id: 'g7-calf', name: 'Calf Raise', sets: 4, reps: '15-20', rest: '60s', note: 'Four sets — keep the calf volume high' },
        { id: 'g7-lext', name: 'Leg Extension', sets: 3, reps: '12', rest: '60s', note: 'Quad finisher — great pump to end on' },
      ],
    },
  },

  8: {
    push: {
      label: 'Push Day',
      phase: 'Intermediate',
      tip: 'Peak volume week of Month 2 — this is the hardest push session yet.',
      exercises: [
        { id: 'p8-bench', name: 'Barbell Bench Press', sets: 4, reps: '10', rest: '90s', note: 'Higher reps this week — volume peak' },
        { id: 'p8-ohp', name: 'Overhead Press', sets: 4, reps: '10', rest: '90s', note: 'Volume-focused — moderate weight, full reps' },
        { id: 'p8-incline', name: 'Incline DB Press', sets: 4, reps: '10', rest: '90s', note: 'Four sets — most volume you\'ve done on incline' },
        { id: 'p8-clateral', name: 'Cable Lateral Raise', sets: 4, reps: '15', rest: '60s', note: 'Cables give consistent tension — perfect for delts' },
        { id: 'p8-tripd', name: 'Tricep Pushdown', sets: 4, reps: '12', rest: '60s', note: 'End strong — four tough sets' },
      ],
    },
    pull: {
      label: 'Pull Day',
      phase: 'Intermediate',
      tip: 'Eight pull-ups per set — if you can\'t, do lat pulldown at high weight.',
      exercises: [
        { id: 'l8-dead', name: 'Deadlift', sets: 4, reps: '5', rest: '2min', note: 'End of Month 2 — best deadlift weight so far' },
        { id: 'l8-pullup', name: 'Pull-up', sets: 4, reps: '8', rest: '90s', note: 'Use assistance band if needed — full reps matter' },
        { id: 'l8-crow', name: 'Cable Row', sets: 4, reps: '10', rest: '90s', note: 'Squeeze every rep at peak contraction' },
        { id: 'l8-bbcurl', name: 'Barbell Curl', sets: 4, reps: '10', rest: '60s', note: 'Heaviest barbell curl of Month 2' },
        { id: 'l8-hamcurl', name: 'Hammer Curl', sets: 3, reps: '12', rest: '60s', note: 'Brachialis finisher for arm thickness' },
        { id: 'l8-facepull', name: 'Face Pull', sets: 4, reps: '15', rest: '60s', note: 'Month 2 done — shoulders are healthy' },
      ],
    },
    legs: {
      label: 'Leg Day',
      phase: 'Intermediate',
      tip: 'Five sets of calf raises — your calves should be visibly growing by now.',
      exercises: [
        { id: 'g8-squat', name: 'Barbell Squat', sets: 4, reps: '10', rest: '2min', note: 'Volume peak — higher reps at moderate weight' },
        { id: 'g8-lpress', name: 'Leg Press', sets: 4, reps: '12', rest: '90s', note: 'Heaviest leg press of Month 2' },
        { id: 'g8-rdl', name: 'Romanian Deadlift', sets: 4, reps: '10', rest: '90s', note: 'Hamstring volume peak' },
        { id: 'g8-lcurl', name: 'Leg Curl', sets: 4, reps: '12', rest: '60s', note: 'Four sets — hammies have grown' },
        { id: 'g8-lext', name: 'Leg Extension', sets: 4, reps: '12', rest: '60s', note: 'Quad finisher — four sets this week' },
        { id: 'g8-calf', name: 'Calf Raise', sets: 5, reps: '20', rest: '60s', note: 'Five sets — end Month 2 strong' },
      ],
    },
  },

  9: {
    push: {
      label: 'Push Day',
      phase: 'Advanced',
      tip: 'Month 3 — 5×5 bench press. This is where real strength is built.',
      exercises: [
        { id: 'p9-bench', name: 'Barbell Bench Press', sets: 5, reps: '5', rest: '2-3min', note: 'Heavy 5×5 — log your best set for PR tracking' },
        { id: 'p9-ohp', name: 'Overhead Press', sets: 4, reps: '6-8', rest: '2min', note: 'Heavier than any month — strength focus' },
        { id: 'p9-incline', name: 'Incline DB Press', sets: 4, reps: '8-10', rest: '90s', note: 'Upper chest accessory after main lift' },
        { id: 'p9-lateral', name: 'Lateral Raise', sets: 4, reps: '15', rest: '60s', note: 'Delts need volume even in strength phase' },
        { id: 'p9-skull', name: 'Skull Crushers', sets: 4, reps: '8-10', rest: '60s', note: 'Heaviest skull crushers yet' },
        { id: 'p9-cgbench', name: 'Close-Grip Bench Press', sets: 3, reps: '8', rest: '90s', note: 'Tricep strength builder — press heavy' },
      ],
    },
    pull: {
      label: 'Pull Day',
      phase: 'Advanced',
      tip: 'Weighted pull-ups — add a plate if you can do 10+ bodyweight reps.',
      exercises: [
        { id: 'l9-dead', name: 'Deadlift', sets: 5, reps: '3-5', rest: '3min', note: 'Month 3 deadlift — aim for lifetime best weight' },
        { id: 'l9-wpullup', name: 'Weighted Pull-up', sets: 4, reps: '6-8', rest: '2min', note: 'Belt + plate if possible — strength matters' },
        { id: 'l9-bbrow', name: 'Barbell Row', sets: 4, reps: '8', rest: '90s', note: 'Pendlay style — explosive off the floor' },
        { id: 'l9-crow', name: 'Cable Row', sets: 4, reps: '10', rest: '90s', note: 'Accessory volume after heavy rows' },
        { id: 'l9-bbcurl', name: 'Barbell Curl', sets: 4, reps: '8-10', rest: '60s', note: 'Heavier curls — Month 3 strength standards' },
        { id: 'l9-facepull', name: 'Face Pull', sets: 5, reps: '15', rest: '60s', note: 'Five sets — high volume shoulder health work' },
      ],
    },
    legs: {
      label: 'Leg Day',
      phase: 'Advanced',
      tip: 'Five sets of squats — this is heavy work. Take full rest between sets.',
      exercises: [
        { id: 'g9-squat', name: 'Barbell Squat', sets: 5, reps: '5', rest: '3min', note: 'Heavy 5×5 — push for a squat PR this month' },
        { id: 'g9-lpress', name: 'Leg Press', sets: 4, reps: '8-10', rest: '90s', note: 'Heavy leg press — progressive overload' },
        { id: 'g9-rdl', name: 'Romanian Deadlift', sets: 4, reps: '8-10', rest: '90s', note: 'Hamstring strength builder' },
        { id: 'g9-lcurl', name: 'Leg Curl', sets: 4, reps: '10', rest: '60s', note: 'Controlled reps — quality over speed' },
        { id: 'g9-bss', name: 'Bulgarian Split Squat', sets: 3, reps: '8 each', rest: '90s', note: 'Add DBs for extra load this month' },
        { id: 'g9-calf', name: 'Calf Raise', sets: 5, reps: '15-20', rest: '60s', note: 'Five sets — finish legs strong' },
      ],
    },
  },

  10: {
    push: {
      label: 'Push Day',
      phase: 'Advanced',
      tip: '5×5 on both bench AND overhead press — strongest push session of the plan.',
      exercises: [
        { id: 'p10-bench', name: 'Barbell Bench Press', sets: 5, reps: '5', rest: '3min', note: 'Heavier than last week — add 2.5kg if possible' },
        { id: 'p10-ohp', name: 'Overhead Press', sets: 5, reps: '5', rest: '2min', note: '5×5 OHP — overhead strength is a great mass builder' },
        { id: 'p10-ibbp', name: 'Incline Barbell Press', sets: 4, reps: '6-8', rest: '90s', note: 'Barbell incline for more load than DB' },
        { id: 'p10-cfly', name: 'Cable Fly', sets: 4, reps: '12', rest: '60s', note: 'Great pump finisher after heavy pressing' },
        { id: 'p10-tripd', name: 'Tricep Pushdown', sets: 5, reps: '10', rest: '60s', note: 'Five sets — maximum tricep volume' },
        { id: 'p10-lateral', name: 'Lateral Raise', sets: 4, reps: '15', rest: '60s', note: 'Wide delts make waist look smaller — always do these' },
      ],
    },
    pull: {
      label: 'Pull Day',
      phase: 'Advanced',
      tip: 'Five sets of weighted pull-ups — this is elite-level back work.',
      exercises: [
        { id: 'l10-dead', name: 'Deadlift', sets: 5, reps: '3', rest: '3min', note: 'Triple sets — very heavy, 90-95% max effort' },
        { id: 'l10-wpullup', name: 'Weighted Pull-up', sets: 5, reps: '5-6', rest: '2min', note: 'Five heavy sets — back width will show results' },
        { id: 'l10-pendlay', name: 'Pendlay Row', sets: 4, reps: '6-8', rest: '90s', note: 'Heaviest rows of the plan' },
        { id: 'l10-latpd', name: 'Lat Pulldown', sets: 4, reps: '10', rest: '60s', note: 'Accessory volume — squeeze hard each rep' },
        { id: 'l10-bbcurl', name: 'Barbell Curl', sets: 5, reps: '8', rest: '60s', note: 'Five sets — bicep volume peak' },
        { id: 'l10-facepull', name: 'Face Pull', sets: 4, reps: '15', rest: '60s', note: 'Shoulder health maintained through Month 3' },
      ],
    },
    legs: {
      label: 'Leg Day',
      phase: 'Advanced',
      tip: 'Hack squats feel brutal after 5×5 squats — that\'s the point.',
      exercises: [
        { id: 'g10-squat', name: 'Barbell Squat', sets: 5, reps: '5', rest: '3min', note: 'Beat last week if possible — log your best set' },
        { id: 'g10-hack', name: 'Hack Squat', sets: 4, reps: '8-10', rest: '90s', note: 'Machine hack — different quad stimulus' },
        { id: 'g10-lpress', name: 'Leg Press', sets: 4, reps: '10', rest: '90s', note: 'Heavy leg press volume' },
        { id: 'g10-rdl', name: 'Romanian Deadlift', sets: 4, reps: '8', rest: '90s', note: 'Heaviest RDL of the plan' },
        { id: 'g10-lcurl', name: 'Leg Curl', sets: 5, reps: '10', rest: '60s', note: 'Five sets — hamstring peak volume' },
        { id: 'g10-calf', name: 'Standing Calf Raise', sets: 5, reps: '15-20', rest: '60s', note: 'Five sets — calves should be noticeably bigger' },
      ],
    },
  },

  11: {
    push: {
      label: 'Push Day',
      phase: 'Advanced',
      tip: 'Heavy singles incoming next week — build momentum this week.',
      exercises: [
        { id: 'p11-bench', name: 'Barbell Bench Press', sets: 4, reps: '4-6', rest: '3min', note: 'Near-max effort — setting up for Week 12 PR' },
        { id: 'p11-ohp', name: 'Overhead Press', sets: 4, reps: '6', rest: '2min', note: 'Heavy six reps — log the weight' },
        { id: 'p11-incline', name: 'Incline DB Press', sets: 5, reps: '8', rest: '90s', note: 'Five sets — upper chest volume peak' },
        { id: 'p11-arnold', name: 'Arnold Press', sets: 4, reps: '10', rest: '90s', note: 'Hit all three heads before the final week' },
        { id: 'p11-cgbench', name: 'Close-Grip Bench Press', sets: 4, reps: '8', rest: '90s', note: 'Tricep strength — strong triceps = stronger bench' },
        { id: 'p11-clateral', name: 'Cable Lateral Raise', sets: 5, reps: '15', rest: '60s', note: 'Peak delt volume this week' },
      ],
    },
    pull: {
      label: 'Pull Day',
      phase: 'Advanced',
      tip: 'Heavy deadlifts and dense back volume — preparing for your Week 12 PR.',
      exercises: [
        { id: 'l11-dead', name: 'Deadlift', sets: 4, reps: '3-5', rest: '3min', note: 'Near-max effort — prep for Week 12 PR attempt' },
        { id: 'l11-pullup', name: 'Pull-up', sets: 5, reps: '6-8', rest: '90s', note: 'Five sets — bodyweight pull-up volume peak' },
        { id: 'l11-bbrow', name: 'Barbell Row', sets: 5, reps: '6-8', rest: '90s', note: 'Five sets — back thickness peak' },
        { id: 'l11-hamcurl', name: 'Hammer Curl', sets: 5, reps: '10', rest: '60s', note: 'Five sets — arm thickness builder' },
        { id: 'l11-facepull', name: 'Face Pull', sets: 5, reps: '15', rest: '60s', note: 'Final high-volume face pull week' },
        { id: 'l11-sapd', name: 'Straight-Arm Pulldown', sets: 4, reps: '12', rest: '60s', note: 'Lat isolation finisher' },
      ],
    },
    legs: {
      label: 'Leg Day',
      phase: 'Advanced',
      tip: 'Peak leg volume — your legs should look dramatically different vs Month 1.',
      exercises: [
        { id: 'g11-squat', name: 'Barbell Squat', sets: 4, reps: '4-6', rest: '3min', note: 'Near-max squat — setting up for Week 12 PR' },
        { id: 'g11-lpress', name: 'Leg Press', sets: 5, reps: '8-10', rest: '90s', note: 'Five sets — leg press volume peak' },
        { id: 'g11-hack', name: 'Hack Squat', sets: 4, reps: '10', rest: '90s', note: 'Great quad builder before the final week' },
        { id: 'g11-bss', name: 'Bulgarian Split Squat', sets: 4, reps: '8 each', rest: '90s', note: 'Heaviest BSS of the plan — challenge yourself' },
        { id: 'g11-llcurl', name: 'Lying Leg Curl', sets: 5, reps: '10', rest: '60s', note: 'Five sets — hamstring volume peak' },
        { id: 'g11-calf', name: 'Calf Raise', sets: 5, reps: '15-20', rest: '60s', note: 'Final peak volume calf session' },
      ],
    },
  },

  12: {
    push: {
      label: 'Push Day — PR Week',
      phase: 'Advanced',
      tip: 'PR attempt day! Warm up well, go heavy on bench, leave it all in the gym.',
      exercises: [
        { id: 'p12-bench', name: 'Barbell Bench Press — PR Attempt', sets: 4, reps: '3, 3, 1 (max)', rest: '3-4min', note: '3×3 to warm up, then attempt your 1-rep max — PERSONAL RECORD!' },
        { id: 'p12-ohp', name: 'Overhead Press', sets: 4, reps: '5', rest: '2min', note: 'Heavy overhead — log your 5-rep best' },
        { id: 'p12-incline', name: 'Incline DB Press', sets: 4, reps: '8', rest: '90s', note: 'Strong set after the PR — you\'ve earned it' },
        { id: 'p12-mchest', name: 'Machine Chest Press', sets: 3, reps: '12', rest: '60s', note: 'Burnout set — full pump to finish' },
        { id: 'p12-tripd', name: 'Tricep Pushdown', sets: 4, reps: '10', rest: '60s', note: 'Finish those triceps strong' },
        { id: 'p12-lateral', name: 'Lateral Raise', sets: 4, reps: '15', rest: '60s', note: 'Final lateral raise session — celebrate 12 weeks!' },
      ],
    },
    pull: {
      label: 'Pull Day — PR Week',
      phase: 'Advanced',
      tip: 'Deadlift PR — you\'ve been building to this for 12 weeks. Go get it.',
      exercises: [
        { id: 'l12-dead', name: 'Deadlift — PR Attempt', sets: 4, reps: '3, 3, 1 (max)', rest: '3-4min', note: 'Build to your 1-rep max — 12 weeks of work comes down to this' },
        { id: 'l12-pullup', name: 'Pull-up', sets: 4, reps: 'max reps', rest: '90s', note: 'How many can you do now vs Week 1? Big improvement!' },
        { id: 'l12-bbrow', name: 'Barbell Row', sets: 4, reps: '6', rest: '90s', note: 'Heavy row to finish the back work' },
        { id: 'l12-latpd', name: 'Lat Pulldown', sets: 4, reps: '10', rest: '60s', note: 'Final lat pulldown — squeeze every rep' },
        { id: 'l12-bbcurl', name: 'Barbell Curl', sets: 4, reps: '8', rest: '60s', note: 'Final barbell curl — compare to Week 1 weight' },
        { id: 'l12-facepull', name: 'Face Pull', sets: 4, reps: '15', rest: '60s', note: 'Healthy shoulders throughout — great job!' },
      ],
    },
    legs: {
      label: 'Leg Day — PR Week',
      phase: 'Advanced',
      tip: 'Final leg day — squat PR attempt. 12 weeks of work, trust the process.',
      exercises: [
        { id: 'g12-squat', name: 'Barbell Squat — PR Attempt', sets: 4, reps: '3, 3, 1 (max)', rest: '3-4min', note: 'Build to a 1-rep max — log your all-time squat best!' },
        { id: 'g12-lpress', name: 'Leg Press', sets: 4, reps: '8', rest: '90s', note: 'Heaviest leg press of the entire plan' },
        { id: 'g12-rdl', name: 'Romanian Deadlift', sets: 4, reps: '8', rest: '90s', note: 'Final RDL — feel how much stronger your hamstrings are' },
        { id: 'g12-lcurl', name: 'Leg Curl', sets: 4, reps: '10', rest: '60s', note: 'Compare reps/weight to Week 1 — huge progress' },
        { id: 'g12-bss', name: 'Bulgarian Split Squat', sets: 3, reps: '10 each', rest: '90s', note: 'Final unilateral work — strong and balanced' },
        { id: 'g12-calf', name: 'Calf Raise', sets: 4, reps: '20', rest: '60s', note: 'Final calf session — 12 weeks of dedication done!' },
      ],
    },
  },
};
