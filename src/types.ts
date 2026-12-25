export type Subject =
  | 'chinese'
  | 'math'
  | 'english'
  | 'morality'
  | 'science'
  | 'music'
  | 'art'
  | 'pe'
  | 'labor'
  | 'it'
export type Grade = 1 | 2 | 3 | 4 | 5 | 6
export type Semester = 'up' | 'down'
export type MathFocus = 'mix' | 'addsub' | 'mul' | 'div' | 'life'
export type EnglishBook = 'xinqidian' | 'pep'
export type SyncScope = 'unit' | 'review'
export type HeroId = 'yaya' | 'xingchen' | 'lingyi' | 'linglu'
export type VoicePack = 'classic' | 'hype'
export type ScreenName = 'home' | 'subject' | 'play' | 'result' | 'parent' | 'report'

export type EnglishWord = {
  en: string
  zh: string
  emoji: string
  topic: string
}

export type Hanzi = {
  char: string
  pinyin: string
  words: string[]
}

export type Question = {
  id: string
  skill: string
  prompt: string
  hint?: string
  visual?: string
  speak?: string
  speakLang?: 'zh-CN' | 'en-US'
  choices?: string[]
  answer: string
  explain: string
  input: 'choice' | 'number' | 'spell'
  letters?: string[]
}

export type GameDef = {
  id: string
  subject: Subject | 'daily'
  title: string
  blurb: string
  emoji: string
}

export type Settings = {
  childName: string
  grade: Grade
  semester: Semester
  homeworkChars: string[]
  homeworkEnglish: EnglishWord[]
  mathFocus: MathFocus
  soundOn: boolean
  voiceOn: boolean
  bgmOn: boolean
  heroId: HeroId
  voicePack: VoicePack
  chineseUnit: number
  mathUnit: number
  englishUnit: number
  moralityUnit: number
  scienceUnit: number
  musicUnit: number
  artUnit: number
  peUnit: number
  laborUnit: number
  itUnit: number
  englishBook: EnglishBook
  syncScope: SyncScope
}

export type SkillStat = {
  correct: number
  total: number
}

export type SessionRecord = {
  at: number
  subject: Subject | 'daily'
  gameId: string
  correct: number
  total: number
  stars: number
  maxCombo?: number
}

export type Progress = {
  stars: number
  bestCombo: number
  sessions: SessionRecord[]
  skills: Record<string, SkillStat>
}

export type PlayResult = {
  subject: Subject | 'daily'
  gameId: string
  gameTitle: string
  correct: number
  total: number
  stars: number
  maxCombo: number
  isMvp: boolean
  rankBefore: string
  rankAfter: string
  rankedUp: boolean
  misses: { prompt: string; answer: string; explain: string }[]
}
