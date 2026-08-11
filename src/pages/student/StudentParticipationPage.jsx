import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useAppData } from '../../context/AppDataContext';
import { printOrDownloadCertificate } from '../../utils/pdfGenerator';
import { Award, Download, CheckCircle2, QrCode, Sparkles, ShieldCheck } from 'lucide-react';

export const StudentParticipationPage = () => {
  const { currentUser } = useAuth();
  const { registrations } = useAppData();

  // Attended events
  const attendedRegs = registrations.filter(
    r => r.studentEmail === currentUser?.email && r.attendanceStatus === 'Attended'
  );

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white rounded-3xl p-8 shadow-xl">
        <div className="space-y-2 max-w-xl">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 bg-amber-500/20 text-amber-300 border border-amber-500/30 rounded-full text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Verified Credentials Hub</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold">Participation & Certificates</h1>
          <p className="text-xs sm:text-sm text-slate-300">
            View your verified attendance records and download tamper-proof digital participation certificates.
          </p>
        </div>
      </div>

      {/* Attended Events List */}
      {attendedRegs.length === 0 ? (
        <div className="bg-white p-12 rounded-3xl border border-slate-200 text-center space-y-3">
          <Award className="w-12 h-12 text-slate-300 mx-auto" />
          <h3 className="text-base font-bold text-slate-800">No Verified Attendance Records Yet</h3>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Once you attend campus events and get checked in via QR scanner, your verified certificates will automatically generate here!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {attendedRegs.map(reg => (
            <div key={reg.id} className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 space-y-4 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/10 rounded-bl-full pointer-events-none"></div>

              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <span className="px-2.5 py-0.5 text-[10px] font-bold uppercase bg-emerald-100 text-emerald-800 rounded">
                    Verified Attendance ✓
                  </span>
                  <h3 className="font-bold text-base text-slate-900 pt-1">{reg.eventTitle}</h3>
                  <p className="text-xs text-slate-500">Held on {reg.eventDate} • {reg.eventVenue}</p>
                </div>
                <div className="p-3 bg-amber-50 text-amber-600 rounded-2xl border border-amber-100">
                  <Award className="w-6 h-6" />
                </div>
              </div>

              {/* Verified Seal Meta */}
              <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-between text-xs">
                <div>
                  <span className="text-[10px] text-slate-400 block font-semibold">VERIFICATION TOKEN</span>
                  <span className="font-mono font-bold text-slate-800">{reg.qrCodeToken}</span>
                </div>
                <span className="text-[11px] font-bold text-emerald-600 flex items-center space-x-1">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Campus Verified</span>
                </span>
              </div>

              {/* Action Button */}
              <button
                onClick={() => printOrDownloadCertificate(
                  currentUser?.name || 'Aarav Sharma',
                  reg.eventTitle,
                  reg.eventDate,
                  reg.qrCodeToken
                )}
                className="w-full py-2.5 px-4 bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs rounded-xl flex items-center justify-center space-x-2 shadow-md shadow-brand-500/20 transition-all"
              >
                <Download className="w-4 h-4" />
                <span>View & Print Official Certificate</span>
              </button>

            </div>
          ))}
        </div>
      )}

    </div>
  );
};
