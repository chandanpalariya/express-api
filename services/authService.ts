import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import db from '../db/knex';
import { User, Role } from '../types';

export const signup = async (email: string, password: string, role: Role): Promise<User> => {
  const hash = await bcrypt.hash(password, 10);
  const [user] = await db('users').insert({ email, password_hash: hash, role }).returning('*');
  return user;
};

export const login = async (email: string, password: string): Promise<{ token: string; user: { id: number; role: Role } }> => {
  const user = await db('users').where({ email }).first();
  if (!user || !(await bcrypt.compare(password, user.password_hash))) {
    throw new Error('Invalid credentials');
  }
  const token = jwt.sign({ userId: user.id, role: user.role }, process.env.JWT_SECRET!);
  return { token, user: { id: user.id, role: user.role } };
};