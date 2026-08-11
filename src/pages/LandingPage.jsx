import React from 'react';
import { Hero } from '../components/landing/Hero';
import { ProblemSection } from '../components/landing/ProblemSection';
import { SolutionSection } from '../components/landing/SolutionSection';
import { EventCard } from '../components/common/EventCard';
import { useAppData } from '../context/AppDataContext';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';

export const LandingPage = () => {
  const { events } = useAppData();
  const featuredEvents = events.filter(e => e.featured || e.popular).slice(0, 3);

  return (
    <div className="space-y-0">
      <Hero />
      <ProblemSection />
      <SolutionSection />

      {/* Featured Campus Events Preview */}
      <section className="py-20 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-brand-100 text-brand-700 uppercase tracking-wider">
                Trending on Campus
              </span>
              <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
                Featured Campus Events
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                Check out high-engagement hackathons, workshops, and cultural fests happening soon.
              </p>
            </div>

            <Link
              to="/explore"
              className="px-5 py-2.5 bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs rounded-xl shadow-md flex items-center space-x-1.5 self-start transition-colors"
            >
              <span>Explore All Events</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredEvents.map(event => (
              <EventCard key={event.id} event={event} isRegistered={false} />
            ))}
          </div>

        </div>
      </section>
    </div>
  );
};
