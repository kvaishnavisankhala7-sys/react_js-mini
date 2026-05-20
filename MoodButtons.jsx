import moods from '../data/moods.js'

export default function MoodButtons({ current, onSelect }) {
  return (
    <div className="btn-row">
      {Object.entries(moods).map(([key, m]) => (
        <button
          key={key}
          className={`mood-btn ${current === key ? 'active' : ''}`}
          onClick={() => onSelect(key)}
        >
          <span className="btn-emoji">{m.emoji}</span> {m.name}
        </button>
      ))}
    </div>
  )
}