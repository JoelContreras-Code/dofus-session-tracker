import React, { useEffect, useState } from 'react'
import { getSessions } from '../services/api'
import { formatDuration } from '../utils/formatters'

export default function HistoryPage() {
  const [sessions, setSessions] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getSessions()
      .then(({ data }) => setSessions(data))
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <p className="text-center text-gray-400 mt-10">Cargando historial...</p>

  if (!sessions.length)
    return <p className="text-center text-gray-500 mt-10">No hay sesiones guardadas aún.</p>

  return (
    <div className="max-w-2xl mx-auto p-4 space-y-4">
      <h1 className="text-2xl font-bold text-dofus-gold text-center">📜 Historial</h1>
      {sessions.map((s) => (
        <div key={s.id} className="bg-dofus-panel rounded-xl p-4 space-y-1">
          <div className="flex justify-between text-sm text-gray-400">
            <span>{new Date(s.start_time).toLocaleString()}</span>
            <span className="text-dofus-gold font-bold">{formatDuration(s.total_duration)}</span>
          </div>
          <div className="flex gap-4 text-sm mt-1">
            <span>Nivel: <strong className="text-white">{s.start_level} → {s.end_level}</strong></span>
            <span>+{s.level_delta} lvl</span>
            <span>Rating: <strong className="text-dofus-gold">{'★'.repeat(s.user_rating || 0)}</strong></span>
          </div>
          {s.user_feedback && (
            <p className="text-gray-400 text-xs italic">"{s.user_feedback}"</p>
          )}
        </div>
      ))}
    </div>
  )
}
