'use strict'

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('sessions', {
      id: { type: Sequelize.INTEGER, autoIncrement: true, primaryKey: true },
      start_time: { type: Sequelize.DATE, allowNull: false },
      end_time: { type: Sequelize.DATE },
      total_duration: { type: Sequelize.INTEGER, defaultValue: 0 },
      start_level: { type: Sequelize.INTEGER, defaultValue: 0 },
      end_level: { type: Sequelize.INTEGER, defaultValue: 0 },
      level_delta: { type: Sequelize.INTEGER, defaultValue: 0 },
      user_rating: { type: Sequelize.TINYINT, defaultValue: 0 },
      user_feedback: { type: Sequelize.TEXT },
      createdAt: { type: Sequelize.DATE, allowNull: false },
      updatedAt: { type: Sequelize.DATE, allowNull: false }
    })
  },
  down: async (queryInterface) => {
    await queryInterface.dropTable('sessions')
  }
}
