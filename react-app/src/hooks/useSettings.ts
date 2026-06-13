import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FormikHelpers } from 'formik';
import { useAppDispatch, useAppSelector } from './useAppStore';
import { updateProfile, getMe } from '../store/slices/authSlice';
import apiClient from '../services/apiClient';
import { API_BASE_URL } from '../config';
import { SettingsFormValues } from '../validation/settingsSchema';

const API_SERVER_URL = API_BASE_URL.replace('/api', '');

export const useSettings = () => {
  const { t, i18n } = useTranslation();
  const dispatch = useAppDispatch();
  const { user, loading } = useAppSelector((state) => state.auth);
  const isAr = i18n.language === 'ar';

  const [imagePreview, setImagePreview] = useState('');
  const [uploading, setUploading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    dispatch(getMe());
  }, [dispatch]);

  useEffect(() => {
    if (user) {
      setImagePreview(user.profileImage || '');
    }
  }, [user]);

  const initialValues: SettingsFormValues = {
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    governorate: user?.governorate || '',
    city: user?.city || '',
    address: user?.address || '',
    condition: user?.condition || '',
    specialty: user?.specialty || '',
    bio: '',
    profileImage: user?.profileImage || '',
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Local preview
    const reader = new FileReader();
    reader.onloadend = () => setImagePreview(reader.result as string);
    reader.readAsDataURL(file);

    const uploadData = new FormData();
    uploadData.append('image', file);

    try {
      setUploading(true);
      const { data } = await apiClient.post<{ image: string }>('/upload', uploadData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      const imageUrl = `${API_SERVER_URL}${data.image}`;
      // The uploaded URL is stored locally; Formik will pick it up via setFieldValue if needed.
      setImagePreview(imageUrl);
    } catch {
      setError(isAr ? 'فشل رفع الصورة' : 'Image upload failed');
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (
    values: SettingsFormValues,
    { setSubmitting }: FormikHelpers<SettingsFormValues>
  ) => {
    setSuccess(false);
    setError('');
    // Merge in the uploaded profile image URL
    const payload = { ...values, profileImage: imagePreview || values.profileImage };
    const result = await dispatch(updateProfile(payload));
    if (updateProfile.fulfilled.match(result)) {
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    }
    setSubmitting(false);
  };

  // Specialties from translations
  const specialties = (t('booking.specialties', { returnObjects: true }) as Record<string, string>) || {};

  return {
    user,
    loading,
    isAr,
    initialValues,
    imagePreview,
    uploading,
    success,
    error,
    specialties,
    handleFileUpload,
    handleSubmit,
  };
};
