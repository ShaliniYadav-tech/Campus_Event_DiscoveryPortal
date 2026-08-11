import React, { useState, useMemo } from 'react';
import { useAppData } from '../context/AppDataContext';
import { useAuth } from '../context/AuthContext';
import { EventCard } from '../components/common/EventCard';
import { Modal } from '../components/common/Modal';
import { Search, Filter, RotateCcw, Calendar, CheckCircle2, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

export const ExploreEventsPage = () => {
  const { events, registrations, registerForEvent } = useAppData();
  const { currentUser } = useAuth();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [selectedTab, setSelectedTab] = useState('All'); // All, Featured, Popular, Upcoming
  const [availabilityOnly, setAvailabilityOnly] = useState(false);

  // Quick Register Modal state
  const [selectedEventForModal, setSelectedEventForModal] = useState(null);
  const [registrationForm, setRegistrationForm] = useState({
    name: currentUser?.name || 'Aarav Sharma',
    email: currentUser?.email || 'aarav.sharma@campus.edu',
    phone: '+91 9876543210',
    department: currentUser?.department || 'Computer Science & Engineering',
    year: currentUser?.year || '3rd Year'
  });
  const [successRegistration, setSuccessRegistration] = useState(null);
  const [regError, setRegError] = useState('');

  const categories = [
    'All',
    'Technical',
    'Cultural',
    'Sports',
    'Workshop',
    'Seminar',
    'Competition',
    'Club Activity',
    'Hackathon'
  ];

  // Registered Event IDs for current logged in user
  const userRegisteredEventIds = useMemo(() => {
    return registrations
      .filter(r => r.studentEmail === currentUser?.email)
      .map(r => r.eventId);
  }, [registrations, currentUser]);

  // Filtered Events logic
  const filteredEvents = useMemo(() => {
    return events.filter(e => {
      // Admin moderation check: published events only unless admin/organizer
      if (e.status === 'Draft' || e.status === 'Rejected') return false;

      // Search query
      const matchSearch =
        e.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        e.organizerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        e.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        e.venue.toLowerCase().includes(searchQuery.toLowerCase());

      // Category filter
      const matchCategory = selectedCategory === 'All' || e.category === selectedCategory;

      // Tab filter
      let matchTab = true;
      if (selectedTab === 'Featured') matchTab = e.featured;
      if (selectedTab === 'Popular') matchTab = e.popular;
      if (selectedTab === 'Upcoming') matchTab = new Date(e.date) >= new Date();

      // Availability check
      const matchAvailable = !availabilityOnly || (e.capacity - e.registeredCount > 0);

      return matchSearch && matchCategory && matchTab && matchAvailable;
    });
  }, [events, searchQuery, selectedCategory, selectedTab, availabilityOnly]);

  const handleOpenRegisterModal = (evt) => {
    setSelectedEventForModal(evt);
    setSuccessRegistration(null);
    setRegError('');
  };

  const handleConfirmRegistration = (e) => {
    e.preventDefault();
    setRegError('');
    const res = registerForEvent(selectedEventForModal.id, registrationForm);
    if (res.success) {
      setSuccessRegistration(res.registration);
      try {
        confetti({ particleCount: 80, spread: 60, origin: { y: 0.6 } });
      } catch (err) {}
    } else {
      setRegError(res.message);
    }
  };

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedTab('All');
    setAvailabilityOnly(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-brand-900 via-indigo-900 to-slate-900 text-white rounded-3xl p-8 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-brand-500/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10 space-y-3 max-w-2xl">
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-white/10 text-brand-300 border border-white/15">
            Campus Event Discovery Engine
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Explore Campus Events
          </h1>
          <p className="text-sm text-slate-300">
            Browse upcoming workshops, hackathons, cultural nights, and sports competitions. Filter by category, date, or availability.
          </p>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          
          {/* Search Box */}
          <div className="md:col-span-6 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by event title, organizer, or venue..."
              className="w-full pl-10 pr-4 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-500 focus:bg-white"
            />
          </div>

          {/* Quick Tab Filters */}
          <div className="md:col-span-4 flex items-center bg-slate-100 p-1 rounded-2xl">
            {['All', 'Upcoming', 'Featured', 'Popular'].map(tab => (
              <button
                key={tab}
                onClick={() => setSelectedTab(tab)}
                className={`flex-1 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  selectedTab === tab
                    ? 'bg-white text-brand-700 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Clear Filters Button */}
          <div className="md:col-span-2 flex items-center justify-end">
            <button
              onClick={clearFilters}
              className="w-full py-2.5 px-3 rounded-2xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 flex items-center justify-center space-x-1.5 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Filters</span>
            </button>
          </div>

        </div>

        {/* Category Pills Slider */}
        <div className="pt-2 flex items-center space-x-2 overflow-x-auto custom-scrollbar pb-2">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider shrink-0 mr-2 flex items-center space-x-1">
            <Filter className="w-3.5 h-3.5" />
            <span>Category:</span>
          </span>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold shrink-0 transition-all ${
                selectedCategory === cat
                  ? 'bg-brand-600 text-white shadow-md shadow-brand-500/20'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Checkbox Toggle: Only Seats Available */}
        <div className="pt-1 flex items-center space-x-2">
          <input
            type="checkbox"
            id="availCheck"
            checked={availabilityOnly}
            onChange={(e) => setAvailabilityOnly(e.target.checked)}
            className="w-4 h-4 text-brand-600 rounded border-slate-300 focus:ring-brand-500"
          />
          <label htmlFor="availCheck" className="text-xs font-medium text-slate-700 cursor-pointer">
            Show open registrations only (Hide full events)
          </label>
        </div>

      </div>

      {/* Events Results Count */}
      <div className="flex items-center justify-between text-xs text-slate-500 px-1">
        <span>Showing <strong>{filteredEvents.length}</strong> events</span>
        {selectedCategory !== 'All' && <span>Filtered by: <strong>{selectedCategory}</strong></span>}
      </div>

      {/* Event Cards Grid */}
      {filteredEvents.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 space-y-3">
          <Search className="w-10 h-10 text-slate-300 mx-auto" />
          <h3 className="text-base font-bold text-slate-800">No matching campus events found</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            Try resetting your search query or selecting another category filter.
          </p>
          <button
            onClick={clearFilters}
            className="px-4 py-2 bg-brand-50 text-brand-700 font-bold text-xs rounded-xl"
          >
            Clear All Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEvents.map(event => (
            <EventCard
              key={event.id}
              event={event}
              isRegistered={userRegisteredEventIds.includes(event.id)}
              onQuickRegister={handleOpenRegisterModal}
            />
          ))}
        </div>
      )}

      {/* Quick Registration Modal */}
      <Modal
        isOpen={!!selectedEventForModal}
        onClose={() => setSelectedEventForModal(null)}
        title={successRegistration ? "Registration Confirmed!" : `Register for ${selectedEventForModal?.title}`}
      >
        {selectedEventForModal && !successRegistration ? (
          <form onSubmit={handleConfirmRegistration} className="space-y-4">
            <div className="bg-brand-50 p-3 rounded-2xl border border-brand-100 text-xs text-brand-900">
              <p className="font-bold">{selectedEventForModal.title}</p>
              <p className="text-[11px] text-brand-700 mt-0.5">
                📅 {selectedEventForModal.date} at {selectedEventForModal.startTime} • 📍 {selectedEventForModal.venue}
              </p>
            </div>

            {regError && (
              <div className="p-3 bg-red-50 text-red-700 rounded-xl text-xs font-semibold">
                {regError}
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Student Full Name</label>
              <input
                type="text"
                required
                value={registrationForm.name}
                onChange={(e) => setRegistrationForm({ ...registrationForm, name: e.target.value })}
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Campus Email</label>
                <input
                  type="email"
                  required
                  value={registrationForm.email}
                  onChange={(e) => setRegistrationForm({ ...registrationForm, email: e.target.value })}
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Phone Number</label>
                <input
                  type="text"
                  required
                  value={registrationForm.phone}
                  onChange={(e) => setRegistrationForm({ ...registrationForm, phone: e.target.value })}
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
                  value={registrationForm.department}
                  onChange={(e) => setRegistrationForm({ ...registrationForm, department: e.target.value })}
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Year</label>
                <select
                  value={registrationForm.year}
                  onChange={(e) => setRegistrationForm({ ...registrationForm, year: e.target.value })}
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
                onClick={() => setSelectedEventForModal(null)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 bg-slate-100"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl text-xs font-bold text-white bg-brand-600 hover:bg-brand-700 shadow-md shadow-brand-500/20"
              >
                Confirm Registration
              </button>
            </div>
          </form>
        ) : (
          /* Confirmation State */
          <div className="text-center space-y-4 py-4">
            <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">Registration Successful!</h3>
            <p className="text-xs text-slate-600">
              Registration ID: <strong className="font-mono text-brand-700">{successRegistration?.id}</strong>
            </p>
            <div className="p-3 bg-slate-50 rounded-2xl text-xs text-slate-700 text-left border border-slate-200 space-y-1">
              <p>Pass Token: <strong>{successRegistration?.qrCodeToken}</strong></p>
              <p>Check "My Events" to access your official QR check-in pass anytime.</p>
            </div>
            <button
              onClick={() => setSelectedEventForModal(null)}
              className="w-full py-2.5 bg-brand-600 text-white text-xs font-bold rounded-xl"
            >
              Done & Continue Browsing
            </button>
          </div>
        )}
      </Modal>

    </div>
  );
};
