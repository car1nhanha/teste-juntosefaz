import type { DataSourceOptions } from 'typeorm';
import { Order, Payment, Product, WebhookEvent } from './entities/index.js';
import { InitialSchema1798742576193 } from './migrations/1798742576193-InitialSchema.js';

export const DATABASE_ENTITIES = [Product, Order, Payment, WebhookEvent];

export const DATABASE_MIGRATIONS = [InitialSchema1798742576193];

export function buildDataSourceOptions(databaseUrl: string): DataSourceOptions {
  return {
    type: 'postgres',
    url: databaseUrl,
    uuidExtension: 'pgcrypto',
    entities: DATABASE_ENTITIES,
    migrations: DATABASE_MIGRATIONS,
    synchronize: false,
    migrationsRun: false,
  };
}
