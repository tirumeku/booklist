import { PrismaClient } from '@prisma/client';
import { books } from '../src/lib/data';

const prisma = new PrismaClient();

async function main() {
  console.log(`Start seeding ...`);
  for (const book of books) {
    const result = await prisma.book.create({
      data: book,
    });
    console.log(`Created book with id: ${result.id}`);
  }
  console.log(`Seeding finished.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
