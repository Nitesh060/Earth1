import farmService from '../services/farm.service.js';
import asyncHandler from '../utils/asyncHandler.js';
import { sendSuccess } from '../utils/apiResponse.js';

export const listFarmsByFarmer = asyncHandler(async (req, res) => {
  const farms = await farmService.listByFarmer(req.params.farmerId, req.user);
  return sendSuccess(res, { message: 'Farms', data: farms });
});

export const createFarm = asyncHandler(async (req, res) => {
  const farm = await farmService.create(req.params.farmerId, req.body, req.user);
  return sendSuccess(res, { statusCode: 201, message: 'Farm added', data: { farm } });
});

export const getFarm = asyncHandler(async (req, res) => {
  const farm = await farmService.getById(req.params.id, req.user);
  return sendSuccess(res, { message: 'Farm', data: { farm } });
});

export const updateFarm = asyncHandler(async (req, res) => {
  const farm = await farmService.update(req.params.id, req.body, req.user);
  return sendSuccess(res, { message: 'Farm updated', data: { farm } });
});

export const deleteFarm = asyncHandler(async (req, res) => {
  await farmService.remove(req.params.id, req.user);
  return sendSuccess(res, { message: 'Farm removed' });
});

export default { listFarmsByFarmer, createFarm, getFarm, updateFarm, deleteFarm };
