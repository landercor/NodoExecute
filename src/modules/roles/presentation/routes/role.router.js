import { Router } from "express";
import * as roleController from "../controllers/rolesController.js";
import { createRoleValidator, assignPermissionValidator } from "../validators/role.validator.js"
import { authenticateToken } from '../../../../interfaces/http/middleware/auth.middleware.js';

const roleRoute = Router();

roleRoute.post("/", authenticateToken, createRoleValidator, roleController.create);
roleRoute.get("/organization/:organizationId", authenticateToken, roleController.listModuleRoles);
roleRoute.post("/:roleId/permissions", authenticateToken, assignPermissionValidator, roleController.assignPermissions);

export default roleRoute;