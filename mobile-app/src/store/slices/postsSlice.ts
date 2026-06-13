import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import apiClient from '../../services/apiClient';
import { Post } from '../../types';

interface PostsState {
  list: Post[];
  loading: boolean;
  error: string | null;
}

const initialState: PostsState = {
  list: [],
  loading: false,
  error: null,
};

export const fetchPosts = createAsyncThunk(
  'posts/fetchPosts',
  async (category: string | undefined, { rejectWithValue }) => {
    try {
      const url = category ? `/api/posts?category=${category}` : '/api/posts';
      const response = await apiClient.get(url);
      return response.data;
    } catch (err: any) {
      return rejectWithValue(
        err.response?.data || { message: 'Failed to fetch posts' }
      );
    }
  }
);

export const createPost = createAsyncThunk(
  'posts/createPost',
  async (postData: Partial<Post>, { rejectWithValue }) => {
    try {
      const response = await apiClient.post('/api/posts', postData);
      return response.data;
    } catch (err: any) {
      return rejectWithValue(
        err.response?.data || { message: 'Failed to create post' }
      );
    }
  }
);

export const likePost = createAsyncThunk(
  'posts/likePost',
  async (id: string, { rejectWithValue }) => {
    try {
      const response = await apiClient.put(`/api/posts/${id}/like`, {});
      return response.data;
    } catch (err: any) {
      return rejectWithValue(
        err.response?.data || { message: 'Failed to like post' }
      );
    }
  }
);

const postsSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPosts.fulfilled, (state, action: PayloadAction<Post[]>) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchPosts.rejected, (state, action: any) => {
        state.loading = false;
        state.error = action.payload?.message || 'Failed to fetch posts';
      })
      .addCase(createPost.fulfilled, (state, action: PayloadAction<Post>) => {
        state.list.unshift(action.payload);
        state.loading = false;
      })
      .addCase(likePost.fulfilled, (state, action: PayloadAction<Post>) => {
        const index = state.list.findIndex((p) => p._id === action.payload._id);
        if (index !== -1) {
          state.list[index].likes = action.payload.likes;
        }
      });
  },
});

export default postsSlice.reducer;
