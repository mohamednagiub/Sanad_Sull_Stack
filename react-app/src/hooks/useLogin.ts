import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAppDispatch, useAuth } from './useAppStore';
import { login } from '../store/slices/authSlice';

export function useLogin() {
  const { t, i18n } = useTranslation();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { user, loading, error } = useAuth();
  const isAr = i18n.language === 'ar';

  useEffect(() => {
    if (user) {
      if (user.role === 'admin' || user.role === 'doctor' || user.role === 'patient') {
        navigate('/dashboard');
      } else {
        navigate('/');
      }
    }
  }, [user, navigate]);

  const handleSubmit = (values: any) => {
    dispatch(login(values));
  };

  return {
    loading,
    error,
    isAr,
    handleSubmit,
    t,
  };
}
export type UseLoginReturn = ReturnType<typeof useLogin>;
