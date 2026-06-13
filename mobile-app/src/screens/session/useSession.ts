import { useState } from 'react';
import { useRouter, useLocalSearchParams } from 'expo-router';

export function useSession() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const [muted, setMuted] = useState(false);
  const [videoOff, setVideoOff] = useState(false);

  return {
    router,
    id: id || '',
    muted,
    setMuted,
    videoOff,
    setVideoOff,
  };
}
