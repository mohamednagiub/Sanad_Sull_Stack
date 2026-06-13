import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import doctorsReducer from './slices/doctorsSlice';
import storeReducer from './slices/storeSlice';
import bookingReducer from './slices/bookingSlice';
import adminReducer from './slices/adminSlice';
import postsReducer from './slices/postsSlice';
import sensorReducer from './slices/sensorSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    doctors: doctorsReducer,
    store: storeReducer,
    bookings: bookingReducer,
    admin: adminReducer,
    posts: postsReducer,
    sensor: sensorReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export type AppStore = typeof store;
