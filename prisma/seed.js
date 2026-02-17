const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  const hashedPassword = await bcrypt.hash('@Abc123456', 10);

  const admin = await prisma.user.upsert({
    where: { email: 'admin@posecomm.com' },
    update: {},
    create: {
      email: 'admin@posecomm.com',
      name: 'Admin',
      password: hashedPassword,
      role: 'ADMIN',
    },
  });

  console.log('✅ Seed data created successfully');
  console.log('Admin user:', admin);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
