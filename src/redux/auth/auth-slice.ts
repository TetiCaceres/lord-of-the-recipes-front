import { createSlice, isAnyOf, type PayloadAction } from '@reduxjs/toolkit';
import type { AuthState, AuthUser } from '../../types/auth';
import { signIn, signUp } from './auth-operations';
import { loadAuth } from './auth-storage';

const authSlice = createSlice({
  name: 'auth',
  initialState: (): AuthState => loadAuth(),
  reducers: {
    setUser(state, action: PayloadAction<AuthUser>) {
      state.user = action.payload;
    },
    clearCredentials(state) {
      state.user = null;
      state.token = null;
    },
  },
  extraReducers: builder => {
    builder.addMatcher(isAnyOf(signUp.fulfilled, signIn.fulfilled), (state, action) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
    });
  },
});

export const { setUser, clearCredentials } = authSlice.actions;
export default authSlice.reducer;
