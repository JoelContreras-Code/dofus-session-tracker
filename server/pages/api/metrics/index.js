require('dotenv').config()
const initDb = require('../../../src/config/initDb')
const { getGlobalMetrics } = require('../../../src/services/metricsService')

export default async function handler(req, res) {
  await initDb()

  if (req.method === 'GET') {
    try {
      const metrics = await getGlobalMetrics()
      return res.status(200).json(metrics)
    } catch (err) {
      return res.status(500).json({ error: err.message })
    }
  }

  res.setHeader('Allow', ['GET'])
  res.status(405).end(`Method ${req.method} Not Allowed`)
}
