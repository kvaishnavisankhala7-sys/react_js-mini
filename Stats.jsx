import moods from '../data/moods.js'

export default function Stats({ logs }) {
  if (logs.length === 0) return null

  const counts = {}
  let totalInt = 0
  logs.forEach(l => {
    counts[l.mood] = (counts[l.mood] || 0) + 1
    totalInt += l.intensity
  })
  const top = Object.entries(counts).sort((a, b) => b[1] - a[1])[0]

  return (
    <div className="stats-row">
      <div className="stat-card">
        <div className="stat-val">{logs.length}</div>
        <div className="stat-lbl">Entries</div>
      </div>
      <div className="stat-card">
        <div className="stat-val">{top ? moods[top[0]].emoji : '—'}</div>
        <div className="stat-lbl">Top mood</div>
      </div>
      <div className="stat-card">
        <div className="stat-val">{(totalInt / logs.length).toFixed(1)}</div>
        <div className="stat-lbl">Avg intensity</div>
      </div>
    </div>
  )
}