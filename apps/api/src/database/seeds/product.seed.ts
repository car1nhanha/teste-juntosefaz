import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { DataSource } from 'typeorm';
import { Product } from '../entities/product.entity.js';

export const SEED_PRODUCTS = [
  {
    name: 'Camiseta Básica Algodão',
    description:
      'Camiseta unissex 100% algodão penteado, modelagem confortável.',
    priceCents: 7990,
    imageUrl: null,
  },
  {
    name: 'Caneca Cerâmica Minimalista',
    description: 'Caneca de cerâmica 350ml com acabamento fosco resistente.',
    priceCents: 4490,
    imageUrl: null,
  },
  {
    name: 'Mochila Urbana Impermeável',
    description:
      'Mochila compacta com compartimento acolchoado para notebook de até 15".',
    priceCents: 18990,
    imageUrl: null,
  },
] as const satisfies ReadonlyArray<
  Pick<Product, 'name' | 'description' | 'priceCents' | 'imageUrl'>
>;

export async function seedProducts(dataSource: DataSource): Promise<void> {
  const productRepository = dataSource.getRepository(Product);

  await productRepository.upsert([...SEED_PRODUCTS], {
    conflictPaths: ['name'],
  });
}

const isEntrypoint =
  process.argv[1] !== undefined &&
  resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isEntrypoint) {
  const { AppDataSource } = await import('../data-source.js');

  try {
    await AppDataSource.initialize();
    await seedProducts(AppDataSource);
    console.log(`Seeded ${SEED_PRODUCTS.length} products successfully.`);
  } finally {
    if (AppDataSource.isInitialized) {
      await AppDataSource.destroy();
    }
  }
}
