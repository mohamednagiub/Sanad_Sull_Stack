import { useState, useEffect, ChangeEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAppDispatch, useAuth } from './useAppStore';
import { updateProfile, getMe } from '../store/slices/authSlice';
import apiClient from '../services/apiClient';
import { API_BASE_URL } from '../config';

const API_SERVER_URL = API_BASE_URL.replace('/api', '');

export function useCompleteProfile() {
  const { t, i18n } = useTranslation();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { user, loading, error: authError } = useAuth();
  const isAr = i18n.language === 'ar';

  const specialties = t('booking.specialties', { returnObjects: true }) as Record<string, string>;
  const provinces = t('booking.provinces', { returnObjects: true }) as Record<string, { name: string; cities: Record<string, string> }>;

  const [selectedGov, setSelectedGov] = useState('');
  const [previews, setPreviews] = useState({
    profileImage: '',
    idCardImage: '',
  });

  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    dispatch(getMe());
  }, [dispatch]);

  useEffect(() => {
    if (user) {
      setSelectedGov(user.governorate || '');
      setPreviews({
        profileImage: user.profileImage || '',
        idCardImage: (user as any).idCardImage || '',
      });
    }
  }, [user]);

  useEffect(() => {
    if (!user && !loading) {
      navigate('/login');
    }
  }, [user, navigate, loading]);

  const handleFileUpload = async (
    e: ChangeEvent<HTMLInputElement>,
    type: 'profileImage' | 'idCardImage',
    setFieldValue: (field: string, value: any) => void
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Preview
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreviews((prev) => ({ ...prev, [type]: reader.result as string }));
    };
    reader.readAsDataURL(file);

    // Upload
    const uploadData = new FormData();
    uploadData.append('image', file);

    try {
      setUploading(true);
      const { data } = await apiClient.post('/upload', uploadData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      const imageUrl = `${API_SERVER_URL}${data.image}`;
      setFieldValue(type, imageUrl);
      setUploading(false);
    } catch (err) {
      setError(isAr ? 'فشل رفع الصورة' : 'Image upload failed');
      setUploading(false);
    }
  };

  const handleSubmit = async (values: any) => {
    setError('');
    const result = await dispatch(updateProfile(values));
    if (!updateProfile.rejected.match(result)) {
      navigate('/dashboard');
    }
  };

  const initialValues = {
    phone: user?.phone || '',
    governorate: user?.governorate || '',
    city: user?.city || '',
    address: user?.address || '',
    condition: user?.condition || '',
    conditionDetails: user?.conditionDetails || '',
    specialty: user?.specialty || '',
    nationalId: (user as any)?.nationalId || '',
    profileImage: user?.profileImage || '',
    idCardImage: (user as any)?.idCardImage || '',
  };

  const currentGov = provinces[selectedGov];
  const availableCities = currentGov?.cities || {};

  return {
    user,
    loading,
    authError,
    initialValues,
    previews,
    uploading,
    error,
    handleFileUpload,
    handleSubmit,
    specialties,
    provinces,
    isAr,
    t,
    availableCities,
    onGovChange: setSelectedGov,
  };
}
export type UseCompleteProfileReturn = ReturnType<typeof useCompleteProfile>;
