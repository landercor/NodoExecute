export class UserProfileRepository {

    /**
     * @param {String} id
     * @returns {Promise<Object|null>}
     */

    async findById(id) {
        throw new Error("the method is not implemented")
    }
    /**
     * 
     * @param {String} id 
     * @param {Object} data - Se actualizan todos los campos del perfil del usuario
     * @returns {Promise<Object|null>} 
     */

    async updateProfile(id, data) {
        throw new Error("the method is not implemented")
    }
}
