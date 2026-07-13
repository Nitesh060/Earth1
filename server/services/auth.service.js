import { prisma } from '../config/db.config.js';
import ApiError from '../utils/ApiError.js';
import { hashPassword, comparePassword } from '../utils/password.util.js';
import {
  generateAccessToken,
  generateRefreshToken,
  verifyRefreshToken,
} from '../utils/jwt.util.js';

// Never send the password hash (or internal tokenVersion) back to the client.
function toPublicUser(user) {
  const { password: _password, tokenVersion: _tokenVersion, ...publicUser } = user;
  return publicUser;
}

function issueTokenPair(user) {
  const payload = { id: user.id, role: user.role };
  const accessToken = generateAccessToken(payload);
  const refreshToken = generateRefreshToken({ ...payload, tokenVersion: user.tokenVersion });
  return { accessToken, refreshToken };
}

async function register({ name, email, password, phone, role }) {
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    throw ApiError.badRequest('An account with this email already exists');
  }

  const hashedPassword = await hashPassword(password);

  const user = await prisma.user.create({
    data: {
      name,
      email,
      phone,
      password: hashedPassword,
      ...(role ? { role } : {}),
    },
  });

  const tokens = issueTokenPair(user);
  return { user: toPublicUser(user), ...tokens };
}

async function login({ email, password }) {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    throw ApiError.unauthorized('Invalid email or password');
  }

  if (!user.isActive) {
    throw ApiError.forbidden('This account has been deactivated');
  }

  const isMatch = await comparePassword(password, user.password);
  if (!isMatch) {
    throw ApiError.unauthorized('Invalid email or password');
  }

  const tokens = issueTokenPair(user);
  return { user: toPublicUser(user), ...tokens };
}

async function refresh(refreshToken) {
  if (!refreshToken) {
    throw ApiError.unauthorized('Refresh token missing');
  }

  let decoded;
  try {
    decoded = verifyRefreshToken(refreshToken);
  } catch {
    throw ApiError.unauthorized('Invalid or expired refresh token');
  }

  const user = await prisma.user.findUnique({ where: { id: decoded.id } });
  if (!user || !user.isActive || user.tokenVersion !== decoded.tokenVersion) {
    // Covers: deleted user, deactivated user, and logout-everywhere
    // (tokenVersion bumped) invalidating this specific refresh token.
    throw ApiError.unauthorized('Session is no longer valid — please log in again');
  }

  const tokens = issueTokenPair(user);
  return { user: toPublicUser(user), ...tokens };
}

async function logout(userId) {
  if (!userId) return;
  // Bump tokenVersion so every refresh token issued before this moment
  // (this device and any other) stops working.
  await prisma.user.update({
    where: { id: userId },
    data: { tokenVersion: { increment: 1 } },
  }).catch(() => {
    // If the user no longer exists there's nothing to invalidate.
  });
}

async function getCurrentUser(userId) {
  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) {
    throw ApiError.notFound('User not found');
  }
  return toPublicUser(user);
}

export default { register, login, refresh, logout, getCurrentUser };
