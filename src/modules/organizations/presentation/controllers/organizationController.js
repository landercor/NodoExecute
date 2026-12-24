import { CreatedOrganizationUseCase } from "../../../organizations/application/use-cases/CreatedOrganizationUseCase.js";
import { OrganizationRepositoryImpl } from "../../repositories/OrganizationRepositoryImpl.js";

const organizationRepository = new OrganizationRepositoryImpl();
const createdOrganizationUseCase = new CreatedOrganizationUseCase(organizationRepository);

export const create = async (req, res, next) => {
    try {
        const organization = await createdOrganizationUseCase.execute(req.validatedData, req.user.userId);
        res.status(201).json({ message: "Organization created successfully", organization })
    } catch (error) {
        next(error);
    }
};

export const listMine = async (req, res, next) => {
    try {
        const organization = await createdOrganizationUseCase.getuserOrganization(req.user.userId);
        res.status(200).json({ data: organization });
    } catch (error) {
        next(error);
    }
}

