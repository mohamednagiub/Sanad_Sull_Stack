import React from 'react';
import { Formik, Form, Field, ErrorMessage, FormikHelpers } from 'formik';
import { useTranslation } from 'react-i18next';
import { Save, Camera, Mail, MapPin, CheckCircle2, Loader2, ChevronDown, HelpCircle } from 'lucide-react';
import { settingsSchema, SettingsFormValues } from '../../validation/settingsSchema';
import { User } from '../../types';

interface SettingsFormProps {
  initialValues: SettingsFormValues;
  user: User | null;
  imagePreview: string;
  uploading: boolean;
  success: boolean;
  specialties: Record<string, string>;
  onSubmit: (values: SettingsFormValues, helpers: FormikHelpers<SettingsFormValues>) => Promise<void>;
  onFileUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const SettingsForm: React.FC<SettingsFormProps> = ({
  initialValues,
  user,
  imagePreview,
  uploading,
  success,
  specialties,
  onSubmit,
  onFileUpload,
}) => {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === 'ar';

  return (
    <div className={`p-4 md:p-6 max-w-[1200px] mx-auto space-y-6 animate-fade-in ${isAr ? 'text-right' : 'text-left'}`}>
      {/* Header */}
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-black text-slate-900 leading-none font-display">
          {t('dashboard.sidebar.settings')}
        </h2>
        {success && (
          <div className="flex items-center gap-2 bg-green-50 text-green-600 px-4 py-2 rounded-xl border border-green-100 shadow-sm animate-scale-up">
            <CheckCircle2 size={18} />
            <span className="font-black text-[10px] uppercase tracking-widest">
              {isAr ? 'تم الحفظ' : 'Saved'}
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Main Form */}
        <div className="flex-1 bg-white rounded-[2.5rem] border border-slate-100 shadow-xl overflow-hidden relative">
          {uploading && (
            <div className="absolute inset-0 bg-white/60 backdrop-blur-sm z-50 flex items-center justify-center">
              <Loader2 className="w-8 h-8 text-primary animate-spin" />
            </div>
          )}

          <div className="p-6 md:p-10">
            <Formik
              initialValues={initialValues}
              validationSchema={settingsSchema}
              onSubmit={onSubmit}
              enableReinitialize
            >
              {({ isSubmitting, values }) => (
                <Form className="space-y-8">
                  {/* Profile Image */}
                  <div className="flex flex-col sm:flex-row items-center gap-8 pb-8 border-b border-slate-50">
                    <div className="relative">
                      <img
                        src={imagePreview || user?.profileImage || `https://ui-avatars.com/api/?name=${user?.name}&background=random`}
                        alt="Profile"
                        className="w-32 h-32 rounded-[2rem] object-cover ring-4 ring-slate-50 shadow-lg"
                      />
                      <label className={`absolute -bottom-2 ${isAr ? '-left-2' : '-right-2'} p-3 bg-primary text-white rounded-xl shadow-lg hover:rotate-12 transition-all border-2 border-white cursor-pointer`}>
                        <Camera size={16} />
                        <input type="file" className="hidden" onChange={onFileUpload} accept="image/*" />
                      </label>
                    </div>
                    <div className={isAr ? 'text-right' : 'text-left'}>
                      <h3 className="text-2xl font-black text-slate-900 font-display">{user?.name}</h3>
                      <p className="text-slate-400 font-bold text-xs mt-1">
                        {isAr ? 'عضو منذ' : 'Member since'}{' '}
                        {user?.createdAt
                          ? new Date(user.createdAt as string).toLocaleDateString(isAr ? 'ar-EG' : 'en-US', {
                              month: 'long',
                              year: 'numeric',
                            })
                          : '...'}
                      </p>
                      <div className="flex gap-2 mt-3">
                        <span className="px-3 py-1.5 bg-green-50 text-green-600 text-[9px] font-black rounded-lg border border-green-100 uppercase tracking-widest">
                          {isAr ? 'موثق' : 'Verified'}
                        </span>
                        <span className="px-3 py-1.5 bg-primary/10 text-primary text-[9px] font-black rounded-lg border border-primary/20 uppercase tracking-widest">
                          {isAr ? (user?.role === 'patient' ? 'مريض' : 'طبيب') : user?.role}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Form Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <SettingsFieldInput label={t('auth.fullname')} name="name" icon={<span className="text-sm">👤</span>} isAr={isAr} />
                    <SettingsFieldInput label={t('auth.email')} name="email" type="email" icon={<Mail size={16} />} isAr={isAr} />
                    <SettingsFieldInput label={t('auth.complete.phone')} name="phone" icon={<span className="text-sm">📞</span>} isAr={isAr} />
                    <SettingsFieldInput label={t('auth.complete.gov')} name="governorate" icon={<MapPin size={16} />} isAr={isAr} />

                    {user?.role === 'patient' && (
                      <SettingsFieldSelect
                        label={t('auth.complete.condition')}
                        name="condition"
                        isAr={isAr}
                        options={specialties}
                      />
                    )}
                    {user?.role === 'doctor' && (
                      <SettingsFieldSelect
                        label={t('auth.complete.specialty')}
                        name="specialty"
                        isAr={isAr}
                        options={specialties}
                      />
                    )}
                  </div>

                  {/* Submit */}
                  <div className="flex justify-end gap-3 pt-6 border-t border-slate-50">
                    <button
                      type="submit"
                      disabled={isSubmitting || uploading}
                      className="px-10 py-4 bg-slate-900 text-white font-black rounded-2xl shadow-lg hover:bg-primary transition-all flex items-center gap-3 text-[10px] uppercase tracking-[0.2em]"
                    >
                      {isSubmitting ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
                      {t('dashboard.settings.profile.save')}
                    </button>
                  </div>
                </Form>
              )}
            </Formik>
          </div>
        </div>

        {/* Sidebar Help */}
        <aside className="w-full lg:w-72 space-y-4">
          <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-lg text-center">
            <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center mx-auto mb-4">
              <HelpCircle size={24} />
            </div>
            <h4 className="font-black text-slate-900 text-sm mb-2">
              {isAr ? 'تحتاج مساعدة؟' : 'Need Help?'}
            </h4>
            <p className="text-slate-400 text-[10px] font-bold leading-relaxed mb-4">
              {isAr
                ? 'فريق الدعم متاح دائماً لمساعدتك في إعداد حسابك.'
                : 'Our support team is always available to help you set up your account.'}
            </p>
            <button className="w-full py-3 bg-slate-50 text-slate-600 font-black text-[9px] uppercase tracking-widest rounded-xl hover:bg-slate-100 transition-all">
              {isAr ? 'تواصل معنا' : 'Contact Support'}
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
};

// ─── Sub-field Components ─────────────────────────────────────────────────────

interface SettingsFieldInputProps {
  label: string;
  name: string;
  icon: React.ReactNode;
  isAr: boolean;
  type?: string;
}

const SettingsFieldInput: React.FC<SettingsFieldInputProps> = ({ label, name, icon, isAr, type = 'text' }) => (
  <div className={isAr ? 'text-right' : 'text-left'}>
    <label className="block text-[10px] font-black text-slate-400 mb-2 uppercase tracking-widest">{label}</label>
    <div className="relative group">
      <div className={`absolute ${isAr ? 'right-4' : 'left-4'} top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-primary transition-all duration-300`}>
        {icon}
      </div>
      <Field
        type={type}
        name={name}
        className={`w-full bg-slate-50 border border-slate-100 rounded-xl py-3.5 px-6 ${isAr ? 'pr-12' : 'pl-12'} font-bold text-slate-700 focus:ring-4 focus:ring-primary/5 outline-none transition-all text-sm`}
      />
    </div>
    <ErrorMessage name={name} component="p" className="mt-1 text-xs text-red-500 font-bold" />
  </div>
);

interface SettingsFieldSelectProps {
  label: string;
  name: string;
  isAr: boolean;
  options: Record<string, string>;
}

const SettingsFieldSelect: React.FC<SettingsFieldSelectProps> = ({ label, name, isAr, options }) => (
  <div className={isAr ? 'text-right' : 'text-left'}>
    <label className="block text-[10px] font-black text-slate-400 mb-2 uppercase tracking-widest">{label}</label>
    <div className="relative group">
      <Field
        as="select"
        name={name}
        className={`w-full bg-slate-50 border border-slate-100 rounded-xl py-3.5 px-6 ${isAr ? 'pr-12 pl-10' : 'pl-6 pr-10'} font-bold text-slate-700 focus:ring-4 focus:ring-primary/5 outline-none appearance-none cursor-pointer text-sm`}
      >
        <option value="">{isAr ? 'اختر...' : 'Select...'}</option>
        {Object.entries(options).map(([key, val]) => (
          <option key={key} value={key}>{typeof val === 'string' ? val : ''}</option>
        ))}
      </Field>
      <div className={`absolute inset-y-0 ${isAr ? 'left-4' : 'right-4'} flex items-center pointer-events-none text-slate-300`}>
        <ChevronDown size={16} />
      </div>
    </div>
    <ErrorMessage name={name} component="p" className="mt-1 text-xs text-red-500 font-bold" />
  </div>
);

export default SettingsForm;
