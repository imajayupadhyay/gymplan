import { WORKOUT_META } from '../data/workoutPlan';
import ExerciseItem from './ExerciseItem';

const TYPE_BADGE = {
  push: 'bg-orange-500/20 text-orange-400 border border-orange-800/40',
  pull: 'bg-indigo-500/20 text-indigo-400 border border-indigo-800/40',
  legs: 'bg-green-500/20 text-green-400 border border-green-800/40',
};

const TYPE_PROGRESS = {
  push: 'bg-orange-500',
  pull: 'bg-indigo-500',
  legs: 'bg-green-500',
};

const TYPE_BTN = {
  push: 'bg-orange-500 hover:bg-orange-400',
  pull: 'bg-indigo-500 hover:bg-indigo-400',
  legs: 'bg-green-600 hover:bg-green-500',
};

function formatDate(dateStr) {
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('en-IN', { weekday: 'long', month: 'long', day: 'numeric' });
}

export default function WorkoutDetail({
  dateStr,
  workout,
  workoutType,
  completed,
  onToggle,
  onBack,
  isToday,
  onLogVisit,
}) {
  const meta = workoutType ? WORKOUT_META[workoutType] : null;
  const isReadOnly = !isToday;

  const exercises = workout?.exercises || [];
  const doneCount = exercises.filter((ex) => completed[ex.id]).length;
  const total = exercises.length;
  const pct = total > 0 ? Math.round((doneCount / total) * 100) : 0;
  const allDone = doneCount >= total && total > 0;

  const hasVisit = !!workoutType && !!workout;

  return (
    <div className="px-4 py-5 space-y-5">
      <div className="flex items-center gap-3">
        <button
          onClick={onBack}
          className="w-9 h-9 flex items-center justify-center rounded-xl bg-[#1a1a26] border border-[#252535] text-slate-400 hover:text-slate-100 transition-colors"
        >
          ←
        </button>
        <div>
          <p className="text-xs text-slate-500">{formatDate(dateStr)}{!isToday ? ' · Past session' : ''}</p>
          {meta && (
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-lg">{meta.emoji}</span>
              <span className="text-base font-bold text-slate-100">{workout?.label || meta.label}</span>
            </div>
          )}
        </div>
      </div>

      {meta && (
        <div className="flex items-center gap-2 flex-wrap">
          <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${TYPE_BADGE[workoutType]}`}>
            {meta.description}
          </span>
          {workout?.phase && (
            <span className="text-xs px-2.5 py-1 rounded-full bg-[#1a1a26] border border-[#252535] text-slate-400">
              {workout.phase} Phase
            </span>
          )}
        </div>
      )}

      {!hasVisit && isToday && (
        <div className="bg-[#1a1a26] border border-[#252535] rounded-2xl p-5 text-center space-y-3">
          <div className="text-3xl">🏋️</div>
          <p className="text-slate-300 text-sm font-medium">Log your gym visit to start tracking exercises</p>
          <button
            onClick={onLogVisit}
            className="w-full py-3 rounded-xl font-semibold text-sm text-white bg-indigo-500 hover:bg-indigo-400 transition-colors"
          >
            Mark Gym Visit
          </button>
        </div>
      )}

      {!hasVisit && !isToday && (
        <div className="bg-[#1a1a26] border border-[#252535] rounded-2xl p-5 text-center">
          <p className="text-slate-500 text-sm">No workout logged for this day.</p>
        </div>
      )}

      {hasVisit && workout?.tip && (
        <div className="bg-[#1a1a26] border border-[#252535] rounded-2xl px-4 py-3 flex gap-3 items-start">
          <span className="text-base mt-0.5">💡</span>
          <p className="text-sm text-slate-400 leading-relaxed">{workout.tip}</p>
        </div>
      )}

      {hasVisit && total > 0 && (
        <div className="space-y-2">
          <div className="flex justify-between text-xs text-slate-400">
            <span>{doneCount} / {total} done</span>
            <span>{pct}%</span>
          </div>
          <div className="h-2 bg-[#252535] rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${TYPE_PROGRESS[workoutType]}`}
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      )}

      {hasVisit && exercises.length > 0 && (
        <div className="space-y-3">
          {exercises.map((exercise) => (
            <ExerciseItem
              key={exercise.id}
              exercise={exercise}
              isCompleted={!!completed[exercise.id]}
              onToggle={(id) => onToggle(dateStr, id)}
              isReadOnly={isReadOnly}
            />
          ))}
        </div>
      )}

      {allDone && (
        <div className="bg-emerald-950/40 border border-emerald-800/40 rounded-2xl px-4 py-5 text-center space-y-1">
          <div className="text-3xl">🎉</div>
          <p className="text-emerald-300 font-bold">Session Complete!</p>
          <p className="text-emerald-500/80 text-xs">Amazing work — rest up and come back stronger.</p>
        </div>
      )}
    </div>
  );
}
