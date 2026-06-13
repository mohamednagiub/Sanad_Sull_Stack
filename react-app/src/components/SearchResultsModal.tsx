import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { X, Calendar, Star, MapPin, Award, CheckCircle, User } from 'lucide-react';
import DoctorProfileModal from './DoctorProfileModal';
import BookingModal from './BookingModal';

interface DoctorResult {
  _id?: string;
  id?: string;
  userId?: string;
  name: string;
  image?: string;
  role?: string;
  province?: string;
  available?: boolean;
  consultationPrice?: number;
  schedule?: Array<{ day: string; enabled: boolean; start: string; end: string }>;
}

interface SearchResultsModalProps {
  isOpen: boolean;
  onClose: () => void;
  doctors: DoctorResult[];
  loading: boolean;
  specialtyName?: string;
  provinceName?: string;
  sessionType?: 'clinic' | 'online';
}

const SearchResultsModal: React.FC<SearchResultsModalProps> = ({
  isOpen,
  onClose,
  doctors,
  loading,
  specialtyName,
  provinceName,
  sessionType,
}) => {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === 'ar';

  const [selectedDoctor, setSelectedDoctor] = useState<DoctorResult | null>(null);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  if (!isOpen) return null;

  const handleViewProfile = (doctor: DoctorResult) => {
    setSelectedDoctor(doctor);
    setIsProfileOpen(true);
  };

  const handleBookNow = (doctor: DoctorResult) => {
    setSelectedDoctor(doctor);
    setIsBookingOpen(true);
  };

  const handleProfileBookNow = () => {
    setIsProfileOpen(false);
    setIsBookingOpen(true);
  };

  return (
    <>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-300">
        {/* Backdrop */}
        <div 
          className="absolute inset-0 bg-slate-900/80 backdrop-blur-xl transition-opacity"
          onClick={onClose}
        ></div>

        {/* Modal Content */}
        <div 
          className="relative w-full max-w-5xl bg-white rounded-[3rem] shadow-2xl shadow-black/40 overflow-hidden transform transition-all animate-in zoom-in-95 slide-in-from-bottom-5 duration-500 max-h-[90vh] flex flex-col"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="p-8 md:p-10 bg-slate-50 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-6">
             <div className={isAr ? 'text-right' : 'text-left'}>
                <h2 className="text-3xl font-black text-slate-900 font-display mb-2">
                  {isAr ? 'نتائج البحث' : 'Search Results'}
                </h2>
                <div className={`flex flex-wrap gap-3 ${isAr ? 'flex-row-reverse' : ''}`}>
                   <span className="px-4 py-1.5 bg-primary/10 text-primary text-[10px] font-black uppercase tracking-widest rounded-full border border-primary/20">
                      {specialtyName || (isAr ? 'كل التخصصات' : 'All Specialties')}
                   </span>
                   <span className="px-4 py-1.5 bg-secondary/10 text-secondary text-[10px] font-black uppercase tracking-widest rounded-full border border-secondary/20">
                      {provinceName || (isAr ? 'كل المحافظات' : 'All Regions')}
                   </span>
                </div>
             </div>
             <button 
               onClick={onClose}
               className="p-3 bg-white text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-2xl transition-all shadow-sm border border-slate-100 self-start"
             >
               <X size={24} />
             </button>
          </div>

          {/* Content - Scrollable */}
          <div className="flex-grow overflow-y-auto p-8 md:p-12 custom-scrollbar">
             {loading ? (
               <div className="flex flex-col items-center justify-center py-20 gap-4">
                  <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                  <p className="font-black text-slate-400 uppercase tracking-widest text-xs">{isAr ? 'جاري البحث عن المتخصصين...' : 'Searching for Specialists...'}</p>
               </div>
             ) : doctors.length === 0 ? (
               <div className="text-center py-20 border-2 border-dashed border-slate-100 rounded-[3rem] space-y-6">
                  <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mx-auto">
                     <Award size={48} className="text-slate-200" />
                  </div>
                  <div className="space-y-2">
                     <h3 className="text-2xl font-black text-slate-900 font-display">{isAr ? 'لا توجد نتائج مطابقة' : 'No Results Found'}</h3>
                     <p className="text-slate-500 font-bold">{isAr ? 'حاول تغيير معايير البحث أو تجربة تخصص آخر.' : 'Try changing your filters or searching for another specialty.'}</p>
                  </div>
                  <button 
                    onClick={onClose}
                    className="px-10 py-4 bg-slate-900 text-white font-black rounded-2xl hover:bg-primary transition-all font-display uppercase tracking-widest text-xs"
                  >
                     {isAr ? 'تعديل البحث' : 'Refine Search'}
                  </button>
               </div>
             ) : (
               <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {doctors.map((doctor, idx) => (
                    <div key={idx} className={`group bg-slate-50/50 rounded-[2.5rem] border-2 border-primary/20 p-8 flex items-center gap-8 shadow-[0_10px_40px_-20px_rgba(0,0,0,0.1)] hover:shadow-[0_25px_60px_-15px_rgba(0,112,243,0.2)] hover:border-primary hover:bg-white transition-all duration-500 ${isAr ? 'flex-row-reverse text-right' : ''}`}>
                       <div className="relative shrink-0">
                          <img src={doctor.image} alt={doctor.name} className="w-24 h-24 rounded-3xl object-cover ring-4 ring-slate-50 group-hover:ring-primary/10 transition-all shadow-lg" />
                          {doctor.available && <span className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full shadow-sm"></span>}
                       </div>
                       <div className="flex-grow overflow-hidden">
                          <div className={`flex items-center gap-2 mb-2 ${isAr ? 'flex-row-reverse' : ''}`}>
                             <CheckCircle size={14} className="text-primary" />
                             <span className="text-[9px] font-black text-primary uppercase tracking-[0.2em]">{doctor.role || 'Doctor'}</span>
                          </div>
                          <h4 className="text-xl font-black text-slate-900 mb-2 font-display truncate group-hover:text-primary transition-colors">{doctor.name}</h4>
                          <div className={`flex items-center gap-4 text-slate-400 font-bold text-xs mb-4 ${isAr ? 'flex-row-reverse' : ''}`}>
                             <span className="flex items-center gap-1.5"><MapPin size={12}/> {doctor.province || '--'}</span>
                             <span className="flex items-center gap-1.5"><Star size={12} className="text-yellow-400 fill-yellow-400"/> 4.9</span>
                          </div>
                          <div className={`flex gap-3 ${isAr ? 'flex-row-reverse' : ''}`}>
                             <button 
                               onClick={() => handleBookNow(doctor)}
                               className="flex-1 bg-primary hover:bg-secondary text-white font-black py-4 rounded-xl transition-all flex items-center justify-center gap-3 text-xs uppercase tracking-widest group/btn shadow-lg shadow-primary/20"
                             >
                                <Calendar size={18}/> {isAr ? 'احجز الآن' : 'Book Now'}
                             </button>
                             <button 
                               onClick={() => handleViewProfile(doctor)}
                               className="p-4 bg-slate-900 text-white hover:bg-primary rounded-xl transition-all shadow-xl group/info"
                             >
                                <User size={20}/>
                             </button>
                          </div>
                       </div>
                    </div>
                  ))}
               </div>
             )}
          </div>

          {/* Footer */}
          <div className="px-12 py-8 bg-slate-900 text-white flex items-center justify-between">
             <div className={`flex items-center gap-3 ${isAr ? 'flex-row-reverse' : ''}`}>
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/50">{isAr ? 'البحث نشط ونتائج موثقة' : 'Live search & verified results'}</span>
             </div>
             <p className="text-xs font-bold text-white/30 hidden sm:block">
                {isAr ? 'جميع الأطباء المسجلين حاصلين على شهادات معتمدة' : 'All registered doctors are certified practitioners'}
             </p>
          </div>
        </div>
      </div>

      {/* Profile Modal Layer */}
      <DoctorProfileModal 
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
        doctor={selectedDoctor}
        onBookNow={handleProfileBookNow}
      />

      {/* Booking Modal Layer */}
      <BookingModal 
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        doctor={selectedDoctor}
        initialSessionType={sessionType}
      />
    </>
  );
};

export default SearchResultsModal;
