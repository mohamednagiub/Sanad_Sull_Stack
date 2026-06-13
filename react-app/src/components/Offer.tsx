import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Zap, CheckCircle2, Star, Calendar, ArrowRight } from 'lucide-react';
import Modal from './Modal';

interface PackageItem {
  en: string;
  ar: string;
}

const Offer: React.FC = () => {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === 'ar';
  const [isModalOpen, setIsModalOpen] = useState(false);

  const packageItems: PackageItem[] = [
    { en: 'Full Neuro-Psychological Evaluation', ar: 'تقييم عصبي نفسي شامل' },
    { en: 'Developmental Screening for Kids', ar: 'فحص نمائي مخصص للأطفال' },
    { en: 'Comprehensive Cognitive Assessment', ar: 'تقييم معرفي وإدراكي متكامل' },
    { en: 'Personalized Treatment Pathway Plan', ar: 'خطة مسار علاجي شخصية' },
  ];

  return (
    <div className="relative py-32 bg-slate-900 overflow-hidden my-20">
      <div className="absolute inset-0 z-0 scale-110">
        <img 
          src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=1200" 
          alt={t('home.offer.title')} 
          className="w-full h-full object-cover opacity-10 blur-sm"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/90 to-slate-900"></div>
      </div>
      
      <div className={`container mx-auto px-4 relative z-10 flex justify-center ${isAr ? 'text-right' : 'text-left'}`}>
        <div className="lg:w-9/12 text-center group">
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[4rem] p-10 md:p-16 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] transform transition-all duration-700 hover:scale-[1.02]">
            <div className="flex justify-center mb-8">
               <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center text-white ring-4 ring-white/5">
                  <Zap size={32} className="text-secondary animate-pulse" />
               </div>
            </div>
            
            <h1 className={`text-4xl lg:text-7xl font-black text-white mb-8 font-display tracking-tight leading-none ${isAr ? 'leading-[1.2]' : ''}`}>
               {t('home.offer.title')}
            </h1>
            
            <p className="text-white/80 text-xl md:text-2xl mb-12 leading-relaxed max-w-4xl mx-auto font-bold">
               {t('home.offer.desc')}
            </p>

            <div className={`flex flex-col sm:flex-row justify-center gap-6 ${isAr ? 'flex-row-reverse' : ''}`}>
               <button className="bg-white text-primary font-black py-6 px-12 rounded-2xl hover:bg-slate-900 hover:text-white transition-all duration-500 shadow-2xl font-display uppercase tracking-widest text-xs flex items-center justify-center gap-3">
                  <Calendar size={18} />
                  {t('home.hero.appointment')}
               </button>
               <button 
                  onClick={() => setIsModalOpen(true)}
                  className="bg-transparent border-2 border-white/20 text-white font-black py-6 px-12 rounded-2xl hover:bg-white/10 transition-all duration-500 font-display uppercase tracking-widest text-xs flex items-center justify-center gap-3"
               >
                  {t('home.offer.read_more')}
                  <ArrowRight size={18} className={isAr ? 'rotate-180' : ''} />
               </button>
            </div>
          </div>
        </div>
      </div>

      {/* Offer Detail Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        size="max-w-4xl"
      >
        <div className="relative overflow-hidden">
           <div className="h-[300px] w-full bg-gradient-to-r from-primary to-secondary/80 flex items-center justify-center relative">
              <div className="absolute inset-0 opacity-20">
                 <img src="https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover" alt="" />
              </div>
              <h2 className="text-5xl font-black text-white font-display text-center px-8 z-10 leading-tight">
                 {isAr ? 'تفاصيل الباقة التشخيصية' : 'Diagnostic Package Details'}
              </h2>
           </div>

           <div className={`p-12 md:p-16 ${isAr ? 'text-right' : 'text-left'}`}>
              <div className={`flex items-center gap-4 mb-10 ${isAr ? 'flex-row-reverse' : ''}`}>
                 <div className="px-5 py-2 bg-secondary/10 text-secondary border border-secondary/20 rounded-2xl text-[10px] font-black uppercase tracking-widest">
                    {isAr ? 'عرض محدود' : 'Limited Offer'}
                 </div>
                 <div className="flex items-center gap-2">
                    <Star size={16} className="text-yellow-400 fill-yellow-400" />
                    <span className="text-xs font-black text-slate-900 font-display">4.9/5 Rating</span>
                 </div>
              </div>

              <div className="space-y-8 mb-12">
                 {packageItems.map((item, idx) => (
                    <div key={idx} className={`flex items-start gap-4 ${isAr ? 'flex-row-reverse' : ''}`}>
                       <div className="w-8 h-8 rounded-xl bg-green-50 text-green-500 flex items-center justify-center flex-shrink-0">
                          <CheckCircle2 size={18} />
                       </div>
                       <p className="text-slate-600 font-bold text-lg">{isAr ? item.ar : item.en}</p>
                    </div>
                 ))}
              </div>

              <div className={`p-8 bg-slate-50 rounded-[2.5rem] border border-slate-100 mb-12 flex flex-col items-center justify-center text-center`}>
                 <span className="text-slate-400 font-black uppercase text-[10px] tracking-widest mb-2">{isAr ? 'السعر العادي' : 'Regular Price'} <span className="line-through">$1200</span></span>
                 <h4 className="text-5xl font-black text-primary font-display mb-2">$850</h4>
                 <p className="text-secondary font-black uppercase text-xs tracking-widest">{isAr ? 'وفر 30% اليوم!' : 'Save 30% Today!'}</p>
              </div>

              <div className={`flex flex-col sm:flex-row gap-6 ${isAr ? 'flex-row-reverse' : ''}`}>
                 <button className="flex-1 bg-slate-900 text-white py-6 rounded-2xl font-black shadow-2xl hover:bg-primary transition-all uppercase tracking-widest text-xs font-display">
                    {isAr ? 'احجز الباقة الآن' : 'Book Package Now'}
                 </button>
                 <button onClick={() => setIsModalOpen(false)} className="px-12 py-6 border-2 border-slate-100 rounded-2xl font-black text-slate-400 hover:border-primary hover:text-primary transition-all uppercase tracking-widest text-xs font-display">
                    {isAr ? 'إغلاق' : 'Close'}
                 </button>
              </div>
           </div>
        </div>
      </Modal>
    </div>
  );
};

export default Offer;
