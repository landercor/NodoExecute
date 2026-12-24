import { z } from "zod";
import { validate } from "../../../../utils/validator.js";

export const createRoleValidator = validate(z.object({
    organizationId: z.string().uuid().optional(),
    name: z.string().min(2).max(100).trim(),
    description: z.string().trim().optional(), isSystem: z.boolean().optional()
}));
export const assignPermissionValidator = validate(z.object({
    permissionId: z.string().uuid()
}));