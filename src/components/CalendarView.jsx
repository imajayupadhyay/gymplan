import { useState } from 'react';
import { WORKOUT_PLAN } from '../data/workoutPlan';

const TYPE_DOT = {
  push: 'bg-orange-500',
  pull: 'bg-indigo-500',
  legs: 'bg-green-500',
};

const TYPE_BG = {
  push: 'bg-orange-500/10',
  pull: 'bg-indigo-500/10',
  legs: 'bg-green-500/10',
};

function toDateStr(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getDaysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfMonth(year, month) {
  const day = new Date(year, month, 1).getDay();
  return day === 0 ? 6 : day - 1;
}

export default function CalendarView({ visits, completed, todayStr, onDayClick }) {
  const today = new Date(todayStr + 'T00:00:00');
  const [viewDate, setViewDate] = useState(new Date(today.getFullYear(), today.getMonth(), 1));

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);
  const monthLabel = viewDate.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });

  const planStart = '2026-04-20';
  const planEnd = '2026-07-12';

  function prevMonth() {
    setViewDate(new Date(year, month - 1, 1));
  }

  function nextMonth() {
    setViewDate(new Date(year, month + 1, 1));
  }

  function getDayStr(day) {
    return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  }

  const weekDays = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

  const visitCounts = Object.keys(visits).length;
  const completedSessions = Object.entries(completed).filter(([dateStr, exs]) => {
    const type = visits[dateStr];
    if (!type) return false;
    const d = new Date(dateStr + 'T00:00:00');
    const weekNum = Math.min(Math.max(Math.floor((d - new Date('2026-04-20T00:00:00')) / 86400000 / 7) + 1, 1), 12);
    const plan = WORKOUT_PLAN[weekNum]?.[type];
    if (!plan) return false;
    return plan.exercises.every((ex) => exs[ex.id]);
  }).length;

  return (
    <div className="px-4 py-5 space-y-6">
      <div>
        <h2 className="text-lg font-bold text-slate-100">Calendar</h2>
        <p className="text-xs text-slate-500 mt-0.5">Track your gym visits over 12 weeks</p>
      </div>

      <div className="bg-[#12121a] border border-[#252535] rounded-3xl p-4 space-y-4">
        <div className="flex items-center justify-between">
          <button
            onClick={prevMonth}
            className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:text-slate-100 hover:bg-[#1a1a26] transition-colors"
          >
            ‹
          </button>
          <span className="text-sm font-semibold text-slate-200">{monthLabel}</span>
          <button
            onClick={nextMonth}
            className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:text-slate-100 hover:bg-[#1a1a26] transition-colors"
          >
            ›
          </button>
        </div>

        <div className="grid grid-cols-7 gap-1">
          {weekDays.map((d, i) => (
            <div key={i} className="text-center text-xs text-slate-600 font-medium py-1">
              {d}
            </div>
          ))}

          {Array.from({ length: firstDay }).map((_, i) => (
            <div key={`empty-${i}`} />
          ))}

          {Array.from({ length: daysInMonth }).map((_, i) => {
            const day = i + 1;
            const dateStr = getDayStr(day);
            const visitType = visits[dateStr];
            const isToday = dateStr === todayStr;
            const inPlan = dateStr >= planStart && dateStr <= planEnd;
            const isFuture = dateStr > todayStr;
            const dayCompleted = completed[dateStr] || {};

            const isFullyDone = visitType && (() => {
              const d = new Date(dateStr + 'T00:00:00');
              const wk = Math.min(Math.max(Math.floor((d - new Date('2026-04-20T00:00:00')) / 86400000 / 7) + 1, 1), 12);
              const plan = WORKOUT_PLAN[wk]?.[visitType];
              return plan?.exercises?.every((ex) => dayCompleted[ex.id]);
            })();

            return (
              <div
                key={day}
                onClick={() => visitType && onDayClick(dateStr)}
                className={`flex flex-col items-center gap-0.5 py-1.5 rounded-xl transition-all ${
                  visitType ? `${TYPE_BG[visitType]} cursor-pointer hover:opacity-80` : ''
                } ${isToday ? 'ring-1 ring-white ring-offset-1 ring-offset-[#12121a]' : ''}`}
              >
                <span className={`text-xs font-medium leading-none ${
                  isToday ? 'text-white' :
                  isFuture ? 'text-slate-700' :
                  inPlan ? 'text-slate-300' :
                  'text-slate-700'
                }`}>
                  {day}
                </span>
                <div className="h-1.5 flex items-center">
                  {visitType ? (
                    <span className={`w-1.5 h-1.5 rounded-full ${TYPE_DOT[visitType]}`} />
                  ) : (
                    <span className="w-1.5 h-1.5" />
                  )}
                </div>
                {isFullyDone && (
                  <span className="text-[8px] leading-none text-emerald-500">✓</span>
                )}
              </div>
            );
          })}
        </div>

        <div className="flex justify-center gap-4 pt-1 border-t border-[#252535]">
          {[
            { type: 'push', label: 'Push' },
            { type: 'pull', label: 'Pull' },
            { type: 'legs', label: 'Legs' },
          ].map(({ type, label }) => (
            <div key={type} className="flex items-center gap-1.5">
              <span className={`w-2 h-2 rounded-full ${TYPE_DOT[type]}`} />
              <span className="text-xs text-slate-500">{label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="bg-[#12121a] border border-[#252535] rounded-2xl p-4 text-center">
          <div className="text-2xl font-bold text-slate-100">{visitCounts}</div>
          <div className="text-xs text-slate-500 mt-1">Total Gym Days</div>
        </div>
        <div className="bg-[#12121a] border border-[#252535] rounded-2xl p-4 text-center">
          <div className="text-2xl font-bold text-emerald-400">{completedSessions}</div>
          <div className="text-xs text-slate-500 mt-1">Full Sessions</div>
        </div>
      </div>
    </div>
  );
}
