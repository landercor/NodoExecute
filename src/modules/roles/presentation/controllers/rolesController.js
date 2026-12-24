import { CreatedRolesUseCase } from "../../application/use-case/createdRolesUseCase.js";

const createdRolesUseCase = new CreatedRolesUseCase();

export const create = async (req, res, next) => {
    try {
        const response = await createdRolesUseCase.execute(req.validatedData);
        res.status(201).json({ message: "Role created successfully", response });
    } catch (error) {
        next(error);
    }
};
export const listModuleRoles = async (req, res, next) => {
    try {
        const response = await createdRolesUseCase.getRolesbyOrganization(req.params.organizationId, req.userId);
        res.status(200).json({ data: response })
    } catch (error) {
        next(error);
    }
};
export const assignPermissions = async (req, res, next) => {

    try {
        const response = await createdRolesUseCase.assignPermission(req.params.roleId, req.validatedData.permissionId)
        res.status(200).json({ message: "Permission assigned successfully", response })
    } catch (error) {
        next(error);
    }
};
