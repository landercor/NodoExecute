import { QueryTypes } from 'sequelize';
import { sequelize } from '../../../infrastructure/database/connection.js';
/**
 * Repositorio de Organizaciones (Capa de Infraestructura).
 * En lugar de CRUD con ORM, delega las operaciones a Procedimientos Almacenados en PostgreSQL.
 */
export class OrganizationRepositoryImpl {
    /**
     * Crea una organización y registra al creador como miembro en una sola transacción SQL.
     * @param {Object} data - Datos de la organización (name, legalName, taxId, email, phone, address)
     * @param {string} userId - UUID del usuario autenticado que crea la empresa
     * @returns {Promise<Object>} - La organización recién creada
     */
    async createOrganization(data, userId) {
        // QueryTypes.SELECT indica a Sequelize que devuelva directamente las filas del RETURNS TABLE
        const [organization] = await sequelize.query(
            `SELECT * FROM sp_create_organization(
                :name, :legalName, :taxId, :email, :phone, :address, :userId
            )`,
            {
                // replacements reemplaza cada ":parametro" de forma segura (previene SQL Injection)
                replacements: {
                    name: data.name,
                    legalName: data.legalName,
                    taxId: data.taxId,
                    email: data.email,
                    phone: data.phone ?? null,
                    address: data.address,
                    userId,
                },
                type: QueryTypes.SELECT,
            }
        );

        return organization;
    }

    /**
     * Obtiene todas las organizaciones a las que pertenece un usuario.
     * @param {string} userId - UUID del usuario autenticado
     * @returns {Promise<Array<Object>>} - Lista de organizaciones del usuario
     */
    async findByUserId(userId) {
        return await sequelize.query(
            'SELECT * FROM sp_get_user_organizations(:userId)',
            {
                replacements: { userId },
                type: QueryTypes.SELECT,
            }
        );
    }
}