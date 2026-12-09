import { z } from 'zod';
import { validate } from '../../../../utils/validator.js';

const updateProfileSchema = z.object({
    firstName: z.string().min(2).trim().optional(),
    lastName: z.string().min(2).trim().optional(),
    phone: z.string().min(7).trim().optional(),
});

export const updateProfileValidator = validate(updateProfileSchema);

export class ValidatorsUser {

    async updateProfileSchema(data) {
        const userValidator = zod.object({
            firstName: zod.string().min(3).trim(),
            lastName: zod.string().min(3).trim().optional(),
            phone: zod.string().min(10).trim().optional(),
        });

        const result = userValidator.safeParse(data);

        if (!result.success) {
            result.status(400).json({
                message: "invalid Data",
                error: JSON.safeParse(result.error.message)
            });
            req.body = result.data;
            next();
        }
    }
}