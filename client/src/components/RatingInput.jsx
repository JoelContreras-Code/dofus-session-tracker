import React from 'react'
import useSessionStore from '../store/sessionStore'

export default function RatingInput() {
  const { userRating, setRating, userFeedback, setFeedback } = useSessionStore()

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <span className="text-sm text-gray-400">Rating:</span>
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            onClick={() => setRating(n)}
            className={`text-2xl transition-transform hover:scale-110 ${
              n <= userRating ? 'text-dofus-gold' : 'text-gray-600'
            }`}
          >
            ★
          </button>
        ))}
      </div>
      <textarea
        placeholder="Feedback de la sesión..."
        value={userFeedback}
        onChange={(e) => setFeedback(e.target.value)}
        rows={2}
        className="bg-dofus-accent text-white rounded px-3 py-2 text-sm resize-none"
      />
    </div>
  )
}
