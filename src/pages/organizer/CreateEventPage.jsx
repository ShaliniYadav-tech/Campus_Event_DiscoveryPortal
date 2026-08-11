import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppData } from '../../context/AppDataContext';
import { Modal } from '../../components/common/Modal';
import { PlusCircle, Calendar, Clock, MapPin, Users, FileText, CheckCircle2, Image } from 'lucide-react';

export const CreateEventPage = () => {
  const { createEvent } = useAppData();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Technical',
    date: '2026-09-10',
    startTime: '10:00 AM',
    endTime: '04:00 PM',
    venue: 'Main Auditorium',
    eligibility: 'All Students',
    capacity: 150,
    registrationDeadline: '2026-09-08',
    banner: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&auto=format&fit=crop&q=80',
    status: 'Published',
    contactInfo: 'techclub@campus.edu | +91 98765 43210'
  });

  const [agendaList, setAgendaList] = useState([
    { time: '10:00 AM', activity: 'Inaugural Session & Keynote' },
    { time: '01:00 PM', activity: 'Networking Lunch' }
  ]);
  const [newAgendaTime, setNewAgendaTime] = useState('');
  const [newAgendaAct, setNewAgendaAct] = useState('');

  const [ruleList, setRuleList] = useState(['College ID card compulsory.', 'Teams must register before deadline.']);
  const [newRule, setNewRule] = useState('');

  const [showPreview, setShowPreview] = useState(false);

  const banners = [
    'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1677442136019-21780efad99a?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1527977966376-1c8408f9f108?w=800&auto=format&fit=crop&q=80'
  ];

  const handleAddAgenda = () => {
    if (newAgendaTime && newAgendaAct) {
      setAgendaList([...agendaList, { time: newAgendaTime, activity: newAgendaAct }]);
      setNewAgendaTime('');
      setNewAgendaAct('');
    }
  };

  const handleAddRule = () => {
    if (newRule) {
      setRuleList([...ruleList, newRule]);
      setNewRule('');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const eventPayload = {
      ...formData,
      capacity: Number(formData.capacity),
      agenda: agendaList,
      rules: ruleList
    };
    createEvent(eventPayload);
    navigate('/organizer/manage-events');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Create New Campus Event</h1>
          <p className="text-xs text-slate-500">Fill in event details, agenda, and rules to schedule and publish.</p>
        </div>
        <button
          onClick={() => setShowPreview(true)}
          className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-xl transition-colors"
        >
          Preview Event
        </button>
      </div>

      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl space-y-6">
        
        {/* Title */}
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">Event Title *</label>
          <input
            type="text"
            required
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500"
            placeholder="e.g. HackCampus 2026: 24-Hour Hackathon"
          />
        </div>

        {/* Category & Banner */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Category *</label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl"
            >
              <option value="Technical">Technical</option>
              <option value="Workshop">Workshop</option>
              <option value="Cultural">Cultural</option>
              <option value="Hackathon">Hackathon</option>
              <option value="Sports">Sports</option>
              <option value="Seminar">Seminar</option>
              <option value="Competition">Competition</option>
              <option value="Club Activity">Club Activity</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Select Banner Image</label>
            <div className="flex items-center space-x-2">
              <input
                type="text"
                value={formData.banner}
                onChange={(e) => setFormData({ ...formData, banner: e.target.value })}
                className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl"
              />
            </div>
          </div>
        </div>

        {/* Date, Times, Venue */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Event Date *</label>
            <input
              type="date"
              required
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Start Time</label>
            <input
              type="text"
              value={formData.startTime}
              onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
              className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl"
              placeholder="e.g. 10:00 AM"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">End Time</label>
            <input
              type="text"
              value={formData.endTime}
              onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
              className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl"
              placeholder="e.g. 05:00 PM"
            />
          </div>
        </div>

        {/* Venue, Capacity, Deadline */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Venue *</label>
            <input
              type="text"
              required
              value={formData.venue}
              onChange={(e) => setFormData({ ...formData, venue: e.target.value })}
              className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl"
              placeholder="e.g. Main Auditorium"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Max Capacity *</label>
            <input
              type="number"
              required
              value={formData.capacity}
              onChange={(e) => setFormData({ ...formData, capacity: e.target.value })}
              className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Reg Deadline</label>
            <input
              type="date"
              value={formData.registrationDeadline}
              onChange={(e) => setFormData({ ...formData, registrationDeadline: e.target.value })}
              className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl"
            />
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">Description *</label>
          <textarea
            rows="4"
            required
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className="w-full p-3 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500"
            placeholder="Detailed description of the event..."
          ></textarea>
        </div>

        {/* Agenda Builder */}
        <div className="space-y-3 pt-2 border-t border-slate-100">
          <label className="block text-xs font-bold text-slate-700">Agenda Schedule Builder</label>
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Time (e.g. 10:00 AM)"
              value={newAgendaTime}
              onChange={(e) => setNewAgendaTime(e.target.value)}
              className="w-1/3 p-2 text-xs bg-slate-50 border border-slate-200 rounded-xl"
            />
            <input
              type="text"
              placeholder="Activity (e.g. Keynote Speech)"
              value={newAgendaAct}
              onChange={(e) => setNewAgendaAct(e.target.value)}
              className="flex-1 p-2 text-xs bg-slate-50 border border-slate-200 rounded-xl"
            />
            <button
              type="button"
              onClick={handleAddAgenda}
              className="px-3 py-2 bg-slate-900 text-white rounded-xl text-xs font-bold"
            >
              Add Item
            </button>
          </div>
          <div className="space-y-1">
            {agendaList.map((item, idx) => (
              <div key={idx} className="p-2 bg-slate-50 rounded-xl text-xs flex justify-between">
                <span className="font-bold text-brand-700">{item.time}</span>
                <span className="text-slate-700">{item.activity}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Buttons */}
        <div className="pt-4 flex justify-end space-x-3">
          <button
            type="button"
            onClick={() => navigate('/organizer/dashboard')}
            className="px-5 py-2.5 rounded-xl text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl text-xs font-bold text-white bg-brand-600 hover:bg-brand-700 shadow-md shadow-brand-500/20"
          >
            Publish Event Immediately
          </button>
        </div>

      </form>

      {/* Preview Modal */}
      <Modal isOpen={showPreview} onClose={() => setShowPreview(false)} title="Event Card & Details Preview">
        <div className="space-y-4">
          <div className="h-40 rounded-2xl overflow-hidden relative bg-slate-900">
            <img src={formData.banner} alt={formData.title} className="w-full h-full object-cover opacity-70" />
            <div className="absolute bottom-3 left-3 text-white">
              <span className="px-2 py-0.5 text-[10px] font-bold bg-brand-600 rounded">{formData.category}</span>
              <h4 className="font-bold text-base mt-1">{formData.title || 'Event Title'}</h4>
            </div>
          </div>
          <p className="text-xs text-slate-600">{formData.description}</p>
          <p className="text-xs font-bold text-slate-800">📅 {formData.date} • 📍 {formData.venue}</p>
        </div>
      </Modal>

    </div>
  );
};
