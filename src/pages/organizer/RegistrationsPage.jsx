import React, { useState } from 'react';
import { useAppData } from '../../context/AppDataContext';
import { exportToCSV } from '../../utils/csvExport';
import { Search, Download, CheckCircle2, XCircle, Filter } from 'lucide-react';

export const RegistrationsPage = () => {
  const { registrations, events, markAttendance } = useAppData();
  const [search, setSearch] = useState('');
  const [selectedEventId, setSelectedEventId] = useState('All');
  const [attendanceFilter, setAttendanceFilter] = useState('All');

  const filtered = registrations.filter(r => {
    const matchSearch =
      r.studentName.toLowerCase().includes(search.toLowerCase()) ||
      r.studentEmail.toLowerCase().includes(search.toLowerCase()) ||
      r.studentDept.toLowerCase().includes(search.toLowerCase()) ||
      r.qrCodeToken.toLowerCase().includes(search.toLowerCase());

    const matchEvent = selectedEventId === 'All' || r.eventId === selectedEventId;
    const matchAtt = attendanceFilter === 'All' || r.attendanceStatus === attendanceFilter;

    return matchSearch && matchEvent && matchAtt;
  });

  const handleExportCSV = () => {
    exportToCSV('Event_Registrations_Master_List', filtered, [
      { title: 'Registration ID', key: 'id' },
      { title: 'Student Name', key: 'studentName' },
      { title: 'Email', key: 'studentEmail' },
      { title: 'Department', key: 'studentDept' },
      { title: 'Event Title', key: 'eventTitle' },
      { title: 'Event Date', key: 'eventDate' },
      { title: 'Attendance Status', key: 'attendanceStatus' },
      { title: 'QR Token', key: 'qrCodeToken' }
    ]);
  };

  return (
    <div className="space-y-6">
      
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Student Registrations Directory</h1>
          <p className="text-xs text-slate-500">Filter attendee records, export CSV reports, or manually mark attendance.</p>
        </div>

        <button
          onClick={handleExportCSV}
          className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl shadow-md flex items-center space-x-1.5 transition-colors self-start"
        >
          <Download className="w-4 h-4" />
          <span>Export CSV Master List</span>
        </button>
      </div>

      {/* Filter Controls */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm grid grid-cols-1 sm:grid-cols-12 gap-3">
        
        <div className="sm:col-span-6 relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search student name, email, department or QR token..."
            className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl"
          />
        </div>

        <div className="sm:col-span-3">
          <select
            value={selectedEventId}
            onChange={(e) => setSelectedEventId(e.target.value)}
            className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl"
          >
            <option value="All">All Events</option>
            {events.map(e => (
              <option key={e.id} value={e.id}>{e.title}</option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-3">
          <select
            value={attendanceFilter}
            onChange={(e) => setAttendanceFilter(e.target.value)}
            className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl"
          >
            <option value="All">All Attendance Status</option>
            <option value="Registered">Registered Only</option>
            <option value="Attended">Attended Only</option>
          </select>
        </div>

      </div>

      {/* Table */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 uppercase font-semibold border-b border-slate-200">
              <tr>
                <th className="py-3.5 px-4">Student Details</th>
                <th className="py-3.5 px-4">Department & Roll</th>
                <th className="py-3.5 px-4">Event Registered</th>
                <th className="py-3.5 px-4">Pass QR Token</th>
                <th className="py-3.5 px-4">Attendance</th>
                <th className="py-3.5 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {filtered.map(reg => (
                <tr key={reg.id} className="hover:bg-slate-50">
                  <td className="py-3.5 px-4">
                    <p className="font-bold text-slate-900">{reg.studentName}</p>
                    <p className="text-[10px] text-slate-400">{reg.studentEmail}</p>
                  </td>

                  <td className="py-3.5 px-4">
                    <p className="text-slate-800">{reg.studentDept}</p>
                  </td>

                  <td className="py-3.5 px-4 max-w-[200px]">
                    <p className="text-slate-900 font-bold truncate">{reg.eventTitle}</p>
                    <p className="text-[10px] text-slate-400">{reg.eventDate}</p>
                  </td>

                  <td className="py-3.5 px-4 font-mono text-[11px] font-bold text-brand-700">
                    {reg.qrCodeToken}
                  </td>

                  <td className="py-3.5 px-4">
                    <span className={`px-2.5 py-1 text-[10px] font-bold rounded-lg ${
                      reg.attendanceStatus === 'Attended'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}>
                      {reg.attendanceStatus}
                    </span>
                  </td>

                  <td className="py-3.5 px-4 text-right">
                    {reg.attendanceStatus !== 'Attended' ? (
                      <button
                        onClick={() => markAttendance(reg.eventId, reg.studentEmail)}
                        className="px-3 py-1 bg-brand-600 hover:bg-brand-700 text-white font-bold text-[11px] rounded-lg"
                      >
                        Mark Checked In
                      </button>
                    ) : (
                      <span className="text-[11px] font-bold text-emerald-600">Verified ✓</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
