import React, { useState } from 'react';
import { Brain, Users, Activity, Sparkles, ArrowRight, CheckCircle, ShieldCheck, Zap, Globe } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import Modal from './Modal';

interface ServiceOption {
  key: string;
  image: string;
  icon: React.ReactNode;
  color: string;
}

const Services: React.FC = () => {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === 'ar';
  
  const [selectedService, setSelectedService] = useState<ServiceOption | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const servicesOptions: ServiceOption[] = [
    {
      key: 'autism',
      image: 'https://images.unsplash.com/photo-1628890923662-2ca233a2d46e?auto=format&fit=crop&q=80&w=800',
      icon: <Brain size={28} className="text-white" />,
      color: 'bg-primary'
    },
    {
      key: 'cognitive',
      image: 'https://images.unsplash.com/photo-1518152006812-edab29b069ac?auto=format&fit=crop&q=80&w=800',
      icon: <Sparkles size={28} className="text-white" />,
      color: 'bg-secondary'
    },
    {
      key: 'muscle',
      image: 'https://images.unsplash.com/photo-1576091160550-217359f4ecf8?auto=format&fit=crop&q=80&w=800',
      icon: <Activity size={28} className="text-white" />,
      color: 'bg-emerald-500'
    },
    {
      key: 'family',
      image: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&q=80&w=800',
      icon: <Users size={28} className="text-white" />,
      color: 'bg-blue-600'
    }
  ];

  const handleOpenModal = (service: ServiceOption) => {
    setSelectedService(service);
    setIsModalOpen(true);
  };

  return (
    <div id="services" className="container mx-auto px-4 md:px-8 py-32 bg-white relative overflow-hidden">
      <div className={`absolute top-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[120px] -z-10 ${isAr ? 'left-0' : 'right-0'}`}></div>
      
      <div className={`flex flex-col lg:flex-row gap-20 mb-16 ${isAr ? 'lg:flex-row-reverse' : ''} items-center`}>
        <div className={`lg:w-4/12 flex flex-col justify-center ${isAr ? 'text-right' : 'text-left'}`}>
          <div className={`flex items-center gap-4 mb-6 ${isAr ? 'flex-row-reverse' : ''}`}>
             <div className="h-[3px] w-12 bg-secondary rounded-full"></div>
             <h5 className="font-black text-secondary uppercase tracking-[0.3em] text-xs font-display">
               {t('services.tag')}
             </h5>
          </div>
          <h2 className={`text-5xl lg:text-6xl font-black text-slate-900 leading-tight mb-8 font-display tracking-tight ${isAr ? 'leading-[1.2]' : ''}`}>
            {t('services.title')}
          </h2>
          <p className="text-slate-500 mb-10 leading-relaxed font-bold text-lg">
            {t('services.desc')}
          </p>
          <button className={`bg-slate-900 text-white px-10 py-5 rounded-2xl font-black hover:bg-primary transition-all shadow-xl flex items-center gap-4 group font-display uppercase tracking-widest text-xs ${isAr ? 'flex-row-reverse mr-auto ml-0' : ''}`}>
            {t('services.btn')}
            <ArrowRight size={20} className={`transform transition-transform ${isAr ? 'rotate-180 group-hover:-translate-x-2' : 'group-hover:translate-x-2'}`} />
          </button>
        </div>

        <div className="lg:w-8/12 grid grid-cols-1 sm:grid-cols-2 gap-10">
          {servicesOptions.map((service, index) => (
            <div 
              key={index} 
              onClick={() => handleOpenModal(service)}
              className="group relative rounded-[3rem] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.08)] hover:shadow-primary/20 transition-all duration-700 cursor-pointer h-[400px] border border-slate-50"
            >
              <img 
                src={service.image} 
                alt={t(`services.list.${service.key}.title`) || ''} 
                className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-[2s]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-500"></div>
              
              <div className={`absolute inset-0 p-10 flex flex-col justify-end ${isAr ? 'text-right items-end' : 'text-left items-start'}`}>
                <div className={`w-16 h-16 ${service.color} backdrop-blur-md rounded-2xl flex items-center justify-center mb-8 transform group-hover:rotate-12 group-hover:scale-110 group-hover:-translate-y-4 transition-all duration-500 shadow-2xl ring-4 ring-white/10`}>
                  {service.icon}
                </div>
                <h3 className="text-3xl font-black text-white mb-4 transform group-hover:-translate-y-2 transition-transform duration-500 delay-75 font-display tracking-tight">
                  {t(`services.list.${service.key}.title`)}
                </h3>
                <p className="text-slate-200 text-sm font-bold transform translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-700 delay-150 leading-relaxed line-clamp-2 italic">
                  {t(`services.list.${service.key}.desc`)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Service Detail Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        size="max-w-4xl"
      >
        <div className="flex flex-col">
           <div className="h-[350px] w-full relative overflow-hidden">
              <img src={selectedService?.image} className="w-full h-full object-cover" alt="" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent"></div>
              <div className={`absolute bottom-10 ${isAr ? 'right-10' : 'left-10'} flex items-center gap-6`}>
                 <div className={`w-20 h-20 ${selectedService?.color} border-4 border-white/20 rounded-2xl flex items-center justify-center shadow-3xl`}>
                    {selectedService?.icon}
                 </div>
                 <h2 className="text-4xl md:text-5xl font-black text-white font-display tracking-tight">{selectedService ? t(`services.list.${selectedService.key}.title`) : ''}</h2>
              </div>
           </div>

           <div className={`p-10 md:p-14 ${isAr ? 'text-right' : 'text-left'}`}>
              <p className="text-slate-500 font-bold text-xl leading-relaxed mb-12">
                {selectedService ? t(`services.list.${selectedService.key}.desc`) : ''}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-12">
                 <div className={`p-8 bg-slate-50 rounded-3xl border border-slate-100 flex items-start gap-4 ${isAr ? 'flex-row-reverse' : ''}`}>
                    <CheckCircle className="text-primary flex-shrink-0" size={24} />
                    <div>
                       <h5 className="font-black text-slate-900 mb-2 uppercase text-xs tracking-widest">{isAr ? 'لماذا تختارنا؟' : 'Why Choose Us?'}</h5>
                       <p className="text-slate-400 text-sm font-bold leading-relaxed">
                          {isAr ? 'نقدم رعاية متخصصة تعتمد على أحدث الأبحاث العلمية وبأيدي نخبة من الخبراء.' : 'We provide specialized care based on the latest scientific research by a team of elite experts.'}
                       </p>
                    </div>
                 </div>
                 <div className={`p-8 bg-slate-50 rounded-3xl border border-slate-100 flex items-start gap-4 ${isAr ? 'flex-row-reverse' : ''}`}>
                    <ShieldCheck className="text-secondary flex-shrink-0" size={24} />
                    <div>
                       <h5 className="font-black text-slate-900 mb-2 uppercase text-xs tracking-widest">{isAr ? 'الأمان والجودة' : 'Safety & Quality'}</h5>
                       <p className="text-slate-400 text-sm font-bold leading-relaxed">
                          {isAr ? 'نلتزم بأعلى معايير الجودة العالمية لضمان سلامة وراحة مرضانا وعائلاتهم.' : 'We adhere to the highest international quality standards to ensure the safety and comfort of our patients and their families.'}
                       </p>
                    </div>
                 </div>
              </div>

              <div className="flex flex-wrap gap-6 mb-12 border-t border-slate-50 pt-10">
                 <div className="flex items-center gap-3">
                    <Zap className="text-yellow-500" size={20} />
                    <span className="font-black text-slate-900 uppercase text-[10px] tracking-widest">{isAr ? 'دعم سريع' : 'Fast Support'}</span>
                 </div>
                 <div className="flex items-center gap-3">
                    <Globe className="text-blue-500" size={20} />
                    <span className="font-black text-slate-900 uppercase text-[10px] tracking-widest">{isAr ? 'خبرة عالمية' : 'Global Expertise'}</span>
                 </div>
              </div>

              <div className={`flex flex-col sm:flex-row gap-6 ${isAr ? 'flex-row-reverse' : ''}`}>
                 <button className="flex-1 bg-slate-900 text-white py-6 rounded-2xl font-black shadow-2xl hover:bg-primary transition-all uppercase tracking-widest text-xs font-display">
                    {isAr ? 'احجز استشارة الآن' : 'Book Consultation'}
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

export default Services;
