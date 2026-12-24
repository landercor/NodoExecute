import { AppError } from "../../../../core/errors/AppError.js";
import { OrganizationRepositoryImpl } from "../../repositories/OrganizationRepositoryImpl.js";

export class CreatedOrganizationUseCase {

    constructor() {
        this.CreatedOrganizationUseCase = new OrganizationRepositoryImpl();
    }

    async execute(data, userId) {
        const organization = await
            this.CreatedOrganizationUseCase.createOrganization(data, userId);

        if (!organization) {
            throw new AppError('No se pudo crear la organización', 500);
        }
        return organization;
    }
    async getUserOrganizations(userId) {
        return await this.CreatedOrganizationUseCase.findByUserId(userId);
    }
}