import { Router } from 'express';
import * as organizationController from '../controllers/organizationController.js';
import { createOrganizationValidator } from '../validators/organization.validator.js';
import { authenticateToken } from '../../../../interfaces/http/middleware/auth.middleware.js';

const organizationRouter = Router();

organizationRouter.post('/', authenticateToken, createOrganizationValidator, organizationController.create);
organizationRouter.get('/', authenticateToken, organizationController.listMine);

export default organizationRouter;