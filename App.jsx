import { useState, useRef } from 'react'
import './App.css'
import moods from './data/moods.js'
import ParticleCanvas  from './components/ParticleCanvas.jsx'
import MoodFace        from './components/MoodFace.jsx'
import MoodButtons     from './components/MoodButtons.jsx'
import IntensitySlider from './components/IntensitySlider.jsx'
import Journal         from './components/Journal.jsx'
import LogList         from './components/LogList.jsx'
import Stats           from './components/Stats.jsx'

export default function App() {
  const [current, setCurrent]     = useState('happy')
  const [intensity, setIntensity] = useState(7)
  const [logs, setLogs]           = useState([])
  const [note, setNote]           = useState('')
  const [popKey, setPopKey]       = useState(0)
  const canvasRef                 = useRef(null)

  const mood = moods[current]

  function triggerParticles(emoji) {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    canvas.width  = canvas.offsetWidth
    canvas.height = canvas.offsetHeight
    let particles = []
    const cx = canvas.width / 2
    const cy = 100
    for (let i = 0; i < 20; i++) {
      const angle = Math.random() * Math.PI * 2
      const speed = 1.5 + Math.random() * 2.5
      particles.push({
        x: cx, y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1,
        size: 14 + Math.random() * 10,
        life: 0,
        maxLife: 60 + Math.random() * 40,
        emoji,
      })
    }
    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles = particles.filter(p => p.life < p.maxLife)
      particles.forEach(p => {
        p.x += p.vx
        p.y += p.vy
        p.vy += 0.06
        p.life++
        ctx.globalAlpha = 1 - p.life / p.maxLife
        ctx.font = p.size + 'px serif'
        ctx.textAlign = 'center'
        ctx.fillText(p.emoji, p.x, p.y)
      })
      ctx.globalAlpha = 1
      if (particles.length > 0) requestAnimationFrame(animate)
    }
    animate()
  }

  function handleSelectMood(key) {
    setCurrent(key)
    setPopKey(k => k + 1)
    triggerParticles(moods[key].emoji)
  }

  function handleLogMood() {
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    setLogs(prev =>
      [{ ...moods[current], mood: current, note, time, intensity }, ...prev].slice(0, 10)
    )
    setNote('')
    triggerParticles(mood.emoji)
  }

  return (
    <div className="scene" style={{ background: mood.bg }}>
      <ParticleCanvas ref={canvasRef} />
      <MoodFace mood={mood} popKey={popKey} />
      <IntensitySlider intensity={intensity} onChange={setIntensity} />
      <MoodButtons current={current} onSelect={handleSelectMood} />
      <Journal note={note} onChange={setNote} onLog={handleLogMood} />
      <LogList logs={logs} />
      <Stats logs={logs} />
    </div>
  )
}