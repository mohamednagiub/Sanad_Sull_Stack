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
      const url = category ? `/posts?category=${category}` : '/posts';
      const response = await apiClient.get(url);
      return response.data;
    } catch (err: any) {
      return rejectWithValue(err);
    }
  }
);

export const createPost = createAsyncThunk(
  'posts/createPost',
  async (postData: { title?: string; content: string; category?: string; tag?: string; image?: string | null }, { rejectWithValue }) => {
    try {
      const response = await apiClient.post('/posts', postData);
      return response.data;
    } catch (err: any) {
      return rejectWithValue(err);
    }
  }
);

export const likePost = createAsyncThunk(
  'posts/likePost',
  async (id: string, { rejectWithValue }) => {
    try {
      const response = await apiClient.put(`/posts/${id}/like`, {});
      return response.data;
    } catch (err: any) {
      return rejectWithValue(err);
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
