import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  INITIAL_EVENTS,
  INITIAL_REGISTRATIONS,
  INITIAL_NOTIFICATIONS,
  INITIAL_ANNOUNCEMENTS,
  INITIAL_CAMPUS_ANALYTICS
} from '../data/initialMockData';
import { useAuth } from './AuthContext';

const AppDataContext = createContext();

export const AppDataProvider = ({ children }) => {
  const { currentUser, setUsers } = useAuth();

  // State initialization with localStorage fallback
  const [events, setEvents] = useState(() => {
    const saved = localStorage.getItem('campus_portal_events');
    return saved ? JSON.parse(saved) : INITIAL_EVENTS;
  });

  const [registrations, setRegistrations] = useState(() => {
    const saved = localStorage.getItem('campus_portal_registrations');
    return saved ? JSON.parse(saved) : INITIAL_REGISTRATIONS;
  });

  const [notifications, setNotifications] = useState(() => {
    const saved = localStorage.getItem('campus_portal_notifications');
    return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
  });

  const [announcements, setAnnouncements] = useState(() => {
    const saved = localStorage.getItem('campus_portal_announcements');
    return saved ? JSON.parse(saved) : INITIAL_ANNOUNCEMENTS;
  });

  const [analytics, setAnalytics] = useState(() => {
    const saved = localStorage.getItem('campus_portal_analytics');
    return saved ? JSON.parse(saved) : INITIAL_CAMPUS_ANALYTICS;
  });

  // Sync state to localStorage
  useEffect(() => {
    localStorage.setItem('campus_portal_events', JSON.stringify(events));
  }, [events]);

  useEffect(() => {
    localStorage.setItem('campus_portal_registrations', JSON.stringify(registrations));
  }, [registrations]);

  useEffect(() => {
    localStorage.setItem('campus_portal_notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('campus_portal_announcements', JSON.stringify(announcements));
  }, [announcements]);

  // Action 1: Student Register for an Event
  const registerForEvent = (eventId, studentDetails) => {
    const targetEvent = events.find(e => e.id === eventId);
    if (!targetEvent) return { success: false, message: 'Event not found.' };

    if (targetEvent.registeredCount >= targetEvent.capacity) {
      return { success: false, message: 'Event capacity is full!' };
    }

    // Check existing registration
    const existing = registrations.find(
      r => r.eventId === eventId && r.studentEmail === studentDetails.email
    );
    if (existing) {
      return { success: false, message: 'You are already registered for this event.' };
    }

    const newRegistration = {
      id: `reg-${Date.now()}`,
      eventId,
      eventTitle: targetEvent.title,
      eventDate: targetEvent.date,
      eventVenue: targetEvent.venue,
      studentId: currentUser?.id || 'std-guest',
      studentName: studentDetails.name,
      studentEmail: studentDetails.email,
      studentDept: studentDetails.department || 'Computer Science & Engineering',
      studentPhone: studentDetails.phone || '+91 9876543210',
      studentYear: studentDetails.year || '3rd Year',
      registrationDate: new Date().toISOString().split('T')[0],
      status: 'Confirmed',
      attendanceStatus: 'Registered',
      checkInTime: null,
      qrCodeToken: `QR-${targetEvent.category.substring(0,3).toUpperCase()}-${Date.now().toString().slice(-6)}`
    };

    // Update registrations list
    setRegistrations(prev => [newRegistration, ...prev]);

    // Increase event registeredCount
    setEvents(prev => prev.map(evt => {
      if (evt.id === eventId) {
        return { ...evt, registeredCount: evt.registeredCount + 1 };
      }
      return evt;
    }));

    // Create Notification for Student
    const newNotif = {
      id: `notif-${Date.now()}`,
      userId: currentUser?.id || 'std-1',
      title: 'Registration Successful! 🎉',
      message: `You are registered for "${targetEvent.title}". Check My Events for your QR Pass.`,
      type: 'Registration',
      read: false,
      createdAt: new Date().toISOString()
    };
    setNotifications(prev => [newNotif, ...prev]);

    return { success: true, registration: newRegistration };
  };

  // Action 2: Student Cancel Registration
  const cancelRegistration = (registrationId) => {
    const reg = registrations.find(r => r.id === registrationId);
    if (!reg) return;

    // Decrease registered count in event
    setEvents(prev => prev.map(evt => {
      if (evt.id === reg.eventId && evt.registeredCount > 0) {
        return { ...evt, registeredCount: evt.registeredCount - 1 };
      }
      return evt;
    }));

    // Remove registration
    setRegistrations(prev => prev.filter(r => r.id !== registrationId));

    // Notify student
    const cancelNotif = {
      id: `notif-${Date.now()}`,
      userId: currentUser?.id || 'std-1',
      title: 'Registration Cancelled ℹ️',
      message: `Your registration for "${reg.eventTitle}" was cancelled.`,
      type: 'Cancellation',
      read: false,
      createdAt: new Date().toISOString()
    };
    setNotifications(prev => [cancelNotif, ...prev]);
  };

  // Action 3: Mark Attendance (Manual or QR Scan)
  const markAttendance = (eventId, studentEmailOrToken) => {
    const reg = registrations.find(r => 
      r.eventId === eventId && 
      (r.studentEmail.toLowerCase() === studentEmailOrToken.toLowerCase() || 
       r.qrCodeToken === studentEmailOrToken ||
       r.id === studentEmailOrToken)
    );

    if (!reg) {
      return { success: false, message: 'Matching registration record not found.' };
    }

    if (reg.attendanceStatus === 'Attended') {
      return { success: false, message: `${reg.studentName} is already checked in.` };
    }

    const updatedRegistrations = registrations.map(r => {
      if (r.id === reg.id) {
        return {
          ...r,
          attendanceStatus: 'Attended',
          checkInTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
      }
      return r;
    });

    setRegistrations(updatedRegistrations);
    return { success: true, studentName: reg.studentName, regId: reg.id };
  };

  // Action 4: Organizer Create Event
  const createEvent = (eventData) => {
    const newEvent = {
      id: `evt-${Date.now()}`,
      registeredCount: 0,
      status: eventData.status || 'Published', // Can be Draft, Published, Pending
      featured: false,
      popular: false,
      organizerId: currentUser?.id || 'org-1',
      organizerName: currentUser?.name || 'Tech Club',
      ...eventData
    };

    setEvents(prev => [newEvent, ...prev]);

    // Admin alert notification
    const adminNotif = {
      id: `notif-${Date.now()}`,
      userId: 'adm-1',
      title: 'New Event Submitted 📋',
      message: `Organizer "${newEvent.organizerName}" created event "${newEvent.title}".`,
      type: 'Schedule update',
      read: false,
      createdAt: new Date().toISOString()
    };
    setNotifications(prev => [adminNotif, ...prev]);

    return { success: true, event: newEvent };
  };

  // Action 5: Organizer Broadcast Announcement
  const broadcastAnnouncement = (eventId, title, message) => {
    const targetEvent = events.find(e => e.id === eventId);
    const newAnnouncement = {
      id: `anc-${Date.now()}`,
      eventId,
      eventTitle: targetEvent ? targetEvent.title : 'Campus Announcement',
      organizerName: currentUser?.name || 'Organizer',
      title,
      message,
      sentAt: new Date().toISOString(),
      targetAudience: `Registered students for ${targetEvent ? targetEvent.title : 'Event'}`
    };

    setAnnouncements(prev => [newAnnouncement, ...prev]);

    // Send notifications to all students registered for this event
    const eventRegs = registrations.filter(r => r.eventId === eventId);
    const newNotifs = eventRegs.map(r => ({
      id: `notif-${Date.now()}-${Math.random()}`,
      userId: r.studentId,
      title: `Announcement: ${title}`,
      message: `${message} (Event: ${targetEvent?.title})`,
      type: 'Announcement',
      read: false,
      createdAt: new Date().toISOString()
    }));

    setNotifications(prev => [...newNotifs, ...prev]);
    return { success: true, count: eventRegs.length };
  };

  // Action 6: Admin Verify Organizer
  const updateOrganizerStatus = (organizerId, newStatus) => {
    setUsers(prev => prev.map(u => {
      if (u.id === organizerId) {
        return { ...u, verificationStatus: newStatus };
      }
      return u;
    }));
  };

  // Action 7: Admin Moderate Event
  const updateEventStatus = (eventId, newStatus) => {
    setEvents(prev => prev.map(evt => {
      if (evt.id === eventId) {
        return { ...evt, status: newStatus };
      }
      return evt;
    }));
  };

  // Mark notification read
  const markNotificationRead = (notifId) => {
    setNotifications(prev => prev.map(n => n.id === notifId ? { ...n, read: true } : n));
  };

  const markAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  return (
    <AppDataContext.Provider value={{
      events,
      setEvents,
      registrations,
      notifications,
      announcements,
      analytics,
      registerForEvent,
      cancelRegistration,
      markAttendance,
      createEvent,
      broadcastAnnouncement,
      updateOrganizerStatus,
      updateEventStatus,
      markNotificationRead,
      markAllNotificationsRead
    }}>
      {children}
    </AppDataContext.Provider>
  );
};

export const useAppData = () => useContext(AppDataContext);
