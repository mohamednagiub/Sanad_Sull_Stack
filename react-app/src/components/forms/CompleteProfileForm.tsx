import React, { useEffect } from 'react';
import { Formik, Form, Field } from 'formik';
import { 
  Phone, Home, Image, Upload, 
  Stethoscope, CreditCard, ChevronRight, Loader2, ChevronDown
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { getCompleteProfileSchema } from '../../validation/completeProfileSchema';

interface CompleteProfileFormProps {
  initialValues: any;
  onSubmit: (values: any) => void;
  role: string;
  specialties: Record<string, string>;
  provinces: Record<string, { name: string; cities: Record<string, string> }>;
  availableCities: Record<string, string>;
  previews: { profileImage: string; idCardImage: string };
  uploading: boolean;
  loading: boolean;
  isAr: boolean;
  onFileUpload: (e: React.ChangeEvent<HTMLInputElement>, type: 'profileImage' | 'idCardImage', setFieldValue: (field: string, value: any) => void) => void;
  onGovChange: (govKey: string) => void;
}

const CompleteProfileForm: React.FC<CompleteProfileFormProps> = ({
  initialValues,
  onSubmit,
  role,
  specialties,
  provinces,
  availableCities,
  previews,
  uploading,
  loading,
  isAr,
  onFileUpload,
  onGovChange
}) => {
  const { t } = useTranslation();
  const schema = getCompleteProfileSchema(t, role);

  const safeText = (val: any) => (typeof val === 'string' ? val : '');

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={schema}
      onSubmit={onSubmit}
      enableReinitialize
    >
      {({ values, errors, touched, setFieldValue, handleSubmit }) => (
        <Form className="grid grid-cols-1 md:grid-cols-2 gap-12" onSubmit={handleSubmit}>
          
          <div className="space-y-8">
            <div className={`flex items-center gap-4 mb-2 ${isAr ? 'flex-row-reverse' : ''}`}>
               <div className="w-10 h-10 bg-primary/10 text-primary rounded-xl flex items-center justify-center font-black">
                 {t('auth.complete.step1')}
               </div>
               <h3 className="text-xl font-black text-slate-900 font-display">{t('auth.complete.step1_title')}</h3>
            </div>
            
            <div className="space-y-6">
              <div>
                <label className="block text-[11px] font-black text-slate-400 mb-2 uppercase tracking-widest">{t('auth.complete.phone')}</label>
                <div className="relative group">
                  <div className={`absolute inset-y-0 ${isAr ? 'right-0 pr-5' : 'left-0 pl-5'} flex items-center pointer-events-none text-slate-300 group-focus-within:text-primary transition-colors`}>
                    <Phone size={18} />
                  </div>
                  <Field name="phone" type="tel" className={`block w-full py-4 bg-slate-50 border ${errors.phone && touched.phone ? 'border-red-500' : 'border-slate-100'} rounded-2xl focus:ring-4 focus:ring-primary/5 focus:bg-white focus:border-primary transition-all outline-none font-bold ${isAr ? 'pr-14 pl-4 text-right' : 'pl-14 pr-4'}`} placeholder="+20 123 456 7890" />
                </div>
                {errors.phone && touched.phone && (
                  <div className="text-red-500 text-xs font-bold mt-1">{errors.phone as string}</div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-black text-slate-400 mb-2 uppercase tracking-widest">{t('auth.complete.gov')}</label>
                  <div className="relative group">
                    <Field 
                      as="select" 
                      name="governorate" 
                      onChange={(e: React.ChangeEvent<HTMLSelectElement>) => {
                        const val = e.target.value;
                        setFieldValue('governorate', val);
                        setFieldValue('city', '');
                        onGovChange(val);
                      }}
                      className={`block w-full py-4 bg-slate-50 border ${errors.governorate && touched.governorate ? 'border-red-500' : 'border-slate-100'} rounded-2xl focus:ring-4 focus:ring-primary/5 focus:bg-white focus:border-primary transition-all outline-none font-bold appearance-none cursor-pointer ${isAr ? 'pr-5 pl-10 text-right' : 'pl-5 pr-10'}`}
                    >
                      <option value="">{t('auth.complete.gov_placeholder')}</option>
                      {typeof provinces === 'object' && Object.entries(provinces).map(([key, prov]) => (
                        <option key={key} value={key}>{safeText(prov?.name)}</option>
                      ))}
                    </Field>
                    <div className={`absolute inset-y-0 ${isAr ? 'left-4' : 'right-4'} flex items-center pointer-events-none text-slate-300`}>
                       <ChevronRight size={16} className="rotate-90" />
                    </div>
                  </div>
                  {errors.governorate && touched.governorate && (
                    <div className="text-red-500 text-xs font-bold mt-1">{errors.governorate as string}</div>
                  )}
                </div>
                <div>
                  <label className="block text-[11px] font-black text-slate-400 mb-2 uppercase tracking-widest">{t('auth.complete.city')}</label>
                  <div className="relative group">
                    <Field as="select" name="city" disabled={!values.governorate} className={`block w-full py-4 bg-slate-50 border ${errors.city && touched.city ? 'border-red-500' : 'border-slate-100'} rounded-2xl focus:ring-4 focus:ring-primary/5 focus:bg-white focus:border-primary transition-all outline-none font-bold appearance-none cursor-pointer disabled:opacity-50 ${isAr ? 'pr-5 pl-10 text-right' : 'pl-5 pr-10'}`}>
                      <option value="">{t('auth.complete.city_placeholder')}</option>
                      {typeof availableCities === 'object' && Object.entries(availableCities).map(([key, cityName]) => (
                        <option key={key} value={key}>{safeText(cityName)}</option>
                      ))}
                    </Field>
                    <div className={`absolute inset-y-0 ${isAr ? 'left-4' : 'right-4'} flex items-center pointer-events-none text-slate-300`}>
                       <ChevronRight size={16} className="rotate-90" />
                    </div>
                  </div>
                  {errors.city && touched.city && (
                    <div className="text-red-500 text-xs font-bold mt-1">{errors.city as string}</div>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-black text-slate-400 mb-2 uppercase tracking-widest">{t('auth.complete.address')}</label>
                <div className="relative group">
                  <div className={`absolute inset-y-0 ${isAr ? 'right-0 pr-5' : 'left-0 pl-5'} flex items-center pointer-events-none text-slate-300 group-focus-within:text-primary transition-colors`}>
                    <Home size={18} />
                  </div>
                  <Field name="address" type="text" className={`block w-full py-4 bg-slate-50 border ${errors.address && touched.address ? 'border-red-500' : 'border-slate-100'} rounded-2xl focus:ring-4 focus:ring-primary/5 focus:bg-white focus:border-primary transition-all outline-none font-bold ${isAr ? 'pr-14 pl-4 text-right' : 'pl-14 pr-4'}`} placeholder={isAr ? 'شارع 123، عمارة 5' : '123 Street, Building 5'} />
                </div>
                {errors.address && touched.address && (
                  <div className="text-red-500 text-xs font-bold mt-1">{errors.address as string}</div>
                )}
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <div className={`flex items-center gap-4 mb-2 ${isAr ? 'flex-row-reverse' : ''}`}>
               <div className="w-10 h-10 bg-primary/10 text-primary rounded-xl flex items-center justify-center font-black">{t('auth.complete.step2')}</div>
               <h3 className="text-xl font-black text-slate-900 font-display">
                  {role === 'patient' ? t('auth.complete.step2_title_patient') : t('auth.complete.step2_title_doctor')}
               </h3>
            </div>

            <div className="space-y-6">
              {role === 'patient' ? (
                <>
                  <div>
                    <label className="block text-[11px] font-black text-slate-400 mb-2 uppercase tracking-widest">{t('auth.complete.condition')}</label>
                    <div className="relative group">
                      <Field 
                        as="select"
                        name="condition" 
                        className={`block w-full py-4 bg-slate-50 border ${errors.condition && touched.condition ? 'border-red-500' : 'border-slate-100'} rounded-2xl focus:ring-4 focus:ring-primary/5 focus:bg-white focus:border-primary transition-all outline-none font-bold appearance-none cursor-pointer ${isAr ? 'pr-5 pl-10 text-right' : 'pl-5 pr-10'}`}
                      >
                        <option value="">{t('auth.complete.condition_placeholder')}</option>
                        {Object.entries(specialties).map(([key, val]) => (
                          <option key={key} value={key}>{safeText(val)}</option>
                        ))}
                      </Field>
                      <div className={`absolute inset-y-0 ${isAr ? 'left-4' : 'right-4'} flex items-center pointer-events-none text-slate-300`}>
                         <ChevronDown size={18} />
                      </div>
                    </div>
                    {errors.condition && touched.condition && (
                      <div className="text-red-500 text-xs font-bold mt-1">{errors.condition as string}</div>
                    )}
                  </div>
                  <div>
                    <label className="block text-[11px] font-black text-slate-400 mb-2 uppercase tracking-widest">{t('auth.complete.details')}</label>
                    <Field as="textarea" name="conditionDetails" className={`block w-full p-5 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-primary/5 focus:bg-white focus:border-primary transition-all outline-none min-h-[140px] font-bold ${isAr ? 'text-right' : ''}`} placeholder={t('auth.complete.details_placeholder')}></Field>
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <label className="block text-[11px] font-black text-slate-400 mb-2 uppercase tracking-widest">{t('auth.complete.specialty')}</label>
                    <div className="relative group">
                       <div className={`absolute inset-y-0 ${isAr ? 'right-0 pr-5' : 'left-0 pl-5'} flex items-center pointer-events-none text-slate-300 group-focus-within:text-primary transition-colors`}>
                         <Stethoscope size={18} />
                       </div>
                       <Field as="select" name="specialty" className={`block w-full py-4 bg-slate-50 border ${errors.specialty && touched.specialty ? 'border-red-500' : 'border-slate-100'} rounded-2xl focus:ring-4 focus:ring-primary/5 focus:bg-white focus:border-primary transition-all outline-none font-bold appearance-none cursor-pointer ${isAr ? 'pr-14 pl-10 text-right' : 'pl-14 pr-10'}`}>
                         <option value="">{t('auth.complete.specialty_placeholder')}</option>
                         {Object.entries(specialties).map(([key, val]) => (
                           <option key={key} value={key}>{safeText(val)}</option>
                         ))}
                       </Field>
                       <div className={`absolute inset-y-0 ${isAr ? 'left-4' : 'right-4'} flex items-center pointer-events-none text-slate-300`}>
                          <ChevronDown size={18} />
                       </div>
                    </div>
                    {errors.specialty && touched.specialty && (
                      <div className="text-red-500 text-xs font-bold mt-1">{errors.specialty as string}</div>
                    )}
                  </div>
                  <div>
                    <label className="block text-[11px] font-black text-slate-400 mb-2 uppercase tracking-widest">{t('auth.complete.national_id')}</label>
                    <div className="relative group">
                       <div className={`absolute inset-y-0 ${isAr ? 'right-0 pr-5' : 'left-0 pl-5'} flex items-center pointer-events-none text-slate-300 group-focus-within:text-primary transition-colors`}>
                         <CreditCard size={18} />
                       </div>
                       <Field name="nationalId" type="text" className={`block w-full py-4 bg-slate-50 border ${errors.nationalId && touched.nationalId ? 'border-red-500' : 'border-slate-100'} rounded-2xl focus:ring-4 focus:ring-primary/5 focus:bg-white focus:border-primary transition-all outline-none font-bold ${isAr ? 'pr-14 pl-4 text-right' : 'pl-14 pr-4'}`} placeholder={t('auth.complete.national_id_placeholder')} />
                    </div>
                    {errors.nationalId && touched.nationalId && (
                      <div className="text-red-500 text-xs font-bold mt-1">{errors.nationalId as string}</div>
                    )}
                  </div>
                </>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="space-y-2">
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('auth.complete.profile_photo')}</label>
                  <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-slate-200 rounded-[1.5rem] bg-slate-50 hover:bg-white hover:border-primary transition-all cursor-pointer group relative overflow-hidden">
                    {previews.profileImage ? (
                      <img src={previews.profileImage} alt="Profile" className="w-full h-full object-cover" />
                    ) : (
                      <>
                        <Image size={24} className="text-slate-300 group-hover:text-primary transition-colors mb-2" />
                        <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest">
                          {uploading ? t('dashboard.common.loading') : t('auth.complete.upload')}
                        </span>
                      </>
                    )}
                    <input type="file" className="hidden" onChange={(e) => onFileUpload(e, 'profileImage', setFieldValue)} accept="image/*" />
                  </label>
                </div>
                <div className="space-y-2">
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('auth.complete.id_photo')}</label>
                  <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-slate-200 rounded-[1.5rem] bg-slate-50 hover:bg-white hover:border-primary transition-all cursor-pointer group relative overflow-hidden">
                    {previews.idCardImage ? (
                      <img src={previews.idCardImage} alt="ID Card" className="w-full h-full object-cover" />
                    ) : (
                      <>
                        <Upload size={24} className="text-slate-300 group-hover:text-primary transition-colors mb-2" />
                        <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest">
                          {uploading ? t('dashboard.common.loading') : t('auth.complete.upload')}
                        </span>
                      </>
                    )}
                    <input type="file" className="hidden" onChange={(e) => onFileUpload(e, 'idCardImage', setFieldValue)} accept="image/*" />
                  </label>
                </div>
              </div>
            </div>
          </div>

          <div className="md:col-span-2 pt-10 border-t border-slate-50 text-center">
            <button 
              type="submit" 
              disabled={loading || uploading} 
              className={`w-full bg-slate-900 hover:bg-primary text-white font-black py-6 px-8 rounded-[2rem] transition-all duration-500 shadow-2xl hover:shadow-primary/20 flex items-center justify-center gap-4 transform hover:-translate-y-1 uppercase tracking-widest text-sm font-display ${isAr ? 'flex-row-reverse' : ''}`}
            >
              {loading ? <Loader2 className="animate-spin" /> : (isAr ? <ChevronRight size={20} className="rotate-180" /> : <ChevronRight size={20} />)}
              {t('auth.complete.submit')}
            </button>
            <p className="text-center text-slate-400 text-xs font-bold mt-6 tracking-wide uppercase">{t('auth.complete.secure')}</p>
          </div>
        </Form>
      )}
    </Formik>
  );
};

export default CompleteProfileForm;
