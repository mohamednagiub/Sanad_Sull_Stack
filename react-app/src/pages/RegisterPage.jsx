import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { User as UserIcon, Mail, Lock, UserPlus, ArrowRight, Stethoscope, Loader2 } from 'lucide-react';
import { FaGoogle, FaFacebookF } from 'react-icons/fa';
import { useTranslation } from 'react-i18next';
import { registerUser } from '../store/slices/authSlice';

const RegisterPage = () => {
  const { t, i18n } = useTranslation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, loading, error } = useSelector((state) => state.auth);
  const isAr = i18n.language === 'ar';

  const [role, setRole] = useState('patient');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  useEffect(() => {
    if (user) {
      navigate('/complete-profile');
    }
  }, [user, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(registerUser({ name, email, password, role }));
  };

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

        <form className="space-y-6" onSubmit={handleSubmit}>
          <div>
            <label className="block text-[11px] font-black text-black mb-4 uppercase tracking-widest">{t('auth.role')}</label>
            <div className={`flex gap-4 ${isAr ? 'flex-row-reverse' : ''}`}>
              <label className="flex-1 cursor-pointer">
                <input type="radio" name="role" value="patient" className="peer hidden" checked={role === 'patient'} onChange={() => setRole('patient')} />
                <div className="flex flex-col items-center justify-center p-5 border-2 border-slate-100 rounded-2xl bg-white/50 peer-checked:border-primary peer-checked:bg-primary/5 transition-all duration-300">
                  <UserIcon size={28} className="text-black peer-checked:text-primary transition-colors" />
                  <span className="text-[10px] uppercase tracking-widest font-black text-black mt-3 peer-checked:text-primary transition-colors">{t('auth.patient')}</span>
                </div>
              </label>
              <label className="flex-1 cursor-pointer">
                <input type="radio" name="role" value="doctor" className="peer hidden" checked={role === 'doctor'} onChange={() => setRole('doctor')} />
                <div className="flex flex-col items-center justify-center p-5 border-2 border-slate-100 rounded-2xl bg-white/50 peer-checked:border-primary peer-checked:bg-primary/5 transition-all duration-300">
                  <Stethoscope size={28} className="text-black peer-checked:text-primary transition-colors" />
                  <span className="text-[10px] uppercase tracking-widest font-black text-black mt-3 peer-checked:text-primary transition-colors">{t('auth.doctor')}</span>
                </div>
              </label>
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-black text-black mb-2 uppercase tracking-widest">{t('auth.fullname')}</label>
            <div className="relative group">
              <div className={`absolute inset-y-0 ${isAr ? 'right-0 pr-5' : 'left-0 pl-5'} flex items-center pointer-events-none text-black group-focus-within:text-primary transition-colors`}>
                <UserIcon size={18} />
              </div>
              <input 
                type="text" 
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={`block w-full py-4 bg-white/50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-primary/10 focus:border-primary focus:bg-white transition-all duration-300 outline-none font-bold text-slate-700 ${isAr ? 'pr-14 pl-4 text-right' : 'pl-14 pr-4'}`}
                placeholder="John Doe"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-black text-black mb-2 uppercase tracking-widest">{t('auth.email')}</label>
            <div className="relative group">
              <div className={`absolute inset-y-0 ${isAr ? 'right-0 pr-5' : 'left-0 pl-5'} flex items-center pointer-events-none text-black group-focus-within:text-primary transition-colors`}>
                <Mail size={18} />
              </div>
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`block w-full py-4 bg-white/50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-primary/10 focus:border-primary focus:bg-white transition-all duration-300 outline-none font-bold text-slate-700 ${isAr ? 'pr-14 pl-4 text-right' : 'pl-14 pr-4'}`}
                placeholder="you@example.com"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-black text-black mb-2 uppercase tracking-widest">{t('auth.password')}</label>
            <div className="relative group">
              <div className={`absolute inset-y-0 ${isAr ? 'right-0 pr-5' : 'left-0 pl-5'} flex items-center pointer-events-none text-black group-focus-within:text-primary transition-colors`}>
                <Lock size={18} />
              </div>
              <input 
                type="password" 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`block w-full py-4 bg-white/50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-primary/10 focus:border-primary focus:bg-white transition-all duration-300 outline-none font-bold text-slate-700 ${isAr ? 'pr-14 pl-4 text-right' : 'pl-14 pr-4'}`}
                placeholder="••••••••"
              />
            </div>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className={`w-full flex items-center justify-center gap-3 mt-4 bg-primary hover:bg-sky-600 text-white font-black py-5 px-6 rounded-2xl transition-all duration-500 shadow-xl hover:shadow-primary/20 transform hover:-translate-y-1 font-display uppercase tracking-widest text-sm cursor-pointer ${isAr ? 'flex-row-reverse' : ''}`}
          >
            {loading ? <Loader2 className="animate-spin" /> : <UserPlus size={20} />}
            {t('auth.create_account')}
          </button>
        </form>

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

        <p className="mt-10 text-center text-sm font-bold text-slate-500">
          {t('auth.already_account')}{' '}
          <Link to="/login" className={`font-black text-primary hover:text-secondary transition-colors inline-flex items-center gap-2 ${isAr ? 'flex-row-reverse' : ''}`}>
             <span>{t('nav.login')}</span>
             <ArrowRight size={16} className={isAr ? 'rotate-180' : ''} />
          </Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;
