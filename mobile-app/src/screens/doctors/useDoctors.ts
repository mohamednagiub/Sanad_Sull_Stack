import { useState, useEffect, useMemo } from 'react';
import { Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { useAppDispatch, useAppSelector } from '../../hooks/useAppStore';
import { fetchDoctors, createBooking } from '../../store/slices/bookingSlice';
import { selectBookingsState } from '../../store/selectors';
import { Doctor } from '../../types';

export function useDoctors() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { doctors, loading } = useAppSelector(selectBookingsState);
  const { user } = useAppSelector((state) => state.auth);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [bookingModal, setBookingModal] = useState(false);
  
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [availableSlots, setAvailableSlots] = useState<string[]>([]);
  const [sessionType, setSessionType] = useState<'clinic' | 'online'>('clinic');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    dispatch(fetchDoctors());
  }, [dispatch]);

  const filteredDoctors = useMemo(() => {
    return doctors.filter((d) =>
      d.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      d.specialization?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      d.specialty?.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [doctors, searchTerm]);

  // Generate next 14 days
  const dates = useMemo(() => {
    const days: Date[] = [];
    const today = new Date();
    for (let i = 0; i < 14; i++) {
      const date = new Date();
      date.setDate(today.getDate() + i);
      days.push(date);
    }
    return days;
  }, []);

  // Generate slots for selected date based on doctor's schedule
  useEffect(() => {
    if (selectedDate && selectedDoctor) {
      const dayIndex = selectedDate.getDay();
      const daysEn = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
      const daysAr = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
      
      const defaultSchedule = [
        { day: 'Sunday', enabled: true, start: '09:00', end: '17:00' },
        { day: 'Monday', enabled: true, start: '09:00', end: '17:00' },
        { day: 'Tuesday', enabled: true, start: '09:00', end: '17:00' },
        { day: 'Wednesday', enabled: true, start: '09:00', end: '17:00' },
        { day: 'Thursday', enabled: true, start: '09:00', end: '17:00' },
        { day: 'Friday', enabled: true, start: '09:00', end: '17:00' },
        { day: 'Saturday', enabled: true, start: '09:00', end: '17:00' },
      ];

      const activeSchedule = (selectedDoctor.schedule && selectedDoctor.schedule.length > 0) ? selectedDoctor.schedule : defaultSchedule;
      const daySchedule = activeSchedule.find(s => 
        s.day === daysEn[dayIndex] || s.day === daysAr[dayIndex]
      );
      
      if (daySchedule && daySchedule.enabled) {
        const slots: string[] = [];
        const start = parseInt(daySchedule.start.split(':')[0]) || 9;
        const end = parseInt(daySchedule.end.split(':')[0]) || 17;
        
        for (let hour = start; hour < end; hour++) {
          slots.push(`${hour}:00`);
          slots.push(`${hour}:30`);
        }
        setAvailableSlots(slots);
      } else {
        setAvailableSlots([]);
      }
      setSelectedTime(null);
    }
  }, [selectedDate, selectedDoctor]);

  const handleBook = async () => {
    if (!selectedDate || !selectedTime || !selectedDoctor) return;
    if (!user) {
      Alert.alert('Authentication Required', 'Please log in to book an appointment.');
      router.push('/login');
      return;
    }
    
    setIsSubmitting(true);
    try {
      await dispatch(
        createBooking({
          doctorId: selectedDoctor.userId || selectedDoctor._id || selectedDoctor.id || '',
          doctorName: selectedDoctor.name,
          patientId: user.id || user._id || '',
          patientName: user.name,
          patientPhone: user.phone || '',
          time: selectedTime,
          date: selectedDate.toISOString().split('T')[0],
          sessionType: sessionType,
        })
      ).unwrap();
      setBookingModal(false);
      setSelectedDate(null);
      setSelectedTime(null);
      router.push('/(tabs)/appointments');
    } catch (err: any) {
      Alert.alert('Booking Failed', err.message || 'Something went wrong');
    } finally {
      setIsSubmitting(false);
    }
  };

  const openBookingModal = (doctor: Doctor) => {
    setSelectedDoctor(doctor);
    setBookingModal(true);
    setSelectedDate(null);
    setSelectedTime(null);
    setAvailableSlots([]);
    setSessionType('clinic');
  };

  const closeBookingModal = () => {
    setBookingModal(false);
    setSelectedDoctor(null);
    setSelectedDate(null);
    setSelectedTime(null);
    setAvailableSlots([]);
    setSessionType('clinic');
  };

  return {
    doctors,
    loading,
    searchTerm,
    setSearchTerm,
    filteredDoctors,
    selectedDoctor,
    bookingModal,
    selectedDate,
    setSelectedDate,
    selectedTime,
    setSelectedTime,
    availableSlots,
    dates,
    sessionType,
    setSessionType,
    isSubmitting,
    handleBook,
    openBookingModal,
    closeBookingModal,
    router,
    user,
  };
}
