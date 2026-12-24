import { QueryTypes } from "sequelize";
import { sequelize } from '../../../infrastructure/database/connection.js';

export class RolesRepository {

    /** crea roles del sistema.
     * @param {object} role organization_id, name, description
     * @returns {Promise<object>}
     */

    async createRole({ organizationId, name, description, isSystem }) {

        try {
            const [roleCreated] = await sequelize.query(
                `SELECT * FROM sp_create_role(:organizationId, :name, :description, :isSystem
                )`,
                { // agrega valores por defecto en [replacements] para que Sequelize no falle si llegan undefined. 
                    replacements: {
                        organizationId: organizationId ?? null,
                        name, // fa
                        description: description ?? null,
                        isSystem: isSystem ?? false,
                    },
                    type: QueryTypes.SELECT,
                }
            );
            return roleCreated;

        } catch (error) {
            throw error;
        }
    }
    /**
     * @param {string} organizationId - id de la organizacion - fa
     * @returns {Promise<object>}
     */

    async findByOrganization(organizationId) {
        return await sequelize.query(`SELECT * FROM sp_get_roles_by_organization(:organizationId)`, {
            replacements: {
                organizationId
            },
            type: QueryTypes.SELECT,
        });
    }

    /** 
     * @param {roleId} - obtener rol por id
     * @return {Promise<object>} fa
     */

    async assignPermission(roleId, permissionId) {
        try {
            const [assignPermission] = await sequelize.query(
                `SELECT * FROM sp_assign_permission_to_role(:roleId, :permissionId)
                `, {
                replacements: {
                    roleId,
                    permissionId
                },
                type: QueryTypes.SELECT,
            }
            )
            return assignPermission;
        }
        catch (error) {
            throw error;
        }
    }
}
