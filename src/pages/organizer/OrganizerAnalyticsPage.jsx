import React from 'react';
import { useAppData } from '../../context/AppDataContext';
import { exportToCSV } from '../../utils/csvExport';
import { printSummaryReport } from '../../utils/pdfGenerator';
import { BarChart3, Download, TrendingUp, Users, Award, Star } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, LineChart, Line } from 'recharts';

export const OrganizerAnalyticsPage = () => {
  const { events, registrations, analytics } = useAppData();

  const eventPerformanceData = events.map(e => ({
    name: e.title.length > 18 ? e.title.substring(0, 18) + '...' : e.title,
    registrations: e.registeredCount,
    capacity: e.capacity
  }));

  const handleExportReport = () => {
    printSummaryReport('Organizer Detailed Analytics & Turnout Report', [
      { Parameter: 'Total Campus Events Managed', Value: events.length },
      { Parameter: 'Total Registrations Recorded', Value: registrations.length },
      { Parameter: 'Average Turnout Rate', Value: '78.4%' },
      { Parameter: 'Highest Performing Event', Value: 'HackCampus 2026' }
    ]);
  };

  return (
    <div className="space-y-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Organizer Event Analytics</h1>
          <p className="text-xs text-slate-500">Measure registration reach, attendance ratios, and engagement trends.</p>
        </div>

        <button
          onClick={handleExportReport}
          className="px-4 py-2.5 bg-slate-900 text-white font-bold text-xs rounded-xl shadow-md flex items-center space-x-1.5 self-start"
        >
          <Download className="w-4 h-4" />
          <span>Export Analytics PDF</span>
        </button>
      </div>

      {/* Bar Chart: Registrations vs Capacity */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
        <h3 className="font-bold text-base text-slate-900">Event Registrations vs Capacity</h3>
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={eventPerformanceData}>
              <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} />
              <YAxis stroke="#94a3b8" fontSize={11} />
              <Tooltip />
              <Bar dataKey="registrations" fill="#3b82f6" radius={[6, 6, 0, 0]} />
              <Bar dataKey="capacity" fill="#e2e8f0" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

    </div>
  );
};
