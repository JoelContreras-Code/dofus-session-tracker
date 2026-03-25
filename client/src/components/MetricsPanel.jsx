import React from 'react'
import { calcMetrics, formatDuration } from '../utils/formatters'
import useSessionStore from '../store/sessionStore'

function Stat({ label, value }) {
  return (
    <div className="bg-dofus-accent rounded-lg p-4 flex flex-col items-center">
      <span className="text-dofus-gold text-2xl font-bold">{value}</span>
      <span className="text-gray-400 text-xs mt-1 text-center">{label}</span>
    </div>
  )
}

export default function MetricsPanel() {
  const { elapsed, startLevel, endLevel, activities, userRating } = useSessionStore()
  const m = calcMetrics({ activities, elapsed, startLevel, endLevel, userRating })

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
      <Stat label="Tiempo total" value={formatDuration(elapsed)} />
      <Stat label="Nivel ganado" value={`+${m.levelDelta}`} />
      <Stat label="Mazmorras" value={m.dungeons} />
      <Stat label="Misiones" value={m.missions} />
      <Stat label="Combates" value={m.combats} />
      <Stat label="Progreso/h" value={m.levelProgressRate} />
      <Stat label="Engagement" value={m.engagementScore} />
      <Stat label="Rating" value={userRating ? `${userRating}/5` : '—'} />
    </div>
  )
}
