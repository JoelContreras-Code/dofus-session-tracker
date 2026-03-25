'use strict'

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('activities', {
      id: { type: Sequelize.INTEGER, autoIncrement: true, primaryKey: true },
      session_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'sessions', key: 'id' },
        onDelete: 'CASCADE'
      },
      type: { type: Sequelize.ENUM('dungeon', 'mission', 'combat'), allowNull: false },
      name: { type: Sequelize.STRING, allowNull: false },
      duration: { type: Sequelize.INTEGER, defaultValue: 0 },
      createdAt: { type: Sequelize.DATE, allowNull: false },
      updatedAt: { type: Sequelize.DATE, allowNull: false }
    })
  },
  down: async (queryInterface) => {
    await queryInterface.dropTable('activities')
  }
}
