import { useState, useEffect } from 'react';
import { Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { useAppDispatch, useAuth } from '../../hooks/useAppStore';
import { updateProfile } from '../../store/slices/authSlice';

export const DAYS = [
  'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'
];

export function useSchedule() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { user } = useAuth();

  const [availability, setAvailability] = useState(
    DAYS.map((day) => ({ day, enabled: true, start: '09:00', end: '17:00' }))
  );
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (user?.schedule && user.schedule.length > 0) {
      setAvailability(user.schedule);
    }
  }, [user]);

  const toggleDay = (index: number) => {
    const newAv = [...availability];
    newAv[index] = { ...newAv[index], enabled: !newAv[index].enabled };
    setAvailability(newAv);
  };

  const updateTime = (index: number, field: 'start' | 'end', value: string) => {
    const newAv = [...availability];
    newAv[index] = { ...newAv[index], [field]: value };
    setAvailability(newAv);
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const result = await dispatch(updateProfile({ schedule: availability }));
      if (updateProfile.fulfilled.match(result)) {
        Alert.alert('Success', 'Schedule updated successfully');
      } else {
        Alert.alert('Error', 'Failed to update schedule');
      }
    } catch {
      Alert.alert('Error', 'Something went wrong');
    } finally {
      setIsSaving(false);
    }
  };

  return {
    router,
    availability,
    isSaving,
    toggleDay,
    updateTime,
    handleSave,
  };
}
