import React, { useState, useEffect } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { 
  LayoutDashboard, Calendar, Users, FileText, Settings, Bell, 
  Search, LogOut, Briefcase, DollarSign, Heart, Clipboard, Pill, Globe, Menu, X, Clock,
  BookOpen, Star, ShoppingBag, BarChart, Archive, ClipboardList
} from 'lucide-react';
import { logout } from '../store/slices/authSlice';

const DashboardLayout = () => {
  const { t, i18n } = useTranslation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useSelector((state) => state.auth);
  
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const isAr = i18n.language === 'ar';
  const role = user?.role || 'patient';

  // Protect Dashboard Route
  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  const sidebarLinks = {
    admin: [
      { icon: <LayoutDashboard size={20} />, label: isAr ? 'لوحة التحكم' : 'Overview', path: "/dashboard", exact: true },
      { icon: <Users size={20} />, label: isAr ? 'إدارة المستخدمين' : 'User Management', path: "/dashboard/users" },
      { icon: <ClipboardList size={20} />, label: isAr ? 'إدارة الحجوزات' : 'Booking Management', path: "/dashboard/admin-bookings" },
      { icon: <BookOpen size={20} />, label: isAr ? 'المحتوى التعليمي' : 'Educational Content', path: "/dashboard/content" },
      { icon: <Star size={20} />, label: isAr ? 'أطباء الرئيسية' : 'Featured Doctors', path: "/dashboard/featured-doctors" },
      { icon: <ShoppingBag size={20} />, label: isAr ? 'إدارة المنتجات' : 'Products Management', path: "/dashboard/products" },
      { icon: <Bell size={20} />, label: isAr ? 'إدارة التنبيهات' : 'Notifications', path: "/dashboard/admin-notifications" },
      { icon: <BarChart size={20} />, label: isAr ? 'إدارة التقارير' : 'Reports', path: "/dashboard/reports" },
      { icon: <Archive size={20} />, label: isAr ? 'الأرشيف' : 'Archive', path: "/dashboard/archive" },
    ],
    doctor: [
      { icon: <LayoutDashboard size={20} />, label: t('dashboard.sidebar.overview'), path: "/dashboard", exact: true },
      { icon: <Calendar size={20} />, label: t('dashboard.sidebar.appointments'), path: "/dashboard/appointments" },
      { icon: <Users size={20} />, label: t('dashboard.sidebar.patients'), path: "/dashboard/patients" },
      { icon: <FileText size={20} />, label: t('dashboard.sidebar.emr'), path: "/dashboard/emr" },
      { icon: <Clock size={20} />, label: isAr ? 'جدولة المواعيد' : 'My Schedule', path: "/dashboard/schedule" },
      { icon: <Bell size={20} />, label: t('dashboard.sidebar.notifications'), path: "/dashboard/notifications" },
      { icon: <Settings size={20} />, label: t('dashboard.sidebar.settings'), path: "/dashboard/settings" },
    ],
    patient: [
      { icon: <LayoutDashboard size={20} />, label: t('dashboard.sidebar.overview'), path: "/dashboard", exact: true },
      { icon: <Clipboard size={20} />, label: t('dashboard.sidebar.bookings'), path: "/dashboard/appointments" },
      { icon: <Heart size={20} />, label: t('dashboard.sidebar.profile'), path: "/dashboard/profile" },
      { icon: <Bell size={20} />, label: t('dashboard.sidebar.notifications'), path: "/dashboard/notifications" },
      { icon: <Settings size={20} />, label: t('dashboard.sidebar.settings'), path: "/dashboard/settings" },
    ]
  };

  const isActive = (path, exact) => {
    if (exact) return location.pathname === path;
    return location.pathname.startsWith(path) && (path !== '/dashboard' || location.pathname === '/dashboard');
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  const toggleLanguage = () => {
    const newLang = i18n.language === 'ar' ? 'en' : 'ar';
    i18n.changeLanguage(newLang);
    document.documentElement.dir = newLang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = newLang;
  };

  if (!user) return null;

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-sans">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 lg:hidden" onClick={() => setIsSidebarOpen(false)}></div>
      )}

      {/* Sidebar */}
      <aside className={`fixed inset-y-0 ${isAr ? 'right-0 border-l' : 'left-0 border-r'} z-50 w-64 md:w-72 bg-white flex flex-col transition-transform duration-300 transform lg:relative lg:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : (isAr ? 'translate-x-full' : '-translate-x-full')} border-slate-100 shadow-2xl lg:shadow-none`}>
        <div className="p-6 flex items-center justify-between">
          <Link to="/" className="text-2xl font-black tracking-tight text-primary flex items-center gap-2">
            <span className="p-2.5 bg-primary/10 rounded-2xl shadow-inner">
               <span className="text-secondary text-3xl font-display">S</span>anad
            </span>
          </Link>
          <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden p-2 text-slate-400 hover:bg-slate-50 rounded-xl">
             <X size={24} />
          </button>
        </div>

        <nav className={`flex-1 px-4 space-y-1 overflow-y-auto pt-2 pb-4 no-scrollbar ${isAr ? 'text-right' : 'text-left'}`}>
          {sidebarLinks[role]?.map((link, idx) => (
            <Link 
              key={idx} 
              to={link.path}
              onClick={() => setIsSidebarOpen(false)}
              className={`w-full flex items-center gap-3.5 px-5 py-3 rounded-2xl font-black transition-all duration-300 ${
                isActive(link.path, link.exact) 
                  ? 'bg-slate-900 text-white shadow-xl scale-105' 
                  : 'text-slate-400 hover:bg-slate-50 hover:text-primary'
              }`}
            >
              <div className={`${isActive(link.path, link.exact) ? 'text-primary' : ''}`}>
                {link.icon}
              </div>
              <span className="text-sm uppercase tracking-widest">{link.label}</span>
            </Link>
          ))}
        </nav>

        {/* User / Logout Section */}
        <div className="p-4 mt-auto border-t border-slate-50">
          <div className="bg-red-600 rounded-3xl p-3 flex items-center gap-3 shadow-xl border border-white/5 relative overflow-hidden group">
            {/* Decorative background for logout area */}
            <div className="absolute inset-0 bg-gradient-to-br from-red-500 to-transparent opacity-50"></div>
            
            <div className="relative z-10 w-10 h-10 rounded-xl border-2 border-white/20 overflow-hidden shrink-0 shadow-sm">
              <img 
                src={user.profileImage || `https://ui-avatars.com/api/?name=${user.name}&background=random`} 
                className="w-full h-full object-cover" 
                alt={user.name} 
              />
            </div>
            
            <div className={`relative z-10 flex-1 overflow-hidden ${isAr ? 'text-right' : 'text-left'}`}>
              <p className="text-sm font-black text-white truncate">{user.name}</p>
              <p className="text-[10px] text-white/50 font-black uppercase tracking-widest">
                {isAr ? (user.role === 'doctor' ? 'حساب طبيب' : 'حساب مريض') : `${user.role} Account`}
              </p>
            </div>
            
            <button 
              onClick={handleLogout} 
              className="relative z-10 p-2.5 bg-white/10 text-white hover:bg-white hover:text-red-900 rounded-xl transition-all shadow-inner"
              title={isAr ? 'تسجيل الخروج' : 'Logout'}
            >
              <LogOut size={18} />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Area */}
      <main className="flex-1 overflow-y-auto relative flex flex-col">
        {/* Top Navbar */}
        <header className="h-24 bg-white/80 backdrop-blur-xl border-b border-slate-100 sticky top-0 z-30 px-6 md:px-10 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={() => setIsSidebarOpen(true)} className="lg:hidden p-3 bg-slate-50 text-slate-900 rounded-xl shadow-sm">
               <Menu size={24} />
            </button>
            <div className="hidden sm:flex p-1.5 bg-slate-50 rounded-[1.25rem] border border-slate-100">
               <span className="px-5 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest bg-white text-primary shadow-sm border border-slate-100">
                  {t(`auth.${role}`)} {t('dashboard.common.mode')}
               </span>
            </div>
            <button 
              onClick={toggleLanguage}
              className="p-3 bg-white text-slate-400 rounded-xl hover:text-primary transition-all shadow-sm border border-slate-50"
              title="Change Language"
            >
              <Globe size={20} />
            </button>
          </div>

          <div className="flex items-center gap-4 md:gap-8">
            <div className="relative w-72 hidden xl:block">
              <Search className={`absolute ${isAr ? 'right-5' : 'left-5'} top-1/2 -translate-y-1/2 text-slate-300`} size={18} />
              <input type="text" placeholder={t('dashboard.common.search')} className={`w-full bg-slate-50 border border-slate-100 rounded-2xl py-3 ${isAr ? 'pr-12 pl-4 text-right' : 'pl-12 pr-4'} text-xs font-bold focus:ring-4 focus:ring-primary/5 focus:bg-white outline-none transition-all shadow-inner`} />
            </div>
            <button className="relative p-3 text-slate-400 hover:bg-slate-50 rounded-2xl transition-all border border-slate-50 shadow-sm">
              <Bell size={24} />
              <span className={`absolute top-3 ${isAr ? 'left-3' : 'right-3'} w-3 h-3 bg-secondary rounded-full border-4 border-white`}></span>
            </button>
          </div>
        </header>

        {/* Dynamic Sub-page Content */}
        <div className="flex-1 bg-slate-50/50">
          <Outlet context={{ role }} />
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;
