import { env } from './env.config.js';

export const REFRESH_COOKIE_NAME = 'bhumi_refresh_token';

// 7 days in ms — kept in sync with JWT_REFRESH_EXPIRES_IN's default.
const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;

export const refreshCookieOptions = {
  httpOnly: true,
  secure: env.NODE_ENV === 'production',
  sameSite: env.NODE_ENV === 'production' ? 'none' : 'lax',
  maxAge: SEVEN_DAYS_MS,
  path: '/api/v1/auth',
};

export default { REFRESH_COOKIE_NAME, refreshCookieOptions };
