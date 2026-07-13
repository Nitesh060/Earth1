import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';

import { env } from './config/env.config.js';
import { corsOptions } from './config/cors.config.js';
import v1Routes from './routes/v1/index.js';
import { notFound } from './middlewares/notFound.middleware.js';
import { errorHandler } from './middlewares/error.middleware.js';
import { sendSuccess } from './utils/apiResponse.js';

const app = express();

// --- Security & parsing middleware -----------------------------------
app.use(helmet());
app.use(cors(corsOptions));
app.use(cookieParser());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(morgan(env.NODE_ENV === 'production' ? 'combined' : 'dev'));

// --- Root & infra health check -----------------------------------------
// Unversioned — this is the one Render's health-check path should target.
app.get('/', (_req, res) => sendSuccess(res, { message: 'Bhumi AI API — Rural Intelligence Platform' }));
app.get('/health', (_req, res) => sendSuccess(res, { message: 'ok' }));

// --- Versioned API -------------------------------------------------------
app.use(`/api/${env.API_VERSION}`, v1Routes);

// --- 404 + centralized error handling (must stay last) -----------------
app.use(notFound);
app.use(errorHandler);

export default app;
