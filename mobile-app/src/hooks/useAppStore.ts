import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from '../store';

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
export const useAuth = () => {
  const authState = useAppSelector((state) => state.auth);
  return authState;
};
export const useBookings = () => {
  const bookingsState = useAppSelector((state) => state.bookings);
  return bookingsState;
};
export const usePosts = () => {
  const postsState = useAppSelector((state) => state.posts);
  return postsState;
};
export const useSensor = () => {
  const sensorState = useAppSelector((state) => state.sensor);
  return sensorState;
};
export const useProducts = () => {
  const productsState = useAppSelector((state) => state.products);
  return productsState;
};
export const useAdmin = () => {
  const adminState = useAppSelector((state) => state.admin);
  return adminState;
};
