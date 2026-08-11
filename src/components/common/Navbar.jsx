import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useAppData } from '../../context/AppDataContext';
import {
  Sparkles,
  Bell,
  User,
  LogOut,
  Calendar,
  Layers,
  CheckCircle,
  ShieldCheck,
  Search,
  Menu,
  X,
  ChevronDown
} from 'lucide-react';

export const Navbar = () => {
  const { currentUser, switchRole, logout } = useAuth();
  const { notifications, markNotificationRead, markAllNotificationsRead } = useAppData();
  const [showNotifMenu, setShowNotifMenu] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showRoleSwitcher, setShowRoleSwitcher] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  // Filter notifications relevant to current user
  const userNotifs = notifications.filter(
    n => n.userId === currentUser?.id || n.userId === 'adm-1' || currentUser?.role === 'admin'
  );
  const unreadCount = userNotifs.filter(n => !n.read).length;

  const handleRoleSelect = (role) => {
    switchRole(role);
    setShowRoleSwitcher(false);
    if (role === 'student') navigate('/student/dashboard');
    else if (role === 'organizer') navigate('/organizer/dashboard');
    else if (role === 'admin') navigate('/admin/dashboard');
  };

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200/80 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Brand Logo & Tagline */}
          <div className="flex items-center space-x-3">
            <Link to="/" className="flex items-center space-x-2.5 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 to-accent-600 flex items-center justify-center text-white shadow-md shadow-brand-500/20 group-hover:scale-105 transition-transform duration-200">
                <Sparkles className="w-5.5 h-5.5" />
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-lg text-slate-900 tracking-tight leading-none group-hover:text-brand-600 transition-colors">
                  CAMPUS<span className="text-brand-600">EVENT</span>
                </span>
                <span className="text-[10px] font-semibold tracking-wider text-slate-500 uppercase">
                  Discover • Register • Measure
                </span>
              </div>
            </Link>

            {/* Role Indicator Badge */}
            {currentUser && (
              <div className="hidden md:flex items-center space-x-1.5 ml-4 px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 border border-slate-200 text-slate-700">
                <span className={`w-2 h-2 rounded-full ${
                  currentUser.role === 'admin' ? 'bg-purple-600' :
                  currentUser.role === 'organizer' ? 'bg-amber-500' : 'bg-emerald-500'
                }`}></span>
                <span className="capitalize">{currentUser.role} Portal</span>
              </div>
            )}
          </div>

          {/* Center Links (Explore Events / Nav) */}
          <nav className="hidden lg:flex items-center space-x-6 text-sm font-medium text-slate-600">
            <Link
              to="/explore"
              className={`hover:text-brand-600 flex items-center space-x-1.5 transition-colors ${
                location.pathname === '/explore' ? 'text-brand-600 font-semibold' : ''
              }`}
            >
              <Search className="w-4 h-4" />
              <span>Explore Events</span>
            </Link>

            {currentUser?.role === 'student' && (
              <>
                <Link
                  to="/student/my-events"
                  className={`hover:text-brand-600 flex items-center space-x-1.5 transition-colors ${
                    location.pathname === '/student/my-events' ? 'text-brand-600 font-semibold' : ''
                  }`}
                >
                  <Calendar className="w-4 h-4" />
                  <span>My Events</span>
                </Link>
                <Link
                  to="/student/participation"
                  className={`hover:text-brand-600 flex items-center space-x-1.5 transition-colors ${
                    location.pathname === '/student/participation' ? 'text-brand-600 font-semibold' : ''
                  }`}
                >
                  <CheckCircle className="w-4 h-4" />
                  <span>Certificates</span>
                </Link>
              </>
            )}

            {currentUser?.role === 'organizer' && (
              <Link
                to="/organizer/dashboard"
                className={`hover:text-brand-600 flex items-center space-x-1.5 transition-colors ${
                  location.pathname.startsWith('/organizer') ? 'text-brand-600 font-semibold' : ''
                }`}
              >
                <Layers className="w-4 h-4" />
                <span>Organizer Console</span>
              </Link>
            )}

            {currentUser?.role === 'admin' && (
              <Link
                to="/admin/dashboard"
                className={`hover:text-brand-600 flex items-center space-x-1.5 transition-colors ${
                  location.pathname.startsWith('/admin') ? 'text-brand-600 font-semibold' : ''
                }`}
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Admin Dashboard</span>
              </Link>
            )}
          </nav>

          {/* Right Action Items & Switcher */}
          <div className="flex items-center space-x-3">

            {/* Quick Demo Role Switcher Dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowRoleSwitcher(!showRoleSwitcher)}
                className="hidden sm:flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-brand-50 text-brand-700 hover:bg-brand-100 border border-brand-200 transition-colors"
                title="Switch role for demo testing"
              >
                <span>Demo Switcher</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>

              {showRoleSwitcher && (
                <div className="absolute right-0 mt-2 w-56 rounded-xl bg-white shadow-xl border border-slate-200 py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                  <div className="px-3 py-1.5 border-b border-slate-100 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                    Switch Demo Role
                  </div>
                  <button
                    onClick={() => handleRoleSelect('student')}
                    className={`w-full text-left px-3 py-2 text-xs flex items-center justify-between hover:bg-slate-50 ${
                      currentUser?.role === 'student' ? 'bg-brand-50 font-bold text-brand-700' : 'text-slate-700'
                    }`}
                  >
                    <span>🎓 Student (Aarav)</span>
                    {currentUser?.role === 'student' && <CheckCircle className="w-3.5 h-3.5 text-brand-600" />}
                  </button>
                  <button
                    onClick={() => handleRoleSelect('organizer')}
                    className={`w-full text-left px-3 py-2 text-xs flex items-center justify-between hover:bg-slate-50 ${
                      currentUser?.role === 'organizer' ? 'bg-amber-50 font-bold text-amber-700' : 'text-slate-700'
                    }`}
                  >
                    <span>🚀 Organizer (Tech Club)</span>
                    {currentUser?.role === 'organizer' && <CheckCircle className="w-3.5 h-3.5 text-amber-600" />}
                  </button>
                  <button
                    onClick={() => handleRoleSelect('admin')}
                    className={`w-full text-left px-3 py-2 text-xs flex items-center justify-between hover:bg-slate-50 ${
                      currentUser?.role === 'admin' ? 'bg-purple-50 font-bold text-purple-700' : 'text-slate-700'
                    }`}
                  >
                    <span>🛡️ Admin (Dr. Sharma)</span>
                    {currentUser?.role === 'admin' && <CheckCircle className="w-3.5 h-3.5 text-purple-600" />}
                  </button>
                </div>
              )}
            </div>

            {/* Notification Bell Icon */}
            {currentUser && (
              <div className="relative">
                <button
                  onClick={() => setShowNotifMenu(!showNotifMenu)}
                  className="p-2 rounded-xl text-slate-600 hover:text-brand-600 hover:bg-slate-100 relative transition-colors"
                >
                  <Bell className="w-5 h-5" />
                  {unreadCount > 0 && (
                    <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-pulse">
                      {unreadCount}
                    </span>
                  )}
                </button>

                {/* Notifications Dropdown Modal */}
                {showNotifMenu && (
                  <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-2xl bg-white shadow-2xl border border-slate-200 py-3 z-50">
                    <div className="px-4 pb-2 border-b border-slate-100 flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Bell className="w-4 h-4 text-brand-600" />
                        <span className="font-bold text-sm text-slate-800">Notifications</span>
                        <span className="px-2 py-0.5 text-xs font-semibold bg-brand-100 text-brand-700 rounded-full">
                          {unreadCount} new
                        </span>
                      </div>
                      <button
                        onClick={markAllNotificationsRead}
                        className="text-xs text-brand-600 hover:underline font-medium"
                      >
                        Mark all as read
                      </button>
                    </div>

                    <div className="max-h-80 overflow-y-auto custom-scrollbar divide-y divide-slate-100">
                      {userNotifs.length === 0 ? (
                        <div className="py-8 text-center text-xs text-slate-400">
                          No notifications yet.
                        </div>
                      ) : (
                        userNotifs.slice(0, 5).map(n => (
                          <div
                            key={n.id}
                            onClick={() => markNotificationRead(n.id)}
                            className={`p-3 text-xs transition-colors cursor-pointer hover:bg-slate-50 ${
                              !n.read ? 'bg-brand-50/40 font-medium' : 'text-slate-600'
                            }`}
                          >
                            <div className="flex items-start justify-between">
                              <span className="font-semibold text-slate-900">{n.title}</span>
                              <span className="text-[10px] text-slate-400">
                                {new Date(n.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                              </span>
                            </div>
                            <p className="mt-1 text-slate-600 line-clamp-2">{n.message}</p>
                          </div>
                        ))
                      )}
                    </div>

                    <div className="pt-2 px-4 border-t border-slate-100 text-center">
                      <Link
                        to={currentUser.role === 'student' ? '/student/notifications' : '#'}
                        onClick={() => setShowNotifMenu(false)}
                        className="text-xs font-semibold text-brand-600 hover:underline"
                      >
                        View all notifications →
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Profile Avatar & Menu */}
            {currentUser ? (
              <div className="relative">
                <button
                  onClick={() => setShowProfileMenu(!showProfileMenu)}
                  className="flex items-center space-x-2 p-1 rounded-full border border-slate-200 hover:border-brand-300 transition-colors"
                >
                  <img
                    src={currentUser.avatar}
                    alt={currentUser.name}
                    className="w-8 h-8 rounded-full object-cover"
                  />
                </button>

                {showProfileMenu && (
                  <div className="absolute right-0 mt-2 w-56 rounded-2xl bg-white shadow-2xl border border-slate-200 py-2 z-50">
                    <div className="px-4 py-2 border-b border-slate-100">
                      <p className="text-xs font-bold text-slate-900">{currentUser.name}</p>
                      <p className="text-[11px] text-slate-500 truncate">{currentUser.email}</p>
                      <span className="inline-block mt-1 px-2 py-0.5 text-[10px] font-semibold uppercase bg-slate-100 text-slate-600 rounded">
                        {currentUser.role}
                      </span>
                    </div>

                    <Link
                      to="/profile"
                      onClick={() => setShowProfileMenu(false)}
                      className="px-4 py-2 text-xs text-slate-700 hover:bg-slate-50 flex items-center space-x-2"
                    >
                      <User className="w-4 h-4 text-slate-400" />
                      <span>My Profile & Settings</span>
                    </Link>

                    <button
                      onClick={() => {
                        logout();
                        setShowProfileMenu(false);
                        navigate('/');
                      }}
                      className="w-full text-left px-4 py-2 text-xs text-red-600 hover:bg-red-50 flex items-center space-x-2 border-t border-slate-100"
                    >
                      <LogOut className="w-4 h-4 text-red-500" />
                      <span>Log out</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <Link
                  to="/login"
                  className="px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:text-brand-600 transition-colors"
                >
                  Log in
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 text-xs font-semibold text-white bg-brand-600 hover:bg-brand-700 rounded-xl shadow-md shadow-brand-500/20 transition-all hover:shadow-lg"
                >
                  Sign Up
                </Link>
              </div>
            )}

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-4 space-y-2">
          <Link
            to="/explore"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-medium text-slate-700"
          >
            Explore Events
          </Link>

          {currentUser?.role === 'student' && (
            <>
              <Link
                to="/student/dashboard"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 text-sm font-medium text-slate-700"
              >
                Student Dashboard
              </Link>
              <Link
                to="/student/my-events"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 text-sm font-medium text-slate-700"
              >
                My Events
              </Link>
              <Link
                to="/student/participation"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 text-sm font-medium text-slate-700"
              >
                Certificates
              </Link>
            </>
          )}

          {currentUser?.role === 'organizer' && (
            <Link
              to="/organizer/dashboard"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-medium text-amber-700 font-semibold"
            >
              Organizer Dashboard
            </Link>
          )}

          {currentUser?.role === 'admin' && (
            <Link
              to="/admin/dashboard"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-medium text-purple-700 font-semibold"
            >
              Admin Control Panel
            </Link>
          )}

          <div className="pt-2 border-t border-slate-100 flex flex-wrap gap-2">
            <span className="text-xs text-slate-400 font-medium w-full">Quick Switch Demo:</span>
            <button
              onClick={() => { handleRoleSelect('student'); setMobileMenuOpen(false); }}
              className="px-3 py-1 text-xs rounded bg-slate-100 font-semibold"
            >
              Student
            </button>
            <button
              onClick={() => { handleRoleSelect('organizer'); setMobileMenuOpen(false); }}
              className="px-3 py-1 text-xs rounded bg-amber-100 text-amber-800 font-semibold"
            >
              Organizer
            </button>
            <button
              onClick={() => { handleRoleSelect('admin'); setMobileMenuOpen(false); }}
              className="px-3 py-1 text-xs rounded bg-purple-100 text-purple-800 font-semibold"
            >
              Admin
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
