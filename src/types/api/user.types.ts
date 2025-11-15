export type UserRole = 'user' | 'admin';

export interface User {
  id: string;
  email: string;
  username: string;
  avatar?: string;
  role: UserRole;
  createdAt?: string;
  updatedAt?: string;
}
