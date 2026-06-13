import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useRouter } from 'expo-router';
import { useAppDispatch, useAppSelector } from '../../hooks/useAppStore';
import { fetchMyPatients } from '../../store/slices/bookingSlice';
import { PatientType } from '../../types';

export function usePatients() {
  const { t } = useTranslation();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { patients, loading } = useAppSelector((state) => state.bookings);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    dispatch(fetchMyPatients());
  }, [dispatch]);

  const filteredPatients = (patients || []).filter((p: PatientType) =>
    p.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.phone?.includes(searchTerm)
  );

  return {
    t,
    router,
    loading,
    searchTerm,
    setSearchTerm,
    filteredPatients,
  };
}
