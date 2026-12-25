let ctx: AudioContext | null = null
let bgmGain: GainNode | null = null
let bgmTimer: number | null = null
let bgmEnabled = false
let bgmStep = 0

export function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null
  const Ctor =
    window.AudioContext ||
    (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
  if (!Ctor) return null
  if (!ctx) ctx = new Ctor()
  if (ctx.state === 'suspended') void ctx.resume()
  return ctx
}

export function unlockAudio() {
  const context = getAudioContext()
  if (!context) return
  if (bgmEnabled) {
    ensureBgmGain(context)
    startBgmLoop()
  }
}

function ensureBgmGain(context: AudioContext): GainNode {
  if (!bgmGain) {
    bgmGain = context.createGain()
    bgmGain.gain.value = 0.055
    bgmGain.connect(context.destination)
  }
  return bgmGain
}

export function duckBgm(ducked: boolean) {
  if (!ctx || !bgmGain) return
  const now = ctx.currentTime
  bgmGain.gain.cancelScheduledValues(now)
  bgmGain.gain.setTargetAtTime(ducked ? 0.014 : 0.055, now, 0.08)
}

function note(
  context: AudioContext,
  dest: AudioNode,
  freq: number,
  startOffset: number,
  duration: number,
  type: OscillatorType,
  volume: number,
  endFreq?: number,
) {
  const now = context.currentTime + startOffset
  const osc = context.createOscillator()
  const gain = context.createGain()
  osc.type = type
  osc.frequency.setValueAtTime(freq, now)
  if (endFreq) osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration)
  gain.gain.setValueAtTime(0.0008, now)
  gain.gain.linearRampToValueAtTime(volume, now + 0.012)
  gain.gain.exponentialRampToValueAtTime(0.0006, now + duration)
  osc.connect(gain)
  gain.connect(dest)
  osc.start(now)
  osc.stop(now + duration + 0.02)
}

const BGM_MELODY = [
  523.25, 659.25, 783.99, 659.25,
  587.33, 659.25, 880.0, 783.99,
  523.25, 659.25, 783.99, 1046.5,
  880.0, 783.99, 659.25, 587.33,
]
const BGM_BASS = [261.63, 220.0, 174.61, 196.0]

function startBgmLoop() {
  if (typeof window === 'undefined' || bgmTimer !== null) return
  bgmTimer = window.setInterval(() => {
    if (!bgmEnabled || document.hidden) return
    const context = ctx
    if (!context || context.state !== 'running') return
    const dest = ensureBgmGain(context)
    const melodyFreq = BGM_MELODY[bgmStep % BGM_MELODY.length]
    note(context, dest, melodyFreq, 0, 0.34, 'triangle', 0.42)
    if (bgmStep % 2 === 0) {
      note(context, dest, melodyFreq * 1.5, 0.02, 0.22, 'sine', 0.14)
    }
    if (bgmStep % 4 === 0) {
      const bass = BGM_BASS[Math.floor(bgmStep / 4) % BGM_BASS.length]
      note(context, dest, bass, 0, 1.35, 'sine', 0.55)
    }
    bgmStep += 1
  }, 420)
}

export function setBgmEnabled(enabled: boolean) {
  bgmEnabled = enabled
  if (!enabled) {
    if (bgmTimer !== null) {
      window.clearInterval(bgmTimer)
      bgmTimer = null
    }
    return
  }
  if (ctx) {
    ensureBgmGain(ctx)
    startBgmLoop()
  }
}

export function playTap() {
  const context = getAudioContext()
  if (!context) return
  note(context, context.destination, 680, 0, 0.055, 'triangle', 0.05, 920)
}

export function playHeroSelect() {
  const context = getAudioContext()
  if (!context) return
  ;[523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
    note(context, context.destination, freq, i * 0.055, 0.24, 'triangle', 0.07)
  })
}

export function playBattleStart() {
  const context = getAudioContext()
  if (!context) return
  // War drum thump + heroic brass fifth
  note(context, context.destination, 130, 0, 0.22, 'sine', 0.18, 55)
  note(context, context.destination, 130, 0.16, 0.24, 'sine', 0.16, 55)
  note(context, context.destination, 392.0, 0.08, 0.34, 'sawtooth', 0.045)
  note(context, context.destination, 523.25, 0.2, 0.48, 'triangle', 0.09)
  note(context, context.destination, 783.99, 0.28, 0.52, 'triangle', 0.08)
}

export function playCorrect(combo = 1) {
  const context = getAudioContext()
  if (!context) return
  const scale = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5]
  const base = scale[Math.min(Math.max(0, combo - 1), scale.length - 1)]
  // Skill impact thump + crystalline strike chord
  note(context, context.destination, 180, 0, 0.14, 'sine', 0.14, 70)
  note(context, context.destination, base, 0, 0.18, 'triangle', 0.095)
  note(context, context.destination, base * 1.25, 0.065, 0.22, 'triangle', 0.095)
  note(context, context.destination, base * 1.5, 0.13, 0.28, 'sine', 0.09)
  if (combo >= 3) {
    note(context, context.destination, base * 2, 0.18, 0.34, 'sine', 0.075)
  }
}

export function playWrong() {
  const context = getAudioContext()
  if (!context) return
  // Gentle shield deflect sound, encouraging and never harsh
  note(context, context.destination, 310, 0, 0.14, 'triangle', 0.07, 250)
  note(context, context.destination, 240, 0.1, 0.18, 'sine', 0.065, 200)
}

export function playVictory(isMvp = false) {
  const context = getAudioContext()
  if (!context) return
  const chord = isMvp
    ? [523.25, 659.25, 783.99, 1046.5, 1318.5]
    : [523.25, 659.25, 783.99, 1046.5]
  chord.forEach((freq, i) => {
    note(context, context.destination, freq, i * 0.09, 0.5, 'triangle', 0.095)
    note(context, context.destination, freq / 2, i * 0.09, 0.45, 'sine', 0.055)
  })
}

export function playRankUp() {
  const context = getAudioContext()
  if (!context) return
  ;[392.0, 523.25, 659.25, 783.99, 1046.5, 1567.98].forEach((freq, i) => {
    note(context, context.destination, freq, i * 0.07, 0.55, 'triangle', 0.09)
  })
}
