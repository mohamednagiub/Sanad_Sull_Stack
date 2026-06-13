import React, { useState } from 'react';
import { Check, Star, ShieldCheck, ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import Modal from './Modal';

interface PricingPlan {
  key: string;
  title: string;
  image: string;
  features: string[];
  isPopular: boolean;
  price: string;
}

const Pricing: React.FC = () => {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === 'ar';
  
  const [selectedPlan, setSelectedPlan] = useState<PricingPlan | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const pricingPlans: PricingPlan[] = [
    {
      key: 'down',
      title: t('medical.cases.down.title'),
      image: 'https://images.unsplash.com/photo-1590103512238-e75a3409c101?auto=format&fit=crop&q=80&w=800',
      features: [t('home.pricing.features.equipment'), t('home.pricing.features.psychiatrist'), `24/7 ${t('home.pricing.features.support')}`],
      isPopular: false,
      price: '$199'
    },
    {
      key: 'alzheimer',
      title: t('medical.cases.alzheimer.title'),
      image: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&q=80&w=800',
      features: [t('home.pricing.features.equipment'), t('home.pricing.features.specialist'), `12/7 ${t('home.pricing.features.support')}`],
      isPopular: true,
      price: '$299'
    },
    {
      key: 'muscle',
      title: t('medical.cases.muscle.title'),
      image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&q=80&w=800',
      features: [t('home.pricing.features.equipment'), t('home.pricing.features.rehab'), `8/7 ${t('home.pricing.features.support')}`],
      isPopular: false,
      price: '$249'
    }
  ];

  const handleOpenModal = (plan: PricingPlan) => {
    setSelectedPlan(plan);
    setIsModalOpen(true);
  };

  return (
    <div id="pricing" className="container mx-auto px-4 md:px-8 py-32 bg-slate-50 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 blur-[120px] rounded-full translate-x-1/3 -translate-y-1/3"></div>
      
      <div className="flex flex-col items-center text-center mb-24 relative z-10">
        <div className={`flex items-center gap-4 mb-6 ${isAr ? 'flex-row-reverse' : ''}`}>
          <div className="h-[3px] w-12 bg-secondary rounded-full"></div>
          <h5 className="font-black text-secondary uppercase tracking-[0.3em] text-xs font-display">{t('home.pricing.tag')}</h5>
          <div className="h-[3px] w-12 bg-secondary rounded-full"></div>
        </div>
        <h2 className={`text-5xl lg:text-7xl font-black text-slate-900 leading-tight max-w-4xl font-display tracking-tight ${isAr ? 'leading-[1.2]' : ''}`}>
          {t('home.pricing.title')}
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 max-w-7xl mx-auto items-stretch">
        {pricingPlans.map((plan, idx) => (
          <div 
            key={idx} 
            onClick={() => handleOpenModal(plan)}
            className={`group relative bg-white rounded-[3.5rem] overflow-hidden transition-all duration-700 hover:-translate-y-6 hover:shadow-[0_45px_100px_-15px_rgba(0,0,0,0.1)] flex flex-col cursor-pointer border-2 ${
              plan.isPopular ? 'border-primary shadow-2xl scale-105 z-10' : 'border-white shadow-xl'
            }`}
          >
            {plan.isPopular && (
              <div className={`absolute top-10 bg-primary text-white text-[10px] font-black px-6 py-2 rounded-full z-20 shadow-2xl uppercase tracking-widest ${isAr ? 'left-8' : 'right-8'} animate-pulse`}>
                {t('home.pricing.popular')}
              </div>
            )}
            
            <div className="h-72 relative overflow-hidden">
              <img 
                src={plan.image} 
                alt={plan.title} 
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-[2s]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent"></div>
              <h3 className={`absolute bottom-8 text-3xl font-black text-white z-10 font-display tracking-tight ${isAr ? 'right-8 text-right' : 'left-8 text-left'}`}>
                {plan.title}
              </h3>
            </div>
            
            <div className={`p-10 flex-grow flex flex-col ${isAr ? 'text-right' : 'text-left'}`}>
              <div className="mb-8">
                 <span className="text-4xl font-black text-slate-900 font-display">{plan.price}</span>
                 <span className="text-slate-400 font-bold ml-2">/ {isAr ? 'شهر' : 'month'}</span>
              </div>

              <div className="space-y-6 mb-12 flex-grow">
                {plan.features.map((feature, fIdx) => (
                  <div key={fIdx} className={`flex items-center gap-4 ${isAr ? 'flex-row-reverse' : ''}`}>
                    <div className="w-6 h-6 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all shadow-sm">
                      <Check size={14} strokeWidth={4} />
                    </div>
                    <span className="text-slate-500 font-bold text-sm">{feature}</span>
                  </div>
                ))}
              </div>
              
              <button className={`w-full py-5 rounded-2xl font-black transition-all duration-500 shadow-xl uppercase tracking-widest text-xs font-display flex items-center justify-center gap-3 group-hover:gap-5 ${
                plan.isPopular 
                  ? 'bg-slate-900 text-white hover:bg-primary' 
                  : 'bg-slate-50 text-slate-400 border border-slate-100 hover:bg-slate-900 hover:text-white hover:border-slate-900'
              }`}>
                {t('home.pricing.btn')}
                <ArrowRight size={18} className={isAr ? 'rotate-180' : ''} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Pricing Detail Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        size="max-w-4xl"
      >
         <div className="flex flex-col">
            <div className="h-[350px] w-full relative overflow-hidden">
               <img src={selectedPlan?.image} className="w-full h-full object-cover" alt="" />
               <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent"></div>
               <div className={`absolute bottom-10 ${isAr ? 'right-10 text-right' : 'left-10 text-left'}`}>
                  <h2 className="text-5xl font-black text-white font-display tracking-tight mb-2">{selectedPlan?.title}</h2>
                  <p className="text-white/80 font-bold text-xl">{isAr ? 'خطة رعاية متكاملة' : 'Integrated Care Plan'}</p>
               </div>
            </div>

            <div className={`p-10 md:p-14 ${isAr ? 'text-right' : 'text-left'}`}>
               <div className={`flex flex-col md:flex-row justify-between items-start gap-12 mb-16 ${isAr ? 'md:flex-row-reverse' : ''}`}>
                  <div className="flex-1">
                     <h4 className="text-2xl font-black text-slate-900 mb-6 font-display uppercase tracking-widest text-xs opacity-40">{isAr ? 'محتويات الخطة' : 'Plan Details'}</h4>
                     <ul className="space-y-4">
                        {selectedPlan?.features.map((feature, idx) => (
                           <li key={idx} className={`flex items-center gap-4 ${isAr ? 'flex-row-reverse' : ''}`}>
                              <Check className="text-primary" size={20} strokeWidth={3} />
                              <span className="text-slate-600 font-bold text-lg">{feature}</span>
                           </li>
                        ))}
                        <li className={`flex items-center gap-4 ${isAr ? 'flex-row-reverse' : ''}`}>
                           <Check className="text-primary" size={20} strokeWidth={3} />
                           <span className="text-slate-600 font-bold text-lg">{isAr ? 'استشارات غير محدودة' : 'Unlimited consultations'}</span>
                        </li>
                     </ul>
                  </div>
                  
                  <div className="bg-slate-50 p-10 rounded-[3rem] border border-slate-100 flex-shrink-0 min-w-[300px] text-center">
                     <div className="mb-6">
                        <span className="text-slate-400 font-black uppercase text-[10px] tracking-widest">{isAr ? 'الاشتراك الشهري' : 'Monthly Subscription'}</span>
                        <h5 className="text-6xl font-black text-primary font-display mt-2">{selectedPlan?.price}</h5>
                     </div>
                     <button className="w-full bg-slate-900 text-white py-5 rounded-2xl font-black hover:bg-primary transition-all shadow-2xl uppercase tracking-widest text-xs font-display">
                        {isAr ? 'اشترك الآن' : 'Subscribe Now'}
                     </button>
                  </div>
               </div>

               <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-10 border-t border-slate-50">
                  <div className={`flex items-start gap-4 ${isAr ? 'flex-row-reverse text-right' : ''}`}>
                     <Star size={24} className="text-yellow-400" />
                     <div>
                        <h6 className="font-black text-slate-900 mb-1">{isAr ? 'جودة معتمدة' : 'Certified Quality'}</h6>
                        <p className="text-slate-400 text-sm font-bold">{isAr ? 'رعاية طبية تلتزم بأعلى المعايير.' : 'Medical care adhering to the highest standards.'}</p>
                     </div>
                  </div>
                  <div className={`flex items-start gap-4 ${isAr ? 'flex-row-reverse text-right' : ''}`}>
                     <ShieldCheck size={24} className="text-primary" />
                     <div>
                        <h6 className="font-black text-slate-900 mb-1">{isAr ? 'حماية وأمان' : 'Safe & Secure'}</h6>
                        <p className="text-slate-400 text-sm font-bold">{isAr ? 'بياناتك وخصوصيتك هي أولويتنا.' : 'Your data and privacy are our priority.'}</p>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </Modal>
    </div>
  );
};

export default Pricing;
