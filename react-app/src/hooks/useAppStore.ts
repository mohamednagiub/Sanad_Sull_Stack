import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from '../store';

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

export const useAuth = () => {
  return useAppSelector((state) => state.auth);
};

export const useBookings = () => {
  return useAppSelector((state) => state.bookings);
};

export const useSensor = () => {
  return useAppSelector((state) => state.sensor);
};

export const usePosts = () => {
  return useAppSelector((state) => state.posts);
};

export const useAdmin = () => {
  return useAppSelector((state) => state.admin);
};

export const useDoctors = () => {
  return useAppSelector((state) => state.doctors);
};

export const useStore = () => {
  return useAppSelector((state) => state.store);
};
