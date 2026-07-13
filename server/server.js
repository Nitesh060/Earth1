import app from './app.js';
import { env } from './config/env.config.js';
import { prisma } from './config/db.config.js';

const server = app.listen(env.PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`Bhumi AI API listening on port ${env.PORT} [${env.NODE_ENV}]`);
});

async function shutdown(signal) {
  // eslint-disable-next-line no-console
  console.log(`\n${signal} received — shutting down gracefully...`);
  server.close(async () => {
    await prisma.$disconnect();
    process.exit(0);
  });
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));

process.on('unhandledRejection', (reason) => {
  // eslint-disable-next-line no-console
  console.error('Unhandled promise rejection:', reason);
});
