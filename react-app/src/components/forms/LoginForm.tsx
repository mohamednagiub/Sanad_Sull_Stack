import React from 'react';
import { Formik, Form, Field } from 'formik';
import { Mail, Lock, LogIn, Loader2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { getLoginSchema } from '../../validation/loginSchema';

interface LoginFormProps {
  onSubmit: (values: any) => void;
  loading: boolean;
  isAr: boolean;
}

const LoginForm: React.FC<LoginFormProps> = ({ onSubmit, loading, isAr }) => {
  const { t } = useTranslation();
  const schema = getLoginSchema(t);

  return (
    <Formik
      initialValues={{ email: '', password: '' }}
      validationSchema={schema}
      onSubmit={onSubmit}
    >
      {({ errors, touched, handleSubmit }) => (
        <Form className="space-y-6" onSubmit={handleSubmit}>
          <div>
            <label className="block text-[11px] font-black text-black mb-2 uppercase tracking-widest">
              {t('auth.email')}
            </label>
            <div className="relative group">
              <div className={`absolute inset-y-0 ${isAr ? 'right-0 pr-5' : 'left-0 pl-5'} flex items-center pointer-events-none text-black group-focus-within:text-primary transition-colors`}>
                <Mail size={18} />
              </div>
              <Field
                type="email"
                name="email"
                className={`block w-full py-4 bg-white/50 border ${errors.email && touched.email ? 'border-red-500 focus:border-red-500' : 'border-slate-100 focus:border-primary'} rounded-2xl focus:ring-4 focus:ring-primary/10 focus:bg-white transition-all duration-300 outline-none font-bold text-slate-700 ${isAr ? 'pr-14 pl-4 text-right' : 'pl-14 pr-4'}`}
                placeholder="you@example.com"
              />
            </div>
            {errors.email && touched.email && (
              <div className={`text-red-500 text-xs font-bold mt-1 ${isAr ? 'text-right' : 'text-left'}`}>
                {errors.email}
              </div>
            )}
          </div>

          <div>
            <div className={`flex justify-between items-center mb-2 ${isAr ? 'flex-row-reverse' : ''}`}>
              <label className="block text-[11px] font-black text-black uppercase tracking-widest">
                {t('auth.password')}
              </label>
            </div>
            <div className="relative group">
              <div className={`absolute inset-y-0 ${isAr ? 'right-0 pr-5' : 'left-0 pl-5'} flex items-center pointer-events-none text-black group-focus-within:text-primary transition-colors`}>
                <Lock size={18} />
              </div>
              <Field
                type="password"
                name="password"
                className={`block w-full py-4 bg-white/50 border ${errors.password && touched.password ? 'border-red-500 focus:border-red-500' : 'border-slate-100 focus:border-primary'} rounded-2xl focus:ring-4 focus:ring-primary/10 focus:bg-white transition-all duration-300 outline-none font-bold text-slate-700 ${isAr ? 'pr-14 pl-4 text-right' : 'pl-14 pr-4'}`}
                placeholder="••••••••"
              />
            </div>
            {errors.password && touched.password && (
              <div className={`text-red-500 text-xs font-bold mt-1 ${isAr ? 'text-right' : 'text-left'}`}>
                {errors.password}
              </div>
            )}
            <div className={`mt-2 ${isAr ? 'text-right' : 'text-right'}`}>
              <a href="#" className="text-xs text-primary hover:text-secondary font-black transition-colors uppercase tracking-widest">
                {t('auth.forgot')}
              </a>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full flex items-center justify-center gap-3 bg-primary hover:bg-sky-600 text-white font-black py-5 px-6 rounded-2xl transition-all duration-500 shadow-xl hover:shadow-primary/20 transform hover:-translate-y-1 font-display uppercase tracking-widest text-sm cursor-pointer ${isAr ? 'flex-row-reverse' : ''}`}
          >
            {loading ? <Loader2 className="animate-spin" /> : <LogIn size={20} />}
            {t('auth.signin_btn')}
          </button>
        </Form>
      )}
    </Formik>
  );
};

export default LoginForm;
