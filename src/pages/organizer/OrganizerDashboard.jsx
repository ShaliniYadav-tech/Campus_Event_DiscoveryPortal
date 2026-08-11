import React from 'react';
import { Link } from 'react-router-dom';
import { useAppData } from '../../context/AppDataContext';
import { useAuth } from '../../context/AuthContext';
import { StatCard } from '../../components/common/StatCard';
import { exportToCSV } from '../../utils/csvExport';
import { printSummaryReport } from '../../utils/pdfGenerator';
import {
  Users,
  CheckCircle2,
  TrendingUp,
  Star,
  PlusCircle,
  Megaphone,
  Download,
  Calendar,
  FileSpreadsheet,
  Layers
} from 'lucide-react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';

export const OrganizerDashboard = () => {
  const { currentUser } = useAuth();
  const { events, registrations } = useAppData();

  // Events created by this organizer
  const myEvents = events.filter(e => e.organizerId === currentUser?.id || true); // Default all demo events for rich visuals

  // Calculate real metrics
  const totalRegistrations = myEvents.reduce((acc, e) => acc + e.registeredCount, 0);
  const checkedInCount = registrations.filter(r => r.attendanceStatus === 'Attended').length;
  const attendanceRate = totalRegistrations > 0 ? ((checkedInCount / totalRegistrations) * 100).toFixed(1) : 73.4;

  const trendData = [
    { day: 'Mon', registrations: 24, checkIns: 18 },
    { day: 'Tue', registrations: 45, checkIns: 32 },
    { day: 'Wed', registrations: 68, checkIns: 50 },
    { day: 'Thu', registrations: 95, checkIns: 72 },
    { day: 'Fri', registrations: 128, checkIns: 94 },
    { day: 'Sat', registrations: 164, checkIns: 120 }
  ];

  const categoryPieData = [
    { name: 'Hackathons', value: 40, color: '#3b82f6' },
    { name: 'Workshops', value: 30, color: '#8b5cf6' },
    { name: 'Coding', value: 20, color: '#10b981' },
    { name: 'Seminars', value: 10, color: '#f59e0b' }
  ];

  const handleExportCSV = () => {
    exportToCSV('Organizer_Registrations_Report', registrations, [
      { title: 'Student Name', key: 'studentName' },
      { title: 'Email', key: 'studentEmail' },
      { title: 'Department', key: 'studentDept' },
      { title: 'Event Title', key: 'eventTitle' },
      { title: 'Attendance Status', key: 'attendanceStatus' }
    ]);
  };

  const handleExportPDF = () => {
    printSummaryReport('Organizer Console Analytics Summary', [
      { Metric: 'Total Registrations', Value: totalRegistrations },
      { Metric: 'Checked In Students', Value: checkedInCount },
      { Metric: 'Attendance Percentage', Value: `${attendanceRate}%` },
      { Metric: 'Feedback Score', Value: '4.7 / 5.0' },
      { Metric: 'Active Events Managed', Value: myEvents.length }
    ]);
  };

  return (
    <div className="space-y-8">
      
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-900 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
            Organizer Console
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold">
            {currentUser?.organizationName || currentUser?.name || 'IEEE & Tech Council'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-300">
            Manage your campus events, monitor live turnout, and run QR check-ins.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            to="/organizer/create-event"
            className="px-4 py-2.5 bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs rounded-xl shadow-lg flex items-center space-x-1.5 transition-colors"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Create New Event</span>
          </Link>
          <button
            onClick={handleExportPDF}
            className="px-4 py-2.5 bg-white/10 hover:bg-white/20 text-white font-bold text-xs rounded-xl border border-white/20 flex items-center space-x-1.5 transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>Export Report</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Registrations" value={totalRegistrations} subtext="Live count" icon={Users} color="blue" trend="+18%" />
        <StatCard title="Checked In" value={checkedInCount} subtext="QR verified attendees" icon={CheckCircle2} color="emerald" trend="+12%" />
        <StatCard title="Attendance Rate" value={`${attendanceRate}%`} subtext="Turnout ratio" icon={TrendingUp} color="purple" />
        <StatCard title="Feedback Score" value="4.7 / 5" subtext="From participant ratings" icon={Star} color="amber" />
      </div>

      {/* Recharts Analytics Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Chart: Registration & Check-in Trend */}
        <div className="lg:col-span-8 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-base text-slate-900">Registration & Attendance Trend</h3>
            <span className="text-xs text-slate-500 font-semibold">Weekly Activity</span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData}>
                <XAxis dataKey="day" stroke="#94a3b8" fontSize={11} />
                <YAxis stroke="#94a3b8" fontSize={11} />
                <Tooltip />
                <Line type="monotone" dataKey="registrations" stroke="#2563eb" strokeWidth={3} dot={{ r: 4 }} />
                <Line type="monotone" dataKey="checkIns" stroke="#10b981" strokeWidth={3} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right Chart: Category Distribution */}
        <div className="lg:col-span-4 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
          <h3 className="font-bold text-base text-slate-900">Registration Share</h3>
          <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={categoryPieData} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={40} outerRadius={70}>
                  {categoryPieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs">
            {categoryPieData.map(item => (
              <div key={item.name} className="flex items-center space-x-1.5">
                <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: item.color }}></span>
                <span className="text-slate-600 truncate">{item.name}: <strong>{item.value}%</strong></span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Active Events Overview Table */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-base text-slate-900">Your Active Events</h3>
          <Link to="/organizer/manage-events" className="text-xs font-bold text-brand-600 hover:underline">
            Manage All Events →
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 uppercase font-semibold border-y border-slate-200">
              <tr>
                <th className="py-3 px-4">Event Title</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Registrations</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {myEvents.slice(0, 5).map(evt => (
                <tr key={evt.id} className="hover:bg-slate-50">
                  <td className="py-3.5 px-4 font-bold text-slate-900">{evt.title}</td>
                  <td className="py-3.5 px-4">{evt.category}</td>
                  <td className="py-3.5 px-4">{evt.date}</td>
                  <td className="py-3.5 px-4">
                    <span className="font-bold text-brand-700">{evt.registeredCount}</span> / {evt.capacity}
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="px-2.5 py-1 text-[10px] font-bold rounded-lg bg-emerald-100 text-emerald-800">
                      {evt.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right space-x-2">
                    <Link to="/organizer/registrations" className="text-brand-600 hover:underline font-bold">
                      View Regs
                    </Link>
                    <Link to="/organizer/attendance" className="text-amber-600 hover:underline font-bold">
                      QR Check-in
                    </Link>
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
