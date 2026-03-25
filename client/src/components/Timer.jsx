import React from 'react'
import { formatDuration } from '../utils/formatters'

export default function Timer({ elapsed, isRunning }) {
  return (
    <div className="flex flex-col items-center">
      <div className="text-5xl font-mono font-bold text-dofus-gold tracking-widest">
        {formatDuration(elapsed)}
      </div>
      <div className={`mt-2 text-sm font-semibold ${isRunning ? 'text-dofus-green' : 'text-gray-400'}`}>
        {isRunning ? '● EN SESIÓN' : '○ INACTIVO'}
      </div>
    </div>
  )
}
