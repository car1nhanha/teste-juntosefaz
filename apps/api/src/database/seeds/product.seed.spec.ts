import type { DataSource } from 'typeorm';
import { Product } from '../entities/product.entity.js';
import { SEED_PRODUCTS, seedProducts } from './product.seed.js';

describe('seedProducts', () => {
  it('defines 3 valid products', () => {
    expect(SEED_PRODUCTS).toHaveLength(3);

    const names = new Set(SEED_PRODUCTS.map((product) => product.name));
    expect(names.size).toBe(3);

    for (const product of SEED_PRODUCTS) {
      expect(product.name.trim().length).toBeGreaterThan(0);
      expect(product.description.trim().length).toBeGreaterThan(0);
      expect(Number.isInteger(product.priceCents)).toBe(true);
      expect(product.priceCents).toBeGreaterThan(0);
    }
  });

  it('upserts the 3 products using name as conflict target', async () => {
    const upsert = vi.fn().mockResolvedValue(undefined);
    const getRepository = vi.fn().mockReturnValue({ upsert });
    const dataSource = { getRepository } as unknown as DataSource;

    await seedProducts(dataSource);

    expect(getRepository).toHaveBeenCalledWith(Product);
    expect(upsert).toHaveBeenCalledTimes(1);
    expect(upsert).toHaveBeenCalledWith([...SEED_PRODUCTS], {
      conflictPaths: ['name'],
    });
  });
});
