export default function ExerciseItem({ exercise, isCompleted, onToggle, isReadOnly }) {
  const { name, sets, reps, rest, note } = exercise;

  return (
    <div
      onClick={() => !isReadOnly && onToggle(exercise.id)}
      className={`rounded-2xl border p-4 transition-all duration-200 ${
        isReadOnly ? 'cursor-default' : 'cursor-pointer active:scale-[0.98]'
      } ${
        isCompleted
          ? 'bg-emerald-950/40 border-emerald-800/60'
          : 'bg-[#1a1a26] border-[#252535] hover:border-[#3a3a4d]'
      }`}
    >
      <div className="flex items-start gap-3">
        <div
          className={`flex-shrink-0 mt-0.5 w-6 h-6 rounded-md border-2 flex items-center justify-center transition-all duration-200 ${
            isCompleted
              ? 'bg-emerald-500 border-emerald-500'
              : 'border-[#3a3a4d] bg-transparent'
          }`}
        >
          {isCompleted && (
            <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          )}
        </div>

        <div className="flex-1 min-w-0">
          <p className={`font-semibold text-sm leading-tight ${isCompleted ? 'text-emerald-300' : 'text-slate-100'}`}>
            {name}
          </p>
          <div className="flex items-center gap-2 mt-1 flex-wrap">
            <span className="text-xs text-slate-400">
              {sets} sets × {reps} reps
            </span>
            <span className="text-[#252535]">·</span>
            <span className="text-xs text-slate-500">{rest} rest</span>
          </div>
          {note && (
            <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">{note}</p>
          )}
        </div>
      </div>
    </div>
  );
}
