import React from 'react';
import { useTranslation } from 'react-i18next';

interface PageHeaderProps {
  title: string;
  bgImage?: string;
  subtitle?: string;
}

const PageHeader: React.FC<PageHeaderProps> = ({ title, bgImage, subtitle }) => {
  const { i18n } = useTranslation();
  const isAr = i18n.language === 'ar';

  return (
    <div className="relative pt-40 pb-48 lg:pt-52 lg:pb-64 bg-[#0f172a] overflow-hidden mb-0">
      {/* Background with advanced layering */}
      <div className="absolute inset-0 z-0">
        <img 
          src={bgImage || "https://images.unsplash.com/photo-1576091160550-2173bdb999ef?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80"} 
          alt={title} 
          className="w-full h-full object-cover opacity-30 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-[#0f172a]/80 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-transparent"></div>
      </div>

      {/* Modern abstract blobs */}
      <div className="absolute top-1/4 -left-20 w-[400px] h-[400px] bg-primary/20 blur-[120px] rounded-full animate-pulse"></div>
      <div className="absolute bottom-1/4 -right-20 w-[400px] h-[400px] bg-secondary/10 blur-[120px] rounded-full animate-delay-1000 animate-pulse"></div>
      
      <div className="container mx-auto px-4 relative z-10 text-center">
        <div className={`inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-8 animate-fade-in ${isAr ? 'flex-row-reverse' : ''}`}>
           <div className="w-1.5 h-1.5 rounded-full bg-secondary animate-ping"></div>
           <span className="text-[10px] font-black text-white uppercase tracking-[0.3em]">
             {isAr ? 'مركز سند المعرفي' : 'Sanad Knowledge Hub'}
           </span>
        </div>
        
        <h1 className="text-5xl lg:text-8xl font-black text-white mb-8 drop-shadow-2xl animate-fade-in-up font-display leading-tight">
          {title}
        </h1>
        
        {subtitle && (
          <p className="text-slate-400 text-lg lg:text-2xl max-w-3xl mx-auto mb-12 font-medium leading-relaxed animate-fade-in-up animate-delay-200">
            {subtitle}
          </p>
        )}
        
        <div className={`flex items-center justify-center gap-8 animate-fade-in animate-delay-500 ${isAr ? 'flex-row-reverse' : ''}`}>
           <div className="h-[1px] w-20 bg-gradient-to-r from-transparent to-white/20"></div>
           <p className="text-secondary font-black tracking-[0.5em] uppercase text-xs">
             {isAr ? 'لحياة أفضل' : 'A Better Life'}
           </p>
           <div className="h-[1px] w-20 bg-gradient-to-l from-transparent to-white/20"></div>
        </div>
      </div>

      {/* Decorative bottom curve */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0]">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-[calc(100%+1.3px)] h-[80px] fill-[#fcfcfd]">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"></path>
        </svg>
      </div>
    </div>
  );
};

export default PageHeader;
