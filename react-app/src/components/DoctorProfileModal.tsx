import React from 'react';
import { useTranslation } from 'react-i18next';
import { Star, GraduationCap, MapPin, Phone, Calendar } from 'lucide-react';
import Modal from './Modal';

interface DoctorInfo {
  _id?: string;
  id?: string;
  name: string;
  image?: string;
  role?: string;
  province?: string;
  email?: string;
  phone?: string;
}

interface DoctorProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  doctor: DoctorInfo | null;
  onBookNow: () => void;
}

const DoctorProfileModal: React.FC<DoctorProfileModalProps> = ({ isOpen, onClose, doctor, onBookNow }) => {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === 'ar';

  if (!doctor) return null;

  const getTranslatedName = (name: string): string => {
    if (!name) return '';
    if (isAr) {
      if (name.includes('Aya Mohamed')) return 'د. آية محمد';
      if (name.includes('Naermen Salah')) return 'د. نرمين صلاح';
      if (name === 'محمود' || name === 'Mahmoud') return 'د. محمود علي';
      return name;
    }
    return name.startsWith('د. ') ? name.replace('د. ', 'Dr. ') : name;
  };

  const getTranslatedRole = (role?: string): string => {
    const roleKey = role?.toLowerCase() || 'doctor';
    return t(`roles.${roleKey}`);
  };

  return (
    <Modal 
      isOpen={isOpen} 
      onClose={onClose}
      size="max-w-4xl"
    >
      <div className="flex flex-col md:flex-row h-full overflow-hidden">
         <div className="w-full md:w-1/2 h-[400px] md:h-auto bg-slate-50 relative overflow-hidden group">
            <img src={doctor.image} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" alt="" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent"></div>
         </div>

         <div className={`w-full md:w-1/2 p-10 md:p-14 ${isAr ? 'text-right' : 'text-left'} overflow-y-auto`}>
            <div className={`flex items-center gap-3 mb-8 ${isAr ? 'flex-row-reverse' : ''}`}>
               <span className="px-5 py-2 bg-primary/10 text-primary text-[10px] font-black uppercase tracking-[0.2em] rounded-2xl border border-primary/20">
                 {getTranslatedRole(doctor.role)}
               </span>
               <div className="flex items-center gap-2 ml-auto">
                  <Star size={18} className="text-yellow-400 fill-yellow-400" />
                  <span className="text-sm font-black text-slate-900">4.9 (2k+ reviews)</span>
               </div>
            </div>

            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 font-display leading-tight tracking-tight">{getTranslatedName(doctor.name)}</h2>
            
            <div className="space-y-6 mb-12">
               <div className={`flex items-center gap-4 ${isAr ? 'flex-row-reverse' : ''}`}>
                  <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-primary transition-all shadow-sm">
                     <GraduationCap size={20} />
                  </div>
                  <span className="text-slate-500 font-bold text-lg">{isAr ? 'دكتوراه في الطب النفسي والنمائي' : 'PhD in Psychiatry and Neurodevelopment'}</span>
               </div>
               <div className={`flex items-center gap-4 ${isAr ? 'flex-row-reverse' : ''}`}>
                  <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-primary transition-all shadow-sm">
                     <MapPin size={20} />
                  </div>
                  <span className="text-slate-500 font-bold text-lg">{doctor.province || (isAr ? 'القاهرة، مدينة نصر' : 'Cairo, Nasr City')}</span>
               </div>
               <div className={`flex items-center gap-4 ${isAr ? 'flex-row-reverse' : ''}`}>
                  <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-primary transition-all shadow-sm">
                     <Phone size={20} />
                  </div>
                  <span className="text-slate-500 font-bold text-lg">+20 123 456 789</span>
               </div>
            </div>

            <p className="text-slate-400 font-bold text-lg leading-relaxed mb-12 italic border-l-4 border-primary pl-6 py-2">
              {isAr 
                ? 'ملتزم بتقديم رحلة علاجية متكاملة تركز على الجوانب النفسية والاجتماعية لضمان أفضل نتائج التحسن.'
                : 'Committed to providing an integrated treatment journey focusing on psychological and social aspects to ensure the best improvement results.'}
            </p>

            <div className={`flex flex-col sm:flex-row gap-6 ${isAr ? 'flex-row-reverse' : ''}`}>
               <button 
                 onClick={onBookNow}
                 className="flex-1 bg-slate-900 text-white py-6 px-10 rounded-3xl font-black hover:bg-primary transition-all shadow-2xl flex items-center justify-center gap-4 group uppercase tracking-widest text-xs font-display"
               >
                  <Calendar size={24} className="group-hover:rotate-12 transition-transform" />
                  {t('booking.btns.book')}
               </button>
               <button onClick={onClose} className="px-10 py-6 border-2 border-slate-100 rounded-3xl font-black hover:border-primary hover:text-primary transition-all text-slate-400 uppercase tracking-widest text-[10px] font-display">
                  {isAr ? 'إغلاق' : 'Close'}
               </button>
            </div>
         </div>
      </div>
    </Modal>
  );
};

export default DoctorProfileModal;
