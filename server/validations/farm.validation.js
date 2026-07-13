import { z } from 'zod';

const farmBody = {
  label: z.string().trim().min(1, 'Give this farm a label, e.g. "North plot"').max(100),
  village: z.string().trim().max(100).optional(),
  area: z.coerce.number().positive('Area must be greater than 0'),
  areaUnit: z.enum(['ACRE', 'HECTARE', 'BIGHA']).default('ACRE'),
  latitude: z.coerce.number().min(-90).max(90).optional(),
  longitude: z.coerce.number().min(-180).max(180).optional(),
  soilType: z.string().trim().max(100).optional(),
  irrigationType: z.string().trim().max(100).optional(),
  primaryCrop: z.string().trim().max(100).optional(),
};

export const createFarmSchema = {
  params: z.object({ farmerId: z.string() }),
  body: z.object(farmBody),
};

export const updateFarmSchema = {
  params: z.object({ id: z.string() }),
  body: z.object(farmBody).partial(),
};

export const getFarmSchema = {
  params: z.object({ id: z.string() }),
};

export const listFarmsByFarmerSchema = {
  params: z.object({ farmerId: z.string() }),
};

export default { createFarmSchema, updateFarmSchema, getFarmSchema, listFarmsByFarmerSchema };
