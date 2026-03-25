const { DataTypes } = require('sequelize')
const sequelize = require('../config/database')

const Session = sequelize.define('Session', {
  start_time: { type: DataTypes.DATE, allowNull: false },
  end_time: { type: DataTypes.DATE },
  total_duration: { type: DataTypes.INTEGER, defaultValue: 0 }, // segundos
  start_level: { type: DataTypes.INTEGER, defaultValue: 0 },
  end_level: { type: DataTypes.INTEGER, defaultValue: 0 },
  level_delta: { type: DataTypes.INTEGER, defaultValue: 0 },
  user_rating: { type: DataTypes.TINYINT, defaultValue: 0 },
  user_feedback: { type: DataTypes.TEXT }
}, {
  tableName: 'sessions',
  timestamps: true
})

module.exports = Session
