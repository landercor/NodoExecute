import { AppError } from "../../../core/errors/AppError.js";

/**
 * @param {String} userId - ID del usuario a actualizar
 * @param {object} data - Datos del usuario a actualizar
 * @return {Promise<GetUserProfileCase | AppError>} - Objeto de obtencion de datos del usuario [GetUserProfileCase] o AppError
 */
export class GetUserProfileCase {

    constructor(userProfileRepository) {
        this.userProfileRepository = userProfileRepository;
    }

    async execute(userId) {
        const user = await this.userProfileRepository.findById(userId);

        if (!user) {
            throw new AppError('Perfil de usuario no encontrado', 404);
        }
        return user;
    }
}