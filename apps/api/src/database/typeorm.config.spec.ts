import { Order, Payment, Product, WebhookEvent } from './entities/index.js';
import {
  DATABASE_ENTITIES,
  DATABASE_MIGRATIONS,
  buildDataSourceOptions,
} from './typeorm.config.js';

describe('buildDataSourceOptions', () => {
  it('builds postgres options with explicit entities and migrations', () => {
    const databaseUrl = 'postgresql://loja:loja@localhost:5432/loja';
    const options = buildDataSourceOptions(databaseUrl);

    expect(options).toMatchObject({
      type: 'postgres',
      url: databaseUrl,
      uuidExtension: 'pgcrypto',
      synchronize: false,
      migrationsRun: false,
    });
    expect(DATABASE_ENTITIES).toEqual([Product, Order, Payment, WebhookEvent]);
    expect(DATABASE_MIGRATIONS).toHaveLength(1);
  });
});
