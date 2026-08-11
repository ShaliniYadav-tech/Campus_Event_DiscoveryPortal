import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAppData } from '../context/AppDataContext';
import { useAuth } from '../context/AuthContext';
import { downloadICSFile, getGoogleCalendarUrl } from '../utils/calendar';
import { Modal } from '../components/common/Modal';
import { QRCodeModal } from '../components/common/QRCodeModal';
import {
  Calendar,
  Clock,
  MapPin,
  Users,
  Share2,
  Bookmark,
  CheckCircle2,
  AlertCircle,
  FileText,
  Mail,
  ArrowLeft,
  Share,
  CalendarPlus,
  ShieldAlert
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const EventDetailPage = () => {
  const { id } = useParams();
  const { events, registrations, registerForEvent } = useAppData();
  const { currentUser } = useAuth();

  const event = events.find(e => e.id === id) || events[0];

  const userReg = registrations.find(
    r => r.eventId === event.id && r.studentEmail === currentUser?.email
  );
  const isRegistered = !!userReg;

  const seatsLeft = Math.max(0, event.capacity - event.registeredCount);

  // Registration Modal state
  const [showRegModal, setShowRegModal] = useState(false);
  const [showQRModal, setShowQRModal] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const [form, setForm] = useState({
    name: currentUser?.name || 'Aarav Sharma',
    email: currentUser?.email || 'aarav.sharma@campus.edu',
    phone: '+91 9876543210',
    department: currentUser?.department || 'Computer Science & Engineering',
    year: currentUser?.year || '3rd Year'
  });
  const [errorMsg, setErrorMsg] = useState('');

  const handleRegister = (e) => {
    e.preventDefault();
    setErrorMsg('');
    const res = registerForEvent(event.id, form);
    if (res.success) {
      setShowRegModal(false);
      try {
        confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
      } catch (err) {}
    } else {
      setErrorMsg(res.message);
    }
  };

  const copyShareLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Back Link */}
      <Link to="/explore" className="inline-flex items-center space-x-1.5 text-xs font-bold text-slate-600 hover:text-brand-600 transition-colors">
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Explore Events</span>
      </Link>

      {/* Main Banner Hero */}
      <div className="relative rounded-3xl overflow-hidden bg-slate-900 shadow-2xl h-80 sm:h-96">
        <img
          src={event.banner}
          alt={event.title}
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"></div>

        <div className="absolute bottom-6 left-6 right-6 space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 bg-brand-600 text-white rounded-lg text-xs font-extrabold uppercase">
              {event.category}
            </span>
            <span className="px-3 py-1 bg-white/20 backdrop-blur-md text-white rounded-lg text-xs font-semibold">
              Capacity: {event.registeredCount} / {event.capacity}
            </span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
            {event.title}
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 flex items-center space-x-2">
            <span>Organized by <strong>{event.organizerName}</strong></span>
          </p>
        </div>
      </div>

      {/* Grid Layout: Main Info vs Sticky Sidebar Action */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Agenda, Description, Rules */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* Quick Info Grid */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="space-y-1">
              <span className="text-[11px] font-semibold text-slate-400 uppercase">Date</span>
              <p className="text-xs font-bold text-slate-900 flex items-center space-x-1">
                <Calendar className="w-3.5 h-3.5 text-brand-600" />
                <span>{event.date}</span>
              </p>
            </div>
            <div className="space-y-1">
              <span className="text-[11px] font-semibold text-slate-400 uppercase">Time</span>
              <p className="text-xs font-bold text-slate-900 flex items-center space-x-1">
                <Clock className="w-3.5 h-3.5 text-brand-600" />
                <span>{event.startTime}</span>
              </p>
            </div>
            <div className="space-y-1">
              <span className="text-[11px] font-semibold text-slate-400 uppercase">Venue</span>
              <p className="text-xs font-bold text-slate-900 flex items-center space-x-1 truncate">
                <MapPin className="w-3.5 h-3.5 text-brand-600 shrink-0" />
                <span className="truncate">{event.venue}</span>
              </p>
            </div>
            <div className="space-y-1">
              <span className="text-[11px] font-semibold text-slate-400 uppercase">Deadline</span>
              <p className="text-xs font-bold text-slate-900 flex items-center space-x-1">
                <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
                <span>{event.registrationDeadline}</span>
              </p>
            </div>
          </div>

          {/* About Event */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-3">
            <h3 className="text-base font-bold text-slate-900 flex items-center space-x-2">
              <FileText className="w-4 h-4 text-brand-600" />
              <span>Event Overview & Description</span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed whitespace-pre-line">
              {event.description}
            </p>
          </div>

          {/* Agenda Timeline */}
          {event.agenda && event.agenda.length > 0 && (
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
              <h3 className="text-base font-bold text-slate-900 flex items-center space-x-2">
                <Clock className="w-4 h-4 text-brand-600" />
                <span>Event Agenda Schedule</span>
              </h3>
              <div className="space-y-3 relative before:absolute before:left-3 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
                {event.agenda.map((item, idx) => (
                  <div key={idx} className="relative pl-8 flex items-start space-x-3 text-xs">
                    <div className="absolute left-1.5 top-1 w-3 h-3 rounded-full bg-brand-600 ring-4 ring-white"></div>
                    <span className="font-mono font-bold text-brand-700 w-24 shrink-0">{item.time}</span>
                    <span className="text-slate-700 font-medium">{item.activity}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Rules & Guidelines */}
          {event.rules && event.rules.length > 0 && (
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-3">
              <h3 className="text-base font-bold text-slate-900 flex items-center space-x-2">
                <ShieldAlert className="w-4 h-4 text-amber-600" />
                <span>Participation Rules & Guidelines</span>
              </h3>
              <ul className="space-y-2 text-xs text-slate-600">
                {event.rules.map((rule, idx) => (
                  <li key={idx} className="flex items-start space-x-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 shrink-0"></span>
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Contact Info */}
          <div className="bg-slate-900 text-white p-6 rounded-3xl shadow-md flex items-center justify-between">
            <div className="space-y-1">
              <p className="text-xs font-bold text-slate-400 uppercase">Organizing Team Helpdesk</p>
              <p className="text-sm font-semibold">{event.contactInfo}</p>
            </div>
            <Mail className="w-6 h-6 text-brand-400" />
          </div>

        </div>

        {/* Right Sticky Sidebar: Registration Box */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xl sticky top-24 space-y-6">
            
            <div className="space-y-2">
              <span className="text-xs font-semibold text-slate-400 uppercase">Seat Status</span>
              <div className="flex items-baseline justify-between">
                <span className="text-2xl font-extrabold text-slate-900">{seatsLeft} Seats Left</span>
                <span className="text-xs font-semibold text-slate-500">Cap: {event.capacity}</span>
              </div>

              {/* Progress bar */}
              <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-brand-600 h-full rounded-full transition-all duration-500"
                  style={{ width: `${(event.registeredCount / event.capacity) * 100}%` }}
                ></div>
              </div>
            </div>

            {/* Action Buttons */}
            {isRegistered ? (
              <div className="space-y-3">
                <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl text-center space-y-1">
                  <CheckCircle2 className="w-6 h-6 text-emerald-600 mx-auto" />
                  <p className="text-xs font-bold text-emerald-900">You are Registered!</p>
                  <p className="text-[11px] text-emerald-700">Pass Token: {userReg.qrCodeToken}</p>
                </div>
                <button
                  onClick={() => setShowQRModal(true)}
                  className="w-full py-3 bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs rounded-xl shadow-md transition-colors"
                >
                  View QR Check-in Pass
                </button>
              </div>
            ) : (
              <button
                onClick={() => setShowRegModal(true)}
                disabled={seatsLeft === 0}
                className={`w-full py-3.5 rounded-2xl text-xs font-bold transition-all shadow-lg ${
                  seatsLeft === 0
                    ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                    : 'bg-brand-600 hover:bg-brand-700 text-white shadow-brand-500/25'
                }`}
              >
                {seatsLeft === 0 ? 'Event Registrations Full' : 'Register Now'}
              </button>
            )}

            {/* Secondary Utilities */}
            <div className="pt-4 border-t border-slate-100 space-y-2">
              <button
                onClick={() => downloadICSFile(event)}
                className="w-full py-2.5 px-3 bg-slate-50 hover:bg-slate-100 rounded-xl text-xs font-semibold text-slate-700 flex items-center justify-center space-x-2 border border-slate-200 transition-colors"
              >
                <CalendarPlus className="w-4 h-4 text-brand-600" />
                <span>Add to iCal / Outlook</span>
              </button>

              <a
                href={getGoogleCalendarUrl(event)}
                target="_blank"
                rel="noreferrer"
                className="w-full py-2.5 px-3 bg-slate-50 hover:bg-slate-100 rounded-xl text-xs font-semibold text-slate-700 flex items-center justify-center space-x-2 border border-slate-200 transition-colors block text-center"
              >
                <Calendar className="w-4 h-4 text-emerald-600" />
                <span>Sync with Google Calendar</span>
              </a>

              <button
                onClick={copyShareLink}
                className="w-full py-2.5 px-3 bg-slate-50 hover:bg-slate-100 rounded-xl text-xs font-semibold text-slate-700 flex items-center justify-center space-x-2 border border-slate-200 transition-colors"
              >
                <Share2 className="w-4 h-4 text-accent-600" />
                <span>{copiedLink ? 'Link Copied to Clipboard! ✓' : 'Share Event Link'}</span>
              </button>
            </div>

          </div>
        </div>

      </div>

      {/* Registration Modal */}
      <Modal
        isOpen={showRegModal}
        onClose={() => setShowRegModal(false)}
        title={`Register for ${event.title}`}
      >
        <form onSubmit={handleRegister} className="space-y-4">
          {errorMsg && (
            <div className="p-3 bg-red-50 text-red-700 text-xs rounded-xl font-semibold">
              {errorMsg}
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Student Full Name</label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Campus Email</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Phone Number</label>
              <input
                type="text"
                required
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Department</label>
              <input
                type="text"
                required
                value={form.department}
                onChange={(e) => setForm({ ...form, department: e.target.value })}
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Academic Year</label>
              <select
                value={form.year}
                onChange={(e) => setForm({ ...form, year: e.target.value })}
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl"
              >
                <option value="1st Year">1st Year</option>
                <option value="2nd Year">2nd Year</option>
                <option value="3rd Year">3rd Year</option>
                <option value="4th Year">4th Year</option>
              </select>
            </div>
          </div>

          <div className="pt-2 flex justify-end space-x-2">
            <button
              type="button"
              onClick={() => setShowRegModal(false)}
              className="px-4 py-2 bg-slate-100 text-slate-600 rounded-xl text-xs font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-brand-600 text-white rounded-xl text-xs font-bold shadow-md"
            >
              Confirm Registration
            </button>
          </div>
        </form>
      </Modal>

      {/* QR Ticket Modal */}
      {userReg && (
        <QRCodeModal
          isOpen={showQRModal}
          onClose={() => setShowQRModal(false)}
          registration={userReg}
          event={event}
        />
      )}

    </div>
  );
};
