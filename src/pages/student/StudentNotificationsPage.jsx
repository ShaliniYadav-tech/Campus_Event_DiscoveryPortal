import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useAppData } from '../../context/AppDataContext';
import { Bell, CheckCircle2, Clock, Megaphone, Calendar, AlertTriangle } from 'lucide-react';

export const StudentNotificationsPage = () => {
  const { currentUser } = useAuth();
  const { notifications, markNotificationRead, markAllNotificationsRead } = useAppData();

  const userNotifs = notifications.filter(
    n => n.userId === currentUser?.id || n.userId === 'adm-1' || currentUser?.role === 'admin'
  );

  const getNotifIcon = (type) => {
    switch (type) {
      case 'Registration': return <CheckCircle2 className="w-5 h-5 text-emerald-600" />;
      case 'Reminder': return <Clock className="w-5 h-5 text-amber-600" />;
      case 'Announcement': return <Megaphone className="w-5 h-5 text-brand-600" />;
      case 'Cancellation': return <AlertTriangle className="w-5 h-5 text-rose-600" />;
      default: return <Bell className="w-5 h-5 text-indigo-600" />;
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Notifications & Event Reminders</h1>
          <p className="text-xs text-slate-500">Stay updated on schedule changes, organizer announcements, and check-in reminders.</p>
        </div>

        {userNotifs.length > 0 && (
          <button
            onClick={markAllNotificationsRead}
            className="px-3.5 py-2 bg-white border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 rounded-xl transition-colors"
          >
            Mark All as Read
          </button>
        )}
      </div>

      {userNotifs.length === 0 ? (
        <div className="bg-white p-12 rounded-3xl border border-slate-200 text-center space-y-2">
          <Bell className="w-10 h-10 text-slate-300 mx-auto" />
          <h3 className="text-sm font-bold text-slate-700">No notifications available</h3>
          <p className="text-xs text-slate-500">You're all caught up!</p>
        </div>
      ) : (
        <div className="space-y-3">
          {userNotifs.map(n => (
            <div
              key={n.id}
              onClick={() => markNotificationRead(n.id)}
              className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-start space-x-4 ${
                !n.read
                  ? 'bg-white border-brand-200 shadow-md ring-1 ring-brand-500/10'
                  : 'bg-white/60 border-slate-200 opacity-80'
              }`}
            >
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 shrink-0">
                {getNotifIcon(n.type)}
              </div>

              <div className="flex-1 space-y-1">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-sm text-slate-900">{n.title}</span>
                    <span className="px-2 py-0.5 text-[10px] font-semibold bg-slate-100 text-slate-600 rounded">
                      {n.type}
                    </span>
                  </div>
                  <span className="text-[10px] text-slate-400">
                    {new Date(n.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">{n.message}</p>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
};
