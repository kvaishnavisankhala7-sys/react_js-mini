import { forwardRef } from 'react'

const ParticleCanvas = forwardRef((props, ref) => (
  <canvas className="particle-canvas" ref={ref} />
))

ParticleCanvas.displayName = 'ParticleCanvas'
export default ParticleCanvas