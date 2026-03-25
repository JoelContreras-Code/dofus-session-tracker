require('dotenv').config()
const initDb = require('../../../src/config/initDb')
const { Session, Activity } = require('../../../src/models')
const { computeAndSaveMetrics } = require('../../../src/services/metricsService')

export default async function handler(req, res) {
  await initDb()

  if (req.method === 'GET') {
    try {
      const sessions = await Session.findAll({
        order: [['createdAt', 'DESC']],
        include: [{ model: Activity, as: 'activities' }]
      })
      return res.status(200).json(sessions)
    } catch (err) {
      return res.status(500).json({ error: err.message })
    }
  }

  if (req.method === 'POST') {
    try {
      const session = await Session.create(req.body)
      await computeAndSaveMetrics(session.id)
      return res.status(201).json(session)
    } catch (err) {
      return res.status(500).json({ error: err.message })
    }
  }

  res.setHeader('Allow', ['GET', 'POST'])
  res.status(405).end(`Method ${req.method} Not Allowed`)
}
