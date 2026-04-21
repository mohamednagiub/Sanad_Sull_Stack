import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import { 
  Phone, MapPin, Home, Image, Upload, 
  Stethoscope, CreditCard, ChevronRight, Loader2, CheckCircle, Map, Activity, ChevronDown
} from 'lucide-react';
import { updateProfile, getMe } from '../store/slices/authSlice';

const CompleteProfilePage = () => {
  const { t, i18n } = useTranslation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, loading, error: authError } = useSelector((state) => state.auth);
  const isAr = i18n.language === 'ar';

  const specialties = t('booking.specialties', { returnObjects: true }) || {};
  const provinces = t('booking.provinces', { returnObjects: true }) || {};

  const [formData, setFormData] = useState({
    phone: user?.phone || '',
    governorate: user?.governorate || '',
    city: user?.city || '',
    address: user?.address || '',
    condition: user?.condition || '',
    conditionDetails: user?.conditionDetails || '',
    specialty: user?.specialty || '',
    nationalId: user?.nationalId || '',
    profileImage: user?.profileImage || '',
    idCardImage: user?.idCardImage || ''
  });

  const [previews, setPreviews] = useState({
    profileImage: user?.profileImage || '',
    idCardImage: user?.idCardImage || ''
  });

  useEffect(() => {
    dispatch(getMe());
  }, [dispatch]);

  useEffect(() => {
    if (user) {
      setFormData({
        phone: user.phone || '',
        governorate: user.governorate || '',
        city: user.city || '',
        address: user.address || '',
        condition: user.condition || '',
        conditionDetails: user.conditionDetails || '',
        specialty: user.specialty || '',
        nationalId: user.nationalId || '',
        profileImage: user.profileImage || '',
        idCardImage: user.idCardImage || ''
      });
      setPreviews({
        profileImage: user.profileImage || '',
        idCardImage: user.idCardImage || ''
      });
    }
  }, [user]);

  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!user && !loading) {
      navigate('/login');
    }
  }, [user, navigate, loading]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'governorate') {
      setFormData({ ...formData, [name]: value, city: '' });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleFileUpload = async (e, type) => {
    const file = e.target.files[0];
    if (!file) return;

    // Preview
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreviews(prev => ({ ...prev, [type]: reader.result }));
    };
    reader.readAsDataURL(file);

    // Upload
    const uploadData = new FormData();
    uploadData.append('image', file);

    try {
      setUploading(true);
      const { data } = await axios.post('http://localhost:5000/api/upload', uploadData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      const imageUrl = `http://localhost:5000${data.image}`;
      setFormData(prev => ({ ...prev, [type]: imageUrl }));
      setUploading(false);
    } catch (err) {
      setError(isAr ? 'فشل رفع الصورة' : 'Image upload failed');
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const result = await dispatch(updateProfile(formData));
    if (!result.error) {
       navigate('/dashboard');
    }
  };

  if (!user) return null;

  const currentGov = provinces[formData.governorate];
  const availableCities = currentGov?.cities || {};
  const safeText = (val) => (typeof val === 'string' ? val : '');

  return (
    <div className={`min-h-screen pt-28 pb-20 px-4 bg-slate-50 relative overflow-hidden ${isAr ? 'text-right' : 'text-left'}`}>
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/5 rounded-full blur-[120px]"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-secondary/5 rounded-full blur-[120px]"></div>

      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-center mb-12 animate-fade-in">
          <div className={`inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-slate-100 mb-6 text-primary font-black text-[10px] uppercase tracking-widest ${isAr ? 'flex-row-reverse' : ''}`}>
             <CheckCircle size={14} /> {t('auth.complete.welcome', { name: user.name })}
          </div>
          <h1 className="text-5xl font-black text-slate-900 mb-4 font-display tracking-tight">{t('auth.complete.title')}</h1>
          <p className="text-slate-500 text-lg font-bold">{t('auth.complete.subtitle')}</p>
        </div>

        <div className="bg-white rounded-[3.5rem] p-10 md:p-16 shadow-2xl shadow-slate-200 border border-slate-100 animate-fade-in-up">
          {(error || authError) && (
            <div className={`mb-10 p-5 bg-red-50 text-red-600 rounded-2xl font-bold border border-red-100 animate-shake flex items-center gap-3 ${isAr ? 'flex-row-reverse' : ''}`}>
               <div className="w-2 h-2 rounded-full bg-red-500"></div>
               {error || authError}
            </div>
          )}

          <form className="grid grid-cols-1 md:grid-cols-2 gap-12" onSubmit={handleSubmit}>
            
            <div className="space-y-8">
              <div className={`flex items-center gap-4 mb-2 ${isAr ? 'flex-row-reverse' : ''}`}>
                 <div className="w-10 h-10 bg-primary/10 text-primary rounded-xl flex items-center justify-center font-black">{t('auth.complete.step1')}</div>
                 <h3 className="text-xl font-black text-slate-900 font-display">{t('auth.complete.step1_title')}</h3>
              </div>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-[11px] font-black text-slate-400 mb-2 uppercase tracking-widest">{t('auth.complete.phone')}</label>
                  <div className="relative group">
                    <div className={`absolute inset-y-0 ${isAr ? 'right-0 pr-5' : 'left-0 pl-5'} flex items-center pointer-events-none text-slate-300 group-focus-within:text-primary transition-colors`}>
                      <Phone size={18} />
                    </div>
                    <input name="phone" value={formData.phone} onChange={handleChange} type="tel" className={`block w-full py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-primary/5 focus:bg-white focus:border-primary transition-all outline-none font-bold ${isAr ? 'pr-14 pl-4 text-right' : 'pl-14 pr-4'}`} placeholder="+20 123 456 7890" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-black text-slate-400 mb-2 uppercase tracking-widest">{t('auth.complete.gov')}</label>
                    <div className="relative group">
                      <select name="governorate" value={formData.governorate} onChange={handleChange} className={`block w-full py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-primary/5 focus:bg-white focus:border-primary transition-all outline-none font-bold appearance-none cursor-pointer ${isAr ? 'pr-5 pl-10 text-right' : 'pl-5 pr-10'}`}>
                        <option value="">{t('auth.complete.gov_placeholder')}</option>
                        {typeof provinces === 'object' && Object.entries(provinces).map(([key, prov]) => (
                          <option key={key} value={key}>{safeText(prov?.name)}</option>
                        ))}
                      </select>
                      <div className={`absolute inset-y-0 ${isAr ? 'left-4' : 'right-4'} flex items-center pointer-events-none text-slate-300`}>
                         <ChevronRight size={16} className="rotate-90" />
                      </div>
                    </div>
                  </div>
                  <div>
                    <label className="block text-[11px] font-black text-slate-400 mb-2 uppercase tracking-widest">{t('auth.complete.city')}</label>
                    <div className="relative group">
                      <select name="city" value={formData.city} onChange={handleChange} disabled={!formData.governorate} className={`block w-full py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-primary/5 focus:bg-white focus:border-primary transition-all outline-none font-bold appearance-none cursor-pointer disabled:opacity-50 ${isAr ? 'pr-5 pl-10 text-right' : 'pl-5 pr-10'}`}>
                        <option value="">{t('auth.complete.city_placeholder')}</option>
                        {typeof availableCities === 'object' && Object.entries(availableCities).map(([key, cityName]) => (
                          <option key={key} value={key}>{safeText(cityName)}</option>
                        ))}
                      </select>
                      <div className={`absolute inset-y-0 ${isAr ? 'left-4' : 'right-4'} flex items-center pointer-events-none text-slate-300`}>
                         <ChevronRight size={16} className="rotate-90" />
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-black text-slate-400 mb-2 uppercase tracking-widest">{t('auth.complete.address')}</label>
                  <div className="relative group">
                    <div className={`absolute inset-y-0 ${isAr ? 'right-0 pr-5' : 'left-0 pl-5'} flex items-center pointer-events-none text-slate-300 group-focus-within:text-primary transition-colors`}>
                      <Home size={18} />
                    </div>
                    <input name="address" value={formData.address} onChange={handleChange} type="text" className={`block w-full py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-primary/5 focus:bg-white focus:border-primary transition-all outline-none font-bold ${isAr ? 'pr-14 pl-4 text-right' : 'pl-14 pr-4'}`} placeholder={isAr ? 'شارع 123، عمارة 5' : '123 Street, Building 5'} />
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <div className={`flex items-center gap-4 mb-2 ${isAr ? 'flex-row-reverse' : ''}`}>
                 <div className="w-10 h-10 bg-primary/10 text-primary rounded-xl flex items-center justify-center font-black">{t('auth.complete.step2')}</div>
                 <h3 className="text-xl font-black text-slate-900 font-display">
                    {user.role === 'patient' ? t('auth.complete.step2_title_patient') : t('auth.complete.step2_title_doctor')}
                 </h3>
              </div>

              <div className="space-y-6">
                {user.role === 'patient' ? (
                  <>
                    <div>
                      <label className="block text-[11px] font-black text-slate-400 mb-2 uppercase tracking-widest">{t('auth.complete.condition')}</label>
                      <div className="relative group">
                        <select 
                          name="condition" 
                          value={formData.condition} 
                          onChange={handleChange} 
                          className={`block w-full py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-primary/5 focus:bg-white focus:border-primary transition-all outline-none font-bold appearance-none cursor-pointer ${isAr ? 'pr-5 pl-10 text-right' : 'pl-5 pr-10'}`}
                        >
                          <option value="">{t('auth.complete.condition_placeholder')}</option>
                          {Object.entries(specialties).map(([key, val]) => (
                            <option key={key} value={key}>{safeText(val)}</option>
                          ))}
                        </select>
                        <div className={`absolute inset-y-0 ${isAr ? 'left-4' : 'right-4'} flex items-center pointer-events-none text-slate-300`}>
                           <ChevronDown size={18} />
                        </div>
                      </div>
                    </div>
                    <div>
                      <label className="block text-[11px] font-black text-slate-400 mb-2 uppercase tracking-widest">{t('auth.complete.details')}</label>
                      <textarea name="conditionDetails" value={formData.conditionDetails} onChange={handleChange} className={`block w-full p-5 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-primary/5 focus:bg-white focus:border-primary transition-all outline-none min-h-[140px] font-bold ${isAr ? 'text-right' : ''}`} placeholder={t('auth.complete.details_placeholder')}></textarea>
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
                         <select name="specialty" value={formData.specialty} onChange={handleChange} className={`block w-full py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-primary/5 focus:bg-white focus:border-primary transition-all outline-none font-bold appearance-none cursor-pointer ${isAr ? 'pr-14 pl-10 text-right' : 'pl-14 pr-10'}`}>
                           <option value="">{t('auth.complete.specialty_placeholder')}</option>
                           {Object.entries(specialties).map(([key, val]) => (
                             <option key={key} value={key}>{safeText(val)}</option>
                           ))}
                         </select>
                         <div className={`absolute inset-y-0 ${isAr ? 'left-4' : 'right-4'} flex items-center pointer-events-none text-slate-300`}>
                            <ChevronDown size={18} />
                         </div>
                      </div>
                    </div>
                    <div>
                      <label className="block text-[11px] font-black text-slate-400 mb-2 uppercase tracking-widest">{t('auth.complete.national_id')}</label>
                      <div className="relative group">
                         <div className={`absolute inset-y-0 ${isAr ? 'right-0 pr-5' : 'left-0 pl-5'} flex items-center pointer-events-none text-slate-300 group-focus-within:text-primary transition-colors`}>
                           <CreditCard size={18} />
                         </div>
                         <input name="nationalId" value={formData.nationalId} onChange={handleChange} type="text" className={`block w-full py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-primary/5 focus:bg-white focus:border-primary transition-all outline-none font-bold ${isAr ? 'pr-14 pl-4 text-right' : 'pl-14 pr-4'}`} placeholder={t('auth.complete.national_id_placeholder')} />
                      </div>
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
                      <input type="file" className="hidden" onChange={(e) => handleFileUpload(e, 'profileImage')} accept="image/*" />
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
                      <input type="file" className="hidden" onChange={(e) => handleFileUpload(e, 'idCardImage')} accept="image/*" />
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
          </form>
        </div>
      </div>
    </div>
  );
};

export default CompleteProfilePage;
