import { HANZI_BY_CHAR } from '../data/chinese'
import { extraUnits, EXTRA_BOOKS, type ExtraSubject } from '../data/extraSubjects'
import {
  CHINESE_BOOK,
  ENGLISH_BOOKS,
  MATH_BOOK,
  chineseUnits,
  clampUnit,
  englishUnits,
  gradeLabel,
  mathUnits,
} from '../data/textbook'
import type { EnglishWord, Hanzi, Settings, Subject } from '../types'

const EXTRA_UNIT_KEY: Record<ExtraSubject, keyof Settings> = {
  morality: 'moralityUnit',
  science: 'scienceUnit',
  music: 'musicUnit',
  art: 'artUnit',
  pe: 'peUnit',
  labor: 'laborUnit',
  it: 'itUnit',
}

export function isExtraSubject(subject: Subject): subject is ExtraSubject {
  return subject !== 'chinese' && subject !== 'math' && subject !== 'english'
}

export function currentChineseUnit(settings: Settings) {
  const units = chineseUnits(settings.grade, settings.semester)
  return units[clampUnit(settings.chineseUnit, units.length) - 1]
}

export function currentMathUnit(settings: Settings) {
  const units = mathUnits(settings.grade, settings.semester)
  return units[clampUnit(settings.mathUnit, units.length) - 1]
}

export function currentEnglishUnit(settings: Settings) {
  const units = englishUnits(settings.englishBook, settings.grade, settings.semester)
  return units[clampUnit(settings.englishUnit, units.length) - 1]
}

export function currentExtraUnit(settings: Settings, subject: ExtraSubject) {
  const units = extraUnits(subject, settings.grade, settings.semester)
  const current = Number(settings[EXTRA_UNIT_KEY[subject]] ?? 1)
  return units[clampUnit(current, units.length) - 1]
}

export function syncedChineseUnits(settings: Settings) {
  const units = chineseUnits(settings.grade, settings.semester)
  const current = clampUnit(settings.chineseUnit, units.length)
  return settings.syncScope === 'review' ? units.filter((item) => item.unit <= current) : [units[current - 1]]
}

export function syncedMathUnits(settings: Settings) {
  const units = mathUnits(settings.grade, settings.semester)
  const current = clampUnit(settings.mathUnit, units.length)
  return settings.syncScope === 'review' ? units.filter((item) => item.unit <= current) : [units[current - 1]]
}

export function syncedEnglishUnits(settings: Settings) {
  const units = englishUnits(settings.englishBook, settings.grade, settings.semester)
  const current = clampUnit(settings.englishUnit, units.length)
  return settings.syncScope === 'review' ? units.filter((item) => item.unit <= current) : [units[current - 1]]
}

export function syncedExtraUnits(settings: Settings, subject: ExtraSubject) {
  const units = extraUnits(subject, settings.grade, settings.semester)
  const current = clampUnit(Number(settings[EXTRA_UNIT_KEY[subject]] ?? 1), units.length)
  return settings.syncScope === 'review' ? units.filter((item) => item.unit <= current) : [units[current - 1]]
}

export function syncedHanzi(settings: Settings): Hanzi[] {
  const chars = [...new Set(syncedChineseUnits(settings).flatMap((unit) => unit.chars))]
  return chars.map((char) => HANZI_BY_CHAR.get(char)).filter((item): item is Hanzi => Boolean(item))
}

export function syncedPoems(settings: Settings) {
  return [...new Set(syncedChineseUnits(settings).flatMap((unit) => unit.poems))]
}

export function syncedEnglishWords(settings: Settings): EnglishWord[] {
  const words = syncedEnglishUnits(settings).flatMap((unit) => unit.words)
  const seen = new Set<string>()
  return words.filter((item) => {
    const key = item.en.toLowerCase()
    if (seen.has(key)) return false
    seen.add(key)
    return true
  })
}

export function syncedEnglishSentences(settings: Settings) {
  return syncedEnglishUnits(settings).flatMap((unit) => unit.sentences)
}

export function textbookSummary(settings: Settings) {
  const chinese = currentChineseUnit(settings)
  const math = currentMathUnit(settings)
  const english = currentEnglishUnit(settings)
  const book = gradeLabel(settings.grade, settings.semester)
  const extra = Object.fromEntries(
    (Object.keys(EXTRA_BOOKS) as ExtraSubject[]).map((subject) => {
      const unit = currentExtraUnit(settings, subject)
      return [subject, `${EXTRA_BOOKS[subject].book}${book} · ${unit.title}`]
    }),
  ) as Record<ExtraSubject, string>
  return {
    chinese: `${CHINESE_BOOK}${book} · ${chinese.title}`,
    math: `${MATH_BOOK}${book} · ${math.title}`,
    english: `${ENGLISH_BOOKS[settings.englishBook].name}${book} · ${english.title}`,
    ...extra,
    scope: settings.syncScope === 'review' ? '复习到本单元' : '只练本单元',
  }
}

export function mathProfile(settings: Settings) {
  const units = syncedMathUnits(settings)
  const games = [...new Set(units.flatMap((unit) => unit.games))]
  return {
    games,
    mulMax: Math.max(2, ...units.map((unit) => unit.mulMax ?? 0), 2),
    divMax: Math.max(2, ...units.map((unit) => unit.divMax ?? 0), 2),
    oral: units.map((unit) => unit.oral).filter(Boolean).at(-1) ?? defaultOral(settings.grade),
    compareMax: Math.max(0, ...units.map((unit) => unit.compareMax ?? 0)) || defaultCompareMax(settings.grade),
    life: [...new Set(units.flatMap((unit) => unit.life ?? []))],
    remainder: units.some((unit) => unit.remainder),
    hasMul: units.some((unit) => (unit.mulMax ?? 0) >= 2),
    hasDiv: units.some((unit) => (unit.divMax ?? 0) >= 2),
    hasOral: units.some((unit) => Boolean(unit.oral) || unit.games.includes('oral')),
  }
}

export function extraUnitKey(subject: ExtraSubject) {
  return EXTRA_UNIT_KEY[subject]
}

function defaultOral(grade: Settings['grade']) {
  if (grade === 1) return 'within20'
  if (grade === 2) return 'addsub'
  if (grade === 3) return 'mul1'
  if (grade === 4) return 'mul2'
  if (grade === 5) return 'decimal'
  return 'fraction'
}

function defaultCompareMax(grade: Settings['grade']) {
  if (grade === 1) return 20
  if (grade === 2) return 100
  if (grade === 3) return 1000
  if (grade === 4) return 10000
  return 100000
}
