import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { FaGoogle, FaFacebookF } from 'react-icons/fa';
import { useRegister } from '../hooks/useRegister';
import RegisterForm from '../components/forms/RegisterForm';

const RegisterPage: React.FC = () => {
  const {
    loading,
    error,
    isAr,
    handleSubmit,
    t,
  } = useRegister();

  return (
    <div className="min-h-screen flex items-center justify-center pt-24 pb-12 px-4 relative overflow-hidden">
      {/* Background */}
      <div 
        className="fixed inset-0 z-[-1] bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1579684385127-1ef15d508118?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80')" }}
      >
        <div className="absolute inset-0 bg-sky-900/20 backdrop-blur-[4px]"></div>
      </div>
      
      <div className={`w-full max-w-lg glass rounded-[3rem] p-10 relative z-10 animate-fade-in-up shadow-2xl border-white/40 ${isAr ? 'text-right' : 'text-left'}`}>
        <div className="text-center mb-10">
          <h1 className="text-4xl font-black text-slate-900 mb-3 font-display">{t('auth.create_account')}</h1>
          <p className="text-slate-500 font-bold">{t('auth.join_desc')}</p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-100 text-red-600 rounded-2xl text-sm font-bold flex items-center gap-3 animate-shake">
             <div className="w-2 h-2 rounded-full bg-red-500"></div>
             {error}
          </div>
        )}

        <RegisterForm onSubmit={handleSubmit} loading={loading} isAr={isAr} />

        <div className="mt-10 text-center text-[10px] font-black uppercase tracking-[0.2em] text-black flex items-center justify-center gap-4 before:h-px before:bg-slate-300 before:flex-grow after:h-px after:bg-slate-300 after:flex-grow">
          {t('auth.or_continue')}
        </div>

        <div className="mt-8 flex gap-4">
          <button className="flex-1 flex items-center justify-center gap-3 py-4 bg-white border border-slate-100 rounded-2xl hover:bg-slate-50 transition-all shadow-sm font-black text-xs uppercase tracking-widest cursor-pointer">
            <FaGoogle className="text-black text-lg" /> Google
          </button>
          <button className="flex-1 flex items-center justify-center gap-3 py-4 bg-white border border-slate-100 rounded-2xl hover:bg-slate-50 transition-all shadow-sm font-black text-xs uppercase tracking-widest cursor-pointer">
            <FaFacebookF className="text-black text-lg" /> Facebook
          </button>
        </div>

        <div className="mt-10 text-center text-sm font-bold text-slate-500">
          {t('auth.already_account')}{' '}
          <Link to="/login" className={`font-black text-primary hover:text-secondary transition-colors inline-flex items-center gap-2 ${isAr ? 'flex-row-reverse' : ''}`}>
             <span>{t('nav.login')}</span>
             <ArrowRight size={16} className={isAr ? 'rotate-180' : ''} />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
