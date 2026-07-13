import { Router } from 'express';
import * as farmerController from '../../controllers/farmer.controller.js';
import * as farmController from '../../controllers/farm.controller.js';
import { validate } from '../../middlewares/validate.middleware.js';
import {
  createFarmerSchema,
  updateFarmerSchema,
  getFarmerSchema,
  listFarmersSchema,
} from '../../validations/farmer.validation.js';
import { createFarmSchema, listFarmsByFarmerSchema } from '../../validations/farm.validation.js';
import { protect } from '../../middlewares/auth.middleware.js';
import { authorize } from '../../middlewares/rbac.middleware.js';
import { STAFF_ROLES } from '../../utils/roles.js';

const router = Router();

// Every route here is staff-only (Admin/Branch Manager/Loan Officer/Field
// Officer) — farmers themselves are reached via WhatsApp, not this console.
router.use(protect, authorize(...STAFF_ROLES));

router.get('/', validate(listFarmersSchema), farmerController.listFarmers);
router.post('/', validate(createFarmerSchema), farmerController.createFarmer);
router.get('/:id', validate(getFarmerSchema), farmerController.getFarmer);
router.patch('/:id', validate(updateFarmerSchema), farmerController.updateFarmer);
router.delete('/:id', validate(getFarmerSchema), farmerController.deleteFarmer);

// Nested farms — /api/v1/farmers/:farmerId/farms
router.get('/:farmerId/farms', validate(listFarmsByFarmerSchema), farmController.listFarmsByFarmer);
router.post('/:farmerId/farms', validate(createFarmSchema), farmController.createFarm);

export default router;
