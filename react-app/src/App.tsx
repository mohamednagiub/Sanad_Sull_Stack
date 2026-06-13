import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import ContactPage from './pages/ContactPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import CompleteProfilePage from './pages/CompleteProfilePage';
import DashboardLayout from './components/DashboardLayout';
import DashboardOverview from './pages/dashboard/DashboardOverview';
import AppointmentsPage from './pages/dashboard/AppointmentsPage';
import PatientsPage from './pages/dashboard/PatientsPage';
import ProfilePage from './pages/dashboard/ProfilePage';
import SchedulePage from './pages/dashboard/SchedulePage';
import SettingsPage from './pages/dashboard/SettingsPage';
import VideoSession from './pages/dashboard/VideoSession';
import CommunityPage from './pages/dashboard/CommunityPage';

// Admin Pages
import AdminUsersPage from './pages/dashboard/AdminUsersPage';
import AdminBookingsPage from './pages/dashboard/AdminBookingsPage';
import AdminContentPage from './pages/dashboard/AdminContentPage';
import AdminFeaturedDoctorsPage from './pages/dashboard/AdminFeaturedDoctorsPage';
import AdminProductsPage from './pages/dashboard/AdminProductsPage';
import AdminNotificationsPage from './pages/dashboard/AdminNotificationsPage';
import AdminReportsPage from './pages/dashboard/AdminReportsPage';
import AdminArchivePage from './pages/dashboard/AdminArchivePage';

import MedicalContentPage from './pages/MedicalContentPage';
import { useTranslation } from 'react-i18next';
import ChatBot from './components/ChatBot';

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  const { i18n } = useTranslation();

  useEffect(() => {
    window.scrollTo(0, 0);
    // Update HTML attributes
    document.documentElement.dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = i18n.language;
  }, [pathname, i18n.language]);

  return null;
};

function AppContent() {
  const { t } = useTranslation();
  const location = useLocation();
  const isDashboard = location.pathname.startsWith('/dashboard');

  return (
    <div className="flex flex-col min-h-screen">
      {!isDashboard && <Navbar />}
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/medical-content" element={<MedicalContentPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/complete-profile" element={<CompleteProfilePage />} />
          
          {/* Dashboard Nested Routes */}
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<DashboardOverview />} />
            <Route path="appointments" element={<AppointmentsPage />} />
            <Route path="patients" element={<PatientsPage />} />
            <Route path="emr" element={<PatientsPage />} />
            <Route path="profile" element={<ProfilePage />} />
            <Route path="schedule" element={<SchedulePage />} />
            <Route path="notifications" element={<div className="p-10 text-center font-bold text-slate-400 uppercase tracking-widest">{t('dashboard.sidebar.notifications')} Coming Soon</div>} />
            <Route path="settings" element={<SettingsPage />} />
            <Route path="video-session/:bookingId" element={<VideoSession />} />
            <Route path="community" element={<CommunityPage />} />
            
            {/* Admin specific routes */}
            <Route path="users" element={<AdminUsersPage />} />
            <Route path="admin-bookings" element={<AdminBookingsPage />} />
            <Route path="content" element={<AdminContentPage />} />
            <Route path="featured-doctors" element={<AdminFeaturedDoctorsPage />} />
            <Route path="products" element={<AdminProductsPage />} />
            <Route path="admin-notifications" element={<AdminNotificationsPage />} />
            <Route path="reports" element={<AdminReportsPage />} />
            <Route path="archive" element={<AdminArchivePage />} />
            
            {/* Redirect unknown dashboard routes to overview */}
            <Route path="*" element={<DashboardOverview />} />
          </Route>
        </Routes>
      </main>
      {!isDashboard && <Footer />}
      {/* Global Floating AI Chatbot — shown on all public pages */}
      {!isDashboard && <ChatBot />}
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
