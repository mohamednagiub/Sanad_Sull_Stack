import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Clock, Search, PhoneCall, Calendar, Activity, MapPin, Briefcase, Video, Building } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { fetchDoctors } from '../store/slices/doctorsSlice';
import SearchResultsModal from './SearchResultsModal';
import { useAppDispatch, useAppSelector } from '../hooks/useAppStore';

const Banner: React.FC = () => {
  const { t, i18n } = useTranslation();
  const dispatch = useAppDispatch();
  const isAr = i18n.language === 'ar';

  const { list: doctors, loading } = useAppSelector((state) => state.doctors);
  const specialties = t('booking.specialties', { returnObjects: true }) as Record<string, string> || {};
  const provinces = t('booking.provinces', { returnObjects: true }) as Record<string, any> || {};

  const [specialty, setSpecialty] = useState('');
  const [province, setProvince] = useState('');
  const [sessionType, setSessionType] = useState<'clinic' | 'online'>('clinic');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSearch = () => {
    dispatch(fetchDoctors({ specialty, province }));
    setIsModalOpen(true);
  };

  return (
    <>
      <div className="container mx-auto px-4 md:px-8 relative z-20 -mt-10 mb-10 hidden lg:block">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-0 shadow-2xl rounded-[3.5rem] overflow-hidden transform transition-all hover:shadow-primary/5">
          
          {/* Card 1: Opening Hours */}
          <div className={`bg-gradient-to-br from-primary to-blue-600 flex flex-col p-12 h-auto min-h-[380px] justify-between relative overflow-hidden group ${isAr ? 'text-right' : 'text-left'}`}>
            <div className={`absolute top-0 ${isAr ? 'left-0' : 'right-0'} p-8 opacity-10 group-hover:scale-110 group-hover:rotate-12 transition-all duration-700`}>
              <Clock size={160} />
            </div>
            <div className="relative z-10 text-white">
              <div className={`flex items-center gap-4 mb-8 ${isAr ? 'flex-row-reverse' : ''}`}>
                <div className="p-3 bg-white/10 rounded-2xl backdrop-blur-md">
                  <Clock className="text-white" size={28} />
                </div>
                <h3 className="text-2xl font-black tracking-tight font-display text-white">{t('home.banner.hours')}</h3>
              </div>
              <div className="space-y-6">
                {[
                  { day: t('home.banner.mon_fri'), time: "8am - 9pm" },
                  { day: t('home.banner.sat'), time: "8am - 7pm" },
                  { day: t('home.banner.sun'), time: "8am - 5pm" }
                ].map((item, idx) => (
                  <div key={idx} className={`flex justify-between items-center text-white/90 border-b border-white/10 pb-3 ${idx === 2 ? 'border-none' : ''} ${isAr ? 'flex-row-reverse' : ''}`}>
                    <span className="font-bold text-sm tracking-wider uppercase">{item.day}</span>
                    <span className="font-black font-display text-lg">{item.time}</span>
                  </div>
                ))}
              </div>
            </div>
            <button className={`bg-white/10 hover:bg-white text-white hover:text-primary border border-white/20 font-black py-4 px-10 rounded-[1.5rem] transition-all duration-500 w-fit backdrop-blur-md mt-8 shadow-lg ${isAr ? 'mr-auto' : 'ml-0'}`}>
              {t('home.hero.appointment')}
            </button>
          </div>
          
          {/* Card 2: Find A Doctor */}
          <div className={`bg-slate-900 flex flex-col p-12 h-auto min-h-[380px] justify-between relative overflow-hidden group ${isAr ? 'text-right' : 'text-left'}`}>
            <div className={`absolute top-0 ${isAr ? 'left-0' : 'right-0'} p-8 opacity-10 group-hover:scale-110 transition-transform duration-700 text-primary`}>
              <Search size={160} />
            </div>
            <div className="relative z-10 w-full text-white">
              <div className={`flex items-center gap-4 mb-8 ${isAr ? 'flex-row-reverse' : ''}`}>
                <div className="p-3 bg-primary/20 rounded-2xl backdrop-blur-md">
                  <Search className="text-primary" size={28} />
                </div>
                <h3 className="text-2xl font-black tracking-tight font-display text-white">{t('home.banner.find_doctor')}</h3>
              </div>
              <div className="space-y-5 w-full">
                <div className="relative group">
                  <Briefcase className={`${isAr ? 'right-5' : 'left-5'} absolute top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-primary transition-colors`} size={20} />
                  <select 
                    value={specialty}
                    onChange={(e) => setSpecialty(e.target.value)}
                    className={`w-full bg-slate-800/50 border border-slate-700 focus:border-primary focus:ring-4 focus:ring-primary/10 text-white h-16 ${isAr ? 'pr-14 pl-6 text-right' : 'pl-14 pr-6'} rounded-2xl outline-none transition-all backdrop-blur-sm appearance-none cursor-pointer font-bold`}
                  >
                    <option value="">{t('auth.complete.specialty_placeholder')}</option>
                    {typeof specialties === 'object' && Object.entries(specialties).map(([key, val]) => (
                      <option key={key} value={key} className="bg-slate-900">{typeof val === 'string' ? val : ''}</option>
                    ))}
                  </select>
                </div>
                <div className="relative group">
                  <MapPin className={`${isAr ? 'right-5' : 'left-5'} absolute top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-secondary transition-colors`} size={20} />
                  <select 
                    value={province}
                    onChange={(e) => setProvince(e.target.value)}
                    className={`w-full bg-slate-800/50 border border-slate-700 focus:border-secondary focus:ring-4 focus:ring-secondary/10 text-white h-16 ${isAr ? 'pr-14 pl-6 text-right' : 'pl-14 pr-6'} rounded-2xl outline-none transition-all backdrop-blur-sm appearance-none cursor-pointer font-bold`}
                  >
                    <option value="">{t('auth.complete.gov_placeholder')}</option>
                    {typeof provinces === 'object' && Object.entries(provinces).map(([key, prov]: [string, any]) => (
                      <option key={key} value={key} className="bg-slate-900">{typeof prov?.name === 'string' ? prov.name : prov}</option>
                    ))}
                  </select>
                </div>

                {/* Session Type Mini-Selector */}
                <div className="pt-2 flex gap-3">
                   <button 
                      onClick={() => setSessionType('clinic')}
                      className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all ${
                         sessionType === 'clinic' 
                         ? 'bg-white text-slate-900 shadow-lg' 
                         : 'bg-white/5 text-white/40 hover:bg-white/10'
                      }`}
                   >
                      <Building size={14} />
                      {isAr ? 'عيادة' : 'Clinic'}
                   </button>
                   <button 
                      onClick={() => setSessionType('online')}
                      className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all ${
                         sessionType === 'online' 
                         ? 'bg-primary text-white shadow-lg' 
                         : 'bg-white/5 text-white/40 hover:bg-white/10'
                      }`}
                   >
                      <Video size={14} />
                      {isAr ? 'أونلاين' : 'Online'}
                   </button>
                </div>
              </div>
            </div>
            <button 
              onClick={handleSearch}
              className="bg-primary hover:bg-secondary text-white font-black py-5 px-10 rounded-[1.5rem] transition-all duration-500 w-full mt-8 shadow-2xl hover:shadow-secondary/20 relative z-10 flex items-center justify-center gap-3 group/btn font-display tracking-widest text-sm"
            >
              <Search size={20} className="group-hover/btn:scale-125 transition-transform" />
              {t('home.banner.search_now')}
            </button>
          </div>
          
          {/* Card 3: Contact */}
          <div className={`bg-gradient-to-br from-secondary to-orange-600 flex flex-col p-12 h-auto min-h-[380px] justify-between relative overflow-hidden group ${isAr ? 'text-right' : 'text-left'}`}>
            <div className={`absolute top-0 ${isAr ? 'left-0' : 'right-0'} p-8 opacity-10 group-hover:scale-110 group-hover:-rotate-12 transition-all duration-700`}>
              <PhoneCall size={160} />
            </div>
            <div className="relative z-10 text-white">
              <div className={`flex items-center gap-4 mb-8 ${isAr ? 'flex-row-reverse' : ''}`}>
                <div className="p-3 bg-white/10 rounded-2xl backdrop-blur-md">
                  <PhoneCall className="text-white" size={28} />
                </div>
                <h3 className="text-2xl font-black tracking-tight font-display text-white">{t('home.banner.emergency')}</h3>
              </div>
              <p className="text-white/80 mb-10 text-lg font-bold leading-relaxed max-w-sm">
                {t('home.banner.emergency_desc')}
              </p>
              <div className={`flex flex-col ${isAr ? 'items-end' : 'items-start'}`}>
                <span className="text-white/60 text-xs font-black uppercase tracking-[0.3em] mb-4">{t('home.banner.hotline')}</span>
                <div className="group/phone cursor-pointer">
                  <h2 className="text-white text-5xl font-black -tracking-tight transition-all duration-500 group-hover/phone:scale-110 origin-left font-display">
                    128 226 773
                  </h2>
                  <div className={`h-1.5 bg-white/20 w-full mt-2 rounded-full overflow-hidden`}>
                    <div className="h-full bg-white w-2/3 group-hover/phone:w-full transition-all duration-1000"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </div>

      {/* Search Results Modal */}
      <SearchResultsModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        doctors={doctors} 
        loading={loading}
        specialtyName={specialties[specialty]}
        provinceName={provinces[province]?.name || provinces[province]}
        sessionType={sessionType}
      />
    </>
  );
};

export default Banner;
