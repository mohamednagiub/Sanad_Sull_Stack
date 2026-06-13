import React from 'react';
import { Formik, Form, Field } from 'formik';
import { User as UserIcon, Mail, Lock, UserPlus, Stethoscope, Loader2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { getRegisterSchema } from '../../validation/registerSchema';

interface RegisterFormProps {
  onSubmit: (values: any) => void;
  loading: boolean;
  isAr: boolean;
}

const RegisterForm: React.FC<RegisterFormProps> = ({ onSubmit, loading, isAr }) => {
  const { t } = useTranslation();
  const schema = getRegisterSchema(t);

  return (
    <Formik
      initialValues={{ role: 'patient', name: '', email: '', password: '' }}
      validationSchema={schema}
      onSubmit={onSubmit}
    >
      {({ values, errors, touched, setFieldValue, handleSubmit }) => (
        <Form className="space-y-6" onSubmit={handleSubmit}>
          <div>
            <label className="block text-[11px] font-black text-black mb-4 uppercase tracking-widest">
              {t('auth.role')}
            </label>
            <div className={`flex gap-4 ${isAr ? 'flex-row-reverse' : ''}`}>
              <label className="flex-1 cursor-pointer">
                <input
                  type="radio"
                  name="role"
                  value="patient"
                  className="peer hidden"
                  checked={values.role === 'patient'}
                  onChange={() => setFieldValue('role', 'patient')}
                />
                <div className={`flex flex-col items-center justify-center p-5 border-2 rounded-2xl bg-white/50 transition-all duration-300 ${values.role === 'patient' ? 'border-primary bg-primary/5 text-primary' : 'border-slate-100'}`}>
                  <UserIcon size={28} className={values.role === 'patient' ? 'text-primary' : 'text-black'} />
                  <span className={`text-[10px] uppercase tracking-widest font-black mt-3 ${values.role === 'patient' ? 'text-primary' : 'text-black'}`}>
                    {t('auth.patient')}
                  </span>
                </div>
              </label>
              <label className="flex-1 cursor-pointer">
                <input
                  type="radio"
                  name="role"
                  value="doctor"
                  className="peer hidden"
                  checked={values.role === 'doctor'}
                  onChange={() => setFieldValue('role', 'doctor')}
                />
                <div className={`flex flex-col items-center justify-center p-5 border-2 rounded-2xl bg-white/50 transition-all duration-300 ${values.role === 'doctor' ? 'border-primary bg-primary/5 text-primary' : 'border-slate-100'}`}>
                  <Stethoscope size={28} className={values.role === 'doctor' ? 'text-primary' : 'text-black'} />
                  <span className={`text-[10px] uppercase tracking-widest font-black mt-3 ${values.role === 'doctor' ? 'text-primary' : 'text-black'}`}>
                    {t('auth.doctor')}
                  </span>
                </div>
              </label>
            </div>
            {errors.role && touched.role && (
              <div className={`text-red-500 text-xs font-bold mt-1 ${isAr ? 'text-right' : 'text-left'}`}>
                {errors.role}
              </div>
            )}
          </div>

          <div>
            <label className="block text-[11px] font-black text-black mb-2 uppercase tracking-widest">
              {t('auth.fullname')}
            </label>
            <div className="relative group">
              <div className={`absolute inset-y-0 ${isAr ? 'right-0 pr-5' : 'left-0 pl-5'} flex items-center pointer-events-none text-black group-focus-within:text-primary transition-colors`}>
                <UserIcon size={18} />
              </div>
              <Field
                type="text"
                name="name"
                className={`block w-full py-4 bg-white/50 border ${errors.name && touched.name ? 'border-red-500 focus:border-red-500' : 'border-slate-100 focus:border-primary'} rounded-2xl focus:ring-4 focus:ring-primary/10 focus:bg-white transition-all duration-300 outline-none font-bold text-slate-700 ${isAr ? 'pr-14 pl-4 text-right' : 'pl-14 pr-4'}`}
                placeholder="John Doe"
              />
            </div>
            {errors.name && touched.name && (
              <div className={`text-red-500 text-xs font-bold mt-1 ${isAr ? 'text-right' : 'text-left'}`}>
                {errors.name}
              </div>
            )}
          </div>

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
            <label className="block text-[11px] font-black text-black mb-2 uppercase tracking-widest">
              {t('auth.password')}
            </label>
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
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full flex items-center justify-center gap-3 mt-4 bg-primary hover:bg-sky-600 text-white font-black py-5 px-6 rounded-2xl transition-all duration-500 shadow-xl hover:shadow-primary/20 transform hover:-translate-y-1 font-display uppercase tracking-widest text-sm cursor-pointer ${isAr ? 'flex-row-reverse' : ''}`}
          >
            {loading ? <Loader2 className="animate-spin" /> : <UserPlus size={20} />}
            {t('auth.create_account')}
          </button>
        </Form>
      )}
    </Formik>
  );
};

export default RegisterForm;
