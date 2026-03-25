import React, { useState } from 'react'
import useSessionStore from '../store/sessionStore'

const TYPES = ['dungeon', 'mission', 'combat']

export default function ActivityForm() {
  const addActivity = useSessionStore((s) => s.addActivity)
  const [form, setForm] = useState({ type: 'dungeon', name: '', duration: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name.trim()) return
    addActivity({ ...form, duration: Number(form.duration) || 0 })
    setForm({ type: 'dungeon', name: '', duration: '' })
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-wrap gap-2 items-end">
      <select
        value={form.type}
        onChange={(e) => setForm({ ...form, type: e.target.value })}
        className="bg-dofus-accent text-white rounded px-3 py-2 text-sm"
      >
        {TYPES.map((t) => (
          <option key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1)}</option>
        ))}
      </select>
      <input
        type="text"
        placeholder="Nombre"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        className="bg-dofus-accent text-white rounded px-3 py-2 text-sm flex-1 min-w-[120px]"
      />
      <input
        type="number"
        placeholder="Duración (min)"
        value={form.duration}
        onChange={(e) => setForm({ ...form, duration: e.target.value })}
        className="bg-dofus-accent text-white rounded px-3 py-2 text-sm w-32"
      />
      <button
        type="submit"
        className="bg-dofus-gold text-dofus-dark font-bold px-4 py-2 rounded text-sm hover:opacity-90"
      >
        + Agregar
      </button>
    </form>
  )
}
