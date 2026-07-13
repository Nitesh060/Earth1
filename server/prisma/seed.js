import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

/**
 * Creates the first ADMIN account. Public registration deliberately
 * excludes the ADMIN role (see validations/auth.validation.js) — this is
 * the only way to create one until a future "user management" module
 * lets an existing Admin promote other accounts.
 *
 * Configure via env vars, or fall back to a clearly-labeled dev default.
 *   ADMIN_EMAIL=admin@annapurna.com ADMIN_PASSWORD=... npm run prisma:seed
 */
async function main() {
  const email = process.env.ADMIN_EMAIL || 'admin@bhumi.local';
  const password = process.env.ADMIN_PASSWORD || 'ChangeMe123!';
  const name = process.env.ADMIN_NAME || 'Bhumi Admin';

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    console.log(`Admin already exists: ${email} — skipping.`);
    return;
  }

  const hashedPassword = await bcrypt.hash(password, 12);

  await prisma.user.create({
    data: { name, email, password: hashedPassword, role: 'ADMIN' },
  });

  console.log(`Admin account created: ${email}`);
  if (!process.env.ADMIN_PASSWORD) {
    console.log(`Using default password "${password}" — change it after first login.`);
  }
}

main()
  .catch((err) => {
    console.error(err);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
