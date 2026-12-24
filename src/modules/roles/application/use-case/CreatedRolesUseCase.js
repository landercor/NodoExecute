import { AppError } from "../../../../core/errors/AppError.js";
import { RolesRepository } from "../../repositories/RolesRepository.js";

export class CreatedRolesUseCase {
    constructor(rolesRepository = new RolesRepository()) {
        this.rolesRepository = rolesRepository;
    }
    async execute(data) {
        const role = await this.rolesRepository.createRole(data)

        if (!role) {
            throw new AppError('No se pudo crear el rol', 500);
        }
        return role;
    }
    async getRolesbyOrganization(organizationId) {

        if (!organizationId) {
            throw new AppError('El organizationId es requerido', 400);
        }
        return await this.rolesRepository.findByOrganization(organizationId);
    }

    async assignPermission(roleId, permissionId) {
        const permission = await this.rolesRepository.assignPermission(roleId, permissionId);
        if (!permission) {
            throw new AppError('No se pudo asignar el permiso', 500);
        }
        return permission;
    }
}