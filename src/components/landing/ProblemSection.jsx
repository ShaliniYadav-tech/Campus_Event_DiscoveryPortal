import React from 'react';
import { SearchX, FileText, BellOff, LineChart, ArrowRight } from 'lucide-react';

export const ProblemSection = () => {
  const problems = [
    {
      num: '01',
      title: 'Hard to Discover',
      desc: 'Events are scattered across physical posters, WhatsApp chats, notices, and uncoordinated social handles.',
      icon: SearchX,
      color: 'border-amber-200 bg-amber-50/50 text-amber-700'
    },
    {
      num: '02',
      title: 'Manual Registration',
      desc: 'Separate Google Forms and messy physical sign-up lists create unnecessary friction for students.',
      icon: FileText,
      color: 'border-rose-200 bg-rose-50/50 text-rose-700'
    },
    {
      num: '03',
      title: 'Missed Events',
      desc: 'Without automated timely reminders and calendar sync, student registrations fail to turn into attendance.',
      icon: BellOff,
      color: 'border-purple-200 bg-purple-50/50 text-purple-700'
    },
    {
      num: '04',
      title: 'Limited Insights',
      desc: 'Organizers and campus deans lack one centralized analytics view of event reach, attendance, and feedback.',
      icon: LineChart,
      color: 'border-blue-200 bg-blue-50/50 text-blue-700'
    }
  ];

  return (
    <section className="py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <h2 className="text-xs font-extrabold uppercase tracking-widest text-brand-600">The Problem</h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            The Campus Event Problem
          </p>
          <p className="text-slate-600 text-base leading-relaxed">
            Students and organizers lose time because the campus event journey is fragmented and uncoordinated.
          </p>
        </div>

        {/* 4 Problem Cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {problems.map((p) => {
            const Icon = p.icon;
            return (
              <div
                key={p.num}
                className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg transition-all duration-300 relative group overflow-hidden"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl font-black text-slate-300 group-hover:text-brand-600 transition-colors">
                    {p.num}
                  </span>
                  <div className={`p-2.5 rounded-xl border ${p.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                </div>

                <h3 className="text-lg font-bold text-slate-900 mb-2">{p.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{p.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Transformation Pipeline Flow */}
        <div className="mt-16 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white rounded-3xl p-8 shadow-xl border border-slate-700">
          <div className="text-center max-w-xl mx-auto mb-6">
            <h3 className="text-xs font-bold uppercase tracking-wider text-brand-400">Current Friction</h3>
            <p className="text-xl font-bold mt-1 text-white">The Fragmented Event Reality</p>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
            
            <div className="bg-slate-800/90 p-4 rounded-xl border border-slate-700 w-full md:w-1/3">
              <span className="text-xs font-semibold text-rose-400 block mb-1">01. Fragmented Communication</span>
              <p className="text-xs text-slate-300">Posters, chats & separate notices cause information overload.</p>
            </div>

            <ArrowRight className="w-6 h-6 text-slate-500 hidden md:block shrink-0" />

            <div className="bg-slate-800/90 p-4 rounded-xl border border-slate-700 w-full md:w-1/3">
              <span className="text-xs font-semibold text-amber-400 block mb-1">02. Lower Student Visibility</span>
              <p className="text-xs text-slate-300">Students miss events they would love to attend.</p>
            </div>

            <ArrowRight className="w-6 h-6 text-slate-500 hidden md:block shrink-0" />

            <div className="bg-slate-800/90 p-4 rounded-xl border border-slate-700 w-full md:w-1/3">
              <span className="text-xs font-semibold text-brand-400 block mb-1">03. Avoidable Organizer Effort</span>
              <p className="text-xs text-slate-300">Organizers lack attendance logs & ROI analytics.</p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
