export default function MoodFace({ mood, popKey }) {
  return (
    <div className="mood-center">
      <span key={popKey} className="mood-emoji pop">{mood.emoji}</span>
      <div className="mood-name" style={{ color: mood.col }}>{mood.name}</div>
      <div className="mood-sub" style={{ color: mood.sub2 }}>{mood.sub}</div>
    </div>
  )
}