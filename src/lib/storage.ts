import { chineseUnits, clampUnit, englishUnits, mathUnits } from '../data/textbook'
import type { HeroId, Progress, Settings, VoicePack } from '../types'

const SETTINGS_KEY = 'yaya-settings-v1'
const PROGRESS_KEY = 'yaya-progress-v1'

const VALID_HEROES: HeroId[] = ['yaya', 'xingchen', 'lingyi', 'linglu']

export const DEFAULT_SETTINGS: Settings = {
  childName: '',
  semester: 'up',
  homeworkChars: [],
  homeworkEnglish: [],
  mathFocus: 'mix',
  soundOn: true,
  voiceOn: true,
  bgmOn: true,
  heroId: 'yaya',
  voicePack: 'classic',
  chineseUnit: 1,
  mathUnit: 1,
  englishUnit: 1,
  englishBook: 'xinqidian',
  syncScope: 'unit',
}

export const DEFAULT_PROGRESS: Progress = {
  stars: 0,
  bestCombo: 0,
  sessions: [],
  skills: {},
}

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    return { ...fallback, ...JSON.parse(raw) } as T
  } catch {
    return fallback
  }
}

export function loadSettings(): Settings {
  const settings = readJson(SETTINGS_KEY, DEFAULT_SETTINGS)
  const semester = settings.semester === 'down' ? 'down' : 'up'
  const englishBook = settings.englishBook === 'pep' ? 'pep' : 'xinqidian'
  const heroId: HeroId = VALID_HEROES.includes(settings.heroId) ? settings.heroId : 'yaya'
  const voicePack: VoicePack = settings.voicePack === 'hype' ? 'hype' : 'classic'
  return {
    ...DEFAULT_SETTINGS,
    ...settings,
    semester,
    heroId,
    voicePack,
    voiceOn: settings.voiceOn !== false,
    bgmOn: settings.bgmOn !== false,
    chineseUnit: clampUnit(settings.chineseUnit || 1, chineseUnits(semester).length),
    mathUnit: clampUnit(settings.mathUnit || 1, mathUnits(semester).length),
    englishUnit: clampUnit(settings.englishUnit || 1, englishUnits(englishBook, semester).length),
    englishBook,
    syncScope: settings.syncScope === 'review' ? 'review' : 'unit',
  }
}

export function saveSettings(settings: Settings) {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings))
}

export function loadProgress(): Progress {
  const progress = readJson(PROGRESS_KEY, DEFAULT_PROGRESS)
  return {
    stars: progress.stars ?? 0,
    bestCombo: progress.bestCombo ?? 0,
    sessions: progress.sessions ?? [],
    skills: progress.skills ?? {},
  }
}

export function saveProgress(progress: Progress) {
  localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress))
}

export function starsForScore(correct: number, total: number): number {
  if (total === 0) return 0
  const ratio = correct / total
  if (ratio >= 0.9) return 3
  if (ratio >= 0.7) return 2
  if (ratio >= 0.4) return 1
  return 0
}
