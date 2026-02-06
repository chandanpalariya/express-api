import { Knex } from 'knex';

export async function up(knex: Knex): Promise<void> {
  await knex.schema.createTable('bookings', (table) => {
    table.increments('id').primary();
    table.integer('experience_id').references('id').inTable('experiences').onDelete('CASCADE');
    table.integer('user_id').references('id').inTable('users').onDelete('CASCADE');
    table.integer('seats').notNullable().checkPositive();
    table.enum('status', ['confirmed', 'cancelled']).defaultTo('confirmed');
    table.timestamp('created_at').defaultTo(knex.fn.now());
  });
  await knex.schema.raw('CREATE INDEX idx_bookings_user_experience ON bookings(user_id, experience_id)');
}

export async function down(knex: Knex): Promise<void> {
  await knex.schema.dropTable('bookings');
}