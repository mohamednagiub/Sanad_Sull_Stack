import React, { useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface Slide {
  image: string;
  subtitle: string;
  title: string;
}

const HeroCarousel: React.FC = () => {
  const { t, i18n } = useTranslation();
  const [currentSlide, setCurrentSlide] = useState(0);
  const isAr = i18n.language === 'ar';

  const slides: Slide[] = [
    {
      image: '/img/1-9.jpeg',
      subtitle: t('home.hero.slide1.subtitle'),
      title: t('home.hero.slide1.title'),
    },
    {
      image: '/img/istockphoto-2156980741-612x612.jpg',
      subtitle: t('home.hero.slide2.subtitle'),
      title: t('home.hero.slide2.title'),
    },
    {
      image: '/img/—Pngtree—paralyzed man in wheelchair health_14682306.jpg',
      subtitle: t('home.hero.slide3.subtitle'),
      title: t('home.hero.slide3.title'),
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <div className="relative w-full h-[100vh] overflow-hidden bg-slate-900 group">
      {slides.map((slide, idx) => (
        <div 
          key={idx}
          className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
            idx === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        >
          {/* Ken Burns Image Effect */}
          <img 
            src={slide.image} 
            alt={slide.subtitle} 
            className={`w-full h-full object-cover transition-transform duration-[10000ms] ease-out ${
              idx === currentSlide ? 'scale-110' : 'scale-100'
            }`}
          />
          {/* Rich Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/80 via-transparent to-transparent"></div>
          
          <div className="absolute inset-0 flex flex-col items-start justify-center px-8 md:px-24 container mx-auto">
            <div className={`max-w-2xl mt-16 md:mt-24 w-full ${isAr ? 'mr-0 ml-auto text-right' : 'ml-0 mr-auto text-left'}`}>
              <div 
                className={`transform transition-all duration-1000 delay-300 ${
                  idx === currentSlide ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
                }`}
              >
                <div className={`flex items-center gap-4 mb-4 ${isAr ? 'flex-row-reverse' : ''}`}>
                  <div className="w-12 h-[2px] bg-secondary"></div>
                  <h5 className="text-secondary font-bold uppercase tracking-[0.2em] text-sm md:text-base">
                    {slide.subtitle}
                  </h5>
                </div>
              </div>
              
              <h1 
                className={`text-white text-4xl md:text-6xl lg:text-7xl font-bold mb-8 leading-[1.1] transform transition-all duration-1000 delay-500 ${
                  idx === currentSlide ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
                }`}
              >
                {slide.title}
              </h1>

              <div 
                className={`flex flex-col sm:flex-row gap-5 transform transition-all duration-1000 delay-700 ${
                  idx === currentSlide ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
                }`}
              >
                <button className="bg-primary text-white font-semibold py-4 px-10 rounded-full hover:bg-white hover:text-primary transition-all duration-300 shadow-[0_0_20px_rgba(14,165,233,0.4)] hover:shadow-none hover:-translate-y-1">
                  {t('home.hero.appointment')}
                </button>
                <button className="bg-transparent border border-white/30 text-white font-semibold py-4 px-10 rounded-full hover:bg-white/10 hover:border-white transition-all duration-300 hover:-translate-y-1 backdrop-blur-sm">
                  {t('home.hero.discover')}
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}
      
      {/* Navigation Controls */}
      <div className={`absolute bottom-12 z-20 flex gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${isAr ? 'left-12' : 'right-12'}`}>
        <button 
          onClick={() => setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1))}
          className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-primary hover:border-primary transition-all duration-300 backdrop-blur-md bg-white/10"
        >
          {isAr ? <ArrowRight size={24} /> : <ArrowLeft size={24} />}
        </button>
        <button 
          onClick={() => setCurrentSlide((prev) => (prev + 1) % slides.length)}
          className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-primary hover:border-primary transition-all duration-300 backdrop-blur-md bg-white/10"
        >
          {isAr ? <ArrowLeft size={24} /> : <ArrowRight size={24} />}
        </button>
      </div>

      {/* Progress Indicators */}
      <div className={`absolute bottom-12 z-20 flex gap-3 ${isAr ? 'right-8 md:right-24' : 'left-8 md:left-24'}`}>
        {slides.map((_, idx) => (
          <button 
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            className={`h-2 transition-all duration-500 rounded-full ${
              idx === currentSlide ? 'w-12 bg-primary' : 'w-2 bg-white/30 hover:bg-white/50'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroCarousel;
