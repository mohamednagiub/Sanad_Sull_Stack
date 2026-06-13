import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import apiClient from '../../services/apiClient';
import { SensorReading } from '../../types';

interface SensorState {
  history: SensorReading[];
  loading: boolean;
  saving: boolean;
  error: string | null;
  saveSuccess: boolean;
}

const initialState: SensorState = {
  history: [],
  loading: false,
  saving: false,
  error: null,
  saveSuccess: false,
};

export const fetchSensorReadings = createAsyncThunk(
  'sensor/fetchSensorReadings',
  async (_, { rejectWithValue }) => {
    try {
      const response = await apiClient.get('/api/sensor/readings');
      return response.data;
    } catch (err: any) {
      return rejectWithValue(
        err.response?.data || { message: 'Failed to fetch sensor readings' }
      );
    }
  }
);

export const saveSensorReading = createAsyncThunk(
  'sensor/saveSensorReading',
  async (readingData: Partial<SensorReading>, { rejectWithValue }) => {
    try {
      const response = await apiClient.post('/api/sensor/readings', readingData);
      return response.data;
    } catch (err: any) {
      return rejectWithValue(
        err.response?.data || { message: 'Failed to save sensor reading' }
      );
    }
  }
);

const sensorSlice = createSlice({
  name: 'sensor',
  initialState,
  reducers: {
    resetSaveSuccess: (state) => {
      state.saveSuccess = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSensorReadings.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSensorReadings.fulfilled, (state, action: PayloadAction<SensorReading[]>) => {
        state.loading = false;
        state.history = action.payload;
      })
      .addCase(fetchSensorReadings.rejected, (state, action: any) => {
        state.loading = false;
        state.error = action.payload?.message || 'Failed to fetch sensor readings';
      })
      .addCase(saveSensorReading.pending, (state) => {
        state.saving = true;
        state.saveSuccess = false;
        state.error = null;
      })
      .addCase(saveSensorReading.fulfilled, (state, action: PayloadAction<SensorReading>) => {
        state.saving = false;
        state.saveSuccess = true;
        state.history.unshift(action.payload);
      })
      .addCase(saveSensorReading.rejected, (state, action: any) => {
        state.saving = false;
        state.saveSuccess = false;
        state.error = action.payload?.message || 'Failed to save sensor reading';
      });
  },
});

export const { resetSaveSuccess } = sensorSlice.actions;
export default sensorSlice.reducer;
