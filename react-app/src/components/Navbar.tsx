import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Menu, X, Globe, LogOut, LayoutDashboard } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useAppDispatch, useAppSelector } from '../hooks/useAppStore';
import { logout } from '../store/slices/authSlice';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { t, i18n } = useTranslation();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { user } = useAppSelector((state) => state.auth);

  const toggleLanguage = () => {
    const newLang = i18n.language === 'ar' ? 'en' : 'ar';
    i18n.changeLanguage(newLang);
    document.documentElement.dir = newLang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = newLang;
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'glass py-2' : 'bg-transparent py-4'}`}>
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex flex-shrink-0 items-center">
            <h1 className="text-3xl font-black tracking-tight transition-colors text-primary font-display">
              <span className="text-secondary">S</span>anad
            </h1>
          </Link>
          
          <div className="flex items-center gap-4 md:hidden">
            <button 
              onClick={toggleLanguage}
              className={`p-2 rounded-lg transition-colors font-bold text-sm ${scrolled ? 'text-primary' : 'text-white'}`}
            >
              {i18n.language === 'ar' ? 'EN' : 'AR'}
            </button>
            <button 
              className={`p-2 rounded-lg transition-colors ${scrolled ? 'text-slate-800' : 'text-slate-100'}`}
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>

          <div className={`md:flex items-center justify-end flex-grow transition-all duration-300 absolute md:static top-[100%] left-0 w-full md:w-auto bg-white/95 md:bg-transparent backdrop-blur-md md:backdrop-blur-none shadow-xl md:shadow-none p-4 md:p-0 ${isOpen ? 'block' : 'hidden'}`}>
            <div className="flex flex-col md:flex-row md:ml-auto items-center md:gap-8">
              <Link to="/" className={`font-bold py-2 transition-colors hover:text-primary ${scrolled || isOpen ? 'text-slate-800' : 'text-slate-100'} border-b-2 border-transparent hover:border-primary`}>{t('nav.home')}</Link>
              <Link to="/about" className={`font-bold py-2 transition-colors hover:text-primary ${scrolled || isOpen ? 'text-slate-800' : 'text-slate-100'}`}>{t('nav.about')}</Link>
              <Link to="/services" className={`font-bold py-2 transition-colors hover:text-primary ${scrolled || isOpen ? 'text-slate-800' : 'text-slate-100'}`}>{t('nav.services')}</Link>
              <Link to="/medical-content" className={`font-bold py-2 transition-colors hover:text-primary ${scrolled || isOpen ? 'text-slate-800' : 'text-slate-100'}`}>{t('nav.encyclopedia')}</Link>
              <Link to="/contact" className={`font-bold py-2 transition-colors hover:text-primary ${scrolled || isOpen ? 'text-slate-800' : 'text-slate-100'}`}>{t('nav.contact')}</Link>
            </div>
            
            <div className="flex flex-col md:flex-row items-center justify-center gap-6 mt-6 md:mt-0 md:ml-8 pb-4 md:pb-0">
              <button 
                onClick={toggleLanguage}
                className={`hidden md:flex items-center gap-2 font-black text-xs uppercase tracking-widest transition-colors hover:text-primary mr-2 ${scrolled || isOpen ? 'text-slate-800' : 'text-slate-100'}`}
              >
                <Globe size={18} className="text-primary" />
                {i18n.language === 'ar' ? 'English' : 'عربي'}
              </button>
              
              {user ? (
                <div className="flex items-center gap-4">
                  <Link to="/dashboard" className="flex items-center gap-2 bg-slate-900 text-white font-black py-2.5 px-6 rounded-full transition-all hover:bg-primary shadow-lg shadow-black/10">
                    <LayoutDashboard size={18} />
                    <span className="text-xs uppercase tracking-widest">{t('dashboard.sidebar.overview')}</span>
                  </Link>
                  <button onClick={handleLogout} className={`p-2 rounded-full transition-all border ${scrolled || isOpen ? 'text-slate-800 border-slate-200 hover:bg-red-50 hover:text-red-500' : 'text-slate-100 border-white/20 hover:bg-white/10'}`}>
                    <LogOut size={20} />
                  </button>
                </div>
              ) : (
                <>
                  <Link to="/login" className={`font-black text-xs uppercase tracking-widest transition-colors hover:text-primary ${scrolled || isOpen ? 'text-slate-800' : 'text-slate-100'}`}>
                    {t('nav.login')}
                  </Link>
                  <Link to="/register" className="bg-primary hover:bg-secondary text-white font-black py-2.5 px-8 rounded-full transition-all duration-300 shadow-xl shadow-primary/20 hover:shadow-secondary/30 transform hover:-translate-y-1 text-xs uppercase tracking-widest">
                    {t('nav.signup')}
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
