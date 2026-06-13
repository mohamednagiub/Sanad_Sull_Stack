import React, { useState } from 'react';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface TestimonialItem {
  name: string;
  image: string;
  text: string;
}

const Testimonials: React.FC = () => {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === 'ar';
  const [current, setCurrent] = useState(0);

  const testimonials: TestimonialItem[] = [
    {
      name: isAr ? 'مريم محمد' : 'Maryem Mohamed',
      image: '/img/testimonial-1.jpg',
      text: isAr ? 'لقد ساعدني فريق سند بشكل كبير في فهم حالة طفلي وتوفير الرعاية المناسبة له في وقت قياسي.' : 'The Sanad team helped me tremendously in understanding my child\'s condition and providing proper care.',
    },
    {
      name: isAr ? 'محمد خضر' : 'Mohamed Kedr',
      image: '/img/testimonial-2.jpg',
      text: isAr ? 'رعاية احترافية وطاقم عمل ودود للغاية. أشعر بالاطمئنان دائماً عندما أتوجه إليهم للاستشارة.' : 'Professional care and a very friendly staff. I always feel reassured when I turn to them for consultation.',
    }
  ];

  const prev = () => setCurrent(curr => curr === 0 ? testimonials.length - 1 : curr - 1);
  const next = () => setCurrent(curr => curr === testimonials.length - 1 ? 0 : curr + 1);

  return (
    <div className="relative py-24 bg-slate-900 overflow-hidden">
      {/* Background with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/img/carousel-2.jpg" 
          alt="Testimonial Background" 
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-primary/90"></div>
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10 flex justify-center">
        <div className="lg:w-2/3">
          <div className="glass-dark border border-white/20 rounded-3xl p-10 md:p-16 relative shadow-2xl text-center">
            <Quote className={`absolute top-10 ${isAr ? 'right-10' : 'left-10'} text-white/20`} size={64} />
            
            <div className={`relative overflow-hidden min-h-[300px] flex items-center justify-center ${isAr ? 'text-right' : 'text-left'}`}>
              {testimonials.map((test, index) => (
                <div 
                  key={index}
                  className={`absolute inset-0 w-full flex flex-col items-center justify-center transition-all duration-700 ease-in-out ${
                    index === current ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12 pointer-events-none'
                  }`}
                >
                  <img 
                    src={test.image} 
                    alt={test.name} 
                    className="w-24 h-24 rounded-full object-cover border-4 border-white/30 shadow-xl mb-6"
                    onError={(e) => { 
                      (e.currentTarget as HTMLImageElement).src = 'https://ui-avatars.com/api/?name=' + test.name.replace(' ', '+') + '&background=0f172a&color=fff'; 
                    }}
                  />
                  <p className="text-xl md:text-2xl text-slate-100 italic mb-8 leading-relaxed max-w-2xl px-6 relative z-10 font-medium">
                    "{test.text}"
                  </p>
                  <h4 className="text-white font-black text-lg uppercase tracking-wider font-display">{test.name}</h4>
                  <span className="text-white/60 text-xs font-bold uppercase tracking-widest">{t('home.testimonials.patient')}</span>
                </div>
              ))}
            </div>

            {/* Navigation */}
            <div className={`flex justify-center gap-4 mt-8 ${isAr ? 'flex-row-reverse' : ''}`}>
              <button 
                onClick={prev}
                className="w-12 h-12 rounded-full border border-white/30 text-white flex items-center justify-center hover:bg-white hover:text-primary transition-all shadow-lg"
              >
                {isAr ? <ChevronRight size={24} /> : <ChevronLeft size={24} />}
              </button>
              <button 
                onClick={next}
                className="w-12 h-12 rounded-full border border-white/30 text-white flex items-center justify-center hover:bg-white hover:text-primary transition-all shadow-lg"
              >
                {isAr ? <ChevronLeft size={24} /> : <ChevronRight size={24} />}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
