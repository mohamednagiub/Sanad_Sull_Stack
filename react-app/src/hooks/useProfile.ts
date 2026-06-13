import { useEffect, useState, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { useAppDispatch, useAppSelector } from './useAppStore';
import { getMe } from '../store/slices/authSlice';
import {
  fetchSensorReadings,
  saveSensorReading,
  resetSaveSuccess,
} from '../store/slices/sensorSlice';
import apiClient from '../services/apiClient';
import type { ConnectionStatus, SensorLiveData } from '../types';

export const useProfile = () => {
  const { i18n } = useTranslation();
  const dispatch = useAppDispatch();
  const { user, loading } = useAppSelector((state) => state.auth);
  const {
    history,
    loading: historyLoading,
    saving: isSaving,
    saveSuccess,
    error: sensorError,
  } = useAppSelector((state) => state.sensor);

  const isAr = i18n.language === 'ar';

  // Sensor state
  const [sensorData, setSensorData] = useState<SensorLiveData>({ hr: 0, spo2: 0 });
  const [isConnected, setIsConnected] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState<ConnectionStatus>('disconnected');
  const [connectionErrorMsg, setConnectionErrorMsg] = useState('');
  const [consecutiveFailures, setConsecutiveFailures] = useState(0);
  const [espIp, setEspIp] = useState(() => localStorage.getItem('esp_ip') || 'sanad.local');
  const [saveStatus, setSaveStatus] = useState<'success' | 'error' | null>(null);
  const [isDiscovering, setIsDiscovering] = useState(false);

  // Initial data fetch
  useEffect(() => {
    dispatch(getMe());
  }, [dispatch]);

  useEffect(() => {
    dispatch(fetchSensorReadings());
  }, [dispatch]);

  // Save-status side-effects
  useEffect(() => {
    if (saveSuccess) {
      setSaveStatus('success');
      const timer = setTimeout(() => {
        setSaveStatus(null);
        dispatch(resetSaveSuccess());
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [saveSuccess, dispatch]);

  useEffect(() => {
    if (sensorError) {
      setSaveStatus('error');
      const timer = setTimeout(() => {
        setSaveStatus(null);
        dispatch(resetSaveSuccess());
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [sensorError, dispatch]);

  // ESP32 polling loop
  useEffect(() => {
    let intervalId: ReturnType<typeof setInterval> | undefined;

    if (isConnected) {
      intervalId = setInterval(async () => {
        try {
          const res = await apiClient.get<SensorLiveData>(`/sensor/live?ip=${espIp}`, {
            timeout: 6000,
          });
          if (res.data && res.data.hr !== undefined) {
            setSensorData(res.data);
            setConnectionStatus('connected');
            setConsecutiveFailures(0);
            setConnectionErrorMsg('');
          } else {
            throw new Error('Invalid sensor data format');
          }
        } catch (err: unknown) {
          const errMsg = err instanceof Error ? err.message : 'Connection error';
          console.warn(`[Sensor] Polling error: ${errMsg}`);

          setConsecutiveFailures((prev) => {
            const next = prev + 1;
            if (next >= 3) {
              setConnectionStatus('reconnecting');
              setConnectionErrorMsg(
                isAr
                  ? `فقد الاتصال بالجهاز. جاري محاولة إعادة الاتصال تلقائياً (${next})...`
                  : `Connection lost. Automatically attempting to reconnect (${next})...`,
              );
            } else if (connectionStatus === 'connecting') {
              setConnectionStatus('error');
              setConnectionErrorMsg(
                isAr
                  ? 'فشل الاتصال بالجهاز. يرجى التحقق من عنوان IP والجهاز.'
                  : 'Failed to connect. Please check the IP address and device status.',
              );
            }
            return next;
          });
        }
      }, 2000);
    }

    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [isConnected, espIp, connectionStatus, isAr]);

  // Handlers
  const discoverEsp32 = useCallback(async () => {
    setIsDiscovering(true);
    setConnectionErrorMsg('');
    try {
      const res = await apiClient.get<{ ip: string }>('/sensor/discover', { timeout: 15000 });
      if (res.data?.ip) {
        setEspIp(res.data.ip);
        localStorage.setItem('esp_ip', res.data.ip);
      }
    } catch {
      setConnectionErrorMsg(
        isAr
          ? 'فشل اكتشاف الجهاز تلقائياً. تأكد من تشغيل الجهاز والاتصال بنفس الشبكة.'
          : 'Auto-discovery failed. Verify the device is powered on and on the same WiFi.',
      );
    } finally {
      setIsDiscovering(false);
    }
  }, [isAr]);

  const handleConnectToggle = useCallback(() => {
    if (isConnected) {
      setIsConnected(false);
      setConnectionStatus('disconnected');
      setConnectionErrorMsg('');
      setConsecutiveFailures(0);
    } else {
      setIsConnected(true);
      setConnectionStatus('connecting');
      setConnectionErrorMsg('');
      setConsecutiveFailures(0);
    }
  }, [isConnected]);

  const handleIpChange = useCallback((val: string) => {
    setEspIp(val);
    localStorage.setItem('esp_ip', val);
  }, []);

  const saveReading = useCallback(() => {
    if (sensorData.hr === 0) return;
    dispatch(saveSensorReading({ hr: sensorData.hr, spo2: sensorData.spo2 }));
  }, [sensorData, dispatch]);

  return {
    user,
    loading,
    isAr,
    sensorData,
    isConnected,
    connectionStatus,
    connectionErrorMsg,
    espIp,
    saveStatus,
    isDiscovering,
    isSaving,
    history,
    historyLoading,
    discoverEsp32,
    handleConnectToggle,
    handleIpChange,
    saveReading,
  };
};
