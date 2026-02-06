import db from '../db/knex';
import { Booking } from '../types';

export const createBooking = async (experience_id: number, user_id: number, seats: number): Promise<Booking> => {
  // Check if already confirmed booking
  const existing = await db('bookings').where({ experience_id, user_id, status: 'confirmed' }).first();
  if (existing) throw new Error('Duplicate booking');
  const [booking] = await db('bookings').insert({ experience_id, user_id, seats }).returning('*');
  return booking;
};