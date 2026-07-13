import { Router } from 'express';
import * as farmController from '../../controllers/farm.controller.js';
import { validate } from '../../middlewares/validate.middleware.js';
import { updateFarmSchema, getFarmSchema } from '../../validations/farm.validation.js';
import { protect } from '../../middlewares/auth.middleware.js';
import { authorize } from '../../middlewares/rbac.middleware.js';
import { STAFF_ROLES } from '../../utils/roles.js';

const router = Router();

router.use(protect, authorize(...STAFF_ROLES));

router.get('/:id', validate(getFarmSchema), farmController.getFarm);
router.patch('/:id', validate(updateFarmSchema), farmController.updateFarm);
router.delete('/:id', validate(getFarmSchema), farmController.deleteFarm);

export default router;
