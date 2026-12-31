import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { DataSource } from 'typeorm';
import { buildDataSourceOptions } from './typeorm.config.js';

export function loadEnvFile(): void {
  const envPath = resolve(import.meta.dirname, '../../.env');
  if (existsSync(envPath)) {
    process.loadEnvFile(envPath);
  }
}

loadEnvFile();

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  throw new Error('DATABASE_URL environment variable is not set');
}

export const AppDataSource = new DataSource(
  buildDataSourceOptions(databaseUrl),
);
