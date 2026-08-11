import React from 'react';
import { Compass, Users, ShieldCheck, CheckCircle2, Zap } from 'lucide-react';

export const SolutionSection = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-brand-100 text-brand-700 uppercase tracking-wider">
            Our Solution
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            One Connected Campus Platform
          </h2>
          <p className="text-slate-600 text-base leading-relaxed">
            Connecting Students, Event Organizers, and Campus Administration into one synchronized ecosystem.
          </p>
        </div>

        {/* 3 Pillars Grid */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Pillar 1: Students */}
          <div className="bg-gradient-to-b from-brand-50/60 to-white p-8 rounded-3xl border border-brand-100 shadow-sm hover:shadow-xl transition-all duration-300 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-brand-600 text-white flex items-center justify-center shadow-lg shadow-brand-500/20">
              <Compass className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">For Students</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Explore events across technical, cultural, sports & workshops. One-click registration, instant QR tickets, automated reminders, and verified digital participation certificates.
            </p>
            <ul className="space-y-2 text-xs font-medium text-slate-700 pt-2">
              <li className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-brand-600 shrink-0" />
                <span>Centralized Event Discovery</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-brand-600 shrink-0" />
                <span>Digital QR Pass & Calendar Sync</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-brand-600 shrink-0" />
                <span>Verified Certificate Storage</span>
              </li>
            </ul>
          </div>

          {/* Pillar 2: Organizers */}
          <div className="bg-gradient-to-b from-amber-50/60 to-white p-8 rounded-3xl border border-amber-100 shadow-sm hover:shadow-xl transition-all duration-300 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-500 text-white flex items-center justify-center shadow-lg shadow-amber-500/20">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">For Organizers</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Create, publish and schedule events effortlessly. Manage attendee tables, run live QR scanner check-ins, broadcast announcements, and monitor live turnout analytics.
            </p>
            <ul className="space-y-2 text-xs font-medium text-slate-700 pt-2">
              <li className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
                <span>Seamless Event Publishing</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
                <span>QR Check-in & Live Attendance</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
                <span>Participant Broadcast Notifications</span>
              </li>
            </ul>
          </div>

          {/* Pillar 3: Administration */}
          <div className="bg-gradient-to-b from-purple-50/60 to-white p-8 rounded-3xl border border-purple-100 shadow-sm hover:shadow-xl transition-all duration-300 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-purple-600 text-white flex items-center justify-center shadow-lg shadow-purple-500/20">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">For Administration</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Verify campus student clubs, moderate event content, inspect campus-wide engagement metrics, and export official CSV & PDF compliance reports.
            </p>
            <ul className="space-y-2 text-xs font-medium text-slate-700 pt-2">
              <li className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-purple-600 shrink-0" />
                <span>Club & Organizer Verification</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-purple-600 shrink-0" />
                <span>Event Content Moderation</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-purple-600 shrink-0" />
                <span>Campus-wide Analytics & Reports</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Tagline Lifecycle */}
        <div className="mt-16 text-center py-6 px-4 bg-slate-900 text-white rounded-2xl flex flex-wrap items-center justify-center gap-6 sm:gap-12">
          <div className="flex items-center space-x-2 text-sm font-bold text-brand-400">
            <Zap className="w-4 h-4" />
            <span>DISCOVER</span>
          </div>
          <span className="text-slate-600 hidden sm:inline">•</span>
          <div className="flex items-center space-x-2 text-sm font-bold text-indigo-400">
            <Zap className="w-4 h-4" />
            <span>REGISTER</span>
          </div>
          <span className="text-slate-600 hidden sm:inline">•</span>
          <div className="flex items-center space-x-2 text-sm font-bold text-accent-400">
            <Zap className="w-4 h-4" />
            <span>PARTICIPATE</span>
          </div>
          <span className="text-slate-600 hidden sm:inline">•</span>
          <div className="flex items-center space-x-2 text-sm font-bold text-emerald-400">
            <Zap className="w-4 h-4" />
            <span>MEASURE</span>
          </div>
        </div>

      </div>
    </section>
  );
};
