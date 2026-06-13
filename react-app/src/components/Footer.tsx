import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const Footer: React.FC = () => {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === 'ar';

  return (
    <>
      <div className={`bg-dark text-white pt-12 pb-8 border-b border-gray-800 ${isAr ? 'text-right' : 'text-left'}`}>
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className={isAr ? 'flex flex-col items-start lg:items-end' : ''}>
              <h3 className="text-2xl font-bold mb-6 text-primary border-b border-gray-700 pb-2 capitalize font-display">
                {t('footer.touch')}
              </h3>
              <p className="mb-4 text-gray-400 font-medium">
                 {t('footer.desc')}
              </p>
              <div className="flex flex-col gap-3">
                <a href="#" className={`flex items-center gap-3 text-gray-300 hover:text-primary transition-colors ${isAr ? 'flex-row-reverse' : ''}`}>
                  <span className="w-8 h-8 flex border border-gray-700 rounded p-1 items-center justify-center">📍</span>
                  {t('footer.address')}
                </a>
                <a href="#" className={`flex items-center gap-3 text-gray-300 hover:text-primary transition-colors ${isAr ? 'flex-row-reverse' : ''}`}>
                  <span className="w-8 h-8 flex border border-gray-700 rounded p-1 items-center justify-center">✉️</span>
                  info@sanadcare.com
                </a>
                <a href="#" className={`flex items-center gap-3 text-gray-300 hover:text-primary transition-colors ${isAr ? 'flex-row-reverse' : ''}`}>
                  <span className="w-8 h-8 flex border border-gray-700 rounded p-1 items-center justify-center">📞</span>
                  +01288226773
                </a>
              </div>
            </div>

            <div className={isAr ? 'flex flex-col items-start lg:items-end' : ''}>
              <h3 className="text-2xl font-bold mb-6 text-primary border-b border-gray-700 pb-2 capitalize font-display">
                {t('footer.links')}
              </h3>
              <ul className="flex flex-col gap-2">
                <li><Link to="/" className="text-gray-300 hover:text-primary transition-colors">{isAr ? '← ' : '-- '}{t('nav.home')}</Link></li>
                <li><Link to="/about" className="text-gray-300 hover:text-primary transition-colors">{isAr ? '← ' : '-- '}{t('nav.about')}</Link></li>
                <li><Link to="/services" className="text-gray-300 hover:text-primary transition-colors">{isAr ? '← ' : '-- '}{t('nav.services')}</Link></li>
                <li><Link to="/medical-content" className="text-gray-300 hover:text-primary transition-colors">{isAr ? '← ' : '-- '}{t('nav.encyclopedia')}</Link></li>
                <li><Link to="/contact" className="text-gray-300 hover:text-primary transition-colors">{isAr ? '← ' : '-- '}{t('nav.contact')}</Link></li>
              </ul>
            </div>

            <div className={isAr ? 'flex flex-col items-start lg:items-end' : ''}>
              <h3 className="text-2xl font-bold mb-6 text-primary border-b border-gray-700 pb-2 capitalize font-display">
                {t('footer.newsletter')}
              </h3>
              <div className={`flex w-full max-w-sm mb-6 ${isAr ? 'flex-row-reverse' : ''}`}>
                <input 
                  type="email" 
                  placeholder={t('footer.email_placeholder')} 
                  className={`flex-grow bg-white/5 border border-white/10 text-white h-11 px-4 outline-none focus:border-primary transition-colors ${isAr ? 'rounded-r text-right' : 'rounded-l'}`}
                />
                <button className={`bg-primary text-white font-semibold h-11 px-6 hover:bg-secondary transition-colors ${isAr ? 'rounded-l' : 'rounded-r'}`}>
                  {t('footer.signup')}
                </button>
              </div>
              <h6 className="text-lg font-bold mb-4 uppercase text-gray-300 font-display">{t('footer.follow')}</h6>
              <div className={`flex gap-2 ${isAr ? 'flex-row-reverse' : ''}`}>
                <a href="#" className="w-10 h-10 border border-gray-700 rounded-full flex items-center justify-center hover:text-primary transition-all hover:border-primary">FB</a>
                <a href="#" className="w-10 h-10 border border-gray-700 rounded-full flex items-center justify-center hover:text-primary transition-all hover:border-primary">TW</a>
                <a href="#" className="w-10 h-10 border border-gray-700 rounded-full flex items-center justify-center hover:text-primary transition-all hover:border-primary">IG</a>
                <a href="#" className="w-10 h-10 border border-gray-700 rounded-full flex items-center justify-center hover:text-primary transition-all hover:border-primary">IN</a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#051225] py-4 text-center">
        <p className="text-gray-500 m-0 text-sm font-medium">
          &copy; {new Date().getFullYear()} <span className="text-white">{t('footer.copyright')}</span>
        </p>
      </div>
    </>
  );
};

export default Footer;
