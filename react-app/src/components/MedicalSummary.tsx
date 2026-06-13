import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Brain, Users, Activity, ChevronRight, ChevronLeft, ArrowUpRight, BookOpen, Clock, Award, CheckCircle } from 'lucide-react';
import Modal from './Modal';

interface CaseItem {
  key: string;
  icon: React.ReactNode;
  color: string;
  image: string;
}

const MedicalSummary: React.FC = () => {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === 'ar';
  
  const [selectedCase, setSelectedCase] = useState<CaseItem | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const previewCases: CaseItem[] = [
    {
      key: 'alzheimer',
      icon: <Brain size={32} />,
      color: 'bg-blue-500',
      image: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&q=80&w=800'
    },
    {
      key: 'down',
      icon: <Users size={32} />,
      color: 'bg-orange-400',
      image: 'https://images.unsplash.com/photo-1590103512238-e75a3409c101?auto=format&fit=crop&q=80&w=800'
    },
    {
      key: 'muscle',
      icon: <Activity size={32} />,
      color: 'bg-emerald-500',
      image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&q=80&w=800'
    }
  ];

  const handleOpenModal = (item: CaseItem) => {
    setSelectedCase(item);
    setIsModalOpen(true);
  };

  return (
    <section id="encyclopedia" className="py-32 bg-[#fcfcfd] relative overflow-hidden">
      {/* Decorative background */}
      <div className={`absolute top-0 ${isAr ? 'left-0' : 'right-0'} w-96 h-96 bg-primary/5 rounded-full blur-[100px] -z-0`}></div>
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className={`flex flex-col md:flex-row justify-between items-end mb-20 gap-8 ${isAr ? 'md:flex-row-reverse text-right' : 'text-left'}`}>
          <div className="max-w-2xl">
            <div className={`flex items-center gap-3 mb-4 ${isAr ? 'flex-row-reverse' : ''}`}>
              <div className="w-12 h-1 bg-secondary rounded-full"></div>
              <span className="text-secondary font-black uppercase tracking-[0.3em] text-xs font-display">Knowledge Base</span>
            </div>
            <h2 className={`text-5xl md:text-6xl font-black text-slate-900 mb-6 font-display tracking-tight leading-[1.1] ${isAr ? 'text-right' : ''}`}>{t('nav.encyclopedia')}</h2>
            <p className="text-slate-500 text-lg font-bold leading-relaxed">{t('medical.subtitle')}</p>
          </div>
          <Link to="/medical-content" className="bg-white border border-slate-200 text-slate-900 px-10 py-5 rounded-2xl font-black hover:border-primary hover:text-primary transition-all shadow-sm flex items-center gap-3 group font-display uppercase tracking-widest text-xs">
            {t('medical.explore')}
            {isAr ? <ChevronLeft size={20} className="group-hover:-translate-x-2 transition-transform"/> : <ChevronRight size={20} className="group-hover:translate-x-2 transition-transform"/>}
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {previewCases.map((item, idx) => (
            <div 
              key={idx} 
              onClick={() => handleOpenModal(item)}
              className="group bg-white rounded-[3.5rem] overflow-hidden shadow-xl hover:shadow-[0_40px_80px_-15px_rgba(0,0,0,0.12)] transition-all duration-700 relative cursor-pointer border border-slate-50"
            >
               <div className="h-72 relative overflow-hidden">
                  <img src={item.image} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-[2s]" alt="" />
                  <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent opacity-90"></div>
                  <div className={`absolute -bottom-6 ${isAr ? 'right-10' : 'left-10'} w-16 h-16 rounded-2xl ${item.color} text-white flex items-center justify-center shadow-2xl ring-8 ring-white transform group-hover:rotate-12 transition-transform`}>
                     {item.icon}
                  </div>
               </div>
               <div className={`p-10 pt-16 ${isAr ? 'text-right' : 'text-left'}`}>
                  <h3 className="text-3xl font-black text-slate-900 mb-4 font-display group-hover:text-primary transition-colors leading-tight">{t(`medical.cases.${item.key}.title`)}</h3>
                  <p className="text-slate-500 font-bold mb-10 line-clamp-2 leading-relaxed">{t(`medical.cases.${item.key}.short`)}</p>
                  <div className={`flex items-center gap-2 text-primary font-black text-[10px] uppercase tracking-[0.2em] font-display ${isAr ? 'flex-row-reverse' : ''}`}>
                    {isAr ? 'اقرأ الملخص الطبي' : 'Read Medical Summary'}
                    <ArrowUpRight size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </div>
               </div>
            </div>
          ))}
        </div>
      </div>

      {/* Encyclopedia Modal */}
      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        size="max-w-4xl"
      >
        <div className="flex flex-col">
          <div className="h-[400px] w-full relative overflow-hidden">
             <img src={selectedCase?.image} className="w-full h-full object-cover" alt="" />
             <div className="absolute inset-0 bg-gradient-to-t from-white to-transparent"></div>
             <div className={`absolute bottom-8 ${isAr ? 'right-8' : 'left-8'} flex items-center gap-4`}>
                <div className={`w-16 h-16 rounded-2xl ${selectedCase?.color} text-white flex items-center justify-center shadow-2xl`}>
                   {selectedCase?.icon}
                </div>
                <h2 className="text-4xl font-black text-slate-900 font-display shadow-sm">{t(`medical.cases.${selectedCase?.key}.title`)}</h2>
             </div>
          </div>
          
          <div className={`p-12 ${isAr ? 'text-right' : 'text-left'}`}>
             <div className={`flex flex-wrap gap-4 mb-10 ${isAr ? 'flex-row-reverse' : ''}`}>
                <div className="flex items-center gap-2 px-4 py-2 bg-slate-50 rounded-xl text-slate-500 font-bold text-xs uppercase tracking-widest border border-slate-100">
                   <Clock size={16} />
                   {isAr ? '5 دقائق قراءة' : '5 min read'}
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-slate-50 rounded-xl text-slate-500 font-bold text-xs uppercase tracking-widest border border-slate-100">
                   <BookOpen size={16} />
                   {isAr ? 'بحث معتمد' : 'Verified Study'}
                </div>
             </div>

             <p className="text-slate-600 font-bold text-xl leading-relaxed mb-10">
               {t(`medical.cases.${selectedCase?.key}.short`)}
             </p>
             
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-12">
                <div className={`p-8 bg-slate-50 rounded-3xl border border-slate-100 ${isAr ? 'text-right' : 'text-left'}`}>
                   <h5 className="font-black text-slate-900 mb-4 flex items-center gap-2">
                      <CheckCircle size={18} className="text-primary" />
                      {isAr ? 'الأعراض الشائعة' : 'Common Symptoms'}
                   </h5>
                   <ul className="space-y-2 text-slate-500 font-bold text-sm">
                      <li>• {isAr ? 'فقدان الذاكرة التدريجي' : 'Progressive memory loss'}</li>
                      <li>• {isAr ? 'صعوبة في التركيز' : 'Difficulty concentrating'}</li>
                      <li>• {isAr ? 'تغيرات في المزاج' : 'Changes in mood'}</li>
                   </ul>
                </div>
                <div className={`p-8 bg-slate-50 rounded-3xl border border-slate-100 ${isAr ? 'text-right' : 'text-left'}`}>
                   <h5 className="font-black text-slate-900 mb-4 flex items-center gap-2">
                      <Award size={18} className="text-secondary" />
                      {isAr ? 'طرق الدعم' : 'Support Methods'}
                   </h5>
                   <ul className="space-y-2 text-slate-500 font-bold text-sm">
                      <li>• {isAr ? 'العلاج المعرفي السلوكي' : 'Cognitive Behavioral Therapy'}</li>
                      <li>• {isAr ? 'برامج التنمية المهارية' : 'Skill development programs'}</li>
                      <li>• {isAr ? 'الدعم النفسي للعائلة' : 'Family psychological support'}</li>
                   </ul>
                </div>
             </div>

             <div className={`flex flex-col sm:flex-row gap-6 ${isAr ? 'flex-row-reverse' : ''}`}>
               <Link to="/medical-content" className="flex-1 bg-slate-900 text-white py-6 rounded-2xl font-black text-center shadow-xl hover:bg-primary transition-all uppercase tracking-widest text-xs font-display">
                 {isAr ? 'استكشف المقال الكامل' : 'Explore Full Article'}
               </Link>
               <button onClick={() => setIsModalOpen(false)} className="px-10 py-6 border-2 border-slate-100 rounded-2xl font-black text-slate-400 hover:border-primary hover:text-primary transition-all uppercase tracking-widest text-xs font-display">
                 {isAr ? 'إغلاق' : 'Close'}
               </button>
             </div>
          </div>
        </div>
      </Modal>
    </section>
  );
};

export default MedicalSummary;
