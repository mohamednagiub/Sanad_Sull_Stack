import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useRouter } from 'expo-router';
import { useAppDispatch, useAppSelector } from '../../hooks/useAppStore';
import { fetchBookings, fetchDoctors } from '../../store/slices/bookingSlice';

export function useHome() {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { user } = useAppSelector((state) => state.auth);
  const { items: bookings = [], doctors = [], loading } = useAppSelector((state) => state.bookings);
  const [selectedBooking, setSelectedBooking] = useState<any>(null);
  const [modalVisible, setModalVisible] = useState(false);

  useEffect(() => {
    if (user) {
      const id = user.id || user._id;
      if (id) {
        dispatch(fetchBookings({ userId: id, role: user.role }));
      }
      if (user.role === 'patient') {
        dispatch(fetchDoctors());
      }
    }
  }, [user, dispatch]);

  const handleBookingPress = (booking: any) => {
    if (user?.role === 'doctor' && booking.status === 'pending') {
      setSelectedBooking(booking);
      setModalVisible(true);
    }
  };

  return {
    t,
    router,
    user,
    bookings,
    doctors,
    loading,
    selectedBooking,
    setSelectedBooking,
    modalVisible,
    setModalVisible,
    handleBookingPress,
  };
}
