import TodayCard from './TodayCard';
import StatsBar from './StatsBar';
import { WORKOUT_META } from '../data/workoutPlan';

const TYPE_BADGE = {
  push: 'bg-orange-500/15 text-orange-400 border border-orange-800/30',
  pull: 'bg-indigo-500/15 text-indigo-400 border border-indigo-800/30',
  legs: 'bg-green-500/15 text-green-400 border border-green-800/30',
};

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  return 'Good evening';
}

function formatShortDate(dateStr) {
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' });
}

export default function Dashboard({ workout, onNavigate, onViewDate }) {
  const {
    todayStr,
    weekNum,
    phase,
    progressPercent,
    todayVisit,
    todayWorkout,
    nextWorkoutType,
    isRestWeek,
    isSunday,
    currentStreak,
    totalVisits,
    weeklyVisits,
    todayProgress,
    visits,
    completed,
    logTodayVisit,
    unlogTodayVisit,
    getDateCompleted,
    getWorkoutForDate,
    getWorkoutTypeForDate,
  } = workout;

  const recentVisits = Object.entries(visits)
    .sort(([a], [b]) => b.localeCompare(a))
    .slice(0, 5);

  function handleLogVisit() {
    logTodayVisit();
    onNavigate('workout');
  }

  return (
    <div className="px-4 py-5 space-y-5">
      <div>
        <p className="text-slate-500 text-sm">{getGreeting()},</p>
        <h1 className="text-2xl font-bold text-slate-100 leading-tight">Ajay 👋</h1>
      </div>

      <TodayCard
        todayStr={todayStr}
        todayVisit={todayVisit}
        nextWorkoutType={nextWorkoutType}
        todayWorkout={todayWorkout}
        todayProgress={todayProgress}
        isRestWeek={isRestWeek}
        isSunday={isSunday}
        onLogVisit={handleLogVisit}
        onStartWorkout={() => onNavigate('workout')}
        onUnlog={unlogTodayVisit}
      />

      <StatsBar
        currentStreak={currentStreak}
        totalVisits={totalVisits}
        weeklyVisits={weeklyVisits}
      />

      <div className="bg-[#12121a] border border-[#252535] rounded-2xl p-4 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-slate-200">12-Week Progress</span>
          <span className="text-xs text-slate-500">Week {weekNum} of 12</span>
        </div>
        <div className="h-2 bg-[#252535] rounded-full overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-700"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
        <div className="flex justify-between text-xs text-slate-500">
          <span className={`px-2 py-0.5 rounded-full ${
            phase === 'Foundation' ? 'bg-blue-500/20 text-blue-400' :
            phase === 'Intermediate' ? 'bg-amber-500/20 text-amber-400' :
            'bg-red-500/20 text-red-400'
          }`}>
            {phase} Phase
          </span>
          <span>{progressPercent}% complete</span>
        </div>
      </div>

      {recentVisits.length > 0 && (
        <div className="space-y-2">
          <h3 className="text-sm font-semibold text-slate-300">Recent Visits</h3>
          <div className="space-y-2">
            {recentVisits.map(([dateStr, type]) => {
              const dayCompleted = getDateCompleted(dateStr);
              const w = getWorkoutForDate(dateStr);
              const total = w?.exercises?.length || 0;
              const done = Object.keys(dayCompleted).length;
              const pct = total > 0 ? Math.round((done / total) * 100) : 0;
              const meta = WORKOUT_META[type];

              return (
                <button
                  key={dateStr}
                  onClick={() => onViewDate(dateStr)}
                  className="w-full flex items-center gap-3 bg-[#12121a] border border-[#252535] hover:border-[#3a3a4d] rounded-2xl px-4 py-3 transition-colors text-left"
                >
                  <span className="text-xl">{meta?.emoji}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-slate-200">{meta?.label}</span>
                      <span className={`text-xs px-1.5 py-0.5 rounded-full ${TYPE_BADGE[type]}`}>
                        {type}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500">{formatShortDate(dateStr)}</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <div className="text-sm font-semibold text-slate-300">{pct}%</div>
                    <div className="text-xs text-slate-600">{done}/{total}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {recentVisits.length === 0 && (
        <div className="bg-[#12121a] border border-[#252535] border-dashed rounded-2xl p-6 text-center space-y-2">
          <div className="text-3xl">🚀</div>
          <p className="text-sm font-medium text-slate-300">Start your journey!</p>
          <p className="text-xs text-slate-500">Mark today as a gym visit to begin Week 1 of your 12-week plan.</p>
        </div>
      )}
    </div>
  );
}
