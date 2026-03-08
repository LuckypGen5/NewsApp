import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { fetchUserById } from '../../api/feedApi';
import { AuthState, User } from '../../types';

const initialState: AuthState = {
  user: null,
  isLoggedIn: false,
  loading: false,
};

// simulating login — in a real app this would hit an auth endpoint
// for the demo we just load user #1 as the logged-in user
export const loginUser = createAsyncThunk(
  'auth/loginUser',
  async (userId: number = 1, { rejectWithValue }) => {
    try {
      const user = await fetchUserById(userId);
      return user;
    } catch (err: any) {
      return rejectWithValue('Login failed. Please try again.');
    }
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout(state) {
      state.user = null;
      state.isLoggedIn = false;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(loginUser.pending, state => {
        state.loading = true;
      })
      .addCase(loginUser.fulfilled, (state, action: PayloadAction<User>) => {
        state.user = action.payload;
        state.isLoggedIn = true;
        state.loading = false;
      })
      .addCase(loginUser.rejected, state => {
        state.loading = false;
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
