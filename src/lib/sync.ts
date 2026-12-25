import { HANZI_BY_CHAR } from '../data/chinese'
import {
  CHINESE_BOOK,
  ENGLISH_BOOKS,
  MATH_BOOK,
  chineseUnits,
  clampUnit,
  englishUnits,
  mathUnits,
} from '../data/textbook'
import type { EnglishWord, Hanzi, Settings } from '../types'

export function currentChineseUnit(settings: Settings) {
  const units = chineseUnits(settings.semester)
  return units[clampUnit(settings.chineseUnit, units.length) - 1]
}

export function currentMathUnit(settings: Settings) {
  const units = mathUnits(settings.semester)
  return units[clampUnit(settings.mathUnit, units.length) - 1]
}

export function currentEnglishUnit(settings: Settings) {
  const units = englishUnits(settings.englishBook, settings.semester)
  return units[clampUnit(settings.englishUnit, units.length) - 1]
}

export function syncedChineseUnits(settings: Settings) {
  const units = chineseUnits(settings.semester)
  const current = clampUnit(settings.chineseUnit, units.length)
  return settings.syncScope === 'review' ? units.filter((item) => item.unit <= current) : [units[current - 1]]
}

export function syncedMathUnits(settings: Settings) {
  const units = mathUnits(settings.semester)
  const current = clampUnit(settings.mathUnit, units.length)
  return settings.syncScope === 'review' ? units.filter((item) => item.unit <= current) : [units[current - 1]]
}

export function syncedEnglishUnits(settings: Settings) {
  const units = englishUnits(settings.englishBook, settings.semester)
  const current = clampUnit(settings.englishUnit, units.length)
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
  const semester = settings.semester === 'up' ? '上册' : '下册'
  return {
    chinese: `${CHINESE_BOOK}${semester} · ${chinese.title}`,
    math: `${MATH_BOOK}${semester} · ${math.title}`,
    english: `${ENGLISH_BOOKS[settings.englishBook].name}${semester} · ${english.title}`,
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
    oral: units.map((unit) => unit.oral).filter(Boolean).at(-1) ?? 'addsub',
    compareMax: Math.max(100, ...units.map((unit) => unit.compareMax ?? 0)),
    life: [...new Set(units.flatMap((unit) => unit.life ?? []))],
    remainder: units.some((unit) => unit.remainder),
    hasMul: units.some((unit) => (unit.mulMax ?? 0) >= 2),
    hasDiv: units.some((unit) => (unit.divMax ?? 0) >= 2),
    hasOral: units.some((unit) => Boolean(unit.oral) || unit.games.includes('oral')),
  }
}
