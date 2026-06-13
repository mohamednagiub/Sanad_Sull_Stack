import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import postsReducer from './slices/postsSlice';
import bookingsReducer from './slices/bookingSlice';
import adminReducer from './slices/adminSlice';
import productsReducer from './slices/productSlice';
import sensorReducer from './slices/sensorSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    posts: postsReducer,
    bookings: bookingsReducer,
    admin: adminReducer,
    products: productsReducer,
    sensor: sensorReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export type AppStore = typeof store;
export type GetState = typeof store.getState;
export type Dispatch = typeof store.dispatch;
