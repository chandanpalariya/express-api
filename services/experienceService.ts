import db from '../db/knex';
import { Experience, ExperienceStatus } from '../types';

export const createExperience = async (data: Omit<Experience, 'id' | 'created_at' | 'status'>, created_by: number): Promise<Experience> => {
  const [experience] = await db('experiences').insert({ ...data, created_by, status: 'draft' }).returning('*');
  return experience;
};

export const updateStatus = async (id: number, status: ExperienceStatus): Promise<void> => {
  await db('experiences').where({ id }).update({ status });
};

export const getExperienceById = async (id: number): Promise<Experience | undefined> => {
  return db('experiences').where({ id }).first();
};

export const listExperiences = async (filters: any): Promise<Experience[]> => {
  let query = db('experiences').where({ status: 'published' });
  if (filters.location) query = query.where('location', 'like', `%${filters.location}%`);
  if (filters.from) query = query.where('start_time', '>=', filters.from);
  if (filters.to) query = query.where('start_time', '<=', filters.to);
  const sort = filters.sort === 'desc' ? 'desc' : 'asc';
  query = query.orderBy('start_time', sort);
  if (filters.page && filters.limit) {
    const offset = (filters.page - 1) * filters.limit;
    query = query.limit(filters.limit).offset(offset);
  }
  return query;
};