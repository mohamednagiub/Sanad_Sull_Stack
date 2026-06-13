import React from 'react';
import { useTranslation } from 'react-i18next';
import AppointmentForm from './forms/AppointmentForm';

const AppointmentSection: React.FC = () => {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === 'ar';

  return (
    <div className="relative py-24 lg:py-32 bg-slate-900 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/img/WhatsApp Image 2025-12-09 at 20.31.11_c4be213c.jpg"
          alt="Appointment Background"
          className="w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/80 via-slate-900/70 to-slate-900/40" />
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className={`flex flex-col lg:flex-row gap-16 items-center ${isAr ? 'lg:flex-row-reverse' : ''}`}>

          {/* Left Side: Text */}
          <div className={`lg:w-5/12 flex flex-col justify-center ${isAr ? 'text-right' : 'text-left'}`}>
            <div className={`flex items-center gap-4 mb-6 ${isAr ? 'flex-row-reverse' : ''}`}>
              <div className="h-[2px] w-12 bg-secondary" />
              <h5 className="font-bold text-secondary uppercase tracking-widest text-sm mb-0">
                {t('home.appointment.tag')}
              </h5>
            </div>
            <h1 className="text-4xl lg:text-5xl text-white font-bold leading-tight mb-8 font-display">
              {t('home.appointment.title')}
            </h1>
            <p className="text-slate-300 text-lg leading-relaxed mb-10">
              {t('home.appointment.desc')}
            </p>
            <div className={`flex items-center gap-6 ${isAr ? 'flex-row-reverse' : ''}`}>
              <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center border border-primary/30 shrink-0">
                <span className="text-3xl">🎖️</span>
              </div>
              <div className={isAr ? 'text-right' : 'text-left'}>
                <h4 className="text-white font-bold text-xl mb-1">{t('home.appointment.award')}</h4>
                <p className="text-slate-400 font-medium">{t('home.appointment.award_desc')}</p>
              </div>
            </div>
          </div>

          {/* Right Side: Form (Glassmorphism) */}
          <div className="lg:w-7/12 w-full">
            <div className={`glass-dark border border-white/10 rounded-[2.5rem] p-8 md:p-12 shadow-2xl relative overflow-hidden ${isAr ? 'text-right' : 'text-left'}`}>
              <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary/30 rounded-full blur-3xl pointer-events-none" />

              <div className="relative z-10">
                <h2 className="text-3xl font-black text-white mb-2 font-display">{t('home.appointment.req_title')}</h2>
                <p className="text-slate-400 mb-8 font-medium">{t('home.appointment.req_desc')}</p>

                <AppointmentForm />
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default AppointmentSection;
