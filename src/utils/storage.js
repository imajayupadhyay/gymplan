const VISITS_KEY = 'gymVisits';
const COMPLETED_KEY = 'completedExercises';

let _visits = null;
let _completed = null;

function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function getVisits() {
  return readJSON(VISITS_KEY, {});
}

export function setVisit(dateStr, workoutType) {
  const visits = getVisits();
  visits[dateStr] = workoutType;
  writeJSON(VISITS_KEY, visits);
}

export function removeVisit(dateStr) {
  const visits = getVisits();
  delete visits[dateStr];
  writeJSON(VISITS_KEY, visits);
}

export function getCompleted() {
  return readJSON(COMPLETED_KEY, {});
}

export function getDateCompleted(dateStr) {
  const all = getCompleted();
  return all[dateStr] || {};
}

export function setExerciseComplete(dateStr, exerciseId, value) {
  const all = getCompleted();
  if (!all[dateStr]) all[dateStr] = {};
  if (value) {
    all[dateStr][exerciseId] = true;
  } else {
    delete all[dateStr][exerciseId];
  }
  writeJSON(COMPLETED_KEY, all);
}

export function clearAll() {
  try {
    localStorage.removeItem(VISITS_KEY);
    localStorage.removeItem(COMPLETED_KEY);
  } catch {}
}
