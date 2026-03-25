import React from 'react'
import useSessionStore from '../store/sessionStore'

const TYPE_COLORS = {
  dungeon: 'text-purple-400',
  mission: 'text-blue-400',
  combat: 'text-red-400'
}

export default function ActivityList() {
  const { activities, removeActivity } = useSessionStore()

  if (!activities.length) {
    return <p className="text-gray-500 text-sm">Sin actividades registradas.</p>
  }

  return (
    <ul className="space-y-2">
      {activities.map((a) => (
        <li key={a.id} className="flex items-center justify-between bg-dofus-accent rounded px-3 py-2 text-sm">
          <span className={`font-semibold ${TYPE_COLORS[a.type] || 'text-white'}`}>
            [{a.type}]
          </span>
          <span className="flex-1 mx-3 text-white">{a.name}</span>
          <span className="text-gray-400">{a.duration} min</span>
          <button
            onClick={() => removeActivity(a.id)}
            className="ml-3 text-dofus-red hover:opacity-80 text-xs"
          >
            ✕
          </button>
        </li>
      ))}
    </ul>
  )
}
