import { useState } from 'react';
import { useWorkout } from './hooks/useWorkout';
import Dashboard from './components/Dashboard';
import CalendarView from './components/CalendarView';
import WorkoutDetail from './components/WorkoutDetail';

const PHASE_COLORS = {
  Foundation: 'text-blue-400 bg-blue-500/15 border-blue-800/30',
  Intermediate: 'text-amber-400 bg-amber-500/15 border-amber-800/30',
  Advanced: 'text-red-400 bg-red-500/15 border-red-800/30',
};

function HomeIcon({ active }) {
  return (
    <svg className="w-5 h-5" fill={active ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  );
}

function DumbbellIcon() {
  return (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
      <rect x="1.5" y="9.5" width="3" height="5" rx="1.5" />
      <rect x="5" y="7.5" width="2.5" height="9" rx="1.25" />
      <rect x="16.5" y="7.5" width="2.5" height="9" rx="1.25" />
      <rect x="19.5" y="9.5" width="3" height="5" rx="1.5" />
      <rect x="7.5" y="11" width="9" height="2" rx="1" />
    </svg>
  );
}

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Home', Icon: HomeIcon },
  { id: 'calendar', label: 'Calendar', Icon: CalendarIcon },
  { id: 'workout', label: 'Workout', Icon: DumbbellIcon },
];

export default function App() {
  const [view, setView] = useState('dashboard');
  const [selectedDate, setSelectedDate] = useState(null);
  const workout = useWorkout();

  function handleDayClick(dateStr) {
    setSelectedDate(dateStr);
    setView('workout');
  }

  function handleNavigate(v) {
    if (v === 'workout') setSelectedDate(null);
    setView(v);
  }

  const activeDate = selectedDate || workout.todayStr;
  const activeType = workout.visits[activeDate] ||
    (activeDate === workout.todayStr ? workout.nextWorkoutType : null);
  const activeWorkout = activeDate === workout.todayStr
    ? workout.todayWorkout
    : workout.getWorkoutForDate(activeDate);
  const activeCompleted = workout.getDateCompleted(activeDate);

  return (
    <div className="min-h-svh bg-[#0a0a0f] text-slate-100 flex flex-col max-w-[448px] mx-auto relative">
      <header className="px-4 py-3 flex items-center justify-between border-b border-[#252535] sticky top-0 bg-[#0a0a0f]/95 backdrop-blur z-10">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-sm font-bold text-white">
            I
          </div>
          <div>
            <span className="text-base font-bold text-white">Ajay Upadhyay</span>
            <span className="ml-1.5 text-xs text-slate-600">· Ajay's Plan</span>
          </div>
        </div>
        <span className={`text-xs px-2 py-1 rounded-full border font-medium ${PHASE_COLORS[workout.phase]}`}>
          Wk {workout.weekNum} · {workout.phase}
        </span>
      </header>

      <main className="flex-1 overflow-y-auto pb-20">
        {view === 'dashboard' && (
          <Dashboard
            workout={workout}
            onNavigate={handleNavigate}
            onViewDate={handleDayClick}
          />
        )}
        {view === 'calendar' && (
          <CalendarView
            visits={workout.visits}
            completed={workout.completed}
            todayStr={workout.todayStr}
            onDayClick={handleDayClick}
          />
        )}
        {view === 'workout' && (
          <WorkoutDetail
            dateStr={activeDate}
            workout={activeWorkout}
            workoutType={activeType}
            completed={activeCompleted}
            onToggle={workout.toggleExercise}
            onBack={() => setView('dashboard')}
            isToday={activeDate === workout.todayStr}
            onLogVisit={workout.logTodayVisit}
          />
        )}
      </main>

      <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[448px] bg-[#0a0a0f]/95 backdrop-blur border-t border-[#252535] flex z-20">
        {NAV_ITEMS.map(({ id, label, Icon }) => {
          const active = view === id;
          return (
            <button
              key={id}
              onClick={() => handleNavigate(id)}
              className={`relative flex-1 flex flex-col items-center pt-3 pb-4 gap-1 transition-colors ${
                active ? 'text-white' : 'text-slate-600 hover:text-slate-400'
              }`}
            >
              <Icon active={active} />
              <span className="text-[10px]">{label}</span>
              {active && (
                <span className="absolute bottom-2 w-1 h-1 rounded-full bg-white" />
              )}
            </button>
          );
        })}
      </nav>
    </div>
  );
}
