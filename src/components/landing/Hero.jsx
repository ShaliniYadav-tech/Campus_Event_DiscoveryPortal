import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Sparkles, ArrowRight, ShieldCheck, CheckCircle2, Users, Calendar } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const Hero = () => {
  const { switchRole } = useAuth();
  const navigate = useNavigate();

  const handleDemoSwitch = (role) => {
    switchRole(role);
    if (role === 'student') navigate('/student/dashboard');
    else if (role === 'organizer') navigate('/organizer/dashboard');
    else if (role === 'admin') navigate('/admin/dashboard');
  };

  return (
    <section className="relative overflow-hidden bg-slate-900 text-white pt-12 pb-20 lg:pt-20 lg:pb-28">
      {/* Background Glow Accents */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-600/30 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent-600/25 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Tagline Pill */}
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-semibold text-brand-300">
              <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
              <span>Campus Unified Event Management SaaS</span>
            </div>

            {/* Title */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.15]">
              Campus Event <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-400 via-indigo-300 to-accent-300">
                Discovery Portal
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg sm:text-xl text-slate-300 font-normal max-w-2xl leading-relaxed mx-auto lg:mx-0">
              One connected platform to discover, register, participate, and measure campus events. Say goodbye to scattered poster chats and manual spreadsheets.
            </p>

            {/* CTAs */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Link
                to="/explore"
                className="w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 text-white font-bold text-sm shadow-xl shadow-brand-500/25 flex items-center justify-center space-x-2 transform hover:-translate-y-0.5 transition-all"
              >
                <span>Explore Events</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/register"
                className="w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-white/10 hover:bg-white/15 text-white font-bold text-sm border border-white/20 flex items-center justify-center space-x-2 transition-all"
              >
                <span>Register Account</span>
              </Link>
              <Link
                to="/login"
                className="w-full sm:w-auto px-5 py-3.5 text-slate-300 hover:text-white font-semibold text-sm transition-colors text-center"
              >
                Log In
              </Link>
            </div>

            {/* Quick Interactive Role Tryout */}
            <div className="pt-6 border-t border-slate-800">
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
                Instant Demo Access (Test as any role):
              </p>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2">
                <button
                  onClick={() => handleDemoSwitch('student')}
                  className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-brand-600/40 border border-slate-700 text-xs font-bold text-slate-200 flex items-center space-x-1.5 transition-colors"
                >
                  <span>🎓 Student Demo</span>
                </button>
                <button
                  onClick={() => handleDemoSwitch('organizer')}
                  className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-amber-600/40 border border-slate-700 text-xs font-bold text-amber-300 flex items-center space-x-1.5 transition-colors"
                >
                  <span>🚀 Organizer Demo</span>
                </button>
                <button
                  onClick={() => handleDemoSwitch('admin')}
                  className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-purple-600/40 border border-slate-700 text-xs font-bold text-purple-300 flex items-center space-x-1.5 transition-colors"
                >
                  <span>🛡️ Admin Demo</span>
                </button>
              </div>
            </div>

          </div>

          {/* Right Visual SaaS Dashboard Graphic */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl bg-slate-800/80 p-5 border border-slate-700/80 shadow-2xl backdrop-blur-xl">
              
              {/* Top Window Bar */}
              <div className="flex items-center space-x-2 pb-4 border-b border-slate-700/60 mb-4">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                <span className="text-[11px] font-mono text-slate-400 ml-2">campus-discovery.edu/portal</span>
              </div>

              {/* Sample Event Card Mock inside UI */}
              <div className="space-y-4">
                <div className="bg-slate-900/90 rounded-2xl p-4 border border-slate-700">
                  <div className="flex items-center justify-between mb-2">
                    <span className="px-2.5 py-0.5 rounded text-[10px] font-bold bg-brand-500/20 text-brand-400 border border-brand-500/30 uppercase">
                      Hackathon
                    </span>
                    <span className="text-[11px] font-semibold text-emerald-400 flex items-center space-x-1">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>Live Registration</span>
                    </span>
                  </div>
                  <h4 className="font-bold text-sm text-white">HackCampus 2026: 24-Hour Inter-College Clash</h4>
                  <p className="text-xs text-slate-400 mt-1">Aug 28 • Main Auditorium & Innovation Lab</p>
                  <div className="mt-3 flex items-center justify-between text-xs pt-2 border-t border-slate-800">
                    <span className="text-slate-400">Capacity: <strong className="text-white">164 / 200</strong></span>
                    <span className="text-brand-400 font-bold">Register Now →</span>
                  </div>
                </div>

                {/* Stat widgets preview */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-700/60 text-center">
                    <div className="text-xl font-extrabold text-brand-400">4,890+</div>
                    <div className="text-[10px] text-slate-400 uppercase font-semibold">Total Registrations</div>
                  </div>
                  <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-700/60 text-center">
                    <div className="text-xl font-extrabold text-emerald-400">78.4%</div>
                    <div className="text-[10px] text-slate-400 uppercase font-semibold">Attendance Rate</div>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
