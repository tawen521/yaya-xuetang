import { VOICE_MANIFEST, type SpriteName } from '../data/voiceManifest'
import type { HeroId, VoicePack } from '../types'
import { duckBgm, getAudioContext } from './sound'

const bufferCache = new Map<SpriteName, AudioBuffer>()
const loadingCache = new Map<SpriteName, Promise<AudioBuffer | null>>()

type Channel = 'announcer' | 'question'
const activeSource: Record<Channel, AudioBufferSourceNode | null> = {
  announcer: null,
  question: null,
}
let activeCount = 0
let synthUnlocked = false

const ANNOUNCER_FALLBACK_TEXT: Record<string, string> = {
  welcome: '欢迎来到芽芽峡谷！',
  start: '全军出击！答题开始！',
  first_blood: '第一滴血！漂亮开局！',
  double_kill: '二连击破！势不可挡！',
  triple_kill: '三连决胜！太厉害了！',
  quadra_kill: '四连超凡！无人能挡！',
  penta_kill: '五连绝世！天下无双！',
  legendary: '超神啦！全场最强！',
  good_1: '干得漂亮！',
  good_2: '命中目标！',
  good_3: '漂亮操作！',
  encourage_1: '稳住，我们能赢！',
  encourage_2: '别灰心，看讲解马上学会！',
  encourage_3: '再来一题，逆风翻盘！',
  victory: '胜利！恭喜你赢得本局！',
  mvp: '胜利！你是本局MVP！',
  rank_up: '恭喜晋级！段位提升啦！',
  finish_try: '闯关完成！再练一局拿三星！',
}

async function fetchSprite(name: SpriteName): Promise<Response | null> {
  for (const url of [`/audio/${name}.mp3`, `/__cursor/assets/audio/${name}.mp3`]) {
    try {
      const res = await fetch(url)
      if (res.ok) return res
    } catch {
      // Try the published asset path when the repository copy is absent.
    }
  }
  return null
}

async function loadSprite(name: SpriteName): Promise<AudioBuffer | null> {
  const cached = bufferCache.get(name)
  if (cached) return cached
  const inflight = loadingCache.get(name)
  if (inflight) return inflight

  const promise = (async () => {
    try {
      const context = getAudioContext()
      if (!context) return null
      const res = await fetchSprite(name)
      if (!res) return null
      const data = await res.arrayBuffer()
      const decoded = await context.decodeAudioData(data)
      bufferCache.set(name, decoded)
      return decoded
    } catch {
      return null
    } finally {
      loadingCache.delete(name)
    }
  })()

  loadingCache.set(name, promise)
  return promise
}

export function preloadSprites(names: SpriteName[]) {
  for (const name of names) void loadSprite(name)
}

function stopChannel(channel: Channel) {
  const prev = activeSource[channel]
  if (prev) {
    try {
      prev.stop()
    } catch {
      // ignore already-stopped node
    }
    activeSource[channel] = null
  }
}

async function playSpriteSlice(
  sprite: SpriteName,
  key: string,
  channel: Channel,
  volume = 1.0,
): Promise<boolean> {
  const slice = VOICE_MANIFEST[sprite]?.[key]
  if (!slice) return false
  const context = getAudioContext()
  if (!context) return false
  const buffer = await loadSprite(sprite)
  if (!buffer) return false
  if (context.state === 'suspended') {
    try {
      await context.resume()
    } catch {
      return false
    }
  }

  stopChannel(channel)
  const [start, duration] = slice
  const source = context.createBufferSource()
  const gain = context.createGain()
  source.buffer = buffer

  const now = context.currentTime
  const playDur = Math.min(duration + 0.04, Math.max(0.05, buffer.duration - start))
  gain.gain.setValueAtTime(0.001, now)
  gain.gain.linearRampToValueAtTime(volume, now + 0.01)
  gain.gain.setValueAtTime(volume, now + Math.max(0.02, playDur - 0.025))
  gain.gain.linearRampToValueAtTime(0.001, now + playDur)

  source.connect(gain)
  gain.connect(context.destination)
  activeSource[channel] = source
  activeCount += 1
  duckBgm(true)

  source.onended = () => {
    if (activeSource[channel] === source) activeSource[channel] = null
    activeCount = Math.max(0, activeCount - 1)
    if (activeCount === 0) duckBgm(false)
  }

  source.start(now, Math.max(0, start - 0.005), playDur)
  return true
}

function pickBestBrowserVoice(lang: 'zh-CN' | 'en-US'): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !window.speechSynthesis) return null
  const voices = window.speechSynthesis.getVoices()
  const prefix = lang === 'en-US' ? 'en' : 'zh'
  const matches = voices.filter((v) => v.lang.toLowerCase().startsWith(prefix))
  if (matches.length === 0) return null
  const preferred = matches.find((v) =>
    /xiaoxiao|tingting|meijia|siri|jenny|samantha|aria|natural|enhanced|premium/i.test(v.name),
  )
  return preferred ?? matches[0]
}

function speakBrowserFallback(text: string, lang: 'zh-CN' | 'en-US') {
  if (typeof window === 'undefined' || !window.speechSynthesis || !text) return
  unlockSpeech()
  window.speechSynthesis.cancel()
  window.speechSynthesis.resume()
  const utter = new SpeechSynthesisUtterance(text)
  utter.lang = lang
  utter.rate = lang === 'en-US' ? 0.88 : 0.94
  const voice = pickBestBrowserVoice(lang)
  if (voice) utter.voice = voice
  window.setTimeout(() => {
    window.speechSynthesis.resume()
    window.speechSynthesis.speak(utter)
  }, 40)
}

export function unlockSpeech() {
  if (typeof window === 'undefined' || !window.speechSynthesis || synthUnlocked) return
  synthUnlocked = true
  window.speechSynthesis.getVoices()
  window.speechSynthesis.resume()
  const warm = new SpeechSynthesisUtterance(' ')
  warm.volume = 0
  window.speechSynthesis.speak(warm)
}

export function playAnnouncer(key: string, pack: VoicePack = 'classic', enabled = true) {
  if (!enabled) return
  const sprite: SpriteName = pack === 'hype' ? 'announcer-hype' : 'announcer-classic'
  void playSpriteSlice(sprite, key, 'announcer', 1.05).then((ok) => {
    if (!ok && ANNOUNCER_FALLBACK_TEXT[key]) {
      speakBrowserFallback(ANNOUNCER_FALLBACK_TEXT[key], 'zh-CN')
    }
  })
}

export function playHeroVoice(
  heroId: HeroId,
  kind: 'select' | 'cheer' | 'win',
  fallbackText?: string,
  enabled = true,
) {
  if (!enabled) return
  void playSpriteSlice('heroes', `${heroId}:${kind}`, 'announcer', 1.0).then((ok) => {
    if (!ok && fallbackText) {
      speakBrowserFallback(fallbackText, 'zh-CN')
    }
  })
}

export function speak(text: string, lang: 'zh-CN' | 'en-US' = 'zh-CN', enabled = true) {
  if (!enabled || !text) return
  const trimmed = text.trim()
  if (lang === 'en-US') {
    const lower = trimmed.toLowerCase()
    if (VOICE_MANIFEST['english-words'][lower]) {
      void playSpriteSlice('english-words', lower, 'question', 1.05).then((ok) => {
        if (!ok) speakBrowserFallback(trimmed, lang)
      })
      return
    }
    if (VOICE_MANIFEST['english-sentences'][trimmed]) {
      void playSpriteSlice('english-sentences', trimmed, 'question', 1.05).then((ok) => {
        if (!ok) speakBrowserFallback(trimmed, lang)
      })
      return
    }
  } else {
    if (VOICE_MANIFEST['chinese-chars'][trimmed]) {
      void playSpriteSlice('chinese-chars', trimmed, 'question', 1.08).then((ok) => {
        if (!ok) speakBrowserFallback(trimmed, lang)
      })
      return
    }
    if (VOICE_MANIFEST['chinese-poems'][trimmed]) {
      void playSpriteSlice('chinese-poems', trimmed, 'question', 1.05).then((ok) => {
        if (!ok) speakBrowserFallback(trimmed, lang)
      })
      return
    }
  }
  speakBrowserFallback(trimmed, lang)
}

export function stopSpeak() {
  stopChannel('announcer')
  stopChannel('question')
  activeCount = 0
  duckBgm(false)
  if (typeof window !== 'undefined' && window.speechSynthesis) {
    window.speechSynthesis.cancel()
  }
}
