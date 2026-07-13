import { z } from 'zod';

const paginationQuery = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  search: z.string().trim().max(100).optional(),
  district: z.string().trim().max(100).optional(),
  state: z.string().trim().max(100).optional(),
  fieldOfficerId: z.string().trim().optional(),
});

const farmerBody = {
  name: z.string().trim().min(2, 'Name must be at least 2 characters').max(100),
  phone: z
    .string()
    .trim()
    .regex(/^[0-9+\-\s]{10,15}$/, 'Enter a valid phone number'),
  gender: z.enum(['MALE', 'FEMALE', 'OTHER']).optional(),
  dateOfBirth: z.coerce.date().optional(),
  village: z.string().trim().min(1, 'Village is required').max(100),
  block: z.string().trim().max(100).optional(),
  district: z.string().trim().min(1, 'District is required').max(100),
  state: z.string().trim().min(1, 'State is required').max(100),
  pincode: z
    .string()
    .trim()
    .regex(/^\d{6}$/, 'Pincode must be 6 digits')
    .optional()
    .or(z.literal('')),
  aadhaarNumber: z
    .string()
    .trim()
    .regex(/^\d{12}$/, 'Aadhaar must be 12 digits')
    .optional()
    .or(z.literal('')),
  fieldOfficerId: z.string().trim().optional(),
};

export const createFarmerSchema = {
  body: z.object(farmerBody),
};

export const updateFarmerSchema = {
  params: z.object({ id: z.string() }),
  body: z.object(farmerBody).partial(),
};

export const getFarmerSchema = {
  params: z.object({ id: z.string() }),
};

export const listFarmersSchema = {
  query: paginationQuery,
};

export default { createFarmerSchema, updateFarmerSchema, getFarmerSchema, listFarmersSchema };
