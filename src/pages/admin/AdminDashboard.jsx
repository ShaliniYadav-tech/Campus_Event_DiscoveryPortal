import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useAppData } from '../../context/AppDataContext';
import { StatCard } from '../../components/common/StatCard';
import {
  ShieldCheck,
  Users,
  Calendar,
  CheckSquare,
  Activity,
  FileSpreadsheet,
  AlertCircle
} from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, PieChart, Pie, Cell } from 'recharts';

export const AdminDashboard = () => {
  const { currentUser, users } = useAuth();
  const { events, registrations, analytics } = useAppData();

  const organizers = users.filter(u => u.role === 'organizer');
  const students = users.filter(u => u.role === 'student');
  const pendingOrganizers = organizers.filter(u => u.verificationStatus === 'pending');

  return (
    <div className="space-y-8">
      
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-purple-950 via-slate-900 to-slate-950 text-white rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-2">
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-purple-500/20 text-purple-300 border border-purple-500/30">
            Campus Administration Console
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold">
            {currentUser?.name || 'Dr. Rajesh Sharma (Dean Student Affairs)'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-300">
            Governance, organizer verification, event content moderation, and campus analytics.
          </p>
        </div>

        <Link
          to="/admin/reports"
          className="px-4 py-2.5 bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs rounded-xl shadow-lg flex items-center space-x-1.5 transition-colors self-start"
        >
          <FileSpreadsheet className="w-4 h-4" />
          <span>Generate Campus Reports</span>
        </Link>
      </div>

      {/* Admin KPI Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Students" value="3,420" subtext="Enrolled UG/PG" icon={Users} color="blue" />
        <StatCard title="Verified Organizers" value={organizers.length} subtext={`${pendingOrganizers.length} pending review`} icon={ShieldCheck} color="purple" />
        <StatCard title="Campus Events" value={events.length} subtext="Active & scheduled" icon={Calendar} color="emerald" />
        <StatCard title="Total Registrations" value={registrations.length + 4800} subtext="Across all departments" icon={Activity} color="amber" />
      </div>

      {/* Action Items Queue Alerts */}
      {pendingOrganizers.length > 0 && (
        <div className="p-4 bg-amber-50 border border-amber-200 rounded-2xl flex items-center justify-between text-xs font-bold text-amber-900">
          <div className="flex items-center space-x-2">
            <AlertCircle className="w-5 h-5 text-amber-600 shrink-0" />
            <span>There are {pendingOrganizers.length} organizer verification applications awaiting your approval.</span>
          </div>
          <Link to="/admin/organizers" className="px-3 py-1.5 bg-amber-600 text-white rounded-xl hover:bg-amber-700">
            Review Applications →
          </Link>
        </div>
      )}

      {/* Campus Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        <div className="lg:col-span-8 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
          <h3 className="font-bold text-base text-slate-900">Registrations by Department</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analytics.departmentBreakdown}>
                <XAxis dataKey="department" stroke="#94a3b8" fontSize={10} />
                <YAxis stroke="#94a3b8" fontSize={11} />
                <Tooltip />
                <Bar dataKey="registrations" fill="#7c3aed" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-4 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
          <h3 className="font-bold text-base text-slate-900">Category Distribution</h3>
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={analytics.categoryBreakdown} dataKey="count" nameKey="category" cx="50%" cy="50%" outerRadius={70}>
                  {analytics.categoryBreakdown.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={['#3b82f6', '#8b5cf6', '#ec4899', '#10b981', '#f59e0b', '#6366f1'][index % 6]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

    </div>
  );
};
