import { useState, useCallback } from 'react';
import {
  getVisits, setVisit, removeVisit,
  getCompleted, getDateCompleted, setExerciseComplete,
} from '../utils/storage';
import {
  WORKOUT_PLAN, WORKOUT_TYPES, START_DATE, TOTAL_WEEKS, getPhase,
} from '../data/workoutPlan';

function toDateStr(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getWeekBounds(date) {
  const d = new Date(date);
  const day = d.getDay();
  const diffToMonday = day === 0 ? -6 : 1 - day;
  const monday = new Date(d);
  monday.setDate(d.getDate() + diffToMonday);
  const sunday = new Date(monday);
  sunday.setDate(monday.getDate() + 6);
  return { start: toDateStr(monday), end: toDateStr(sunday) };
}

function getWeekNum(today) {
  const startMs = new Date(START_DATE + 'T00:00:00').getTime();
  const todayMs = new Date(toDateStr(today) + 'T00:00:00').getTime();
  const daysDiff = Math.floor((todayMs - startMs) / 86400000);
  const week = Math.floor(daysDiff / 7) + 1;
  return Math.min(Math.max(week, 1), TOTAL_WEEKS);
}

function calculateStreak(visits) {
  let streak = 0;
  let checkDate = new Date();
  for (let i = 0; i < 52; i++) {
    const { start, end } = getWeekBounds(checkDate);
    const hasVisit = Object.keys(visits).some((d) => d >= start && d <= end);
    if (!hasVisit) break;
    streak++;
    checkDate.setDate(checkDate.getDate() - 7);
  }
  return streak;
}

export function useWorkout() {
  const [tick, setTick] = useState(0);

  const refresh = useCallback(() => setTick((t) => t + 1), []);

  const today = new Date();
  const todayStr = toDateStr(today);
  const weekNum = getWeekNum(today);
  const phase = getPhase(weekNum);
  const progressPercent = Math.round((weekNum / TOTAL_WEEKS) * 100);

  const { start: weekStart, end: weekEnd } = getWeekBounds(today);

  const isSunday = today.getDay() === 0;

  const visits = getVisits();
  const completed = getCompleted();

  const weekVisits = Object.entries(visits)
    .filter(([d]) => d >= weekStart && d <= weekEnd)
    .sort(([a], [b]) => a.localeCompare(b));

  const weeklyVisits = weekVisits.length;
  const isRestWeek = weeklyVisits >= 3;

  const todayVisit = visits[todayStr] || null;
  const nextWorkoutType = (isRestWeek || isSunday) ? null : WORKOUT_TYPES[weeklyVisits % 3];

  const activeType = todayVisit || nextWorkoutType;
  const todayWorkout = activeType && WORKOUT_PLAN[weekNum]
    ? WORKOUT_PLAN[weekNum][activeType]
    : null;

  const todayCompleted = getDateCompleted(todayStr);
  const todayExerciseCount = todayWorkout?.exercises?.length || 0;
  const todayDoneCount = Object.keys(todayCompleted).length;
  const todayProgress = { done: todayDoneCount, total: todayExerciseCount };

  const totalVisits = Object.keys(visits).length;
  const currentStreak = calculateStreak(visits);

  function logTodayVisit() {
    if (visits[todayStr]) return;
    if (!nextWorkoutType) return;
    if (isSunday) return;
    setVisit(todayStr, nextWorkoutType);
    refresh();
  }

  function unlogTodayVisit() {
    removeVisit(todayStr);
    refresh();
  }

  function toggleExercise(dateStr, exerciseId) {
    const dayCompleted = getDateCompleted(dateStr);
    const current = !!dayCompleted[exerciseId];
    setExerciseComplete(dateStr, exerciseId, !current);
    refresh();
  }

  function getWorkoutForDate(dateStr) {
    const type = visits[dateStr];
    if (!type) return null;
    const dateObj = new Date(dateStr + 'T00:00:00');
    const wk = getWeekNum(dateObj);
    return WORKOUT_PLAN[wk]?.[type] || null;
  }

  function getWorkoutTypeForDate(dateStr) {
    return visits[dateStr] || null;
  }

  return {
    todayStr,
    weekNum,
    phase,
    progressPercent,
    weekStart,
    weekEnd,

    todayVisit,
    todayWorkout,
    nextWorkoutType,
    isRestWeek,
    isSunday,

    visits,
    currentStreak,
    totalVisits,
    weeklyVisits,

    completed,
    todayCompleted,
    todayProgress,

    logTodayVisit,
    unlogTodayVisit,
    toggleExercise,
    getWorkoutForDate,
    getWorkoutTypeForDate,
    getDateCompleted,
  };
}
