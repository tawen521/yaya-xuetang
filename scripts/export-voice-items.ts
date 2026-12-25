import { writeFileSync } from 'node:fs'
import { ENGLISH_SENTENCES, ENGLISH_WORDS } from '../src/data/english'
import { POEMS } from '../src/data/poems'
import { CHINESE_UNITS, ENGLISH_BOOKS } from '../src/data/textbook'

const zhChars = new Set<string>()
for (const sem of ['up', 'down'] as const) {
  for (const u of CHINESE_UNITS[sem]) {
    for (const c of u.chars) zhChars.add(c)
  }
}

const enWords = new Set<string>()
for (const w of ENGLISH_WORDS) enWords.add(w.en.toLowerCase())
for (const book of Object.values(ENGLISH_BOOKS)) {
  for (const sem of ['up', 'down'] as const) {
    for (const u of book.units[sem]) {
      for (const w of u.words) enWords.add(w.en.toLowerCase())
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
