export default function Journal({ note, onChange, onLog }) {
  return (
    <div className="journal-wrap">
      <textarea
        rows={2}
        placeholder="Add a note about how you're feeling…"
        value={note}
        onChange={e => onChange(e.target.value)}
      />
      <button className="log-btn" onClick={onLog}>Log this mood</button>
    </div>
  )
}