import { env } from './env.config.js';

// Comma-separated CLIENT_URL supports previewing the client from multiple
// origins (e.g. local dev + a deployed Render static site) without code
// changes — just update the env var.
const allowedOrigins = env.CLIENT_URL.split(',').map((origin) => origin.trim());

export const corsOptions = {
  origin(origin, callback) {
    // Allow non-browser tools (curl, health checks) that send no Origin.
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error(`CORS: origin ${origin} is not allowed`));
    }
  },
  credentials: true,
};

export default corsOptions;
