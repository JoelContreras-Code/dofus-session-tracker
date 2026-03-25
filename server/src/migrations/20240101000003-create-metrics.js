'use strict'

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('metrics', {
      id: { type: Sequelize.INTEGER, autoIncrement: true, primaryKey: true },
      session_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'sessions', key: 'id' },
        onDelete: 'CASCADE'
      },
      total_dungeons: { type: Sequelize.INTEGER, defaultValue: 0 },
      total_missions: { type: Sequelize.INTEGER, defaultValue: 0 },
      total_combats: { type: Sequelize.INTEGER, defaultValue: 0 },
      level_progress_rate: { type: Sequelize.FLOAT, defaultValue: 0 },
      avg_rating: { type: Sequelize.FLOAT, defaultValue: 0 },
      engagement_score: { type: Sequelize.FLOAT, defaultValue: 0 },
      createdAt: { type: Sequelize.DATE, allowNull: false },
      updatedAt: { type: Sequelize.DATE, allowNull: false }
    })
  },
  down: async (queryInterface) => {
    await queryInterface.dropTable('metrics')
  }
}
