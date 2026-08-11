import React, { useState } from 'react';
import { useAppData } from '../../context/AppDataContext';
import { exportToCSV } from '../../utils/csvExport';
import { printSummaryReport } from '../../utils/pdfGenerator';
import { FileSpreadsheet, Download, FileText, CheckCircle2 } from 'lucide-react';

export const AdminReportsPage = () => {
  const { events, registrations, analytics } = useAppData();
  const [reportType, setReportType] = useState('Events');

  const handleExportCSV = () => {
    if (reportType === 'Events') {
      exportToCSV('Campus_Events_Report', events, [
        { title: 'Event ID', key: 'id' },
        { title: 'Title', key: 'title' },
        { title: 'Category', key: 'category' },
        { title: 'Date', key: 'date' },
        { title: 'Venue', key: 'venue' },
        { title: 'Capacity', key: 'capacity' },
        { title: 'Registrations', key: 'registeredCount' },
        { title: 'Status', key: 'status' }
      ]);
    } else if (reportType === 'Registrations') {
      exportToCSV('Campus_Registrations_Master_List', registrations, [
        { title: 'Reg ID', key: 'id' },
        { title: 'Student Name', key: 'studentName' },
        { title: 'Email', key: 'studentEmail' },
        { title: 'Department', key: 'studentDept' },
        { title: 'Event Title', key: 'eventTitle' },
        { title: 'Attendance Status', key: 'attendanceStatus' }
      ]);
    } else {
      exportToCSV('Department_Participation_Metrics', analytics.departmentBreakdown, [
        { title: 'Department', key: 'department' },
        { title: 'Total Registrations', key: 'registrations' },
        { title: 'Events Hosted', key: 'events' }
      ]);
    }
  };

  const handleExportPDF = () => {
    const dataToReport = reportType === 'Events' ? events.map(e => ({ Title: e.title, Date: e.date, Category: e.category, Regs: e.registeredCount })) :
      reportType === 'Registrations' ? registrations.map(r => ({ Student: r.studentName, Dept: r.studentDept, Event: r.eventTitle, Status: r.attendanceStatus })) :
      analytics.departmentBreakdown;

    printSummaryReport(`Campus Governance ${reportType} Audit Report`, dataToReport);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900">Campus Reports & Compliance Center</h1>
        <p className="text-xs text-slate-500">Generate, view, and export official CSV & PDF reports for university audits.</p>
      </div>

      <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl space-y-6">
        
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-2">Select Report Scope</label>
          <div className="grid grid-cols-3 gap-3">
            {['Events', 'Registrations', 'Departments'].map(t => (
              <button
                key={t}
                onClick={() => setReportType(t)}
                className={`py-3 px-4 rounded-2xl text-xs font-bold border transition-all ${
                  reportType === t
                    ? 'bg-purple-50 text-purple-700 border-purple-300 ring-2 ring-purple-500/20'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {t} Audit Report
              </button>
            ))}
          </div>
        </div>

        <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-xs space-y-2">
          <p className="font-bold text-slate-900">Report Metadata</p>
          <p className="text-slate-600">Selected Scope: <strong>{reportType}</strong></p>
          <p className="text-slate-600">Format Options: CSV Table & Printable Official PDF Document</p>
          <p className="text-slate-500">Generated on {new Date().toLocaleDateString()}</p>
        </div>

        <div className="flex space-x-4">
          <button
            onClick={handleExportCSV}
            className="flex-1 py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl shadow-md flex items-center justify-center space-x-2 transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>Download CSV Spreadsheet</span>
          </button>
          <button
            onClick={handleExportPDF}
            className="flex-1 py-3 bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs rounded-xl shadow-md flex items-center justify-center space-x-2 transition-colors"
          >
            <FileText className="w-4 h-4" />
            <span>Generate & Print PDF Report</span>
          </button>
        </div>

      </div>

    </div>
  );
};
