import React, { useState } from 'react'
import useSessionStore from '../store/sessionStore'
import { useSessionActions } from '../hooks/useSessionActions'
import Timer from '../components/Timer'
import ActivityForm from '../components/ActivityForm'
import ActivityList from '../components/ActivityList'
import MetricsPanel from '../components/MetricsPanel'
import RatingInput from '../components/RatingInput'

export default function SessionPage() {
  const { isRunning, elapsed, startLevel, endLevel, setEndLevel } = useSessionStore()
  const { startSession, stopSession } = useSessionStore()
  const { finishSession } = useSessionActions()
  const [inputLevel, setInputLevel] = useState('')

  const handleStart = () => {
    const level = parseInt(inputLevel) || 0
    startSession(level)
  }

  return (
    <div className="max-w-2xl mx-auto p-4 space-y-6">
      <h1 className="text-2xl font-bold text-dofus-gold text-center">🎮 Sesión Activa</h1>

      <div className="bg-dofus-panel rounded-xl p-6 flex flex-col items-center gap-4">
        <Timer elapsed={elapsed} isRunning={isRunning} />

        {!isRunning ? (
          <div className="flex gap-3 items-center">
            <input
              type="number"
              placeholder="Nivel inicial"
              value={inputLevel}
              onChange={(e) => setInputLevel(e.target.value)}
              className="bg-dofus-accent text-white rounded px-3 py-2 text-sm w-36"
            />
            <button
              onClick={handleStart}
              className="bg-dofus-green text-white font-bold px-6 py-2 rounded hover:opacity-90"
            >
              Iniciar
            </button>
          </div>
        ) : (
          <button
            onClick={stopSession}
            className="bg-yellow-600 text-white font-bold px-6 py-2 rounded hover:opacity-90"
          >
            Pausar
          </button>
        )}
      </div>

      {(isRunning || elapsed > 0) && (
        <>
          <div className="bg-dofus-panel rounded-xl p-4 space-y-3">
            <h2 className="text-dofus-gold font-semibold">Actividades</h2>
            <ActivityForm />
            <ActivityList />
          </div>

          <div className="bg-dofus-panel rounded-xl p-4 space-y-3">
            <h2 className="text-dofus-gold font-semibold">Métricas en tiempo real</h2>
            <div className="flex items-center gap-3 mb-2">
              <span className="text-sm text-gray-400">Nivel final:</span>
              <input
                type="number"
                value={endLevel}
                onChange={(e) => setEndLevel(Number(e.target.value))}
                className="bg-dofus-accent text-white rounded px-3 py-2 text-sm w-24"
              />
            </div>
            <MetricsPanel />
          </div>

          <div className="bg-dofus-panel rounded-xl p-4 space-y-3">
            <h2 className="text-dofus-gold font-semibold">Evaluación</h2>
            <RatingInput />
          </div>

          <button
            onClick={finishSession}
            className="w-full bg-dofus-red text-white font-bold py-3 rounded-xl hover:opacity-90 text-lg"
          >
            Finalizar y Guardar Sesión
          </button>
        </>
      )}
    </div>
  )
}
