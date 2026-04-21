import React from 'react';
import { Calendar, User, Mail, Activity, Clock } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const AppointmentSection = () => {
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
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/80 via-slate-900/70 to-slate-900/40"></div>
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className={`flex flex-col lg:flex-row gap-16 items-center ${isAr ? 'lg:flex-row-reverse' : ''}`}>
          
          {/* Left Side: Text */}
          <div className={`lg:w-5/12 flex flex-col justify-center ${isAr ? 'text-right' : 'text-left'}`}>
            <div className={`flex items-center gap-4 mb-6 ${isAr ? 'flex-row-reverse' : ''}`}>
              <div className="h-[2px] w-12 bg-secondary"></div>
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
              <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary/30 rounded-full blur-3xl focus:outline-none pointer-events-none"></div>
              
              <div className="relative z-10">
                <h2 className="text-3xl font-black text-white mb-2 font-display">{t('home.appointment.req_title')}</h2>
                <p className="text-slate-400 mb-8 font-medium">{t('home.appointment.req_desc')}</p>
                
                <form>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    
                    {/* Select Service */}
                    <div className="relative group">
                      <Activity className={`absolute ${isAr ? 'right-4' : 'left-4'} top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors`} size={20} />
                      <select className={`w-full bg-slate-800/50 border border-slate-700 text-white h-14 ${isAr ? 'pr-12 pl-4 text-right' : 'pl-12 pr-4'} rounded-xl outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all appearance-none cursor-pointer font-medium`}>
                        <option value="" className="text-slate-900">{t('home.appointment.service_placeholder')}</option>
                        <option value="1" className="text-slate-900">{t('booking.specialties.alzheimer')}</option>
                        <option value="2" className="text-slate-900">{t('booking.specialties.down')}</option>
                        <option value="3" className="text-slate-900">{t('booking.specialties.muscle')}</option>
                      </select>
                    </div>

                    {/* Select Doctor */}
                    <div className="relative group">
                      <User className={`absolute ${isAr ? 'right-4' : 'left-4'} top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors`} size={20} />
                      <select className={`w-full bg-slate-800/50 border border-slate-700 text-white h-14 ${isAr ? 'pr-12 pl-4 text-right' : 'pl-12 pr-4'} rounded-xl outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all appearance-none cursor-pointer font-medium`}>
                        <option value="" className="text-slate-900">{t('home.appointment.doctor_placeholder')}</option>
                        <option value="1" className="text-slate-900">{t('home.banner.doctor1')}</option>
                        <option value="2" className="text-slate-900">{t('home.banner.doctor2')}</option>
                        <option value="3" className="text-slate-900">{t('home.banner.doctor3')}</option>
                      </select>
                    </div>

                    {/* Name */}
                    <div className="relative group">
                       <User className={`absolute ${isAr ? 'right-4' : 'left-4'} top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors`} size={20} />
                      <input type="text" className={`w-full bg-slate-800/50 border border-slate-700 text-white h-14 ${isAr ? 'pr-12 pl-4 text-right' : 'px-4'} rounded-xl outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all placeholder-slate-500 font-medium`} placeholder={t('contact.name_placeholder')} />
                    </div>

                    {/* Email */}
                    <div className="relative group">
                      <Mail className={`absolute ${isAr ? 'right-4' : 'left-4'} top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors`} size={20} />
                      <input type="email" className={`w-full bg-slate-800/50 border border-slate-700 text-white h-14 ${isAr ? 'pr-12 pl-4 text-right' : 'pl-12 pr-4'} rounded-xl outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all placeholder-slate-500 font-medium`} placeholder={t('auth.email')} />
                    </div>

                    {/* Date */}
                    <div className="relative group">
                      <Calendar className={`absolute ${isAr ? 'right-4' : 'left-4'} top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors`} size={20} />
                      <input type="text" onFocus={(e) => e.target.type = 'date'} onBlur={(e) => e.target.type = 'text'} className={`w-full bg-slate-800/50 border border-slate-700 text-white h-14 ${isAr ? 'pr-12 pl-4 text-right' : 'pl-12 pr-4'} rounded-xl outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all placeholder-slate-500 font-medium`} placeholder={t('home.appointment.date_placeholder')} />
                    </div>

                    {/* Time */}
                    <div className="relative group">
                      <Clock className={`absolute ${isAr ? 'right-4' : 'left-4'} top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors`} size={20} />
                      <input type="text" onFocus={(e) => e.target.type = 'time'} onBlur={(e) => e.target.type = 'text'} className={`w-full bg-slate-800/50 border border-slate-700 text-white h-14 ${isAr ? 'pr-12 pl-4 text-right' : 'pl-12 pr-4'} rounded-xl outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all placeholder-slate-500 font-medium`} placeholder={t('home.appointment.time_placeholder')} />
                    </div>

                    <div className="sm:col-span-2 pt-4">
                      <button className="w-full bg-primary hover:bg-white hover:text-primary text-white font-black py-4 rounded-xl transition-all duration-300 shadow-lg shadow-primary/30 hover:shadow-xl transform hover:-translate-y-1 text-lg font-display">
                        {t('home.appointment.confirm')}
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default AppointmentSection;
