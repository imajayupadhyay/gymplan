import { WORKOUT_META } from '../data/workoutPlan';

const TYPE_GRADIENTS = {
  push: 'from-orange-950/60 to-[#12121a]',
  pull: 'from-indigo-950/60 to-[#12121a]',
  legs: 'from-green-950/60 to-[#12121a]',
};

const TYPE_BORDER = {
  push: 'border-orange-800/40',
  pull: 'border-indigo-800/40',
  legs: 'border-green-800/40',
};

const TYPE_BADGE = {
  push: 'bg-orange-500/20 text-orange-400 border border-orange-800/40',
  pull: 'bg-indigo-500/20 text-indigo-400 border border-indigo-800/40',
  legs: 'bg-green-500/20 text-green-400 border border-green-800/40',
};

const TYPE_BTN = {
  push: 'bg-orange-500 hover:bg-orange-400 text-white',
  pull: 'bg-indigo-500 hover:bg-indigo-400 text-white',
  legs: 'bg-green-600 hover:bg-green-500 text-white',
};

const TYPE_PROGRESS = {
  push: 'bg-orange-500',
  pull: 'bg-indigo-500',
  legs: 'bg-green-500',
};

function formatDate(dateStr) {
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('en-IN', { weekday: 'long', month: 'short', day: 'numeric' });
}

export default function TodayCard({
  todayStr,
  todayVisit,
  nextWorkoutType,
  todayWorkout,
  todayProgress,
  isRestWeek,
  isSunday,
  onLogVisit,
  onStartWorkout,
  onUnlog,
}) {
  if (isSunday && !todayVisit) {
    return (
      <div className="bg-[#12121a] border border-[#252535] rounded-3xl p-6 text-center">
        <div className="text-4xl mb-3">😴</div>
        <h2 className="text-lg font-bold text-slate-100 mb-1">Sunday Rest Day</h2>
        <p className="text-sm text-slate-400 leading-relaxed">
          Sundays are always off. Rest, recover, and come back strong on Monday.
        </p>
        <div className="mt-4 px-4 py-2 bg-[#1a1a26] border border-[#252535] rounded-xl text-slate-500 text-sm">
          Muscles grow during rest, not during training 🧬
        </div>
      </div>
    );
  }

  if (isRestWeek && !todayVisit) {
    return (
      <div className="bg-[#12121a] border border-[#252535] rounded-3xl p-6 text-center">
        <div className="text-4xl mb-3">✅</div>
        <h2 className="text-lg font-bold text-slate-100 mb-1">Week Complete!</h2>
        <p className="text-sm text-slate-400 leading-relaxed">
          You hit all 3 sessions this week. Rest up and come back fresh on Monday.
        </p>
        <div className="mt-4 px-4 py-2 bg-emerald-950/40 border border-emerald-800/40 rounded-xl text-emerald-400 text-sm font-medium">
          Recovery is part of the plan 💪
        </div>
      </div>
    );
  }

  const activeType = todayVisit || nextWorkoutType;
  const meta = activeType ? WORKOUT_META[activeType] : null;

  if (!activeType || !meta) {
    return (
      <div className="bg-[#12121a] border border-[#252535] rounded-3xl p-6 text-center">
        <div className="text-3xl mb-2">🎉</div>
        <p className="text-slate-400 text-sm">Plan complete — you crushed 12 weeks!</p>
      </div>
    );
  }

  const isLogged = !!todayVisit;
  const pct = todayProgress.total > 0
    ? Math.round((todayProgress.done / todayProgress.total) * 100)
    : 0;
  const allDone = todayProgress.done >= todayProgress.total && todayProgress.total > 0;

  return (
    <div className={`bg-gradient-to-b ${TYPE_GRADIENTS[activeType]} border ${TYPE_BORDER[activeType]} rounded-3xl p-5 space-y-4`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs text-slate-500 mb-1">{formatDate(todayStr)}</p>
          <div className="flex items-center gap-2">
            <span className="text-2xl">{meta.emoji}</span>
            <h2 className="text-lg font-bold text-slate-100">{meta.label}</h2>
          </div>
          <span className={`inline-block text-xs px-2 py-0.5 rounded-full mt-1 ${TYPE_BADGE[activeType]}`}>
            {meta.description}
          </span>
        </div>
        {isLogged && (
          <button
            onClick={onUnlog}
            className="text-xs text-slate-600 hover:text-slate-400 transition-colors mt-1"
          >
            Unlog
          </button>
        )}
      </div>

      {isLogged && todayWorkout && (
        <div className="space-y-1">
          <div className="flex justify-between text-xs text-slate-400 mb-1">
            <span>{todayProgress.done} / {todayProgress.total} exercises</span>
            <span>{pct}%</span>
          </div>
          <div className="h-2 bg-[#252535] rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${TYPE_PROGRESS[activeType]}`}
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      )}

      {!isLogged && todayWorkout && (
        <p className="text-xs text-slate-500">
          {todayWorkout.exercises?.length} exercises · ~45–60 min
        </p>
      )}

      {allDone && (
        <div className="bg-emerald-950/50 border border-emerald-800/40 rounded-xl px-4 py-2.5 text-center">
          <span className="text-emerald-400 text-sm font-semibold">🎉 Session complete! Great work!</span>
        </div>
      )}

      <div className="flex gap-3">
        {!isLogged ? (
          <>
            <button
              onClick={onLogVisit}
              className={`flex-1 py-3 rounded-xl font-semibold text-sm transition-colors ${TYPE_BTN[activeType]}`}
            >
              Mark Gym Visit
            </button>
            <button
              onClick={onStartWorkout}
              className="px-4 py-3 rounded-xl text-sm text-slate-400 border border-[#252535] hover:border-[#3a3a4d] transition-colors"
            >
              Preview
            </button>
          </>
        ) : (
          <button
            onClick={onStartWorkout}
            className={`flex-1 py-3 rounded-xl font-semibold text-sm transition-colors ${TYPE_BTN[activeType]}`}
          >
            {allDone ? 'View Session' : 'Continue Workout →'}
          </button>
        )}
      </div>
    </div>
  );
}
