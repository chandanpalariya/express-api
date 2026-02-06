export type Role = 'admin' | 'host' | 'user';
export type ExperienceStatus = 'draft' | 'published' | 'cancelled';
export type BookingStatus = 'confirmed' | 'cancelled';

export interface User {
  id: number;
  email: string;
  password_hash: string;
  role: Role;
  created_at: string;
}

export interface Experience {
  id: number;
  title: string;
  description: string;
  location: string;
  price: number;
  start_time: string;
  created_by: number;
  status: ExperienceStatus;
  created_at: string;
}

export interface Booking {
  id: number;
  experience_id: number;
  user_id: number;
  seats: number;
  status: BookingStatus;
  created_at: string;
}