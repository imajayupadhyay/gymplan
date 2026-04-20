export default function StatsBar({ currentStreak, totalVisits, weeklyVisits }) {
  const stats = [
    {
      value: currentStreak,
      label: 'Week Streak',
      sublabel: currentStreak === 1 ? 'week' : 'weeks',
      highlight: currentStreak > 0,
      color: 'text-amber-400',
      icon: '🔥',
    },
    {
      value: totalVisits,
      label: 'Total Visits',
      sublabel: 'gym days',
      highlight: false,
      color: 'text-slate-100',
      icon: '🏋️',
    },
    {
      value: `${weeklyVisits}/3`,
      label: 'This Week',
      sublabel: 'sessions done',
      highlight: weeklyVisits >= 3,
      color: weeklyVisits >= 3 ? 'text-emerald-400' : 'text-slate-100',
      icon: '📅',
    },
  ];

  return (
    <div className="grid grid-cols-3 gap-3">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="bg-[#12121a] border border-[#252535] rounded-2xl p-3 text-center"
        >
          <div className="text-lg mb-1">{stat.icon}</div>
          <div className={`text-xl font-bold leading-none ${stat.color}`}>
            {stat.value}
          </div>
          <div className="text-xs text-slate-500 mt-1 leading-tight">{stat.label}</div>
        </div>
      ))}
    </div>
  );
}
