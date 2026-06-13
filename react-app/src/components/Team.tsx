import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Calendar, Info, Loader2, Star, CheckCircle, Video, Building } from 'lucide-react';
import { useAppDispatch, useDoctors } from '../hooks/useAppStore';
import { fetchDoctors } from '../store/slices/doctorsSlice';
import BookingModal from './BookingModal';
import DoctorProfileModal from './DoctorProfileModal';

interface DoctorMember {
  _id?: string;
  id?: string;
  name: string;
  role?: string;
  specialty?: string;
  image?: string;
  profileImage?: string;
  available?: boolean;
}

const Team: React.FC = () => {
  const { t, i18n } = useTranslation();
  const dispatch = useAppDispatch();
  const { list: doctors, loading } = useDoctors();
  const isAr = i18n.language === 'ar';
  
  const [selectedDoctor, setSelectedDoctor] = useState<DoctorMember | null>(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [sessionType, setSessionType] = useState<'clinic' | 'online'>('clinic');

  useEffect(() => {
    dispatch(fetchDoctors({}));
  }, [dispatch]);

  const handleCardClick = (doctor: DoctorMember) => {
    setSelectedDoctor(doctor);
    setIsProfileOpen(true);
  };

  const handleBookNow = () => {
    setIsProfileOpen(false);
    setIsBookingOpen(true);
  };

  const getTranslatedName = (name?: string) => {
    if (!name) return '';
    if (isAr) {
      if (name.includes('Aya Mohamed')) return 'د. آية محمد';
      if (name.includes('Naermen Salah')) return 'د. نرمين صلاح';
      if (name === 'محمود' || name === 'Mahmoud') return 'د. محمود علي';
      return name;
    }
    return name.startsWith('د. ') ? name.replace('د. ', 'Dr. ') : name;
  };

  const getTranslatedRole = (role?: string) => {
    const roleKey = role?.toLowerCase() || 'doctor';
    return t(`roles.${roleKey}`);
  };

  return (
    <section id="team" className="container mx-auto px-4 md:px-8 py-32 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full translate-x-1/2 -translate-y-1/2"></div>
      
      <div className="flex flex-col items-center mb-16 relative z-10">
        {/* Global Session Type Selection - Extremely Visible */}
        <div className="text-center mb-8">
           <h3 className="text-2xl font-black text-slate-900 font-display uppercase tracking-widest mb-2">{isAr ? 'اختر طريقة الجلسة أولاً' : 'Choose Session Method First'}</h3>
           <p className="text-slate-400 font-bold text-xs uppercase tracking-widest">{isAr ? 'سيتم تطبيق اختيارك على جميع المتخصصين بالأسفل' : 'Your choice will apply to all specialists below'}</p>
        </div>
        <div className="mb-12 p-3 bg-white rounded-[3rem] border-4 border-slate-50 flex items-center gap-3 shadow-2xl">
           <button 
              onClick={() => setSessionType('clinic')}
              className={`flex items-center gap-4 px-12 py-6 rounded-[2.5rem] font-black text-lg transition-all duration-500 ${
                 sessionType === 'clinic' 
                 ? 'bg-slate-900 text-white shadow-2xl scale-110 ring-4 ring-slate-900/10' 
                 : 'text-slate-400 hover:text-slate-900 hover:bg-slate-50'
              }`}
           >
              <Building size={28} />
              {isAr ? 'في العيادة' : 'In Clinic'}
           </button>
           <button 
              onClick={() => setSessionType('online')}
              className={`flex items-center gap-4 px-12 py-6 rounded-[2.5rem] font-black text-lg transition-all duration-500 ${
                 sessionType === 'online' 
                 ? 'bg-primary text-white shadow-2xl scale-110 ring-4 ring-primary/10' 
                 : 'text-slate-400 hover:text-primary hover:bg-primary/5'
              }`}
           >
              <Video size={28} />
              {isAr ? 'أونلاين (فيديو)' : 'Online (Video)'}
           </button>
        </div>

        <div className={`flex items-center gap-4 mb-6 ${isAr ? 'flex-row-reverse' : ''}`}>
          <div className="h-[3px] w-12 bg-primary rounded-full"></div>
          <h5 className="font-black text-primary uppercase tracking-[0.3em] text-xs font-display">{t('home.team.tag')}</h5>
          <div className="h-[3px] w-12 bg-primary rounded-full"></div>
        </div>
        <h2 className={`text-5xl lg:text-7xl font-black text-slate-900 leading-tight max-w-4xl font-display tracking-tight ${isAr ? 'leading-[1.2]' : ''}`}>
          {t('home.team.title')}
        </h2>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 gap-4">
           <div className="relative">
              <Loader2 className="w-16 h-16 text-primary animate-spin" />
           </div>
           <p className="font-display font-black text-slate-900 tracking-[0.2em] uppercase text-sm">{isAr ? 'جاري التحميل...' : 'Loading Specialists...'}</p>
        </div>
      ) : (
        <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 max-w-7xl mx-auto items-stretch`}>
          {doctors.map((member, index) => {
            const docImage = member.profileImage || member.image || 'https://images.unsplash.com/photo-1594824813573-246434de83fb?auto=format&fit=crop&q=80&w=800';
            return (
              <div 
                key={index} 
                onClick={() => handleCardClick(member)}
                className="group flex flex-col h-full"
              >
                <div className="bg-white rounded-[3.5rem] overflow-hidden shadow-[0_40px_80px_-15px_rgba(0,0,0,0.08)] hover:shadow-primary/20 transition-all duration-700 relative flex flex-col h-full border border-slate-50 cursor-pointer">
                  <div className="h-[450px] relative overflow-hidden">
                    <img src={docImage} alt={member.name} className="w-full h-full object-cover transform scale-100 group-hover:scale-110 transition-transform duration-[2000ms]" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent"></div>
                    {member.available && (
                      <div className={`absolute top-8 ${isAr ? 'left-8' : 'right-8'} bg-green-500/90 backdrop-blur-md text-white text-[10px] font-black px-5 py-2 rounded-2xl shadow-2xl uppercase tracking-widest flex items-center gap-2 animate-bounce-slow`}>
                        <span className="w-2 h-2 bg-white rounded-full animate-ping"></span>
                        {isAr ? 'متاح الآن' : 'Available'}
                      </div>
                    )}
                    <div className={`absolute top-8 ${isAr ? 'right-8' : 'left-8'} bg-white/90 backdrop-blur-md px-4 py-2 rounded-2xl shadow-2xl flex items-center gap-2`}>
                       <Star size={14} className="text-yellow-400 fill-yellow-400" />
                       <span className="text-xs font-black text-slate-900 font-display">4.9</span>
                    </div>
                  </div>
                  
                  <div className={`p-10 flex-grow flex flex-col ${isAr ? 'text-right' : 'text-left'}`}>
                    <div className={`flex items-center gap-2 mb-4 ${isAr ? 'flex-row-reverse' : ''}`}>
                      <CheckCircle size={14} className="text-primary" />
                      <span className="text-primary font-black uppercase text-[10px] tracking-[0.2em]">{getTranslatedRole(member.role)}</span>
                    </div>
                    <h4 className="text-3xl font-black text-slate-900 mb-6 font-display group-hover:text-primary transition-colors leading-tight">{getTranslatedName(member.name)}</h4>
                    <div className={`mt-auto flex gap-4 ${isAr ? 'flex-row-reverse' : ''}`}>
                      <button className="flex-1 bg-slate-900 text-white font-black py-5 rounded-2xl shadow-xl hover:bg-primary transition-all flex items-center justify-center gap-3 transform hover:-translate-y-1 group/btn font-display uppercase tracking-widest text-xs">
                          <Calendar size={18} />
                          {t('booking.btns.book')}
                      </button>
                      <button className="p-5 bg-slate-50 text-slate-400 hover:bg-slate-900 hover:text-white rounded-2xl transition-all border border-slate-100 flex items-center justify-center group/arrow shadow-inner">
                          <Info size={20} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Doctor Info Modal */}
      <DoctorProfileModal 
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
        doctor={selectedDoctor}
        onBookNow={handleBookNow}
      />

      <BookingModal 
        isOpen={isBookingOpen} 
        onClose={() => setIsBookingOpen(false)} 
        doctor={selectedDoctor} 
        initialSessionType={sessionType}
      />
    </section>
  );
};

export default Team;
