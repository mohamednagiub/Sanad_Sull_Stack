import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useAppDispatch, useAppSelector } from './useAppStore';
import { fetchBookings, updateBookingStatus } from '../store/slices/bookingSlice';

export const useAppointments = () => {
  const { i18n } = useTranslation();
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);
  const { items: bookings, loading } = useAppSelector((state) => state.bookings);
  const isAr = i18n.language === 'ar';

  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    if (user) {
      dispatch(fetchBookings({ userId: user.id || user._id || '', role: user.role }));
    }
  }, [user, dispatch]);

  const handleStatusUpdate = (id: string, status: 'confirmed' | 'cancelled') => {
    dispatch(updateBookingStatus({ id, status }));
  };

  const weekDays = useMemo(() => {
    const days: Date[] = [];
    const today = new Date();
    const first = today.getDate() - today.getDay();
    for (let i = 0; i < 7; i++) {
      const d = new Date(today);
      d.setDate(first + i);
      days.push(d);
    }
    return days;
  }, []);

  const dayBookings = useMemo(() => {
    return bookings.filter((b) => {
      const bDate = new Date(b.date);
      return bDate.toDateString() === selectedDate.toDateString() && b.status !== 'pending';
    });
  }, [bookings, selectedDate]);

  const pendingRequests = useMemo(() => {
    return bookings.filter((b) => b.status === 'pending');
  }, [bookings]);

  const filteredDayBookings = useMemo(() => {
    return dayBookings.filter(
      (b) =>
        b.patientName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        b.doctorName?.toLowerCase().includes(searchTerm.toLowerCase()),
    );
  }, [dayBookings, searchTerm]);

  return {
    user,
    bookings,
    loading,
    isAr,
    selectedDate,
    setSelectedDate,
    searchTerm,
    setSearchTerm,
    weekDays,
    dayBookings,
    pendingRequests,
    filteredDayBookings,
    handleStatusUpdate,
  };
};
