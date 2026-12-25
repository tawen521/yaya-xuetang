import type { Progress, Settings } from '../types'

const SETTINGS_KEY = 'yaya-settings-v1'
const PROGRESS_KEY = 'yaya-progress-v1'

export const DEFAULT_SETTINGS: Settings = {
  childName: '',
  semester: 'up',
  homeworkChars: [],
  homeworkEnglish: [],
  mathFocus: 'mix',
  soundOn: true,
}

export const DEFAULT_PROGRESS: Progress = {
  stars: 0,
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
  return readJson(SETTINGS_KEY, DEFAULT_SETTINGS)
}

export function saveSettings(settings: Settings) {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings))
}

export function loadProgress(): Progress {
  const progress = readJson(PROGRESS_KEY, DEFAULT_PROGRESS)
  return {
    stars: progress.stars ?? 0,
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
