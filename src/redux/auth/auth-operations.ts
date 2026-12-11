import { createAsyncThunk } from '@reduxjs/toolkit';
import { api } from '../../services/api';
import type { AuthResponse, SignInValues, SignUpValues } from '../../types/auth';
import { getErrorMessage } from '../../utils/get-error-message';

const LOG_OUT_TIMEOUT_MS = 5000;

function createAuthThunk<T>(type: string, url: string) {
  return createAsyncThunk<AuthResponse, T, { rejectValue: string }>(
    type,
    async (values, { rejectWithValue, signal }) => {
      try {
        const { data } = await api.post<AuthResponse>(url, values, { signal });
        return data;
      } catch (error) {
        return rejectWithValue(getErrorMessage(error));
      }
    },
  );
}

export const signUp = createAuthThunk<SignUpValues>('auth/signUp', '/auth/register');
export const signIn = createAuthThunk<SignInValues>('auth/signIn', '/auth/login');

export const logOut = createAsyncThunk('auth/logOut', async () => {
  await api.post('/auth/logout', null, { timeout: LOG_OUT_TIMEOUT_MS });
});
