import { useState } from 'react';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { useAppDispatch, useAppSelector } from '../../hooks/useAppStore';
import { updateProfile } from '../../store/slices/authSlice';
import { selectAuth } from '../../store/selectors';

interface CompleteProfileFormData {
  phone: string;
  governorate: string;
  city: string;
  address: string;
  condition: string;
  specialty: string;
  nationalId: string;
}

export function useCompleteProfile() {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { user, loading } = useAppSelector(selectAuth);

  const [formData, setFormData] = useState<CompleteProfileFormData>({
    phone: user?.phone || '',
    governorate: user?.governorate || '',
    city: user?.city || '',
    address: user?.address || '',
    condition: user?.condition || '',
    specialty: user?.specialty || user?.specialization || '',
    nationalId: user?.nationalId || '',
  });

  const [error, setError] = useState('');

  const handleChange = (name: keyof CompleteProfileFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async () => {
    setError('');
    if (!formData.phone || !formData.governorate) {
      setError('Please fill at least phone and governorate');
      return;
    }
    const result = await dispatch(updateProfile(formData));
    if (result.meta.requestStatus === 'fulfilled') {
      router.replace('/(tabs)');
    } else {
      setError((result as any)?.error?.message || 'Update failed');
    }
  };

  return {
    t,
    user,
    loading,
    formData,
    error,
    handleChange,
    handleSubmit,
  };
}

export type UseCompleteProfileReturn = ReturnType<typeof useCompleteProfile>;
