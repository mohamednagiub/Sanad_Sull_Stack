import { useEffect, useState, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { useAppDispatch, useAppSelector } from '../../hooks/useAppStore';
import { fetchBookings, updateBookingStatus } from '../../store/slices/bookingSlice';
import { selectAuth, selectBookingsState } from '../../store/selectors';

const DAYS_AR = ['أحد', 'إثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت'];
const DAYS_EN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function getWeekDays() {
  const days = [];
  const today = new Date();
  const dayOfWeek = today.getDay();
  for (let i = 0; i < 7; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() - dayOfWeek + i);
    days.push(new Date(d));
  }
  return days;
}

export function useAppointments() {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === 'ar';
  const DAYS = isAr ? DAYS_AR : DAYS_EN;

  const dispatch = useAppDispatch();
  const { user } = useAppSelector(selectAuth);
  const { items: bookings, loading } = useAppSelector(selectBookingsState);

  const [selectedDate, setSelectedDate] = useState(new Date());
  const [searchTerm, setSearchTerm] = useState('');
  const weekDays = useMemo(() => getWeekDays(), []);

  useEffect(() => {
    if (user) {
      dispatch(fetchBookings({ userId: user.id || user._id || '', role: user.role }));
    }
  }, [user, dispatch]);

  const handleStatusUpdate = (id: string, status: string) => {
    dispatch(updateBookingStatus({ id, status }));
  };

  const pendingRequests = useMemo(() => {
    return bookings.filter((b) => b.status === 'pending');
  }, [bookings]);

  const dayBookings = useMemo(() => {
    return bookings.filter((b) => {
      const bDate = new Date(b.date);
      return bDate.toDateString() === selectedDate.toDateString() && b.status !== 'pending';
    });
  }, [bookings, selectedDate]);

  const filteredBookings = useMemo(() => {
    return dayBookings.filter((b) =>
      (b.patientName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        b.doctorName?.toLowerCase().includes(searchTerm.toLowerCase()))
    );
  }, [dayBookings, searchTerm]);

  const locale = isAr ? 'ar-EG' : 'en-US';

  return {
    t,
    isAr,
    DAYS,
    user,
    loading,
    selectedDate,
    setSelectedDate,
    searchTerm,
    setSearchTerm,
    weekDays,
    pendingRequests,
    filteredBookings,
    dayBookings,
    handleStatusUpdate,
    locale,
  };
}
export type UseAppointmentsReturn = ReturnType<typeof useAppointments>;
