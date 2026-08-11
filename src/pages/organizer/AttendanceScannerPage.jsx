import React, { useState } from 'react';
import { useAppData } from '../../context/AppDataContext';
import { QrCode, CheckCircle2, AlertCircle, Scan, UserCheck } from 'lucide-react';
import confetti from 'canvas-confetti';

export const AttendanceScannerPage = () => {
  const { events, registrations, markAttendance } = useAppData();
  const [selectedEventId, setSelectedEventId] = useState(events[0]?.id || 'evt-101');
  const [inputVal, setInputVal] = useState('');
  const [scanResult, setScanResult] = useState(null);

  const currentEvent = events.find(e => e.id === selectedEventId);
  const eventRegs = registrations.filter(r => r.eventId === selectedEventId);
  const checkedInCount = eventRegs.filter(r => r.attendanceStatus === 'Attended').length;
  const attendanceRate = eventRegs.length > 0 ? ((checkedInCount / eventRegs.length) * 100).toFixed(1) : 0;

  const handleScanSubmit = (e) => {
    e.preventDefault();
    if (!inputVal.trim()) return;

    const res = markAttendance(selectedEventId, inputVal.trim());
    if (res.success) {
      setScanResult({ type: 'success', text: `Checked in ${res.studentName} successfully! ✓` });
      try {
        confetti({ particleCount: 50, spread: 50 });
      } catch (err) {}
    } else {
      setScanResult({ type: 'error', text: res.message });
    }
    setInputVal('');
  };

  const simulateQuickCheckIn = (token) => {
    const res = markAttendance(selectedEventId, token);
    if (res.success) {
      setScanResult({ type: 'success', text: `Checked in ${res.studentName} successfully! ✓` });
      try { confetti({ particleCount: 50, spread: 50 }); } catch (err) {}
    } else {
      setScanResult({ type: 'error', text: res.message });
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      
      {/* Header */}
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900">QR Attendance & Live Check-in</h1>
        <p className="text-xs text-slate-500">Scan student QR ticket passes or enter QR token/student email to mark instant attendance.</p>
      </div>

      {/* Select Event */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex-1">
          <label className="block text-xs font-bold text-slate-700 mb-1">Select Event for Check-in Counter</label>
          <select
            value={selectedEventId}
            onChange={(e) => setSelectedEventId(e.target.value)}
            className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-semibold"
          >
            {events.map(evt => (
              <option key={evt.id} value={evt.id}>{evt.title} ({evt.date})</option>
            ))}
          </select>
        </div>

        {/* Live Attendance Counter Pill */}
        <div className="flex items-center space-x-4 bg-slate-50 p-3 rounded-xl border border-slate-100 shrink-0">
          <div className="text-center">
            <span className="text-[10px] text-slate-400 block uppercase font-bold">Checked In</span>
            <span className="text-lg font-extrabold text-emerald-600">{checkedInCount} / {eventRegs.length}</span>
          </div>
          <div className="text-center border-l border-slate-200 pl-4">
            <span className="text-[10px] text-slate-400 block uppercase font-bold">Turnout %</span>
            <span className="text-lg font-extrabold text-brand-600">{attendanceRate}%</span>
          </div>
        </div>
      </div>

      {/* Scanner Box */}
      <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl space-y-6 text-center">
        
        {/* Simulated Camera Viewfinder */}
        <div className="max-w-sm mx-auto bg-slate-900 rounded-3xl p-8 text-white relative border-4 border-slate-800 shadow-2xl">
          <div className="w-48 h-48 border-2 border-dashed border-brand-400 rounded-2xl mx-auto flex flex-col items-center justify-center relative overflow-hidden">
            {/* Scanning line animation */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-400 via-emerald-400 to-brand-400 animate-pulse"></div>
            <QrCode className="w-16 h-16 text-brand-400 opacity-80 mb-2" />
            <span className="text-[11px] font-mono text-slate-300">Align QR Code Frame</span>
          </div>
        </div>

        {/* Scanner Result Feedback Alert */}
        {scanResult && (
          <div className={`p-4 rounded-2xl text-xs font-bold max-w-sm mx-auto ${
            scanResult.type === 'success' ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-red-50 text-red-800 border border-red-200'
          }`}>
            {scanResult.text}
          </div>
        )}

        {/* Manual Token Input */}
        <form onSubmit={handleScanSubmit} className="max-w-sm mx-auto space-y-3">
          <label className="block text-xs font-bold text-slate-700 text-left">
            Manual Check-in (Scan / Type QR Token or Email)
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              required
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder="e.g. QR-HACK-2026-CS2023049 or email"
              className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500 font-mono"
            />
            <button
              type="submit"
              className="px-4 py-2.5 bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs rounded-xl shadow-md shrink-0"
            >
              Verify
            </button>
          </div>
        </form>

        {/* Quick Demo Scanner Action Buttons */}
        <div className="pt-4 border-t border-slate-100 max-w-md mx-auto space-y-2">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
            Click to simulate scanning registered student pass:
          </span>
          <div className="flex flex-wrap justify-center gap-2">
            {eventRegs.slice(0, 3).map(r => (
              <button
                key={r.id}
                onClick={() => simulateQuickCheckIn(r.qrCodeToken)}
                className="px-3 py-1.5 bg-slate-100 hover:bg-emerald-50 hover:text-emerald-700 text-slate-700 font-mono text-[11px] font-bold rounded-lg border border-slate-200 transition-colors"
              >
                Scan {r.studentName} ({r.qrCodeToken})
              </button>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};
