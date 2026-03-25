import React, { useEffect, useState } from 'react'
import { getMetrics } from '../services/api'

function StatCard({ label, value }) {
  return (
    <div className="bg-dofus-panel rounded-xl p-5 flex flex-col items-center">
      <span className="text-3xl font-bold text-dofus-gold">{value ?? '—'}</span>
      <span className="text-gray-400 text-sm mt-1 text-center">{label}</span>
    </div>
  )
}

export default function DashboardPage() {
  const [metrics, setMetrics] = useState(null)

  useEffect(() => {
    getMetrics()
      .then(({ data }) => setMetrics(data))
      .catch(console.error)
  }, [])

  return (
    <div className="max-w-2xl mx-auto p-4 space-y-6">
      <h1 className="text-2xl font-bold text-dofus-gold text-center">📊 Dashboard</h1>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        <StatCard label="Total Mazmorras" value={metrics?.total_dungeons} />
        <StatCard label="Total Misiones" value={metrics?.total_missions} />
        <StatCard label="Total Combates" value={metrics?.total_combats} />
        <StatCard label="Tiempo total (h)" value={metrics?.total_time_hours} />
        <StatCard label="Progreso/h promedio" value={metrics?.level_progress_rate} />
        <StatCard label="Rating promedio" value={metrics?.avg_rating} />
        <StatCard label="Engagement promedio" value={metrics?.engagement_score} />
        <StatCard label="Sesiones totales" value={metrics?.total_sessions} />
      </div>
    </div>
  )
}
