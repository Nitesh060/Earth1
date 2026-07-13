import bcrypt from 'bcryptjs';
import { env } from '../config/env.config.js';

/**
 * password.util.js
 * ----------------
 * Wraps bcryptjs so the future Signup/Login controllers hash and compare
 * passwords consistently, with the salt-round count centralized in env
 * config rather than duplicated at every call site.
 */

export async function hashPassword(plainTextPassword) {
  return bcrypt.hash(plainTextPassword, env.BCRYPT_SALT_ROUNDS);
}

export async function comparePassword(plainTextPassword, hashedPassword) {
  return bcrypt.compare(plainTextPassword, hashedPassword);
}

export default { hashPassword, comparePassword };
