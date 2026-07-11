export type AuthUser = {
  id?: string | number;
  username?: string;
  email?: string;
  fullName?: string;
  role?: string;
  roles?: string[];
};

export type LoginResponse = {
  user: AuthUser;
  token: string;
};

export type BackendAuthResponse = {
  token: string;
  tokenType: string;
  expiresAt: string;
  userId: number;
  fullName: string;
  email: string;
  roles: string[];
};
