import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useRouter } from 'expo-router';
import { useAppDispatch, useAuth } from '../../hooks/useAppStore';
import { getMe, updateProfile } from '../../store/slices/authSlice';

export function useSettings() {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === 'ar';
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { user, loading } = useAuth();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    governorate: '',
    city: '',
    condition: '',
    specialty: '',
    bio: '',
  });

  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const toggleLanguage = () => {
    const nextLang = isAr ? 'en' : 'ar';
    i18n.changeLanguage(nextLang);
  };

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
        condition: user.condition || '',
        specialty: user.specialty || '',
        bio: user.bio || '',
      });
    }
  }, [user]);

  const handleChange = (key: string, value: string) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = async () => {
    setError('');
    setSuccess(false);
    const result = await dispatch(updateProfile(formData));
    if (updateProfile.fulfilled.match(result)) {
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } else {
      setError('Failed to save changes. Please try again.');
    }
  };

  return {
    t,
    isAr,
    router,
    user,
    loading,
    formData,
    success,
    error,
    handleChange,
    handleSave,
    toggleLanguage,
  };
}
