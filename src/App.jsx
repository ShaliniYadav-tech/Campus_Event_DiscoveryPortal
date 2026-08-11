import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { AppDataProvider } from './context/AppDataContext';
import { Navbar } from './components/common/Navbar';
import { Sidebar } from './components/common/Sidebar';
import { Footer } from './components/common/Footer';

// Pages
import { LandingPage } from './pages/LandingPage';
import { ExploreEventsPage } from './pages/ExploreEventsPage';
import { EventDetailPage } from './pages/EventDetailPage';

// Auth Pages
import { LoginPage } from './pages/auth/LoginPage';
import { RegisterPage } from './pages/auth/RegisterPage';
import { ForgotPasswordPage } from './pages/auth/ForgotPasswordPage';
import { ProfileSettingsPage } from './pages/ProfileSettingsPage';

// Student Pages
import { StudentDashboard } from './pages/student/StudentDashboard';
import { MyEventsPage } from './pages/student/MyEventsPage';
import { StudentNotificationsPage } from './pages/student/StudentNotificationsPage';
import { StudentParticipationPage } from './pages/student/StudentParticipationPage';

// Organizer Pages
import { OrganizerDashboard } from './pages/organizer/OrganizerDashboard';
import { CreateEventPage } from './pages/organizer/CreateEventPage';
import { ManageEventsPage } from './pages/organizer/ManageEventsPage';
import { RegistrationsPage } from './pages/organizer/RegistrationsPage';
import { AttendanceScannerPage } from './pages/organizer/AttendanceScannerPage';
import { AnnouncementsPage } from './pages/organizer/AnnouncementsPage';
import { OrganizerAnalyticsPage } from './pages/organizer/OrganizerAnalyticsPage';

// Admin Pages
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { OrganizerVerificationPage } from './pages/admin/OrganizerVerificationPage';
import { EventModerationPage } from './pages/admin/EventModerationPage';
import { CampusActivityPage } from './pages/admin/CampusActivityPage';
import { AdminReportsPage } from './pages/admin/AdminReportsPage';

const Layout = ({ children }) => {
  const location = useLocation();
  const isDashboardRoute =
    location.pathname.startsWith('/student') ||
    location.pathname.startsWith('/organizer') ||
    location.pathname.startsWith('/admin') ||
    location.pathname === '/profile';

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <div className="flex-1 flex">
        {isDashboardRoute && <Sidebar />}
        <main className={`flex-1 ${isDashboardRoute ? 'p-4 sm:p-6 lg:p-8' : ''}`}>
          {children}
        </main>
      </div>
      {!isDashboardRoute && <Footer />}
    </div>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <AppDataProvider>
        <Router>
          <Layout>
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<LandingPage />} />
              <Route path="/explore" element={<ExploreEventsPage />} />
              <Route path="/event/:id" element={<EventDetailPage />} />

              {/* Auth Routes */}
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/forgot-password" element={<ForgotPasswordPage />} />
              <Route path="/profile" element={<ProfileSettingsPage />} />

              {/* Student Portal Routes */}
              <Route path="/student/dashboard" element={<StudentDashboard />} />
              <Route path="/student/my-events" element={<MyEventsPage />} />
              <Route path="/student/notifications" element={<StudentNotificationsPage />} />
              <Route path="/student/participation" element={<StudentParticipationPage />} />

              {/* Organizer Console Routes */}
              <Route path="/organizer/dashboard" element={<OrganizerDashboard />} />
              <Route path="/organizer/create-event" element={<CreateEventPage />} />
              <Route path="/organizer/manage-events" element={<ManageEventsPage />} />
              <Route path="/organizer/registrations" element={<RegistrationsPage />} />
              <Route path="/organizer/attendance" element={<AttendanceScannerPage />} />
              <Route path="/organizer/announcements" element={<AnnouncementsPage />} />
              <Route path="/organizer/analytics" element={<OrganizerAnalyticsPage />} />

              {/* Admin Control Panel Routes */}
              <Route path="/admin/dashboard" element={<AdminDashboard />} />
              <Route path="/admin/organizers" element={<OrganizerVerificationPage />} />
              <Route path="/admin/moderation" element={<EventModerationPage />} />
              <Route path="/admin/activity" element={<CampusActivityPage />} />
              <Route path="/admin/reports" element={<AdminReportsPage />} />

              {/* Fallback */}
              <Route path="*" element={<LandingPage />} />
            </Routes>
          </Layout>
        </Router>
      </AppDataProvider>
    </AuthProvider>
  );
}
