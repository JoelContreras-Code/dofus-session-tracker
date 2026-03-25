import { create } from 'zustand'

const useSessionStore = create((set, get) => ({
  // Estado de sesión activa
  activeSession: null,
  isRunning: false,
  elapsed: 0, // segundos
  intervalId: null,

  // Datos de sesión
  startLevel: 0,
  endLevel: 0,
  activities: [],
  timers: [],
  goals: [],
  userRating: 0,
  userFeedback: '',

  // Historial
  sessions: [],

  // Acciones
  startSession: (startLevel) => {
    const intervalId = setInterval(() => {
      set((s) => ({ elapsed: s.elapsed + 1 }))
    }, 1000)
    set({
      activeSession: { start_time: new Date().toISOString() },
      isRunning: true,
      elapsed: 0,
      startLevel,
      intervalId
    })
  },

  stopSession: () => {
    const { intervalId } = get()
    if (intervalId) clearInterval(intervalId)
    set({ isRunning: false, intervalId: null })
  },

  addActivity: (activity) =>
    set((s) => ({ activities: [...s.activities, { ...activity, id: Date.now() }] })),

  removeActivity: (id) =>
    set((s) => ({ activities: s.activities.filter((a) => a.id !== id) })),

  addGoal: (goal) =>
    set((s) => ({ goals: [...s.goals, { ...goal, id: Date.now() }] })),

  setRating: (rating) => set({ userRating: rating }),
  setFeedback: (feedback) => set({ userFeedback: feedback }),
  setEndLevel: (level) => set({ endLevel: level }),

  setSessions: (sessions) => set({ sessions }),

  resetSession: () => {
    const { intervalId } = get()
    if (intervalId) clearInterval(intervalId)
    set({
      activeSession: null,
      isRunning: false,
      elapsed: 0,
      intervalId: null,
      startLevel: 0,
      endLevel: 0,
      activities: [],
      timers: [],
      goals: [],
      userRating: 0,
      userFeedback: ''
    })
  }
}))

export default useSessionStore
