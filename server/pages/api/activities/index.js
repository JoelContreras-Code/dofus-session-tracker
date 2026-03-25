require('dotenv').config()
const initDb = require('../../../src/config/initDb')
const { Activity } = require('../../../src/models')

export default async function handler(req, res) {
  await initDb()

  if (req.method === 'GET') {
    try {
      const { session_id } = req.query
      const where = session_id ? { session_id } : {}
      const activities = await Activity.findAll({ where, order: [['createdAt', 'ASC']] })
      return res.status(200).json(activities)
    } catch (err) {
      return res.status(500).json({ error: err.message })
    }
  }

  if (req.method === 'POST') {
    try {
      const activity = await Activity.create(req.body)
      return res.status(201).json(activity)
    } catch (err) {
      return res.status(500).json({ error: err.message })
    }
  }

  res.setHeader('Allow', ['GET', 'POST'])
  res.status(405).end(`Method ${req.method} Not Allowed`)
}
