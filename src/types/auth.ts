export interface AuthUser {
  id: string;
  name: string;
  email: string;
  avatar: string | null;
}

export interface AuthState {
  user: AuthUser | null;
  token: string | null;
}
