/**
 * Convierte segundos a formato HH:MM:SS
 */
export function formatDuration(seconds) {
  const h = Math.floor(seconds / 3600)
  const m = Math.floor((seconds % 3600) / 60)
  const s = seconds % 60
  return [h, m, s].map((v) => String(v).padStart(2, '0')).join(':')
}

/**
 * Calcula métricas locales de una sesión
 */
export function calcMetrics({ activities, elapsed, startLevel, endLevel, userRating }) {
  const levelDelta = Math.max(0, endLevel - startLevel)
  const dungeons = activities.filter((a) => a.type === 'dungeon').length
  const missions = activities.filter((a) => a.type === 'mission').length
  const combats = activities.filter((a) => a.type === 'combat').length
  const totalDuration = elapsed / 3600 // horas

  const levelProgressRate = totalDuration > 0 ? levelDelta / totalDuration : 0
  const avgRating = userRating || 0
  const engagementScore =
    avgRating > 0
      ? (dungeons * 2 + combats + levelDelta * 3) * (avgRating / 5)
      : 0

  return {
    levelDelta,
    dungeons,
    missions,
    combats,
    levelProgressRate: levelProgressRate.toFixed(2),
    engagementScore: engagementScore.toFixed(2)
  }
}
