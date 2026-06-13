import { createSelector } from '@reduxjs/toolkit';
import { RootState } from '../index';

export const selectAuth = (state: RootState) => state.auth;
export const selectUser = createSelector([selectAuth], (auth) => auth.user);
export const selectAuthLoading = createSelector([selectAuth], (auth) => auth.loading);
export const selectAuthError = createSelector([selectAuth], (auth) => auth.error);

export const selectBookingsState = (state: RootState) => state.bookings;
export const selectBookingsItems = createSelector([selectBookingsState], (bookings) => bookings.items);
export const selectBookingsLoading = createSelector([selectBookingsState], (bookings) => bookings.loading);
export const selectBookingsDoctors = createSelector([selectBookingsState], (bookings) => bookings.doctors);

export const selectPostsState = (state: RootState) => state.posts;
export const selectPostsList = createSelector([selectPostsState], (posts) => posts.list);
export const selectPostsLoading = createSelector([selectPostsState], (posts) => posts.loading);

export const selectAdminState = (state: RootState) => state.admin;
export const selectAdminUsers = createSelector([selectAdminState], (admin) => admin.users);
export const selectAdminProducts = createSelector([selectAdminState], (admin) => admin.products);

export const selectProductsState = (state: RootState) => state.products;
export const selectProductsItems = createSelector([selectProductsState], (products) => products.items);

export const selectSensorState = (state: RootState) => state.sensor;
export const selectSensorHistory = createSelector([selectSensorState], (sensor) => sensor.history);
export const selectSensorLoading = createSelector([selectSensorState], (sensor) => sensor.loading);
export const selectSensorSaving = createSelector([selectSensorState], (sensor) => sensor.saving);
export const selectSensorSaveSuccess = createSelector([selectSensorState], (sensor) => sensor.saveSuccess);
