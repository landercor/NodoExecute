'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface) {
    // 1. Crear rol
    await queryInterface.sequelize.query(`
      CREATE OR REPLACE FUNCTION sp_create_role(
        p_organization_id UUID,
        p_name VARCHAR(100),
        p_description TEXT,
        p_is_system BOOLEAN
      )
      RETURNS TABLE (
        id UUID,
        organization_id UUID,
        name VARCHAR(100),
        description TEXT,
        is_system BOOLEAN,
        created_at TIMESTAMPTZ,
        updated_at TIMESTAMPTZ
      )
      LANGUAGE plpgsql
      AS $$
      DECLARE
        v_role_id UUID := gen_random_uuid();
      BEGIN
        INSERT INTO roles (
          id, organization_id, name, description, is_system, created_at, updated_at
        ) VALUES (
          v_role_id, p_organization_id, p_name, p_description, COALESCE(p_is_system, false), NOW(), NOW()
        );

        RETURN QUERY
        SELECT r.id, r.organization_id, r.name, r.description, r.is_system, r.created_at, r.updated_at
        FROM roles r
        WHERE r.id = v_role_id;
      END;
      $$;
    `);
    await queryInterface.sequelize.query(`

        CREATE OR REPLACE FUNCTION sp_get_roles_by_organization(p_organization_id UUID)
        RETURNS TABLE (
        id UUID,
        organization_id UUID,
        name VARCHAR(100),
        description TEXT,
        is_system BOOLEAN,
        created_at TIMESTAMPTZ,
        updated_at TIMESTAMPTZ
        )
        LANGUAGE plpgsql
        AS $$
        BEGIN
          RETURN QUERY
          SELECT r.id, r.organization_id, r.name, r.description, r.is_system, r.created_at, r.updated_at
          FROM roles r
          WHERE r.organization_id = p_organization_id OR r.is_system = TRUE
          ORDER BY r.name ASC;
        END;
        $$;
    `);
    await queryInterface.sequelize.query(`
      CREATE OR REPLACE FUNCTION sp_assign_permission_to_role(
        p_role_id UUID,
        p_permission_id UUID
      )
      RETURNS TABLE (
        id UUID,
        role_id UUID,
        permission_id UUID,
        created_at TIMESTAMPTZ
      )
      LANGUAGE plpgsql
      AS $$
      BEGIN
        INSERT INTO role_permissions (id, role_id, permission_id, created_at)
        VALUES (gen_random_uuid(),p_role_id, p_permission_id, NOW())
        ON CONFLICT (role_id, permission_id) DO NOTHING;

        RETURN QUERY 
        SELECT rp.id, rp.role_id, rp.permission_id, rp.created_at
        FROM role_permissions rp
        WHERE rp.role_id = p_role_id AND rp.permission_id = p_permission_id;
      END;
      $$;
    `)
  },

  async down(queryInterface) {
    await queryInterface.sequelize.query(`DROP FUNCTION IF EXISTS sp_create_role(UUID, VARCHAR, TEXT, BOOLEAN);`);
    await queryInterface.sequelize.query(`DROP FUNCTION IF EXISTS sp_get_roles_by_organization(UUID);`);
    await queryInterface.sequelize.query(`DROP FUNCTION IF EXISTS sp_assign_permission_to_role(UUID, UUID);`);
  },
};
