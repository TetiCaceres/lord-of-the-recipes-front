import type { AuthState } from '../../types/auth';

const STORAGE_KEY = 'foodies-auth';
const EMPTY_AUTH: AuthState = { user: null, token: null };

export function loadAuth(): AuthState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as AuthState) : EMPTY_AUTH;
  } catch {
    return EMPTY_AUTH;
  }
}

export function saveAuth(auth: AuthState): void {
  try {
    if (auth.token) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(auth));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  } catch {
    // localStorage може бути недоступний (приватний режим), це не критично
  }
}
