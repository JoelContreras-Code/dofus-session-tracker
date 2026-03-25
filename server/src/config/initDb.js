const { sequelize } = require('../models')

let initialized = false

async function initDb() {
  if (initialized) return
  try {
    await sequelize.authenticate()
    // Solo sync en desarrollo; en producción usar migraciones
    if (process.env.NODE_ENV !== 'production') {
      await sequelize.sync({ alter: true })
    }
    initialized = true
  } catch (err) {
    console.error('DB init error:', err)
    throw err
  }
}

module.exports = initDb
