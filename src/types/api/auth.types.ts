import { User } from './user.types';

export interface LoginDto {
  username: string;
  password: string;
}

export interface RegisterDto {
  username: string;
  password: string;
  email: string;
}

export interface AuthResponse {
  user: User;
  access_token: string;
  refreshToken?: string;
}
