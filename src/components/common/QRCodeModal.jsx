import React from 'react';
import { Modal } from './Modal';
import { QrCode, Download, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import { downloadICSFile } from '../../utils/calendar';

export const QRCodeModal = ({ isOpen, onClose, registration, event }) => {
  if (!registration) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Official Check-in Pass & QR Code" maxWidth="max-w-md">
      <div className="space-y-6 text-center">
        
        {/* Success Pill */}
        <div className="inline-flex items-center space-x-1.5 px-3 py-1 bg-emerald-100 text-emerald-800 rounded-full text-xs font-bold">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>Registration Confirmed</span>
        </div>

        {/* QR Code Container */}
        <div className="p-6 bg-slate-900 rounded-3xl text-white inline-block shadow-xl border-4 border-white">
          {/* Simulated SVG QR matrix */}
          <div className="w-48 h-48 bg-white p-3 rounded-2xl flex flex-col justify-between items-center mx-auto">
            <svg viewBox="0 0 100 100" className="w-full h-full">
              {/* Corner position squares */}
              <rect x="5" y="5" width="25" height="25" fill="#0f172a" />
              <rect x="10" y="10" width="15" height="15" fill="#ffffff" />
              <rect x="13" y="13" width="9" height="9" fill="#0f172a" />

              <rect x="70" y="5" width="25" height="25" fill="#0f172a" />
              <rect x="75" y="10" width="15" height="15" fill="#ffffff" />
              <rect x="78" y="13" width="9" height="9" fill="#0f172a" />

              <rect x="5" y="70" width="25" height="25" fill="#0f172a" />
              <rect x="10" y="75" width="15" height="15" fill="#ffffff" />
              <rect x="13" y="78" width="9" height="9" fill="#0f172a" />

              {/* Data dots */}
              <rect x="35" y="10" width="8" height="8" fill="#1d4ed8" />
              <rect x="48" y="15" width="10" height="10" fill="#0f172a" />
              <rect x="35" y="35" width="30" height="30" fill="#0f172a" />
              <rect x="42" y="42" width="16" height="16" fill="#ffffff" />
              <rect x="70" y="40" width="12" height="12" fill="#1d4ed8" />
              <rect x="40" y="75" width="15" height="15" fill="#0f172a" />
              <rect x="65" y="70" width="25" height="25" fill="#1d4ed8" />
            </svg>
          </div>
          <p className="mt-3 font-mono text-xs font-bold text-slate-300 tracking-wider">
            {registration.qrCodeToken || 'QR-PASS-VERIFIED'}
          </p>
        </div>

        {/* Event Details Summary */}
        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-left space-y-2 text-xs">
          <p className="font-bold text-slate-900 text-sm">{registration.eventTitle}</p>
          <div className="flex items-center space-x-2 text-slate-600">
            <Calendar className="w-3.5 h-3.5 text-brand-600" />
            <span>{registration.eventDate}</span>
          </div>
          <div className="flex items-center space-x-2 text-slate-600">
            <MapPin className="w-3.5 h-3.5 text-brand-600" />
            <span>{registration.eventVenue}</span>
          </div>
          <div className="pt-2 border-t border-slate-200 flex justify-between text-slate-500">
            <span>Attendee: <strong>{registration.studentName}</strong></span>
            <span>ID: <strong>{registration.studentDept}</strong></span>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex space-x-3">
          {event && (
            <button
              onClick={() => downloadICSFile(event)}
              className="flex-1 py-2.5 px-4 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-bold flex items-center justify-center space-x-1.5 transition-colors"
            >
              <Calendar className="w-4 h-4" />
              <span>Add to Calendar</span>
            </button>
          )}
          <button
            onClick={() => window.print()}
            className="flex-1 py-2.5 px-4 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold flex items-center justify-center space-x-1.5 shadow-md shadow-brand-500/20 transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>Download Pass</span>
          </button>
        </div>

      </div>
    </Modal>
  );
};
