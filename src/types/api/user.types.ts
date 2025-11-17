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

export interface UserStats {
  total_coffees: number;
  total_locations: number;
  total_hours_spent: number;
  total_themes: number;
  average_rating: number;
}
