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

export interface AuthResponse {
  user: AuthUser;
  token: string;
}

export interface SignInValues {
  email: string;
  password: string;
}

export interface SignUpValues extends SignInValues {
  name: string;
}
