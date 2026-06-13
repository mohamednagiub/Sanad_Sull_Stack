import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAppDispatch, useAppSelector } from '../../hooks/useAppStore';
import {
  fetchSensorReadings,
  saveSensorReading,
  resetSaveSuccess,
} from '../../store/slices/sensorSlice';

export function useMedical() {
  const dispatch = useAppDispatch();
  const { user, token } = useAppSelector((state) => state.auth);
  const {
    history = [],
    loading: historyLoading,
    saving: isSaving,
    saveSuccess,
    error: sensorError,
  } = useAppSelector((state) => state.sensor);

  const [sensorData, setSensorData] = useState({ hr: 0, spo2: 0 });
  const [isConnected, setIsConnected] = useState(false);
  const [espIp, setEspIp] = useState('sanad.local');
  const [saveStatus, setSaveStatus] = useState<string | null>(null);

  useEffect(() => {
    if (token) {
      dispatch(fetchSensorReadings());
    }
  }, [dispatch, token]);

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

  // Polling ESP32
  useEffect(() => {
    let intervalId: any;
    if (isConnected) {
      intervalId = setInterval(async () => {
        try {
          const res = await axios.get(`http://${espIp}/data`, { timeout: 1500 });
          if (res.data && res.data.hr !== undefined) {
            setSensorData(res.data);
          }
        } catch (err) {
          console.warn('ESP32 connection error', err);
        }
      }, 1000);
    }
    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [isConnected, espIp]);

  const saveReading = () => {
    if (!token || sensorData.hr === 0) return;
    dispatch(
      saveSensorReading({
        hr: sensorData.hr,
        spo2: sensorData.spo2,
      })
    );
  };

  return {
    user,
    token,
    history,
    historyLoading,
    isSaving,
    sensorData,
    isConnected,
    setIsConnected,
    espIp,
    setEspIp,
    saveStatus,
    saveReading,
  };
}
