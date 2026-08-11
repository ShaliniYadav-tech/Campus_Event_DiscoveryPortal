import React from 'react';
import { useAppData } from '../../context/AppDataContext';
import { Activity, Trophy, Building, Star } from 'lucide-react';

export const CampusActivityPage = () => {
  const { analytics, events } = useAppData();

  return (
    <div className="space-y-6">
      
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900">Campus Activity & Leaderboard</h1>
        <p className="text-xs text-slate-500">Inspect department-level participation rates and top performing student societies.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Top Active Clubs */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
          <h3 className="font-bold text-base text-slate-900 flex items-center space-x-2">
            <Trophy className="w-5 h-5 text-amber-500" />
            <span>Top Performing Campus Clubs</span>
          </h3>

          <div className="space-y-3">
            {[
              { name: 'Tech Club & IEEE Student Chapter', events: 14, regs: 1840, rating: '4.9/5' },
              { name: 'Cultural & Performing Arts Council', events: 8, regs: 1420, rating: '4.8/5' },
              { name: 'E-Cell & Entrepreneurship Society', events: 6, regs: 980, rating: '4.7/5' },
              { name: 'Campus Robotics & AI Lab', events: 5, regs: 650, rating: '4.9/5' }
            ].map((club, idx) => (
              <div key={idx} className="p-3.5 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-between text-xs">
                <div className="flex items-center space-x-3">
                  <span className="w-7 h-7 rounded-xl bg-purple-100 text-purple-700 font-extrabold flex items-center justify-center">
                    #{idx + 1}
                  </span>
                  <div>
                    <p className="font-bold text-slate-900">{club.name}</p>
                    <p className="text-[10px] text-slate-500">{club.events} Events Organized • {club.regs} Participants</p>
                  </div>
                </div>
                <span className="px-2.5 py-1 bg-amber-100 text-amber-800 font-bold rounded-lg flex items-center space-x-1">
                  <Star className="w-3 h-3 fill-current" />
                  <span>{club.rating}</span>
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Most Popular Events */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
          <h3 className="font-bold text-base text-slate-900 flex items-center space-x-2">
            <Activity className="w-5 h-5 text-brand-600" />
            <span>Most Popular Campus Events</span>
          </h3>

          <div className="space-y-3">
            {events.slice(0, 4).map(evt => (
              <div key={evt.id} className="p-3.5 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-between text-xs">
                <div>
                  <p className="font-bold text-slate-900">{evt.title}</p>
                  <p className="text-[10px] text-slate-500">{evt.category} • {evt.organizerName}</p>
                </div>
                <span className="font-extrabold text-brand-700 text-sm">{evt.registeredCount} Regs</span>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};
