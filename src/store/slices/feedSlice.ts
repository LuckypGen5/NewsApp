import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { fetchPosts } from '../../api/feedApi';
import { FeedState, Post } from '../../types';

const initialState: FeedState = {
  posts: [],
  status: 'idle',
  error: null,
  page: 1,
  hasMore: true,
};

// thunk for initial load + pagination
export const loadPosts = createAsyncThunk(
  'feed/loadPosts',
  async (page: number, { rejectWithValue }) => {
    try {
      const posts = await fetchPosts(page);
      return { posts, page };
    } catch (err: any) {
      return rejectWithValue(err.message || 'Failed to fetch posts');
    }
  }
);

const feedSlice = createSlice({
  name: 'feed',
  initialState,
  reducers: {
    toggleLike(state, action: PayloadAction<number>) {
      const post = state.posts.find(p => p.id === action.payload);
      if (post) {
        post.liked = !post.liked;
        post.likeCount = post.liked
          ? (post.likeCount || 0) + 1
          : (post.likeCount || 1) - 1;
      }
    },
    toggleBookmark(state, action: PayloadAction<number>) {
      const post = state.posts.find(p => p.id === action.payload);
      if (post) {
        post.bookmarked = !post.bookmarked;
      }
    },
    resetFeed(state) {
      state.posts = [];
      state.page = 1;
      state.hasMore = true;
      state.status = 'idle';
      state.error = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(loadPosts.pending, state => {
        state.status = 'loading';
      })
      .addCase(loadPosts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        const { posts, page } = action.payload;
        if (page === 1) {
          state.posts = posts;
        } else {
          // avoid duplicates on re-fetch
          const existingIds = new Set(state.posts.map(p => p.id));
          const newPosts = posts.filter(p => !existingIds.has(p.id));
          state.posts.push(...newPosts);
        }
        state.page = page;
        state.hasMore = posts.length === 10;
        state.error = null;
      })
      .addCase(loadPosts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload as string;
      });
  },
});

export const { toggleLike, toggleBookmark, resetFeed } = feedSlice.actions;
export default feedSlice.reducer;
