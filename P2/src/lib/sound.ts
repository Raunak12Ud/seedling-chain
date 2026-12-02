import { SEND_SOUND } from "../constants"
import type { SoundKind } from "../types"

let audioCtx: AudioContext | null = null

function getAudio(): AudioContext | null {
  if (!audioCtx) {
    const AC =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext
    if (!AC) return null
    audioCtx = new AC()
  }
  if (audioCtx.state === "suspended") void audioCtx.resume()
  return audioCtx
}

function noiseBurst(
  ctx: AudioContext,
  freq: number,
  q: number,
  dur: number,
  gain: number,
  type: BiquadFilterType,
) {
  const length = Math.floor(ctx.sampleRate * dur)
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / length)
  const source = ctx.createBufferSource()
  source.buffer = buffer
  const filter = ctx.createBiquadFilter()
  filter.type = type
  filter.frequency.value = freq
  filter.Q.value = q
  const amp = ctx.createGain()
  amp.gain.setValueAtTime(gain, ctx.currentTime)
  amp.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur)
  source.connect(filter)
  filter.connect(amp)
  amp.connect(ctx.destination)
  source.start()
}

function tone(
  ctx: AudioContext,
  from: number,
  to: number,
  dur: number,
  gain: number,
  delay = 0,
) {
  const t = ctx.currentTime + delay
  const osc = ctx.createOscillator()
  osc.type = "sine"
  osc.frequency.setValueAtTime(from, t)
  osc.frequency.exponentialRampToValueAtTime(to, t + dur)
  const amp = ctx.createGain()
  amp.gain.setValueAtTime(0.0001, t)
  amp.gain.exponentialRampToValueAtTime(gain, t + 0.012)
  amp.gain.exponentialRampToValueAtTime(0.0001, t + dur)
  osc.connect(amp)
  amp.connect(ctx.destination)
  osc.start(t)
  osc.stop(t + dur + 0.05)
}

export function playSound(kind: SoundKind) {
  if (kind === "send") {
    const audio = new Audio(SEND_SOUND)
    audio.volume = 0.6
    void audio.play().catch(() => playSound("chime"))
    return
  }
  const ctx = getAudio()
  if (!ctx) return
  if (kind === "rustle") noiseBurst(ctx, 4200, 0.8, 0.12, 0.05, "bandpass")
  if (kind === "tick") tone(ctx, 520, 380, 0.07, 0.05)
  if (kind === "drop") tone(ctx, 880, 360, 0.16, 0.06)
  if (kind === "wind") noiseBurst(ctx, 500, 0.5, 0.55, 0.035, "lowpass")
  if (kind === "chime") {
    tone(ctx, 659, 659, 0.5, 0.04)
    tone(ctx, 880, 880, 0.6, 0.035, 0.12)
    tone(ctx, 1175, 1175, 0.7, 0.025, 0.26)
  }
}
