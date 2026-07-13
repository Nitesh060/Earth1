import farmerService from '../services/farmer.service.js';
import asyncHandler from '../utils/asyncHandler.js';
import { sendSuccess } from '../utils/apiResponse.js';

export const listFarmers = asyncHandler(async (req, res) => {
  const { items, meta } = await farmerService.list(req.query, req.user);
  return sendSuccess(res, { message: 'Farmers', data: items, meta });
});

export const createFarmer = asyncHandler(async (req, res) => {
  const farmer = await farmerService.create(req.body, req.user);
  return sendSuccess(res, { statusCode: 201, message: 'Farmer registered', data: { farmer } });
});

export const getFarmer = asyncHandler(async (req, res) => {
  const farmer = await farmerService.getById(req.params.id, req.user);
  return sendSuccess(res, { message: 'Farmer', data: { farmer } });
});

export const updateFarmer = asyncHandler(async (req, res) => {
  const farmer = await farmerService.update(req.params.id, req.body, req.user);
  return sendSuccess(res, { message: 'Farmer updated', data: { farmer } });
});

export const deleteFarmer = asyncHandler(async (req, res) => {
  await farmerService.remove(req.params.id, req.user);
  return sendSuccess(res, { message: 'Farmer removed' });
});

export default { listFarmers, createFarmer, getFarmer, updateFarmer, deleteFarmer };
