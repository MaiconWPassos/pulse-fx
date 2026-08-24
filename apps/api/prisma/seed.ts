import { PrismaClient } from '@prisma/client';
import { SEED_INDICATORS } from '../src/modules/sync/sync.service';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding initial financial indicators metadata...');
  for (const seed of SEED_INDICATORS) {
    await prisma.indicator.upsert({
      where: { code: seed.code },
      update: {
        name: seed.name,
        description: seed.description,
        source: seed.source,
        category: seed.category,
        frequency: seed.frequency,
        unit: seed.unit,
        limitations: seed.limitations,
      },
      create: {
        code: seed.code,
        name: seed.name,
        description: seed.description,
        source: seed.source,
        category: seed.category,
        frequency: seed.frequency,
        unit: seed.unit,
        limitations: seed.limitations,
        isFavorite: false,
      },
    });
  }
  console.log('Seeding completed successfully.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
