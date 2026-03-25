const sequelize = require('../config/database')
const Session = require('./Session')
const Activity = require('./Activity')
const Metric = require('./Metric')

// Asociaciones
Session.hasMany(Activity, { foreignKey: 'session_id', as: 'activities' })
Activity.belongsTo(Session, { foreignKey: 'session_id' })

Session.hasOne(Metric, { foreignKey: 'session_id', as: 'metrics' })
Metric.belongsTo(Session, { foreignKey: 'session_id' })

module.exports = { sequelize, Session, Activity, Metric }
