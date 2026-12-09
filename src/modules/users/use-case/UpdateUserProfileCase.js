
import { AppError } from '../../../core/errors/AppError.js';

/**
 * 
 * @param {string} userId - ID del usuario a actualizar
 * @param {object} data - Datos del usuario a actualizar
 * @return {Promise<UpdateUserProfileCase | AppError>} - Objeto de actualizacion de datos del usuario [UpdateUserProfileCase] o AppError
 */
export class UpdateUserProfileCase {

    constructor(userProfileRepository) {
        this.userProfileRepository = userProfileRepository;
    }
    async execute(userId, data) {

        const updateUser = await this.userProfileRepository.updateUserProfil(userId, data);

        if (!updateUser) {
            throw new AppError('Perfil de usuario no encontrado', 404);
        }
        return updateUser;
    }
}