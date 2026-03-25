const { DataTypes } = require('sequelize')
const sequelize = require('../config/database')

const Metric = sequelize.define('Metric', {
  session_id: { type: DataTypes.INTEGER, allowNull: false },
  total_dungeons: { type: DataTypes.INTEGER, defaultValue: 0 },
  total_missions: { type: DataTypes.INTEGER, defaultValue: 0 },
  total_combats: { type: DataTypes.INTEGER, defaultValue: 0 },
  level_progress_rate: { type: DataTypes.FLOAT, defaultValue: 0 },
  avg_rating: { type: DataTypes.FLOAT, defaultValue: 0 },
  engagement_score: { type: DataTypes.FLOAT, defaultValue: 0 }
}, {
  tableName: 'metrics',
  timestamps: true
})

module.exports = Metric
