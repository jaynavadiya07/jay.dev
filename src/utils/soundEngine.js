/**
 * Lightweight Web Audio API Ambient Instrumental Music Engine for JAY.DEV.
 * Generates a calm, soft lo-fi pentatonic Rhodes/music-box loop with gentle echo.
 */

class InstrumentalSoundEngine {
  constructor() {
    this.ctx = null
    this.masterGain = null
    this.delayNode = null
    this.isPlaying = false
    this.stepTimer = null
    this.stepIndex = 0
    // Gentle Cmaj9 / Am9 pentatonic melody (Hz) — calm & lightweight
    this.melody = [
      261.63, // C4
      329.63, // E4
      392.0,  // G4
      493.88, // B4
      392.0,  // G4
      329.63, // E4
      293.66, // D4
      220.0,  // A3
      261.63, // C4
      329.63, // E4
      440.0,  // A4
      392.0,  // G4
      329.63, // E4
      293.66, // D4
      246.94, // B3
      196.0,  // G3
    ]
  }

  ensureContext() {
    if (typeof window === 'undefined') return null
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext
      if (!AudioCtx) return null
      this.ctx = new AudioCtx()

      this.masterGain = this.ctx.createGain()
      this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime)
      this.masterGain.connect(this.ctx.destination)

      // Subtle warm delay echo
      this.delayNode = this.ctx.createDelay(1.0)
      this.delayNode.delayTime.setValueAtTime(0.38, this.ctx.currentTime)
      const feedback = this.ctx.createGain()
      feedback.gain.setValueAtTime(0.28, this.ctx.currentTime)
      const echoFilter = this.ctx.createBiquadFilter()
      echoFilter.type = 'lowpass'
      echoFilter.frequency.setValueAtTime(900, this.ctx.currentTime)

      this.delayNode.connect(echoFilter)
      echoFilter.connect(feedback)
      feedback.connect(this.delayNode)
      echoFilter.connect(this.masterGain)
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume()
    }
    return this.ctx
  }

  playNote(freq) {
    if (!this.ctx || !this.masterGain || !this.isPlaying) return
    const now = this.ctx.currentTime

    const osc = this.ctx.createOscillator()
    const subOsc = this.ctx.createOscillator()
    const noteGain = this.ctx.createGain()

    osc.type = 'sine'
    osc.frequency.setValueAtTime(freq, now)

    subOsc.type = 'sine'
    subOsc.frequency.setValueAtTime(freq * 0.5, now)

    const subGain = this.ctx.createGain()
    subGain.gain.setValueAtTime(0.22, now)

    noteGain.gain.setValueAtTime(0.0001, now)
    noteGain.gain.linearRampToValueAtTime(0.14, now + 0.04)
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.35)

    osc.connect(noteGain)
    subOsc.connect(subGain)
    subGain.connect(noteGain)

    noteGain.connect(this.masterGain)
    if (this.delayNode) noteGain.connect(this.delayNode)

    osc.start(now)
    subOsc.start(now)
    osc.stop(now + 1.4)
    subOsc.stop(now + 1.4)
  }

  start() {
    const ctx = this.ensureContext()
    if (!ctx || this.isPlaying) return false
    this.isPlaying = true
    const now = ctx.currentTime
    this.masterGain.gain.cancelScheduledValues(now)
    this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now)
    this.masterGain.gain.linearRampToValueAtTime(0.28, now + 0.6)

    this.playNote(this.melody[this.stepIndex])
    this.stepTimer = window.setInterval(() => {
      this.stepIndex = (this.stepIndex + 1) % this.melody.length
      this.playNote(this.melody[this.stepIndex])
    }, 680)
    return true
  }

  stop() {
    if (!this.isPlaying) return
    this.isPlaying = false
    if (this.stepTimer) {
      clearInterval(this.stepTimer)
      this.stepTimer = null
    }
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime
      this.masterGain.gain.cancelScheduledValues(now)
      this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now)
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35)
    }
  }

  toggle() {
    if (this.isPlaying) {
      this.stop()
      return false
    }
    return this.start()
  }

  playCardChime(pitchOffset = 0) {
    if (!this.isPlaying || !this.ctx || !this.masterGain) return
    const now = this.ctx.currentTime
    const osc = this.ctx.createOscillator()
    const gain = this.ctx.createGain()
    osc.type = 'sine'
    osc.frequency.setValueAtTime(523.25 + (pitchOffset % 6) * 35, now)
    gain.gain.setValueAtTime(0.0001, now)
    gain.gain.linearRampToValueAtTime(0.07, now + 0.02)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22)
    osc.connect(gain)
    gain.connect(this.masterGain)
    osc.start(now)
    osc.stop(now + 0.25)
  }
}

export const soundEngine = new InstrumentalSoundEngine()
