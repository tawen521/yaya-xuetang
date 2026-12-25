import { writeFileSync } from 'node:fs'
import { ENGLISH_BANK, ENGLISH_SENTENCES } from '../src/data/english'
import { POEMS } from '../src/data/poems'
import { CHINESE_BY_GRADE } from '../src/data/chineseCatalog'
import { PEP_BY_GRADE } from '../src/data/englishPep'
import { XINQIDIAN_BY_GRADE } from '../src/data/englishXinqidian'
import { CHINESE_UNITS, ENGLISH_BOOKS } from '../src/data/textbook'
import { HANZI_BANK } from '../src/data/chinese'

const zhChars = new Set<string>()
for (const item of HANZI_BANK) zhChars.add(item.char)
for (const sem of ['up', 'down'] as const) {
  for (const u of CHINESE_UNITS[sem]) {
    for (const c of u.chars) zhChars.add(c)
  }
}
for (const book of Object.values(CHINESE_BY_GRADE)) {
  if (!book) continue
  for (const sem of ['up', 'down'] as const) {
    for (const u of book[sem]) {
      for (const c of u.chars) zhChars.add(c)
    }
  }
}

const enWords = new Set<string>()
for (const w of ENGLISH_BANK) enWords.add(w.en.toLowerCase())
for (const book of Object.values(ENGLISH_BOOKS)) {
  for (const sem of ['up', 'down'] as const) {
    for (const u of book.units[sem]) {
      for (const w of u.words) enWords.add(w.en.toLowerCase())
    }
  }
}
for (const catalog of [XINQIDIAN_BY_GRADE, PEP_BY_GRADE]) {
  for (const book of Object.values(catalog)) {
    if (!book) continue
    for (const sem of ['up', 'down'] as const) {
      for (const u of book[sem]) {
        for (const w of u.words) enWords.add(w.en.toLowerCase())
      }
    }
  }
}

const enSentences = new Set<string>()
for (const s of ENGLISH_SENTENCES) enSentences.add(s.prompt.replace('____', s.answer))
for (const book of Object.values(ENGLISH_BOOKS)) {
  for (const sem of ['up', 'down'] as const) {
    for (const u of book.units[sem]) {
      for (const s of u.sentences) enSentences.add(s.prompt.replace('____', s.answer))
    }
  }
}
for (const catalog of [XINQIDIAN_BY_GRADE, PEP_BY_GRADE]) {
  for (const book of Object.values(catalog)) {
    if (!book) continue
    for (const sem of ['up', 'down'] as const) {
      for (const u of book[sem]) {
        for (const s of u.sentences) enSentences.add(s.prompt.replace('____', s.answer))
      }
    }
  }
}

const poemLines = new Set<string>()
for (const p of POEMS) {
  for (const l of p.lines) poemLines.add(l)
}

const payload = {
  zhChars: [...zhChars].sort(),
  enWords: [...enWords].sort(),
  enSentences: [...enSentences].sort(),
  poemLines: [...poemLines].sort(),
}

writeFileSync('/tmp/yaya-voice-items.json', JSON.stringify(payload, null, 2), 'utf8')
console.log('Exported voice items:', {
  zhChars: payload.zhChars.length,
  enWords: payload.enWords.length,
  enSentences: payload.enSentences.length,
  poemLines: payload.poemLines.length,
})
