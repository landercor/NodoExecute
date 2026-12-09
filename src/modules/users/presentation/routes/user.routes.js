import { Router } from "express";
import * as userController from '../../controllers/userController.js';
import { updateProfileValidator } from "../validators/validaritors.js";
import { authenticateToken } from "../../../../interfaces/http/middleware/auth.middleware.js";

const router = Router();
router.get('/me', authenticateToken, userController.getProfile);
router.patch('/me', authenticateToken, updateProfileValidator, userController.updateProfile);

export default router; 