import { useLocalSearchParams, useRouter } from 'expo-router';
import { PatientType } from '../../types';

export function usePatientDetail() {
  const router = useRouter();
  const { id, data } = useLocalSearchParams();

  let patient: PatientType | null = null;
  if (data) {
    try {
      patient = JSON.parse(data as string) as PatientType;
    } catch (e) {
      console.error('Failed to parse patient data', e);
    }
  }

  return {
    router,
    id,
    patient,
  };
}
