import React from 'react';
import { Sparkles, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand Info */}
          <div className="space-y-4 md:col-span-2">
            <div className="flex items-center space-x-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-brand-600 to-accent-600 flex items-center justify-center text-white">
                <Sparkles className="w-5 h-5" />
              </div>
              <span className="font-extrabold text-xl text-white tracking-tight">
                CAMPUS<span className="text-brand-500">EVENT</span> PORTAL
              </span>
            </div>
            <p className="text-sm text-slate-400 max-w-md leading-relaxed">
              Replacing scattered posters, chats, and separate forms with one unified platform to discover, register, participate in, and measure campus events.
            </p>
            <div className="text-xs text-brand-400 font-semibold uppercase tracking-wider">
              Discover • Register • Participate • Measure
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Portal Access</h4>
            <ul className="space-y-2 text-xs">
              <li><Link to="/explore" className="hover:text-white transition-colors">Explore All Events</Link></li>
              <li><Link to="/student/dashboard" className="hover:text-white transition-colors">Student Portal</Link></li>
              <li><Link to="/organizer/dashboard" className="hover:text-white transition-colors">Organizer Console</Link></li>
              <li><Link to="/admin/dashboard" className="hover:text-white transition-colors">Admin Governance</Link></li>
            </ul>
          </div>

          {/* Campus Info */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Campus Ecosystem</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>Office of Student Welfare & Clubs</li>
              <li>IEEE & Tech Societies Council</li>
              <li>Cultural & Sports Directorate</li>
              <li>Dean’s Governance Committee</li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-8 mt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500">
          <p>© 2026 Campus Event Discovery Portal. Production-Grade SaaS MVP.</p>
          <p className="flex items-center space-x-1 mt-2 sm:mt-0">
            <span>Built with React & Tailwind CSS</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
