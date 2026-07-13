import { z } from 'zod';
import { ROLE_VALUES } from '../utils/roles.js';

// ADMIN accounts are never created through public self-registration —
// only via a seed script or an existing admin (once user-management
// endpoints exist in a future module).
const SELF_REGISTERABLE_ROLES = ROLE_VALUES.filter((role) => role !== 'ADMIN');

export const registerSchema = {
  body: z.object({
    name: z.string().trim().min(2, 'Name must be at least 2 characters').max(100),
    email: z.string().trim().toLowerCase().email('Enter a valid email address'),
    password: z
      .string()
      .min(8, 'Password must be at least 8 characters')
      .max(72, 'Password must be at most 72 characters'),
    phone: z.string().trim().min(10).max(15).optional(),
    role: z.enum(SELF_REGISTERABLE_ROLES).optional(),
  }),
};

export const loginSchema = {
  body: z.object({
    email: z.string().trim().toLowerCase().email('Enter a valid email address'),
    password: z.string().min(1, 'Password is required'),
  }),
};

export default { registerSchema, loginSchema };
