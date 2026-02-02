import { QueryInterface, DataTypes } from "sequelize";

module.exports = {
  up: async (queryInterface: QueryInterface) => {
    await queryInterface.createTable("users", {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      uuid: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
      },
      unique_id: DataTypes.STRING,
      first_name: DataTypes.STRING,
      last_name: DataTypes.STRING,
      email: {
        type: DataTypes.STRING,
        unique: true,
      },
      username: {
        type: DataTypes.STRING,
        unique: true,
      },
      mobile_number: DataTypes.STRING,
      password: DataTypes.STRING,
      is_active: {
        type: DataTypes.BOOLEAN,
        defaultValue: true,
      },
      is_approve: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
      is_branding: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
      verification_code: DataTypes.STRING,
      created_by: DataTypes.INTEGER,
      registration_step: {
        type: DataTypes.INTEGER,
        defaultValue: 1,
      },
      fcm_token: DataTypes.STRING,
      is_registered: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
      is_online: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
      last_login_at: DataTypes.DATE,
      last_logout_at: DataTypes.DATE,
      mobile_number_verified_at: DataTypes.DATE,
      level: {
        type: DataTypes.INTEGER,
        defaultValue: 1,
      },
      is_available: {
        type: DataTypes.BOOLEAN,
        defaultValue: true,
      },
      is_password_updated: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
      password_updated_at: DataTypes.DATE,
      session_id: DataTypes.STRING,
      attempts_left: {
        type: DataTypes.INTEGER,
        defaultValue: 5,
      },
      locked_at: DataTypes.DATE,
      attempt_at: DataTypes.DATE,
      is_ticket_accessed: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
      is_blocked: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
      is_mail_sent: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
      createdAt: DataTypes.DATE,
      updatedAt: DataTypes.DATE,
    });
  },

  down: async (queryInterface: QueryInterface) => {
    await queryInterface.dropTable("users");
  },
};
