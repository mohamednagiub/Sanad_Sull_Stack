import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAppDispatch, useAuth } from './useAppStore';
import { registerUser } from '../store/slices/authSlice';

export function useRegister() {
  const { t, i18n } = useTranslation();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { user, loading, error } = useAuth();
  const isAr = i18n.language === 'ar';

  useEffect(() => {
    if (user) {
      navigate('/complete-profile');
    }
  }, [user, navigate]);

  const handleSubmit = (values: any) => {
    dispatch(registerUser(values));
  };

  return {
    loading,
    error,
    isAr,
    handleSubmit,
    t,
  };
}
export type UseRegisterReturn = ReturnType<typeof useRegister>;
