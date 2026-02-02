module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable("RolePermissions", {
      RoleId: {
        type: Sequelize.INTEGER,
        references: { model: "roles", key: "id" },
        onDelete: "CASCADE",
      },
      PermissionId: {
        type: Sequelize.INTEGER,
        references: { model: "permissions", key: "id" },
        onDelete: "CASCADE",
      },
    });
  },
  down: async (queryInterface) => {
    await queryInterface.dropTable("RolePermissions");
  },
};
