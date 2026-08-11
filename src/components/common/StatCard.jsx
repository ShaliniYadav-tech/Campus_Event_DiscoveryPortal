import React from 'react';

export const StatCard = ({ title, value, subtext, icon: Icon, color = 'blue', trend }) => {
  const colorMap = {
    blue: 'bg-blue-50 text-blue-600 border-blue-100',
    purple: 'bg-purple-50 text-purple-600 border-purple-100',
    emerald: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    amber: 'bg-amber-50 text-amber-600 border-amber-100',
    rose: 'bg-rose-50 text-rose-600 border-rose-100'
  };

  return (
    <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow flex items-start justify-between">
      <div className="space-y-1">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{title}</p>
        <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">{value}</p>
        {subtext && <p className="text-xs text-slate-500">{subtext}</p>}
        {trend && (
          <p className="text-[11px] font-bold text-emerald-600 mt-1 flex items-center space-x-1">
            <span>↑ {trend} vs last week</span>
          </p>
        )}
      </div>
      {Icon && (
        <div className={`p-3 rounded-2xl border ${colorMap[color] || colorMap.blue} shrink-0`}>
          <Icon className="w-6 h-6" />
        </div>
      )}
    </div>
  );
};
