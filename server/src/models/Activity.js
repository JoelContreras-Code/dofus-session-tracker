const { DataTypes } = require('sequelize')
const sequelize = require('../config/database')

const Activity = sequelize.define('Activity', {
  session_id: { type: DataTypes.INTEGER, allowNull: false },
  type: { type: DataTypes.ENUM('dungeon', 'mission', 'combat'), allowNull: false },
  name: { type: DataTypes.STRING, allowNull: false },
  duration: { type: DataTypes.INTEGER, defaultValue: 0 } // minutos
}, {
  tableName: 'activities',
  timestamps: true
})

module.exports = Activity
