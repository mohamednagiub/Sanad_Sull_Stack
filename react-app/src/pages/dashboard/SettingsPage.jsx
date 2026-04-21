import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import axios from 'axios';
import { 
  User, Bell, Shield, Wallet, Monitor, HelpCircle, 
  ChevronRight, Camera, Check, Mail, Phone, Lock, 
  Save, MapPin, Globe, Palette, Loader2, AlertCircle, CheckCircle2, ChevronDown
} from 'lucide-react';
import { updateProfile, getMe } from '../../store/slices/authSlice';

const SettingsPage = () => {
  const { t, i18n } = useTranslation();
  const dispatch = useDispatch();
  const { user, loading, error: authError } = useSelector((state) => state.auth);
  const isAr = i18n.language === 'ar';
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    governorate: '',
    city: '',
    address: '',
    condition: '',
    specialty: '',
    bio: '',
    profileImage: ''
  });

  const [previews, setPreviews] = useState({
    profileImage: ''
  });

  const [uploading, setUploading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    dispatch(getMe());
  }, [dispatch]);

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || '',
        email: user.email || '',
        phone: user.phone || '',
        governorate: user.governorate || '',
        city: user.city || '',
        address: user.address || '',
        condition: user.condition || '',
        specialty: user.specialty || '',
        bio: user.bio || '',
        profileImage: user.profileImage || ''
      });
      setPreviews({ profileImage: user.profileImage || '' });
    }
  }, [user]);

  const specialties = t('booking.specialties', { returnObjects: true }) || {};

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setPreviews({ profileImage: reader.result });
    };
    reader.readAsDataURL(file);

    const uploadData = new FormData();
    uploadData.append('image', file);

    try {
      setUploading(true);
      const { data } = await axios.post('http://localhost:5000/api/upload', uploadData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      const imageUrl = `http://localhost:5000${data.image}`;
      setFormData(prev => ({ ...prev, profileImage: imageUrl }));
      setUploading(false);
    } catch (err) {
      setError(isAr ? 'فشل رفع الصورة' : 'Image upload failed');
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccess(false);
    setError('');
    const result = await dispatch(updateProfile(formData));
    if (updateProfile.fulfilled.match(result)) {
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    }
  };

  return (
    <div className={`p-4 md:p-6 max-w-[1200px] mx-auto space-y-6 animate-fade-in ${isAr ? 'text-right' : 'text-left'}`}>
      {/* Header - Compact */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-black text-slate-900 leading-none font-display">{t('dashboard.sidebar.settings')}</h2>
        </div>
        
        {success && (
          <div className="flex items-center gap-2 bg-green-50 text-green-600 px-4 py-2 rounded-xl border border-green-100 shadow-sm animate-scale-up">
             <CheckCircle2 size={18} />
             <span className="font-black text-[10px] uppercase tracking-widest">{isAr ? 'تم الحفظ' : 'Saved'}</span>
          </div>
        )}
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Content Area - Compact Padding and Spacing */}
        <div className="flex-1 bg-white rounded-[2.5rem] border border-slate-100 shadow-xl overflow-hidden relative">
          {(loading || uploading) && (
            <div className="absolute inset-0 bg-white/60 backdrop-blur-sm z-50 flex items-center justify-center">
               <Loader2 className="w-8 h-8 text-primary animate-spin" />
            </div>
          )}

          <div className="p-6 md:p-10">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Profile Top Section - Tighter */}
              <div className="flex flex-col sm:flex-row items-center gap-8 pb-8 border-b border-slate-50">
                <div className="relative">
                  <img 
                    src={previews.profileImage || user?.profileImage || `https://ui-avatars.com/api/?name=${user?.name}&background=random`} 
                    alt="Profile" 
                    className="w-32 h-32 rounded-[2rem] object-cover ring-4 ring-slate-50 shadow-lg" 
                  />
                  <label className={`absolute -bottom-2 ${isAr ? '-left-2' : '-right-2'} p-3 bg-primary text-white rounded-xl shadow-lg hover:rotate-12 transition-all border-2 border-white cursor-pointer`}>
                    <Camera size={16} />
                    <input type="file" className="hidden" onChange={handleFileUpload} accept="image/*" />
                  </label>
                </div>
                <div className={isAr ? 'text-right' : 'text-left'}>
                  <h3 className="text-2xl font-black text-slate-900 font-display">{user?.name}</h3>
                  <p className="text-slate-400 font-bold text-xs mt-1">
                    {isAr ? 'عضو منذ' : 'Member since'} {user?.createdAt ? new Date(user.createdAt).toLocaleDateString(isAr ? 'ar-EG' : 'en-US', { month: 'long', year: 'numeric' }) : '...'}
                  </p>
                  <div className={`flex gap-2 mt-3`}>
                    <span className="px-3 py-1.5 bg-green-50 text-green-600 text-[9px] font-black rounded-lg border border-green-100 uppercase tracking-widest">
                      {isAr ? 'موثق' : 'Verified'}
                    </span>
                    <span className="px-3 py-1.5 bg-primary/10 text-primary text-[9px] font-black rounded-lg border border-primary/20 uppercase tracking-widest">
                      {isAr ? (user?.role === 'patient' ? 'مريض' : 'طبيب') : user?.role}
                    </span>
                  </div>
                </div>
              </div>

              {/* Form Grid - Tighter gaps */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <SettingsInput label={t('auth.fullname')} name="name" value={formData.name} onChange={handleChange} icon={<User size={16} />} isAr={isAr} />
                <SettingsInput label={t('auth.email')} name="email" value={formData.email} onChange={handleChange} icon={<Mail size={16} />} isAr={isAr} />
                <SettingsInput label={t('auth.complete.phone')} name="phone" value={formData.phone} onChange={handleChange} icon={<Phone size={16} />} isAr={isAr} />
                <SettingsInput label={t('auth.complete.gov')} name="governorate" value={formData.governorate} onChange={handleChange} icon={<MapPin size={16} />} isAr={isAr} />
                
                {user?.role === 'patient' && (
                  <SettingsSelect 
                    label={t('auth.complete.condition')} 
                    name="condition" 
                    value={formData.condition} 
                    onChange={handleChange} 
                    icon={<Activity size={16} />} 
                    isAr={isAr}
                    options={specialties}
                  />
                )}
                {user?.role === 'doctor' && (
                  <SettingsSelect 
                    label={t('auth.complete.specialty')} 
                    name="specialty" 
                    value={formData.specialty} 
                    onChange={handleChange} 
                    icon={<Lock size={16} />} 
                    isAr={isAr}
                    options={specialties}
                  />
                )}
              </div>

              {/* Action Buttons - Compact */}
              <div className="flex justify-end gap-3 pt-6 border-t border-slate-50">
                <button type="submit" disabled={uploading || loading} className="px-10 py-4 bg-slate-900 text-white font-black rounded-2xl shadow-lg hover:bg-primary transition-all flex items-center gap-3 text-[10px] uppercase tracking-[0.2em]">
                  <Save size={18} /> {t('dashboard.settings.profile.save')}
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Sidebar Mini - Optional Help */}
        <aside className="w-full lg:w-72 space-y-4">
           <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-lg text-center">
              <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center mx-auto mb-4">
                 <HelpCircle size={24} />
              </div>
              <h4 className="font-black text-slate-900 text-sm mb-2">{isAr ? 'تحتاج مساعدة؟' : 'Need Help?'}</h4>
              <p className="text-slate-400 text-[10px] font-bold leading-relaxed mb-4">
                {isAr ? 'فريق الدعم متاح دائماً لمساعدتك في إعداد حسابك.' : 'Our support team is always available to help you set up your account.'}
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

const SettingsInput = ({ label, name, value, onChange, icon, type = "text", isAr }) => (
  <div className={isAr ? 'text-right' : 'text-left'}>
    <label className="block text-[10px] font-black text-slate-400 mb-2 uppercase tracking-widest">{label}</label>
    <div className="relative group">
      <div className={`absolute ${isAr ? 'right-4' : 'left-4'} top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-primary transition-all duration-300`}>
        {icon}
      </div>
      <input 
        type={type} 
        name={name}
        value={value}
        onChange={onChange}
        className={`w-full bg-slate-50 border border-slate-100 rounded-xl py-3.5 px-6 ${isAr ? 'pr-12' : 'pl-12'} font-bold text-slate-700 focus:ring-4 focus:ring-primary/5 outline-none transition-all text-sm`}
      />
    </div>
  </div>
);

const SettingsSelect = ({ label, name, value, onChange, icon, isAr, options }) => (
  <div className={isAr ? 'text-right' : 'text-left'}>
    <label className="block text-[10px] font-black text-slate-400 mb-2 uppercase tracking-widest">{label}</label>
    <div className="relative group">
      <div className={`absolute ${isAr ? 'right-4' : 'left-4'} top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-primary transition-all duration-300 z-10`}>
        {icon}
      </div>
      <select 
        name={name}
        value={value}
        onChange={onChange}
        className={`w-full bg-slate-50 border border-slate-100 rounded-xl py-3.5 px-6 ${isAr ? 'pr-12 pl-10' : 'pl-12 pr-10'} font-bold text-slate-700 focus:ring-4 focus:ring-primary/5 outline-none appearance-none cursor-pointer text-sm`}
      >
        <option value="">{isAr ? 'اختر...' : 'Select...'}</option>
        {Object.entries(options).map(([key, val]) => (
          <option key={key} value={key}>{typeof val === 'string' ? val : ''}</option>
        ))}
      </select>
      <div className={`absolute inset-y-0 ${isAr ? 'left-4' : 'right-4'} flex items-center pointer-events-none text-slate-300 z-10`}>
         <ChevronDown size={16} />
      </div>
    </div>
  </div>
);

const Activity = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
  </svg>
);

export default SettingsPage;
