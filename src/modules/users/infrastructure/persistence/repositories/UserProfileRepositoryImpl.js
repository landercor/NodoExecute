import { models } from "../../../../../infrastructure/database/models/index.js";

export class UserProfileRepositoryImpl {


    async findById(id) {
        const row = await models.User.findByPk(id, {

            attributes: { exclude: ['passwordHash'] }
        });

        return row ? row.get({ plain: true }) : null;

    }
    async updateProfile(id, data) {
        const row = await models.User.findByPk(id);

        if (!row) return null;

        await row.update({
            ...(data.firstName !== undefined && { firstName: data.firstName }),
            ...(data.lastName !== undefined && { lastName: data.lastName }),
            ...(data.phone !== undefined && { phone: data.phone }),
        });

        return await this.findById(id);
    }
}
