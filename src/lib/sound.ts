let ctx: AudioContext | null = null

function audio(): AudioContext | null {
  if (typeof window === 'undefined') return null
  const Ctor = window.AudioContext || (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
  if (!Ctor) return null
  if (!ctx) ctx = new Ctor()
  if (ctx.state === 'suspended') void ctx.resume()
  return ctx
}

export function unlockAudio() {
  audio()
}

function tone(freq: number, duration: number, type: OscillatorType, gainValue: number) {
  const context = audio()
  if (!context) return
  const osc = context.createOscillator()
  const gain = context.createGain()
  osc.type = type
  osc.frequency.value = freq
  gain.gain.value = gainValue
  osc.connect(gain)
  gain.connect(context.destination)
  osc.start()
  gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + duration)
  osc.stop(context.currentTime + duration)
}

export function playCorrect() {
  tone(660, 0.12, 'triangle', 0.08)
  window.setTimeout(() => tone(880, 0.16, 'triangle', 0.08), 90)
}

export function playWrong() {
  tone(220, 0.18, 'sawtooth', 0.05)
}

export function playTap() {
  tone(520, 0.06, 'sine', 0.04)
}
