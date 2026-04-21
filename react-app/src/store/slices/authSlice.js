import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api/auth';

export const login = createAsyncThunk('auth/login', async (credentials, { rejectWithValue }) => {
  try {
    const response = await axios.post(`${API_URL}/login`, credentials);
    const userData = { ...response.data, id: response.data._id };
    localStorage.setItem('token', response.data.token);
    localStorage.setItem('user', JSON.stringify(userData));
    return userData;
  } catch (err) {
    return rejectWithValue(err.response?.data || { message: 'Network or Server Error' });
  }
});

export const registerUser = createAsyncThunk('auth/register', async (userData, { rejectWithValue }) => {
  try {
    const response = await axios.post(`${API_URL}/register`, userData);
    const userProfile = { ...response.data, id: response.data._id };
    localStorage.setItem('token', response.data.token);
    localStorage.setItem('user', JSON.stringify(userProfile));
    return userProfile;
  } catch (err) {
    return rejectWithValue(err.response?.data || { message: 'Registration Failed' });
  }
});

export const getMe = createAsyncThunk('auth/getMe', async (_, { getState, rejectWithValue }) => {
  try {
    const { auth: { token } } = getState();
    const config = {
      headers: {
        Authorization: `Bearer ${token}`
      }
    };
    const response = await axios.get(`${API_URL}/me`, config);
    const userData = { ...response.data, id: response.data._id, token }; // Keep token
    localStorage.setItem('user', JSON.stringify(userData));
    return userData;
  } catch (err) {
    return rejectWithValue(err.response?.data || { message: 'Failed to fetch user' });
  }
});

export const updateProfile = createAsyncThunk('auth/updateProfile', async (profileData, { getState, rejectWithValue }) => {
  try {
    const { auth: { token } } = getState();
    const config = {
      headers: {
        Authorization: `Bearer ${token}`
      }
    };
    const response = await axios.put(`${API_URL}/profile`, profileData, config);
    const updatedUser = { ...response.data, id: response.data._id };
    localStorage.setItem('user', JSON.stringify(updatedUser));
    return updatedUser;
  } catch (err) {
    return rejectWithValue(err.response?.data || { message: 'Profile Update Failed' });
  }
});

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: JSON.parse(localStorage.getItem('user')) || null,
    token: localStorage.getItem('token') || null,
    loading: false,
    error: null,
  },
  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.token = action.payload.token;
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || 'Login failed';
      })
      .addCase(registerUser.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.token = action.payload.token;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || 'Registration failed';
      })
      .addCase(getMe.fulfilled, (state, action) => {
        state.user = action.payload;
      })
      .addCase(updateProfile.pending, (state) => { state.loading = true; })
      .addCase(updateProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(updateProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message;
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
