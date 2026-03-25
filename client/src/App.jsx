import React, { useState } from 'react'
import SessionPage from './pages/SessionPage'
import HistoryPage from './pages/HistoryPage'
import DashboardPage from './pages/DashboardPage'

const TABS = [
  { id: 'session', label: '🎮 Sesión' },
  { id: 'dashboard', label: '📊 Dashboard' },
  { id: 'history', label: '📜 Historial' }
]

export default function App() {
  const [tab, setTab] = useState('session')

  return (
    <div className="min-h-screen bg-dofus-dark">
      <nav className="bg-dofus-panel border-b border-dofus-accent">
        <div className="max-w-2xl mx-auto flex">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`flex-1 py-3 text-sm font-semibold transition-colors ${
                tab === t.id
                  ? 'text-dofus-gold border-b-2 border-dofus-gold'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </nav>

      <main className="py-6">
        {tab === 'session' && <SessionPage />}
        {tab === 'dashboard' && <DashboardPage />}
        {tab === 'history' && <HistoryPage />}
      </main>
    </div>
  )
}
