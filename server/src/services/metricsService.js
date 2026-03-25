const { Session, Activity, Metric } = require('../models')
const { Op } = require('sequelize')

/**
 * Calcula y guarda métricas para una sesión dada
 */
async function computeAndSaveMetrics(sessionId) {
  const session = await Session.findByPk(sessionId, {
    include: [{ model: Activity, as: 'activities' }]
  })
  if (!session) return null

  const activities = session.activities || []
  const dungeons = activities.filter((a) => a.type === 'dungeon').length
  const missions = activities.filter((a) => a.type === 'mission').length
  const combats = activities.filter((a) => a.type === 'combat').length
  const totalHours = session.total_duration / 3600
  const levelProgressRate = totalHours > 0 ? session.level_delta / totalHours : 0
  const avgRating = session.user_rating || 0
  const engagementScore =
    avgRating > 0
      ? (dungeons * 2 + combats + session.level_delta * 3) * (avgRating / 5)
      : 0

  const [metric] = await Metric.upsert({
    session_id: sessionId,
    total_dungeons: dungeons,
    total_missions: missions,
    total_combats: combats,
    level_progress_rate: parseFloat(levelProgressRate.toFixed(2)),
    avg_rating: avgRating,
    engagement_score: parseFloat(engagementScore.toFixed(2))
  })

  return metric
}

/**
 * Agrega métricas globales de todas las sesiones
 */
async function getGlobalMetrics() {
  const sessions = await Session.findAll({
    include: [{ model: Activity, as: 'activities' }]
  })

  if (!sessions.length) return {}

  let totalDungeons = 0, totalMissions = 0, totalCombats = 0
  let totalDuration = 0, totalRating = 0, totalEngagement = 0

  for (const s of sessions) {
    const acts = s.activities || []
    totalDungeons += acts.filter((a) => a.type === 'dungeon').length
    totalMissions += acts.filter((a) => a.type === 'mission').length
    totalCombats += acts.filter((a) => a.type === 'combat').length
    totalDuration += s.total_duration || 0
    totalRating += s.user_rating || 0
  }

  const totalHours = totalDuration / 3600
  const totalLevelDelta = sessions.reduce((acc, s) => acc + (s.level_delta || 0), 0)
  const avgRating = (totalRating / sessions.length).toFixed(2)
  const levelProgressRate = totalHours > 0 ? (totalLevelDelta / totalHours).toFixed(2) : 0
  const engagementScore = avgRating > 0
    ? ((totalDungeons * 2 + totalCombats + totalLevelDelta * 3) * (avgRating / 5)).toFixed(2)
    : 0

  return {
    total_sessions: sessions.length,
    total_dungeons: totalDungeons,
    total_missions: totalMissions,
    total_combats: totalCombats,
    total_time_hours: totalHours.toFixed(2),
    level_progress_rate: levelProgressRate,
    avg_rating: avgRating,
    engagement_score: engagementScore
  }
}

module.exports = { computeAndSaveMetrics, getGlobalMetrics }
