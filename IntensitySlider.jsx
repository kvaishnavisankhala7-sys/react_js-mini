export default function IntensitySlider({ intensity, onChange }) {
  return (
    <div className="intensity-row">
      <label>Intensity</label>
      <input
        type="range"
        min={1} max={10} step={1}
        value={intensity}
        onChange={e => onChange(Number(e.target.value))}
      />
      <span className="intensity-val">{intensity}</span>
    </div>
  )
}