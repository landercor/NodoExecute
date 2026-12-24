'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface) {
    // 1. Crear organización + vincular al usuario creador en una sola operación
    await queryInterface.sequelize.query(`
      CREATE OR REPLACE FUNCTION sp_create_organization(
        p_name VARCHAR(150),
        p_legal_name VARCHAR(200),
        p_tax_id VARCHAR(50),
        p_email VARCHAR(250),
        p_phone VARCHAR(25),
        p_address TEXT,
        p_user_id UUID
      )
      RETURNS TABLE (
        id UUID,
        name VARCHAR(150),
        legal_name VARCHAR(200),
        tax_id VARCHAR(50),
        email VARCHAR(250),
        phone VARCHAR(25),
        address TEXT,
        status enum_organizations_status,
        created_at TIMESTAMPTZ,
        updated_at TIMESTAMPTZ
      )
      LANGUAGE plpgsql
      AS $$
      DECLARE
        v_org_id UUID := gen_random_uuid();
      BEGIN
        INSERT INTO organizations (
          id, name, legal_name, tax_id, email, phone, address, status, created_at, updated_at
        ) VALUES (
          v_org_id, p_name, p_legal_name, p_tax_id, p_email, p_phone, p_address, 'active', NOW(), NOW()
        );

        INSERT INTO organization_members (
          id, organization_id, user_id, status, joined_at, created_at
        ) VALUES (
          gen_random_uuid(), v_org_id, p_user_id, 'active', NOW(), NOW()
        );

        RETURN QUERY
        SELECT o.id, o.name, o.legal_name, o.tax_id, o.email, o.phone, o.address, o.status, o.created_at, o.updated_at
        FROM organizations o
        WHERE o.id = v_org_id;
      END;
      $$;
    `);

    // 2. Listar organizaciones de un usuario
    await queryInterface.sequelize.query(`
      CREATE OR REPLACE FUNCTION sp_get_user_organizations(p_user_id UUID)
      RETURNS TABLE (
        id UUID,
        name VARCHAR(150),
        legal_name VARCHAR(200),
        tax_id VARCHAR(50),
        email VARCHAR(250),
        phone VARCHAR(25),
        address TEXT,
        status enum_organizations_status,
        membership_status VARCHAR(30),
        joined_at TIMESTAMPTZ
      )
      LANGUAGE plpgsql
      AS $$
      BEGIN
        RETURN QUERY
        SELECT o.id, o.name, o.legal_name, o.tax_id, o.email, o.phone, o.address, o.status, om.status, om.joined_at
        FROM organizations o
        INNER JOIN organization_members om ON om.organization_id = o.id
        WHERE om.user_id = p_user_id
        ORDER BY o.created_at DESC;
      END;
      $$;
    `);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.sequelize.query(`DROP FUNCTION IF EXISTS sp_create_organization(VARCHAR, VARCHAR, VARCHAR, VARCHAR, VARCHAR, TEXT, UUID)`);
    await queryInterface.sequelize.query(`DROP FUNCTION IF EXISTS sp_get_user_organizations(UUID)`);
  }
};
