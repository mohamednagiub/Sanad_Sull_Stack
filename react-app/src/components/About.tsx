import React from 'react';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const About: React.FC = () => {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === 'ar';

  return (
    <div className="container mx-auto px-4 md:px-8 py-20 lg:py-32 bg-light">
      <div className={`flex flex-col lg:flex-row items-center gap-16 lg:gap-24 ${isAr ? 'lg:flex-row-reverse' : ''}`}>
        
        {/* Side Content */}
        <div className={`lg:w-1/2 flex flex-col justify-center ${isAr ? 'text-right' : 'text-left'}`}>
          <div className="mb-8">
            <div className={`flex items-center gap-4 mb-4 ${isAr ? 'flex-row-reverse' : ''}`}>
              <div className="h-[2px] w-12 bg-secondary"></div>
              <h5 className="font-bold text-secondary uppercase tracking-widest text-sm mb-0">
                {t('about.title_tag')}
              </h5>
            </div>
            <h1 className="text-4xl lg:text-5xl font-extrabold text-slate-900 leading-[1.15] mb-6 font-display">
              {t('about.title')}
            </h1>
          </div>
          
          <h4 className={`text-xl font-medium text-slate-700 italic border-primary mb-8 leading-relaxed ${isAr ? 'border-r-4 pr-4 pl-0' : 'border-l-4 pl-4 pr-0'}`}>
            {t('about.subtitle')}
          </h4>
          
          <p className="text-slate-600 mb-10 leading-loose">
            {t('about.desc')}
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-6 gap-x-8 mb-12">
            {[1, 2, 3, 4].map((num) => (
              <div key={num} className={`flex items-center gap-3 ${isAr ? 'flex-row-reverse' : ''}`}>
                <CheckCircle2 className="text-primary flex-shrink-0" size={24} />
                <span className="font-semibold text-slate-800 text-lg">{t(`about.feature${num}`)}</span>
              </div>
            ))}
          </div>
          
          <button className={`group flex items-center justify-center gap-3 bg-slate-900 hover:bg-primary text-white font-semibold py-4 px-10 rounded-xl transition-all duration-300 w-fit shadow-lg shadow-slate-900/20 hover:shadow-primary/30 transform hover:-translate-y-1 ${isAr ? 'mr-auto ml-0' : ''}`}>
            {t('about.btn')}
            <ArrowRight size={20} className={`transform transition-transform ${isAr ? 'rotate-180 group-hover:-translate-x-1' : 'group-hover:translate-x-1'}`} />
          </button>
        </div>

        {/* Side Image */}
        <div className="lg:w-1/2 w-full relative">
          <div className={`absolute top-10 w-full h-full border-2 border-primary/20 rounded-3xl z-0 rounded-tl-[100px] ${isAr ? '-left-5' : '-right-5'}`}></div>
          <div className={`absolute -bottom-10 w-48 h-48 bg-secondary/10 rounded-full blur-3xl z-0 ${isAr ? '-right-10' : '-left-10'}`}></div>
          
          <div className="relative z-10 w-full h-[500px] lg:h-[650px] shadow-2xl rounded-3xl overflow-hidden rounded-tl-[100px] group">
            <div className="absolute inset-0 bg-slate-900/10 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
            <img 
              className="w-full h-full object-cover transform scale-105 group-hover:scale-100 transition-transform duration-700 ease-in-out" 
              src="/img/WhatsApp Image 2025-12-09 at 19.06.27_78fe1cf4.jpg" 
              alt="Medical Staff" 
            />
            {/* Experience Badge */}
            <div className={`absolute bottom-8 z-20 glass px-8 py-4 rounded-2xl flex items-center gap-4 animate-bounce-slow ${isAr ? 'right-8 border-r-4 border-primary' : 'left-8 border-l-4 border-primary'}`}>
              <span className="text-5xl font-black text-primary">15+</span>
              <span className="text-slate-800 font-bold leading-tight uppercase tracking-tighter text-sm">
                 {isAr ? 'عاماً من' : 'Years Of'}<br />{isAr ? 'الخبرة' : 'Experience'}
              </span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default About;
