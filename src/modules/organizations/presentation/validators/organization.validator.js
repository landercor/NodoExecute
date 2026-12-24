import { z } from "zod";
import { validate } from "../../../../utils/validator.js";


export const OrganizationValidator = z.object({
    name: z.string().min(3, "El nombre debe tener al menos 3 caracteres").max(100, "El nombre debe tener menos de 100 caracteres"),
    legalName: z.string().min(5).max(250).trim(),
    taxId: z.string().min(5).trim(),
    email: z.string().trim(),
    phone: z.string().min(7).trim().optional(),
    address: z.string().min(8).max(100).trim(),
});

export const createOrganizationValidator = validate(OrganizationValidator);
/**
 * validate an organization
 * @param {object} data - The data to validate
 * @returns {Promise<void>}
 */

