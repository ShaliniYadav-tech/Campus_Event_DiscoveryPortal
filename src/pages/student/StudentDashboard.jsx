import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useAppData } from '../../context/AppDataContext';
import { StatCard } from '../../components/common/StatCard';
import { EventCard } from '../../components/common/EventCard';
import {
  CalendarCheck,
  Award,
  Sparkles,
  Bell,
  Clock,
  ArrowRight,
  CheckCircle2,
  Bookmark
} from 'lucide-react';

export const StudentDashboard = () => {
  const { currentUser } = useAuth();
  const { events, registrations, notifications } = useAppData();

  // Filter registrations for current student
  const studentRegs = registrations.filter(
    r => r.studentEmail === currentUser?.email
  );

  const registeredEventIds = studentRegs.map(r => r.eventId);
  const myRegisteredEvents = events.filter(e => registeredEventIds.includes(e.id));

  // Stats calculation
  const totalRegistered = studentRegs.length;
  const attendedCount = studentRegs.filter(r => r.attendanceStatus === 'Attended').length;
  const upcomingCount = myRegisteredEvents.filter(e => new Date(e.date) >= new Date()).length;

  // Events happening soon/today
  const todayEvents = events.filter(e => e.date === '2026-08-20' || e.date === '2026-08-28');

  // Featured/Recommended events
  const recommendedEvents = events.filter(e => e.featured || e.popular).slice(0, 3);

  return (
    <div className="space-y-8">
      
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-brand-900 via-indigo-900 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-brand-500/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10 space-y-3 max-w-xl">
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-white/10 text-brand-300 border border-white/15">
            Student Dashboard
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Welcome back, {currentUser?.name || 'Aarav'} 👋
          </h1>
          <p className="text-xs sm:text-sm text-slate-300">
            {currentUser?.department} • {currentUser?.year} ({currentUser?.studentId})
          </p>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Registered Events"
          value={totalRegistered}
          subtext="Active registrations"
          icon={CalendarCheck}
          color="blue"
        />
        <StatCard
          title="Upcoming Events"
          value={upcomingCount}
          subtext="Schedule ahead"
          icon={Clock}
          color="purple"
        />
        <StatCard
          title="Events Attended"
          value={attendedCount}
          subtext="Verified check-ins"
          icon={CheckCircle2}
          color="emerald"
        />
        <StatCard
          title="Certificates Earned"
          value={attendedCount}
          subtext="Downloadable credentials"
          icon={Award}
          color="amber"
        />
      </div>

      {/* Grid: My Schedule vs Notifications */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Registered Events Schedule */}
        <div className="lg:col-span-8 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900">My Registered Events</h2>
            <Link to="/student/my-events" className="text-xs font-bold text-brand-600 hover:underline flex items-center space-x-1">
              <span>View All ({studentRegs.length})</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {myRegisteredEvents.length === 0 ? (
            <div className="bg-white p-8 rounded-3xl border border-slate-200 text-center space-y-3">
              <CalendarCheck className="w-10 h-10 text-slate-300 mx-auto" />
              <h3 className="text-sm font-bold text-slate-700">No event registrations yet</h3>
              <p className="text-xs text-slate-500">Explore technical workshops, hackathons, and cultural fests.</p>
              <Link to="/explore" className="inline-block px-4 py-2 bg-brand-600 text-white font-bold text-xs rounded-xl shadow-md">
                Browse Campus Events
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {myRegisteredEvents.slice(0, 3).map(evt => (
                <div key={evt.id} className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center space-x-4">
                    <img src={evt.banner} alt={evt.title} className="w-16 h-16 rounded-xl object-cover" />
                    <div>
                      <span className="px-2 py-0.5 text-[10px] font-bold bg-brand-100 text-brand-700 rounded">
                        {evt.category}
                      </span>
                      <h4 className="font-bold text-sm text-slate-900 mt-1">{evt.title}</h4>
                      <p className="text-xs text-slate-500">📅 {evt.date} • 📍 {evt.venue}</p>
                    </div>
                  </div>
                  <Link
                    to={`/event/${evt.id}`}
                    className="px-4 py-2 bg-slate-100 hover:bg-brand-50 hover:text-brand-700 text-slate-700 font-bold text-xs rounded-xl text-center transition-colors shrink-0"
                  >
                    View Pass & Details
                  </Link>
                </div>
              ))}
            </div>
          )}

          {/* Recommended Events */}
          <div className="pt-4 space-y-4">
            <h2 className="text-lg font-bold text-slate-900">Recommended for You</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {recommendedEvents.map(evt => (
                <EventCard key={evt.id} event={evt} isRegistered={registeredEventIds.includes(evt.id)} />
              ))}
            </div>
          </div>

        </div>

        {/* Right Column: Recent Reminders & Notifications */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-bold text-sm text-slate-900 flex items-center space-x-2">
                <Bell className="w-4 h-4 text-brand-600" />
                <span>Campus Updates</span>
              </h3>
              <Link to="/student/notifications" className="text-xs font-semibold text-brand-600 hover:underline">
                See all
              </Link>
            </div>

            <div className="space-y-3">
              {notifications.slice(0, 4).map(n => (
                <div key={n.id} className="p-3 bg-slate-50 rounded-2xl border border-slate-100 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-800">{n.title}</span>
                    <span className="text-[10px] text-slate-400">Today</span>
                  </div>
                  <p className="text-[11px] text-slate-600 leading-snug">{n.message}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
