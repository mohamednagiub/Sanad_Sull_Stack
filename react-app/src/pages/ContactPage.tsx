import React from 'react';
import PageHeader from '../components/PageHeader';
import { PhoneCall, Mail, MapPin } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const ContactPage: React.FC = () => {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === 'ar';

  return (
    <div className={isAr ? 'text-right' : 'text-left'}>
      <PageHeader title={t('contact.title')} bgImage="/img/WhatsApp Image 2025-12-09 at 20.31.11_c4be213c.jpg" />
      
      <div className="container mx-auto px-4 md:px-8 py-16 -mt-20">
        <div className={`grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16 ${isAr ? 'flex-row-reverse' : ''}`}>
          <div className="glass shadow-xl rounded-3xl p-10 text-center transform hover:-translate-y-2 transition-transform">
            <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-6">
              <PhoneCall size={32} />
            </div>
            <h3 className="text-xl font-black mb-4 font-display">{t('contact.call')}</h3>
            <p className="text-slate-600 font-bold tracking-tight">+012 882 267 73</p>
          </div>
          
          <div className="glass shadow-xl rounded-3xl p-10 text-center transform hover:-translate-y-2 transition-transform border-b-4 border-primary">
            <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-6">
              <Mail size={32} />
            </div>
            <h3 className="text-xl font-black mb-4 font-display">{t('contact.email')}</h3>
            <p className="text-slate-600 font-bold tracking-tight">info@sanadcare.com</p>
          </div>
          
          <div className="glass shadow-xl rounded-3xl p-10 text-center transform hover:-translate-y-2 transition-transform">
            <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-6">
              <MapPin size={32} />
            </div>
            <h3 className="text-xl font-black mb-4 font-display">{t('contact.visit')}</h3>
            <p className="text-slate-600 font-bold tracking-tight">{t('footer.address')}</p>
          </div>
        </div>

        <div className="glass shadow-2xl rounded-[2.5rem] p-8 md:p-16 max-w-4xl mx-auto border border-white/40">
          <h2 className="text-4xl font-black text-center mb-12 text-slate-900 font-display">{t('contact.send_msg')}</h2>
          <form className="space-y-6">
            <div className={`grid grid-cols-1 md:grid-cols-2 gap-6 ${isAr ? 'flex-row-reverse' : ''}`}>
              <input type="text" placeholder={t('contact.name_placeholder')} className={`w-full bg-slate-50 border border-slate-100 focus:border-primary focus:ring-4 focus:ring-primary/10 h-16 px-6 rounded-2xl outline-none transition-all font-medium ${isAr ? 'text-right' : ''}`} />
              <input type="email" placeholder={t('footer.email_placeholder')} className={`w-full bg-slate-50 border border-slate-100 focus:border-primary focus:ring-4 focus:ring-primary/10 h-16 px-6 rounded-2xl outline-none transition-all font-medium ${isAr ? 'text-right' : ''}`} />
            </div>
            <input type="text" placeholder={t('contact.subject_placeholder')} className={`w-full bg-slate-50 border border-slate-100 focus:border-primary focus:ring-4 focus:ring-primary/10 h-16 px-6 rounded-2xl outline-none transition-all font-medium ${isAr ? 'text-right' : ''}`} />
            <textarea placeholder={t('contact.msg_placeholder')} rows={6} className={`w-full bg-slate-50 border border-slate-100 focus:border-primary focus:ring-4 focus:ring-primary/10 p-6 rounded-2xl outline-none transition-all resize-none font-medium ${isAr ? 'text-right' : ''}`}></textarea>
            
            <div className="text-center pt-8">
              <button type="submit" className="bg-primary hover:bg-slate-900 text-white font-black py-5 px-16 rounded-2xl transition-all duration-500 shadow-2xl shadow-primary/40 transform hover:-translate-y-2 font-display">
                {t('contact.submit')}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
