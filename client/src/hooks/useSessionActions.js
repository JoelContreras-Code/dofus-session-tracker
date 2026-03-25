import { useCallback } from 'react'
import useSessionStore from '../store/sessionStore'
import { createSession, createActivity } from '../services/api'

export function useSessionActions() {
  const store = useSessionStore()

  const finishSession = useCallback(async () => {
    store.stopSession()
    const { activeSession, elapsed, startLevel, endLevel, activities, userRating, userFeedback } = store

    const payload = {
      start_time: activeSession?.start_time,
      end_time: new Date().toISOString(),
      total_duration: elapsed,
      start_level: startLevel,
      end_level: endLevel,
      level_delta: Math.max(0, endLevel - startLevel),
      user_rating: userRating,
      user_feedback: userFeedback
    }

    try {
      const { data: session } = await createSession(payload)
      // Guardar actividades asociadas
      for (const act of activities) {
        await createActivity({ ...act, session_id: session.id })
      }
    } catch (err) {
      console.error('Error guardando sesión:', err)
    }

    store.resetSession()
  }, [store])

  return { finishSession }
}
