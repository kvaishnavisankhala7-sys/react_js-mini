export default function LogList({ logs }) {
  if (logs.length === 0) return null

  return (
    <div className="history">
      <h3>Today's log</h3>
      <div className="log-list">
        {logs.map((l, i) => (
          <div className="log-item" key={i}>
            <span className="log-dot">{l.emoji}</span>
            <div className="log-meta">
              <div className="log-top">
                <span className="log-label" style={{ color: l.col }}>{l.name}</span>
                <span className="log-time">{l.time} · intensity {l.intensity}/10</span>
              </div>
              {l.note && <div className="log-note">{l.note}</div>}
              <div
                className="log-bar"
                style={{ width: `${l.intensity * 10}%`, background: l.bar }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}