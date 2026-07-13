import authService from '../services/auth.service.js';
import asyncHandler from '../utils/asyncHandler.js';
import { sendSuccess } from '../utils/apiResponse.js';
import { verifyRefreshToken } from '../utils/jwt.util.js';
import { REFRESH_COOKIE_NAME, refreshCookieOptions } from '../config/cookie.config.js';

function setRefreshCookie(res, refreshToken) {
  res.cookie(REFRESH_COOKIE_NAME, refreshToken, refreshCookieOptions);
}

function clearRefreshCookie(res) {
  res.clearCookie(REFRESH_COOKIE_NAME, { ...refreshCookieOptions, maxAge: undefined });
}

export const register = asyncHandler(async (req, res) => {
  const { user, accessToken, refreshToken } = await authService.register(req.body);
  setRefreshCookie(res, refreshToken);
  return sendSuccess(res, {
    statusCode: 201,
    message: 'Account created',
    data: { user, accessToken },
  });
});

export const login = asyncHandler(async (req, res) => {
  const { user, accessToken, refreshToken } = await authService.login(req.body);
  setRefreshCookie(res, refreshToken);
  return sendSuccess(res, {
    message: 'Logged in',
    data: { user, accessToken },
  });
});

export const refresh = asyncHandler(async (req, res) => {
  const incomingToken = req.cookies?.[REFRESH_COOKIE_NAME];
  const { user, accessToken, refreshToken } = await authService.refresh(incomingToken);
  setRefreshCookie(res, refreshToken); // rotate
  return sendSuccess(res, {
    message: 'Session refreshed',
    data: { user, accessToken },
  });
});

export const logout = asyncHandler(async (req, res) => {
  const incomingToken = req.cookies?.[REFRESH_COOKIE_NAME];
  if (incomingToken) {
    try {
      const decoded = verifyRefreshToken(incomingToken);
      await authService.logout(decoded.id);
    } catch {
      // Token already invalid/expired — nothing to invalidate server-side.
    }
  }
  clearRefreshCookie(res);
  return sendSuccess(res, { message: 'Logged out' });
});

export const getMe = asyncHandler(async (req, res) => {
  const user = await authService.getCurrentUser(req.user.id);
  return sendSuccess(res, { message: 'Current user', data: { user } });
});

export default { register, login, refresh, logout, getMe };
