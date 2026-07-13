import { prisma } from '../config/db.config.js';
import ApiError from '../utils/ApiError.js';
import { ROLES } from '../utils/roles.js';

// Never send a full Aadhaar number over the wire — mask all but the last 4.
function maskAadhaar(aadhaarNumber) {
  if (!aadhaarNumber) return null;
  return `XXXX-XXXX-${aadhaarNumber.slice(-4)}`;
}

function toPublicFarmer(farmer) {
  if (!farmer) return farmer;
  const { aadhaarNumber, ...rest } = farmer;
  return { ...rest, aadhaarNumber: maskAadhaar(aadhaarNumber) };
}

const farmerListInclude = {
  createdBy: { select: { id: true, name: true } },
  fieldOfficer: { select: { id: true, name: true } },
  _count: { select: { farms: true } },
};

const farmerDetailInclude = {
  createdBy: { select: { id: true, name: true } },
  fieldOfficer: { select: { id: true, name: true } },
  farms: { where: { isActive: true }, orderBy: { createdAt: 'desc' } },
};

/**
 * Field Officers only see farmers they personally manage; everyone else
 * (Admin, Branch Manager, Loan Officer) sees the whole book. Keeps the
 * access model simple without a separate "branch" concept yet.
 */
function scopeToRequester(where, requester) {
  if (requester.role === ROLES.FIELD_OFFICER) {
    return { ...where, fieldOfficerId: requester.id };
  }
  return where;
}

async function list(query, requester) {
  const { page, limit, search, district, state, fieldOfficerId } = query;

  const where = scopeToRequester(
    {
      isActive: true,
      ...(district ? { district: { equals: district, mode: 'insensitive' } } : {}),
      ...(state ? { state: { equals: state, mode: 'insensitive' } } : {}),
      ...(fieldOfficerId ? { fieldOfficerId } : {}),
      ...(search
        ? {
            OR: [
              { name: { contains: search, mode: 'insensitive' } },
              { phone: { contains: search } },
              { village: { contains: search, mode: 'insensitive' } },
            ],
          }
        : {}),
    },
    requester
  );

  const [items, total] = await Promise.all([
    prisma.farmer.findMany({
      where,
      include: farmerListInclude,
      orderBy: { createdAt: 'desc' },
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.farmer.count({ where }),
  ]);

  return {
    items: items.map(toPublicFarmer),
    meta: { page, limit, total, totalPages: Math.max(1, Math.ceil(total / limit)) },
  };
}

async function create(data, requester) {
  const existing = await prisma.farmer.findUnique({ where: { phone: data.phone } });
  if (existing) {
    throw ApiError.badRequest('A farmer with this phone number already exists');
  }

  const farmer = await prisma.farmer.create({
    data: {
      ...data,
      pincode: data.pincode || null,
      aadhaarNumber: data.aadhaarNumber || null,
      createdById: requester.id,
      // Field Officers who register a farmer are that farmer's officer
      // by default; other roles may optionally assign one explicitly.
      fieldOfficerId: data.fieldOfficerId || (requester.role === ROLES.FIELD_OFFICER ? requester.id : null),
    },
    include: farmerDetailInclude,
  });

  return toPublicFarmer(farmer);
}

async function getById(id, requester) {
  const farmer = await prisma.farmer.findUnique({
    where: { id },
    include: farmerDetailInclude,
  });

  if (!farmer || !farmer.isActive) {
    throw ApiError.notFound('Farmer not found');
  }

  if (requester.role === ROLES.FIELD_OFFICER && farmer.fieldOfficerId !== requester.id) {
    throw ApiError.forbidden('You do not manage this farmer');
  }

  return toPublicFarmer(farmer);
}

async function assertAccessible(id, requester) {
  const farmer = await prisma.farmer.findUnique({ where: { id } });
  if (!farmer || !farmer.isActive) {
    throw ApiError.notFound('Farmer not found');
  }
  if (requester.role === ROLES.FIELD_OFFICER && farmer.fieldOfficerId !== requester.id) {
    throw ApiError.forbidden('You do not manage this farmer');
  }
  return farmer;
}

async function update(id, data, requester) {
  await assertAccessible(id, requester);

  if (data.phone) {
    const existing = await prisma.farmer.findUnique({ where: { phone: data.phone } });
    if (existing && existing.id !== id) {
      throw ApiError.badRequest('A farmer with this phone number already exists');
    }
  }

  const farmer = await prisma.farmer.update({
    where: { id },
    data: {
      ...data,
      ...(data.pincode !== undefined ? { pincode: data.pincode || null } : {}),
      ...(data.aadhaarNumber !== undefined ? { aadhaarNumber: data.aadhaarNumber || null } : {}),
    },
    include: farmerDetailInclude,
  });

  return toPublicFarmer(farmer);
}

async function remove(id, requester) {
  await assertAccessible(id, requester);
  // Soft delete — preserves the record and its farms for audit history.
  await prisma.farmer.update({ where: { id }, data: { isActive: false } });
}

export default { list, create, getById, update, remove, assertAccessible };
