import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useAppData } from '../../context/AppDataContext';
import { downloadICSFile } from '../../utils/calendar';
import { QRCodeModal } from '../../components/common/QRCodeModal';
import { CalendarCheck, QrCode, Trash2, Calendar, MapPin, CheckCircle2 } from 'lucide-react';

export const MyEventsPage = () => {
  const { currentUser } = useAuth();
  const { events, registrations, cancelRegistration } = useAppData();
  const [activeTab, setActiveTab] = useState('Registered');
  const [selectedRegForQR, setSelectedRegForQR] = useState(null);

  // Student's registrations
  const studentRegs = registrations.filter(r => r.studentEmail === currentUser?.email);

  // Filter based on selected tab
  const filteredRegs = studentRegs.filter(r => {
    if (activeTab === 'Registered') return r.status === 'Confirmed';
    if (activeTab === 'Attended') return r.attendanceStatus === 'Attended';
    if (activeTab === 'Upcoming') return new Date(r.eventDate) >= new Date();
    return true; // All
  });

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">My Registered Events</h1>
          <p className="text-xs text-slate-500">Manage your event registrations, access QR tickets, and sync calendars.</p>
        </div>
        <Link to="/explore" className="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs rounded-xl shadow-md transition-colors">
          + Discover More Events
        </Link>
      </div>

      {/* Tabs */}
      <div className="flex items-center space-x-2 border-b border-slate-200">
        {['Registered', 'Upcoming', 'Attended', 'All'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`pb-3 px-4 text-xs font-bold transition-all border-b-2 ${
              activeTab === tab
                ? 'border-brand-600 text-brand-600'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            {tab} ({
              tab === 'All' ? studentRegs.length :
              studentRegs.filter(r => {
                if (tab === 'Registered') return r.status === 'Confirmed';
                if (tab === 'Attended') return r.attendanceStatus === 'Attended';
                if (tab === 'Upcoming') return new Date(r.eventDate) >= new Date();
                return true;
              }).length
            })
          </button>
        ))}
      </div>

      {/* Cards List */}
      {filteredRegs.length === 0 ? (
        <div className="bg-white p-12 rounded-3xl border border-slate-200 text-center space-y-3">
          <CalendarCheck className="w-10 h-10 text-slate-300 mx-auto" />
          <h3 className="text-base font-bold text-slate-700">No events under "{activeTab}" tab</h3>
          <p className="text-xs text-slate-500">Browse campus events and register to see them listed here.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredRegs.map(reg => {
            const evt = events.find(e => e.id === reg.eventId) || { banner: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&auto=format&fit=crop&q=80' };

            return (
              <div key={reg.id} className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden flex flex-col justify-between">
                <div>
                  <div className="h-32 bg-slate-900 relative">
                    <img src={evt.banner} alt={reg.eventTitle} className="w-full h-full object-cover opacity-60" />
                    <div className="absolute top-3 left-3 flex space-x-2">
                      <span className={`px-2.5 py-1 text-[10px] font-bold rounded-md ${
                        reg.attendanceStatus === 'Attended' ? 'bg-emerald-500 text-white' : 'bg-brand-600 text-white'
                      }`}>
                        {reg.attendanceStatus === 'Attended' ? 'Attended ✓' : 'Confirmed'}
                      </span>
                    </div>
                  </div>

                  <div className="p-5 space-y-3">
                    <h3 className="text-base font-bold text-slate-900">{reg.eventTitle}</h3>
                    <div className="space-y-1 text-xs text-slate-600">
                      <p className="flex items-center space-x-2">
                        <Calendar className="w-3.5 h-3.5 text-brand-600" />
                        <span>{reg.eventDate}</span>
                      </p>
                      <p className="flex items-center space-x-2">
                        <MapPin className="w-3.5 h-3.5 text-brand-600" />
                        <span>{reg.eventVenue}</span>
                      </p>
                    </div>

                    <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-between text-xs">
                      <div>
                        <span className="text-[10px] font-semibold text-slate-400 block uppercase">Pass Token</span>
                        <span className="font-mono font-bold text-slate-800">{reg.qrCodeToken}</span>
                      </div>
                      <button
                        onClick={() => setSelectedRegForQR(reg)}
                        className="px-3 py-1.5 bg-brand-50 hover:bg-brand-100 text-brand-700 font-bold rounded-xl flex items-center space-x-1"
                      >
                        <QrCode className="w-3.5 h-3.5" />
                        <span>QR Ticket</span>
                      </button>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-slate-50/50 border-t border-slate-100 flex items-center justify-between">
                  <button
                    onClick={() => downloadICSFile({ title: reg.eventTitle, date: reg.eventDate, description: '', venue: reg.eventVenue, id: reg.eventId })}
                    className="text-xs font-semibold text-slate-600 hover:text-brand-600"
                  >
                    Add to Calendar
                  </button>

                  <button
                    onClick={() => {
                      if (confirm(`Cancel registration for ${reg.eventTitle}?`)) {
                        cancelRegistration(reg.id);
                      }
                    }}
                    className="text-xs font-semibold text-red-600 hover:underline flex items-center space-x-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Cancel Registration</span>
                  </button>
                </div>

              </div>
            );
          })}
        </div>
      )}

      {/* QR Ticket Modal */}
      {selectedRegForQR && (
        <QRCodeModal
          isOpen={!!selectedRegForQR}
          onClose={() => setSelectedRegForQR(null)}
          registration={selectedRegForQR}
          event={events.find(e => e.id === selectedRegForQR.eventId)}
        />
      )}

    </div>
  );
};
