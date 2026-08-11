import React, { useState } from 'react';
import { useAppData } from '../../context/AppDataContext';
import { Megaphone, Send, Clock, CheckCircle2 } from 'lucide-react';

export const AnnouncementsPage = () => {
  const { events, announcements, broadcastAnnouncement } = useAppData();
  const [selectedEventId, setSelectedEventId] = useState(events[0]?.id || 'evt-101');
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [sentSuccess, setSentSuccess] = useState(false);

  const handleSend = (e) => {
    e.preventDefault();
    if (!title || !message) return;

    const res = broadcastAnnouncement(selectedEventId, title, message);
    if (res.success) {
      setSentSuccess(true);
      setTitle('');
      setMessage('');
      setTimeout(() => setSentSuccess(false), 3000);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900">Organizer Announcements Broadcast</h1>
        <p className="text-xs text-slate-500">Send schedule updates, venue alerts, and reminders to registered participants.</p>
      </div>

      {/* Broadcast Form */}
      <form onSubmit={handleSend} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
        <h3 className="text-base font-bold text-slate-900 flex items-center space-x-2">
          <Megaphone className="w-5 h-5 text-brand-600" />
          <span>Compose Participant Broadcast</span>
        </h3>

        {sentSuccess && (
          <div className="p-3 bg-emerald-50 text-emerald-800 text-xs font-bold rounded-xl flex items-center space-x-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Announcement dispatched to all registered participants' notifications feed!</span>
          </div>
        )}

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">Target Event *</label>
          <select
            value={selectedEventId}
            onChange={(e) => setSelectedEventId(e.target.value)}
            className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl"
          >
            {events.map(evt => (
              <option key={evt.id} value={evt.id}>{evt.title}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">Announcement Subject *</label>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl"
            placeholder="e.g. Venue Shift: Briefing moved to Main Auditorium"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">Message Content *</label>
          <textarea
            rows="3"
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full p-3 text-xs bg-slate-50 border border-slate-200 rounded-xl"
            placeholder="Write clear instructions for students..."
          ></textarea>
        </div>

        <button
          type="submit"
          className="px-5 py-2.5 bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs rounded-xl shadow-md flex items-center space-x-2 transition-colors"
        >
          <Send className="w-4 h-4" />
          <span>Broadcast Notification Now</span>
        </button>
      </form>

      {/* History */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
        <h3 className="text-base font-bold text-slate-900">Broadcast History Log</h3>
        <div className="space-y-3">
          {announcements.map(a => (
            <div key={a.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-1 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900">{a.title}</span>
                <span className="text-[10px] text-slate-400">
                  {new Date(a.sentAt).toLocaleDateString()}
                </span>
              </div>
              <p className="text-slate-600">{a.message}</p>
              <p className="text-[10px] font-semibold text-brand-600 pt-1">Event: {a.eventTitle}</p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
