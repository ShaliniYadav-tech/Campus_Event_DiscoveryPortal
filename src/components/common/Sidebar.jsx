import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  LayoutDashboard,
  Compass,
  CalendarCheck,
  Bell,
  Award,
  PlusCircle,
  FolderKanban,
  Users,
  QrCode,
  Megaphone,
  BarChart3,
  FileSpreadsheet,
  CheckSquare,
  ShieldCheck,
  Activity,
  UserCheck,
  User,
  LogOut
} from 'lucide-react';

export const Sidebar = () => {
  const { currentUser, logout } = useAuth();
  const location = useLocation();

  if (!currentUser) return null;

  const role = currentUser.role;

  // Student Navigation
  const studentLinks = [
    { label: 'Dashboard', path: '/student/dashboard', icon: LayoutDashboard },
    { label: 'Explore Events', path: '/explore', icon: Compass },
    { label: 'My Events', path: '/student/my-events', icon: CalendarCheck },
    { label: 'Notifications', path: '/student/notifications', icon: Bell },
    { label: 'Participation & Certs', path: '/student/participation', icon: Award },
    { label: 'Profile & Settings', path: '/profile', icon: User }
  ];

  // Organizer Navigation
  const organizerLinks = [
    { label: 'Console Dashboard', path: '/organizer/dashboard', icon: LayoutDashboard },
    { label: 'Create Event', path: '/organizer/create-event', icon: PlusCircle },
    { label: 'Manage Events', path: '/organizer/manage-events', icon: FolderKanban },
    { label: 'Registrations', path: '/organizer/registrations', icon: Users },
    { label: 'QR Attendance', path: '/organizer/attendance', icon: QrCode },
    { label: 'Announcements', path: '/organizer/announcements', icon: Megaphone },
    { label: 'Event Analytics', path: '/organizer/analytics', icon: BarChart3 },
    { label: 'Profile & Settings', path: '/profile', icon: User }
  ];

  // Admin Navigation
  const adminLinks = [
    { label: 'Admin Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
    { label: 'Organizer Verification', path: '/admin/organizers', icon: UserCheck },
    { label: 'Event Moderation', path: '/admin/moderation', icon: CheckSquare },
    { label: 'Campus Activity', path: '/admin/activity', icon: Activity },
    { label: 'Reports Generator', path: '/admin/reports', icon: FileSpreadsheet },
    { label: 'Profile & Settings', path: '/profile', icon: User }
  ];

  const currentLinks = role === 'admin' ? adminLinks : role === 'organizer' ? organizerLinks : studentLinks;

  return (
    <aside className="w-64 bg-white border-r border-slate-200 hidden md:flex flex-col justify-between p-4 min-h-[calc(100vh-4rem)] sticky top-16 shadow-sm">
      <div className="space-y-6">
        
        {/* User Mini Profile Header */}
        <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100 flex items-center space-x-3">
          <img
            src={currentUser.avatar}
            alt={currentUser.name}
            className="w-10 h-10 rounded-full object-cover ring-2 ring-brand-500/20"
          />
          <div className="overflow-hidden">
            <p className="text-xs font-bold text-slate-900 truncate">{currentUser.name}</p>
            <p className="text-[10px] text-slate-500 truncate">{currentUser.department || currentUser.organizationName}</p>
          </div>
        </div>

        {/* Role Category Section Title */}
        <div className="px-2 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
          {role} Menu
        </div>

        {/* Navigation Items */}
        <nav className="space-y-1">
          {currentLinks.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center space-x-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                  isActive
                    ? 'bg-brand-600 text-white shadow-md shadow-brand-500/20'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-500'}`} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Footer Quick Logout */}
      <div className="pt-4 border-t border-slate-100">
        <button
          onClick={logout}
          className="w-full flex items-center space-x-3 px-3 py-2 rounded-xl text-xs font-semibold text-red-600 hover:bg-red-50 transition-colors"
        >
          <LogOut className="w-4 h-4 text-red-500" />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};
