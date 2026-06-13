import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useAppDispatch, useAppSelector } from './useAppStore';
import { fetchBookings, updateBookingStatus } from '../store/slices/bookingSlice';
import type { Booking } from '../types';

export const useDashboardOverview = () => {
  const { i18n } = useTranslation();
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);
  const { items: bookings, loading } = useAppSelector((state) => state.bookings);
  const isAr = i18n.language === 'ar';

  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    if (user) {
      dispatch(fetchBookings({ userId: user.id || user._id || '', role: user.role }));
    }
  }, [user, dispatch]);

  const handleBookingClick = (booking: Booking) => {
    if (user?.role === 'doctor' && booking.status === 'pending') {
      setSelectedBooking(booking);
      setIsModalOpen(true);
    }
  };

  const handleStatusUpdate = (status: 'confirmed' | 'cancelled') => {
    if (selectedBooking) {
      dispatch(updateBookingStatus({ id: selectedBooking.id || selectedBooking._id!, status }));
      setIsModalOpen(false);
      setSelectedBooking(null);
    }
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedBooking(null);
  };

  return {
    user,
    bookings,
    loading,
    isAr,
    selectedBooking,
    isModalOpen,
    handleBookingClick,
    handleStatusUpdate,
    closeModal,
  };
};
