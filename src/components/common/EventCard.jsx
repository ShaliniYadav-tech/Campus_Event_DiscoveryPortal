import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, MapPin, Users, ArrowRight, Star } from 'lucide-react';
import { Badge } from './Badge';

export const EventCard = ({ event, isRegistered, onQuickRegister }) => {
  const seatsLeft = Math.max(0, event.capacity - event.registeredCount);
  const fillPercentage = Math.min(100, Math.round((event.registeredCount / event.capacity) * 100));

  return (
    <div className="group bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-brand-300 transition-all duration-300 flex flex-col overflow-hidden transform hover:-translate-y-1">
      
      {/* Banner & Badges Header */}
      <div className="relative h-44 w-full overflow-hidden bg-slate-100">
        <img
          src={event.banner}
          alt={event.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent"></div>

        {/* Category Pill */}
        <div className="absolute top-3 left-3 flex items-center space-x-2">
          <span className="px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider bg-white/90 backdrop-blur-md text-brand-700 rounded-lg shadow-sm">
            {event.category}
          </span>
          {event.featured && (
            <span className="px-2.5 py-1 text-[11px] font-bold bg-amber-500 text-white rounded-lg flex items-center space-x-1 shadow-sm">
              <Star className="w-3 h-3 fill-current" />
              <span>Featured</span>
            </span>
          )}
        </div>

        {/* Capacity status pill */}
        <div className="absolute top-3 right-3">
          {seatsLeft === 0 ? (
            <Badge variant="danger">Full</Badge>
          ) : (
            <span className="px-2.5 py-1 text-[11px] font-bold bg-slate-900/80 backdrop-blur-md text-white rounded-lg">
              {seatsLeft} seats left
            </span>
          )}
        </div>

        {/* Event Title overlay on banner */}
        <div className="absolute bottom-3 left-3 right-3">
          <h3 className="text-base font-bold text-white leading-snug line-clamp-1 group-hover:text-brand-300 transition-colors drop-shadow-md">
            {event.title}
          </h3>
        </div>
      </div>

      {/* Card Content Details */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-4">
        
        <div className="space-y-2 text-xs text-slate-600">
          
          <div className="flex items-center space-x-2 text-slate-700 font-medium">
            <Calendar className="w-3.5 h-3.5 text-brand-600 shrink-0" />
            <span>{event.date}</span>
            <span className="text-slate-300">•</span>
            <Clock className="w-3.5 h-3.5 text-brand-600 shrink-0" />
            <span>{event.startTime}</span>
          </div>

          <div className="flex items-center space-x-2 text-slate-600">
            <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span className="truncate">{event.venue}</span>
          </div>

          <div className="flex items-center space-x-2 text-slate-500">
            <Users className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span className="truncate font-medium">{event.organizerName}</span>
          </div>
        </div>

        {/* Capacity Progress Bar */}
        <div className="space-y-1">
          <div className="flex justify-between text-[11px] text-slate-500">
            <span>Capacity</span>
            <span className="font-semibold text-slate-700">{event.registeredCount} / {event.capacity} registered</span>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                fillPercentage >= 90 ? 'bg-red-500' : fillPercentage >= 70 ? 'bg-amber-500' : 'bg-brand-600'
              }`}
              style={{ width: `${fillPercentage}%` }}
            ></div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
          <Link
            to={`/event/${event.id}`}
            className="text-xs font-bold text-slate-700 hover:text-brand-600 flex items-center space-x-1 transition-colors"
          >
            <span>View Details</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>

          {isRegistered ? (
            <span className="px-3 py-1 text-xs font-bold bg-emerald-100 text-emerald-800 rounded-xl flex items-center space-x-1">
              <span>Registered ✓</span>
            </span>
          ) : (
            <button
              onClick={() => onQuickRegister && onQuickRegister(event)}
              disabled={seatsLeft === 0}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                seatsLeft === 0
                  ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                  : 'bg-brand-600 text-white hover:bg-brand-700 shadow-md shadow-brand-500/20'
              }`}
            >
              {seatsLeft === 0 ? 'Full' : 'Register Now'}
            </button>
          )}
        </div>

      </div>
    </div>
  );
};
