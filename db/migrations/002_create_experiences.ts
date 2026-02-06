import { Knex } from 'knex';

export async function up(knex: Knex): Promise<void> {
  await knex.schema.createTable('experiences', (table) => {
    table.increments('id').primary();
    table.string('title').notNullable();
    table.text('description').notNullable();
    table.string('location').notNullable();
    table.integer('price').notNullable();
    table.datetime('start_time').notNullable();
    table.integer('created_by').references('id').inTable('users').onDelete('CASCADE');
    table.enum('status', ['draft', 'published', 'blocked']).defaultTo('draft');
    table.timestamp('created_at').defaultTo(knex.fn.now());
  });
  await knex.schema.raw('CREATE INDEX idx_experiences_location_start_time ON experiences(location, start_time)');
}

export async function down(knex: Knex): Promise<void> {
  await knex.schema.dropTable('experiences');
}