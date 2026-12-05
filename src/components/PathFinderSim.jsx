import { useEffect, useRef, useState } from 'react'
import { Pause, Play, RotateCcw } from 'lucide-react'
import { useReducedMotion } from 'framer-motion'

const TRACK_POINTS = [
  { x: 90, y: 130 },
  { x: 165, y: 58 },
  { x: 300, y: 62 },
  { x: 380, y: 155 },
  { x: 485, y: 205 },
  { x: 565, y: 130 },
  { x: 495, y: 60 },
  { x: 350, y: 90 },
  { x: 225, y: 195 },
  { x: 120, y: 190 },
]

function sampleClosedTrack(t) {
  const n = TRACK_POINTS.length
  const scaled = ((t % 1) + 1) % 1 * n
  const i1 = Math.floor(scaled) % n
  const i0 = (i1 - 1 + n) % n
  const i2 = (i1 + 1) % n
  const i3 = (i1 + 2) % n
  const u = scaled - Math.floor(scaled)

  const p0 = TRACK_POINTS[i0]
  const p1 = TRACK_POINTS[i1]
  const p2 = TRACK_POINTS[i2]
  const p3 = TRACK_POINTS[i3]

  const u2 = u * u
  const u3 = u2 * u

  const x =
    0.5 *
    (2 * p1.x +
      (-p0.x + p2.x) * u +
      (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * u2 +
      (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * u3)
  const y =
    0.5 *
    (2 * p1.y +
      (-p0.y + p2.y) * u +
      (2 * p0.y - 5 * p1.y + 4 * p2.y - p3.y) * u2 +
      (-p0.y + 3 * p1.y - 3 * p2.y + p3.y) * u3)

  return { x, y }
}

const TRACK_PATH = (() => {
  const steps = 160
  let d = ''
  for (let i = 0; i <= steps; i++) {
    const pt = sampleClosedTrack(i / steps)
    d += `${i === 0 ? 'M' : 'L'}${pt.x.toFixed(1)},${pt.y.toFixed(1)} `
  }
  return `${d}Z`
})()

const GAIN_PRESETS = {
  smooth: { label: 'Tuned PID', kp: 0.24, ki: 0.02, kd: 0.14, wobble: 0.6 },
  under: { label: 'Low Kp', kp: 0.1, ki: 0.01, kd: 0.05, wobble: 1.5 },
  fast: { label: 'Aggressive', kp: 0.42, ki: 0.04, kd: 0.22, wobble: 1.1 },
}

export default function PathFinderSim() {
  const prefersReduced = useReducedMotion()
  const [running, setRunning] = useState(!prefersReduced)
  const [preset, setPreset] = useState('smooth')
  const [botState, setBotState] = useState({
    x: 90,
    y: 130,
    angle: -35,
    error: 0,
    integral: 0,
    leftPwm: 165,
    rightPwm: 165,
    sensors: [0, 0, 1, 1, 0, 0],
  })

  const simRef = useRef({ t: 0, integral: 0, prevError: 0 })

  useEffect(() => {
    if (!running) return
    let rafId = 0
    let lastTime = performance.now()

    const tick = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05)
      lastTime = now

      const gains = GAIN_PRESETS[preset]
      const sim = simRef.current
      sim.t = (sim.t + dt * 0.068) % 1

      const cur = sampleClosedTrack(sim.t)
      const next = sampleClosedTrack(sim.t + 0.005)
      const dx = next.x - cur.x
      const dy = next.y - cur.y
      const angleRad = Math.atan2(dy, dx)
      const angleDeg = (angleRad * 180) / Math.PI

      // Simulated lateral track curvature error + PID correction
      const rawError = Math.sin(sim.t * Math.PI * 10) * 18 * gains.wobble
      sim.integral = Math.max(-50, Math.min(50, sim.integral + rawError * dt * 12))
      const derivative = (rawError - sim.prevError) / Math.max(dt, 0.01)
      sim.prevError = rawError

      const correction = gains.kp * rawError + gains.ki * sim.integral + gains.kd * (derivative * 0.02)
      const baseSpeed = 165
      const leftPwm = Math.round(Math.max(0, Math.min(255, baseSpeed + correction * 4.5)))
      const rightPwm = Math.round(Math.max(0, Math.min(255, baseSpeed - correction * 4.5)))

      // Lateral offset visually damped by PID
      const lateralOffset = rawError * (0.28 / (gains.kp * 3.5))
      const nx = -Math.sin(angleRad) * lateralOffset
      const ny = Math.cos(angleRad) * lateralOffset

      // Map lateral offset to 6 active IR sensors
      const center = 2.5 - Math.max(-2.2, Math.min(2.2, lateralOffset * 0.28))
      const sensors = [0, 1, 2, 3, 4, 5].map((idx) => (Math.abs(idx - center) < 0.95 ? 1 : 0))

      setBotState({
        x: cur.x + nx,
        y: cur.y + ny,
        angle: angleDeg,
        error: Number(rawError.toFixed(1)),
        integral: Number(sim.integral.toFixed(1)),
        leftPwm,
        rightPwm,
        sensors,
      })

      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [running, preset])

  const resetSim = () => {
    simRef.current = { t: 0, integral: 0, prevError: 0 }
    setBotState({
      x: 90,
      y: 130,
      angle: -35,
      error: 0,
      integral: 0,
      leftPwm: 165,
      rightPwm: 165,
      sensors: [0, 0, 1, 1, 0, 0],
    })
  }

  return (
    <div className="pf-sim" aria-label="Interactive PathFinder Bot PID simulation">
      <div className="pf-sim-header">
        <div>
          <small>LIVE PID SIMULATION // ARDUINO UNO + 6-IR ARRAY</small>
          <h3>PathFinder Bot Tracking Loop</h3>
        </div>
        <div className="pf-sim-controls">
          <div className="pf-gain-group" role="group" aria-label="PID gain preset">
            {Object.entries(GAIN_PRESETS).map(([key, item]) => (
              <button
                key={key}
                type="button"
                className={`orb-ctrl-btn ${preset === key ? 'is-active' : ''}`}
                onClick={() => setPreset(key)}
                aria-pressed={preset === key}
              >
                {item.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="orb-ctrl-btn"
            onClick={() => setRunning((r) => !r)}
            aria-label={running ? 'Pause simulation' : 'Play simulation'}
          >
            {running ? <Pause size={12} aria-hidden="true" /> : <Play size={12} aria-hidden="true" />}
            <span>{running ? 'Pause' : 'Play'}</span>
          </button>
          <button type="button" className="orb-ctrl-btn" onClick={resetSim} aria-label="Reset simulation">
            <RotateCcw size={12} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="pf-sim-stage">
        <svg viewBox="0 0 640 260" className="pf-sim-svg" role="img" aria-label="PathFinder Bot following a closed loop track">
          <path d={TRACK_PATH} fill="none" stroke="#2c2432" strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" />
          <path d={TRACK_PATH} fill="none" stroke="#DDE3E8" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.88" />
          <path d={TRACK_PATH} fill="none" stroke="#EAAA00" strokeWidth="1" strokeDasharray="6 8" opacity="0.35" />

          <g transform={`translate(${botState.x}, ${botState.y}) rotate(${botState.angle})`}>
            {/* Differential wheels */}
            <rect x="-14" y="-17" width="12" height="5" rx="1.5" fill="#EAAA00" />
            <rect x="-14" y="12" width="12" height="5" rx="1.5" fill="#EAAA00" />
            {/* Acrylic chassis */}
            <rect x="-18" y="-12" width="36" height="24" rx="4" fill="#211a26" stroke="#DDE3E8" strokeWidth="1.4" />
            {/* Arduino Uno blue board */}
            <rect x="-10" y="-7" width="16" height="14" rx="2" fill="#2563eb" opacity="0.85" />
            {/* 6-Channel IR Sensor Array at front */}
            <rect x="16" y="-14" width="5" height="28" rx="1.5" fill="#100D15" stroke="#765b18" strokeWidth="1" />
            {botState.sensors.map((active, idx) => (
              <circle
                key={idx}
                cx="18.5"
                cy={-10 + idx * 4}
                r="1.4"
                fill={active ? '#EAAA00' : '#4a4052'}
              />
            ))}
          </g>
        </svg>
      </div>

      <div className="pf-sim-telemetry">
        <div>
          <small>IR SENSORS (6-CH)</small>
          <div className="pf-ir-leds" aria-label="6 channel IR sensor readings">
            {botState.sensors.map((active, idx) => (
              <span key={idx} className={active ? 'is-on' : ''} />
            ))}
          </div>
        </div>
        <div>
          <small>POS ERROR</small>
          <span>{botState.error > 0 ? `+${botState.error}` : botState.error}</span>
        </div>
        <div>
          <small>INTEGRAL [-50..50]</small>
          <span>{botState.integral}</span>
        </div>
        <div>
          <small>LEFT / RIGHT PWM</small>
          <span className="pf-pwm">
            {botState.leftPwm} / {botState.rightPwm}
          </span>
        </div>
      </div>
    </div>
  )
}
