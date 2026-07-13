import { prisma } from '../config/db.config.js';
import ApiError from '../utils/ApiError.js';
import farmerService from './farmer.service.js';

async function listByFarmer(farmerId, requester) {
  await farmerService.assertAccessible(farmerId, requester);
  return prisma.farm.findMany({
    where: { farmerId, isActive: true },
    orderBy: { createdAt: 'desc' },
  });
}

async function create(farmerId, data, requester) {
  await farmerService.assertAccessible(farmerId, requester);
  return prisma.farm.create({ data: { ...data, farmerId } });
}

async function getById(id, requester) {
  const farm = await prisma.farm.findUnique({ where: { id } });
  if (!farm || !farm.isActive) {
    throw ApiError.notFound('Farm not found');
  }
  await farmerService.assertAccessible(farm.farmerId, requester);
  return farm;
}

async function update(id, data, requester) {
  const farm = await prisma.farm.findUnique({ where: { id } });
  if (!farm || !farm.isActive) {
    throw ApiError.notFound('Farm not found');
  }
  await farmerService.assertAccessible(farm.farmerId, requester);
  return prisma.farm.update({ where: { id }, data });
}

async function remove(id, requester) {
  const farm = await prisma.farm.findUnique({ where: { id } });
  if (!farm || !farm.isActive) {
    throw ApiError.notFound('Farm not found');
  }
  await farmerService.assertAccessible(farm.farmerId, requester);
  await prisma.farm.update({ where: { id }, data: { isActive: false } });
}

export default { listByFarmer, create, getById, update, remove };
