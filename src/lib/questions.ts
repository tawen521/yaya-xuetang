import { HANZI_BANK, HANZI_BY_CHAR, MEASURE_WORDS, SYNONYMS } from '../data/chinese'
import { ENGLISH_BANK, ENGLISH_BY_EN, ENGLISH_SENTENCES } from '../data/english'
import { EXTRA_BOOKS, type ExtraSubject } from '../data/extraSubjects'
import { POEMS } from '../data/poems'
import { READINGS } from '../data/reading'
import type { EnglishWord, Hanzi, Question, Settings, Subject } from '../types'
import { pick, pickMany, randInt, shuffle, uniqueChoices } from './random'
import {
  isExtraSubject,
  currentMathUnit,
  mathProfile,
  syncedEnglishSentences,
  syncedEnglishWords,
  syncedExtraUnits,
  syncedHanzi,
  syncedPoems,
} from './sync'

const ROUND = 8

function qid(prefix: string, index: number) {
  return `${prefix}-${index}-${Math.random().toString(36).slice(2, 7)}`
}

function recognizedHomeworkHanzi(settings: Settings): Hanzi[] {
  const seen = new Set<string>()
  const found: Hanzi[] = []
  for (const char of settings.homeworkChars) {
    const item = HANZI_BY_CHAR.get(char)
    if (item && !seen.has(char)) {
      seen.add(char)
      found.push(item)
    }
  }
  return found
}

function unitHanzi(settings: Settings): Hanzi[] {
  const unit = syncedHanzi(settings)
  return unit.length >= 4 ? unit : HANZI_BANK
}

function homeworkHanzi(settings: Settings): Hanzi[] {
  const found = recognizedHomeworkHanzi(settings)
  const base = unitHanzi(settings)
  if (found.length === 0) return base
  const extras = base.filter((item) => !found.some((entry) => entry.char === item.char))
  return [...found, ...extras]
}

function pickHanzi(settings: Settings, count: number): Hanzi[] {
  const homework = recognizedHomeworkHanzi(settings)
  const unit = unitHanzi(settings)
  if (homework.length === 0) return fillPick(unit, count)
  const chosen = pickMany(homework, Math.min(count, homework.length))
  if (chosen.length >= count) return chosen
  const extras = unit.filter((item) => !homework.some((entry) => entry.char === item.char))
  return [...chosen, ...fillPick(extras.length ? extras : unit, count - chosen.length)]
}

function unitEnglish(settings: Settings): EnglishWord[] {
  const unit = syncedEnglishWords(settings)
  return unit.length >= 4 ? unit : ENGLISH_BANK
}

function englishPool(settings: Settings): EnglishWord[] {
  const base = unitEnglish(settings)
  if (settings.homeworkEnglish.length === 0) return base
  const extras = base.filter(
    (item) => !settings.homeworkEnglish.some((entry) => entry.en === item.en),
  )
  return [...settings.homeworkEnglish, ...extras]
}

function choicePool(primary: string[], fallback: string[]) {
  const unique = [...new Set(primary)]
  return unique.length >= 4 ? unique : [...unique, ...fallback]
}

function fillPick<T>(items: T[], count: number): T[] {
  if (items.length === 0) return []
  const chosen = pickMany(items, Math.min(count, items.length))
  while (chosen.length < count) chosen.push(pick(items))
  return chosen
}

function pickEnglish(settings: Settings, count: number): EnglishWord[] {
  const homework = settings.homeworkEnglish
  const unit = unitEnglish(settings)
  if (homework.length === 0) return fillPick(unit, count)
  const chosen = pickMany(homework, Math.min(count, homework.length))
  if (chosen.length >= count) return chosen
  const extras = unit.filter((item) => !homework.some((entry) => entry.en === item.en))
  return [...chosen, ...fillPick(extras.length ? extras : unit, count - chosen.length)]
}

const CN_NUM = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九']

function koujue(a: number, b: number): string {
  const x = Math.min(a, b)
  const y = Math.max(a, b)
  const product = x * y
  const head = `${CN_NUM[x]}${CN_NUM[y]}`
  if (product < 10) return `${head}得${CN_NUM[product]}`
  if (product === 10) return `${head}一十`
  if (product < 20) return `${head}十${CN_NUM[product % 10]}`
  const tens = Math.floor(product / 10)
  const ones = product % 10
  return ones ? `${head}${CN_NUM[tens]}十${CN_NUM[ones]}` : `${head}${CN_NUM[tens]}十`
}

function poemsFor(settings: Settings) {
  const titles = syncedPoems(settings)
  return POEMS.filter((poem) => titles.includes(poem.title))
}

function chinesePinyin(settings: Settings, count: number): Question[] {
  const bank = homeworkHanzi(settings)
  return pickHanzi(settings, count).map((item, index) => ({
    id: qid('pinyin', index),
    skill: '拼音认字',
    prompt: '看拼音，选出正确的汉字',
    visual: item.pinyin,
    speak: item.char,
    speakLang: 'zh-CN',
    choices: uniqueChoices(
      item.char,
      choicePool(
        bank.map((entry) => entry.char),
        HANZI_BANK.map((entry) => entry.char),
      ),
    ),
    answer: item.char,
    explain: `${item.pinyin} 是“${item.char}”，可以组词：${item.words.join('、')}`,
    input: 'choice',
  }))
}

function chineseReadChar(settings: Settings, count: number): Question[] {
  const bank = homeworkHanzi(settings)
  return pickHanzi(settings, count).map((item, index) => ({
    id: qid('read-char', index),
    skill: '看字读音',
    prompt: '这个字读什么？',
    visual: item.char,
    speak: item.char,
    speakLang: 'zh-CN',
    choices: uniqueChoices(
      item.pinyin,
      choicePool(
        bank.map((entry) => entry.pinyin),
        HANZI_BANK.map((entry) => entry.pinyin),
      ),
    ),
    answer: item.pinyin,
    explain: `“${item.char}”读 ${item.pinyin}。`,
    input: 'choice',
  }))
}

function chineseWords(settings: Settings, count: number): Question[] {
  const bank = homeworkHanzi(settings).filter((item) => item.words.length > 0)
  const picked = pickHanzi(settings, count).filter((item) => item.words.length > 0)
  const items =
    picked.length >= count
      ? picked.slice(0, count)
      : [
          ...picked,
          ...pickMany(
            bank.filter((item) => !picked.some((entry) => entry.char === item.char)),
            count - picked.length,
          ),
        ]
  return items.map((item, index) => {
    const answer = pick(item.words)
    const distractors = shuffle(
      choicePool(
        bank.flatMap((entry) => entry.words),
        HANZI_BANK.flatMap((entry) => entry.words),
      ).filter((word) => !word.includes(item.char)),
    )
    return {
      id: qid('words', index),
      skill: '组词',
      prompt: `哪个词语里有“${item.char}”？`,
      visual: item.char,
      speak: item.char,
      speakLang: 'zh-CN' as const,
      choices: uniqueChoices(answer, distractors),
      answer,
      explain: `“${item.char}”可以组成：${item.words.join('、')}`,
      input: 'choice' as const,
    }
  })
}

function chinesePoem(settings: Settings, count: number): Question[] {
  const poems = poemsFor(settings)
  if (poems.length === 0) {
    return chinesePinyin(settings, count).map((question) => ({
      ...question,
      skill: '本单元识字',
    }))
  }
  const lines = shuffle(poems.flatMap((poem) => poem.lines.map((line) => ({ poem, line }))))
  const questions: Question[] = []
  for (const item of lines) {
    if (questions.length >= count) break
    const { poem, line } = item
    const chars = [...line].filter((ch) => /[\u4e00-\u9fff]/.test(ch))
    if (chars.length < 2) continue
    const blank = pick(chars)
    const shown = line.replace(blank, '＿')
    const pool = poems.flatMap((item) => item.lines.flatMap((poemLine) => [...poemLine])).filter((ch) =>
      /[\u4e00-\u9fff]/.test(ch),
    )
    questions.push({
      id: qid('poem', questions.length),
      skill: '古诗填空',
      prompt: `${poem.title} · ${poem.author}`,
      hint: shown,
      visual: '📜',
      speak: line,
      speakLang: 'zh-CN',
      choices: uniqueChoices(blank, pool),
      answer: blank,
      explain: `原句是：${line}`,
      input: 'choice',
    })
  }
  return questions
}

function chineseSynonym(count: number): Question[] {
  return pickMany(SYNONYMS, count).map((item, index) => {
    const pool = SYNONYMS.filter((entry) => entry.kind === item.kind).map((entry) => entry.answer)
    return {
      id: qid('synonym', index),
      skill: item.kind,
      prompt: `“${item.word}”的${item.kind}是？`,
      visual: item.word,
      choices: uniqueChoices(item.answer, pool),
      answer: item.answer,
      explain: `${item.word}的${item.kind}是${item.answer}。`,
      input: 'choice',
    }
  })
}

function chineseMeasure(count: number): Question[] {
  return pickMany(MEASURE_WORDS, count).map((item, index) => ({
    id: qid('measure', index),
    skill: '量词',
    prompt: `一（  ）${item.noun}`,
    visual: item.noun,
    choices: uniqueChoices(
      item.measure,
      MEASURE_WORDS.map((entry) => entry.measure),
    ),
    answer: item.measure,
    explain: `我们说“一${item.measure}${item.noun}”。`,
    input: 'choice',
  }))
}

function chineseRead(settings: Settings, count: number): Question[] {
  const pool = READINGS.filter((reading) => settings.grade >= reading.minGrade && settings.grade <= reading.maxGrade)
  const source = pool.length > 0 ? pool : READINGS
  const items = shuffle(source.flatMap((reading) => reading.questions.map((question) => ({ reading, question }))))
  return items.slice(0, count).map((item, index) => ({
    id: qid('read', index),
    skill: '阅读理解',
    prompt: item.question.prompt,
    hint: `${item.reading.title}：${item.reading.passage}`,
    visual: '📘',
    choices: shuffle(item.question.choices),
    answer: item.question.answer,
    explain: item.question.explain,
    input: 'choice',
  }))
}

function oralQuestion(index: number, oral: string = 'addsub', settings?: Settings): Question {
  if (oral === 'hundreds') {
    const a = randInt(2, 8) * 100
    const b = randInt(1, 9) * 100
    if (pick([true, false]) && a + b <= 1000) {
      return {
        id: qid('oral', index),
        skill: '整百加减',
        prompt: `${a} + ${b} = ?`,
        visual: '➕',
        answer: String(a + b),
        explain: `${a} + ${b} = ${a + b}。先把几个百加起来。`,
        input: 'number',
      }
    }
    const left = Math.max(a, b + 100)
    const right = Math.min(a, b)
    return {
      id: qid('oral', index),
      skill: '整百加减',
      prompt: `${left} − ${right} = ?`,
      visual: '➖',
      answer: String(left - right),
      explain: `${left} − ${right} = ${left - right}。先把几个百减掉。`,
      input: 'number',
    }
  }
  if (oral === 'wan') {
    const a = randInt(1200, 6800)
    const b = randInt(1100, 9999 - a)
    if (pick([true, false])) {
      return {
        id: qid('oral', index),
        skill: '万以内加法',
        prompt: `${a} + ${b} = ?`,
        visual: '➕',
        answer: String(a + b),
        explain: `${a} + ${b} = ${a + b}。相同数位对齐，从个位加起。`,
        input: 'number',
      }
    }
    const left = randInt(3500, 9800)
    const right = randInt(1200, left - 200)
    return {
      id: qid('oral', index),
      skill: '万以内减法',
      prompt: `${left} − ${right} = ?`,
      visual: '➖',
      answer: String(left - right),
      explain: `${left} − ${right} = ${left - right}。相同数位对齐，不够减就向前一位借1。`,
      input: 'number',
    }
  }
  if (oral === 'muladd') {
    const a = randInt(2, 9)
    const b = randInt(2, 9)
    const c = randInt(2, 9)
    if (pick([true, false])) {
      return {
        id: qid('oral', index),
        skill: '乘加',
        prompt: `${a} × ${b} + ${c} = ?`,
        visual: '✖️',
        answer: String(a * b + c),
        explain: `先算 ${a} × ${b} = ${a * b}，再加 ${c}，得 ${a * b + c}。`,
        input: 'number',
      }
    }
    const product = a * b
    const sub = randInt(1, Math.max(1, product - 1))
    return {
      id: qid('oral', index),
      skill: '乘减',
      prompt: `${a} × ${b} − ${sub} = ?`,
      visual: '✖️',
      answer: String(product - sub),
      explain: `先算 ${a} × ${b} = ${product}，再减 ${sub}，得 ${product - sub}。`,
      input: 'number',
    }
  }
  if (oral === 'within10' || oral === 'within20' || oral === 'borrow20' || oral === 'within100') {
    return smallAddSub(index, oral)
  }
  if (oral === 'mixed') {
    return mixedQuestion(index)
  }
  if (oral === 'mul1') {
    const a = randInt(12, 48)
    const b = randInt(2, 9)
    return {
      id: qid('oral', index),
      skill: '多位数乘一位数',
      prompt: `${a} × ${b} = ?`,
      visual: '✖️',
      answer: String(a * b),
      explain: `${a} × ${b} = ${a * b}。可以先用一位数去乘个位，再乘十位。`,
      input: 'number',
    }
  }
  if (oral === 'div1') {
    const b = randInt(2, 9)
    const q = randInt(11, 24)
    const a = b * q
    return {
      id: qid('oral', index),
      skill: '除数是一位数',
      prompt: `${a} ÷ ${b} = ?`,
      visual: '➗',
      answer: String(q),
      explain: `因为 ${b} × ${q} = ${a}，所以 ${a} ÷ ${b} = ${q}。`,
      input: 'number',
    }
  }
  if (oral === 'mul2') {
    const a = randInt(12, 36)
    const b = randInt(11, 19)
    return {
      id: qid('oral', index),
      skill: '两位数乘法',
      prompt: `${a} × ${b} = ?`,
      visual: '✖️',
      answer: String(a * b),
      explain: `${a} × ${b} = ${a * b}。可以先乘个位，再乘十位，最后相加。`,
      input: 'number',
    }
  }
  if (oral === 'decimal') {
    return decimalQuestion(index)
  }
  if (oral === 'fraction') {
    return fractionQuestion(index, settings)
  }
  if (oral === 'percent') {
    return percentQuestion(index)
  }
  if (oral === 'ratio') {
    return ratioQuestion(index)
  }
  if (oral === 'times') {
    const a = randInt(2, 9)
    const b = randInt(2, 6)
    return {
      id: qid('oral', index),
      skill: '倍',
      prompt: `${a}的${b}倍是多少？`,
      visual: '✖️',
      answer: String(a * b),
      explain: `求一个数的几倍用乘法：${a} × ${b} = ${a * b}。`,
      input: 'number',
    }
  }
  return addSubQuestion(index)
}

function smallAddSub(index: number, oral: string): Question {
  const max = oral === 'within10' ? 10 : oral === 'within100' ? 100 : 20
  if (oral === 'borrow20' || pick([true, false])) {
    const a = randInt(Math.min(8, max - 1), max)
    const b = randInt(1, Math.max(1, a - 1))
    return {
      id: qid('oral', index),
      skill: oral === 'borrow20' ? '退位减法' : '减法',
      prompt: `${a} − ${b} = ?`,
      visual: '➖',
      answer: String(a - b),
      explain: `${a} − ${b} = ${a - b}。`,
      input: 'number',
    }
  }
  const a = randInt(1, Math.max(1, max - 2))
  const b = randInt(1, Math.max(1, max - a))
  return {
    id: qid('oral', index),
    skill: oral === 'within20' ? '进位加法' : '加法',
    prompt: `${a} + ${b} = ?`,
    visual: '➕',
    answer: String(a + b),
    explain: `${a} + ${b} = ${a + b}。`,
    input: 'number',
  }
}

function mixedQuestion(index: number): Question {
  const a = randInt(2, 9)
  const b = randInt(2, 9)
  const c = randInt(2, 12)
  if (pick([true, false])) {
    return {
      id: qid('oral', index),
      skill: '混合运算',
      prompt: `${a} × ${b} + ${c} = ?`,
      visual: '🧮',
      answer: String(a * b + c),
      explain: `先算乘法 ${a} × ${b} = ${a * b}，再加 ${c}，得 ${a * b + c}。`,
      input: 'number',
    }
  }
  const product = a * b
  return {
    id: qid('oral', index),
    skill: '混合运算',
    prompt: `${c + product} − ${a} × ${b} = ?`,
    visual: '🧮',
    answer: String(c),
    explain: `先算 ${a} × ${b} = ${product}，再算 ${c + product} − ${product} = ${c}。`,
    input: 'number',
  }
}

function decimalQuestion(index: number): Question {
  const a = randInt(11, 48) / 10
  const b = randInt(11, 36) / 10
  const add = pick([true, false])
  const answer = add ? a + b : Math.max(a, b) - Math.min(a, b)
  const left = add ? a : Math.max(a, b)
  const right = add ? b : Math.min(a, b)
  const shown = answer.toFixed(1)
  return {
    id: qid('oral', index),
    skill: '小数计算',
    prompt: `${left.toFixed(1)} ${add ? '+' : '−'} ${right.toFixed(1)} = ?`,
    visual: '🔢',
    choices: uniqueChoices(shown, [shown, (answer + 0.1).toFixed(1), (answer + 1).toFixed(1), Math.abs(answer - 0.2).toFixed(1)]),
    answer: shown,
    explain: `小数点对齐后计算，结果是 ${shown}。`,
    input: 'choice',
  }
}

function fractionQuestion(index: number, settings?: Settings): Question {
  const title = settings ? mathProfile(settings) && currentMathTitle(settings) : ''
  if (title.includes('乘')) {
    const left = properFraction()
    const right = properFraction()
    const a = left.num
    const b = left.den
    const c = right.num
    const d = right.den
    const answer = formatFraction(a * c, b * d)
    return {
      id: qid('oral', index),
      skill: '分数乘法',
      prompt: `${a}/${b} × ${c}/${d} = ?`,
      visual: '🍰',
      choices: fractionChoices(answer, [formatFraction(a * c, b), formatFraction(a, b * d), formatFraction(a + c, b + d), formatFraction(a * c + 1, b * d)]),
      answer,
      explain: `分数乘分数，分子乘分子，分母乘分母，再约分得 ${answer}。`,
      input: 'choice',
    }
  }
  if (title.includes('除')) {
    const left = properFraction()
    const right = properFraction()
    const a = left.num
    const b = left.den
    const c = right.num
    const d = right.den
    const answer = formatFraction(a * d, b * c)
    return {
      id: qid('oral', index),
      skill: '分数除法',
      prompt: `${a}/${b} ÷ ${c}/${d} = ?`,
      visual: '🍰',
      choices: fractionChoices(answer, [formatFraction(a * c, b * d), `${a}/${b}`, `${c}/${d}`, formatFraction(a * d + 1, b * c)]),
      answer,
      explain: `除以一个分数等于乘它的倒数，得 ${answer}。`,
      input: 'choice',
    }
  }
  const den = pick([4, 5, 6, 8])
  const a = randInt(1, den - 2)
  const b = randInt(1, den - a)
  const answer = `${a + b}/${den}`
  return {
    id: qid('oral', index),
    skill: '分数加减',
    prompt: `${a}/${den} + ${b}/${den} = ?`,
    visual: '🍰',
    choices: uniqueChoices(answer, [answer, `${a + b}/${den + 1}`, `${a}/${den}`, `${b}/${den}`, `${a + b + 1}/${den}`]),
    answer,
    explain: `同分母分数相加，分母不变，分子相加：${a}+${b}=${a + b}，得 ${answer}。`,
    input: 'choice',
  }
}

function currentMathTitle(settings: Settings) {
  return currentMathUnit(settings).title
}

function gcd(a: number, b: number): number {
  let x = Math.abs(a)
  let y = Math.abs(b)
  while (y) {
    const next = x % y
    x = y
    y = next
  }
  return x || 1
}

function simplifyFraction(num: number, den: number) {
  const g = gcd(num, den)
  return `${num / g}/${den / g}`
}

function properFraction() {
  const den = pick([3, 4, 5, 6, 8])
  const choices = Array.from({ length: den - 1 }, (_, index) => index + 1).filter((num) => gcd(num, den) === 1)
  const num = pick(choices.length ? choices : [1])
  return { num, den, text: `${num}/${den}` }
}

function formatFraction(num: number, den: number) {
  const simplified = simplifyFraction(num, den)
  const [n, d] = simplified.split('/').map(Number)
  return d === 1 ? String(n) : simplified
}

function fractionValue(text: string) {
  if (!text.includes('/')) return Number(text)
  const [n, d] = text.split('/').map(Number)
  return d ? n / d : Number.NaN
}

function fractionChoices(answer: string, distractors: string[]) {
  const seen = new Set([fractionValue(answer)])
  const unique: string[] = []
  for (const item of distractors) {
    const value = fractionValue(item)
    if (!Number.isFinite(value) || seen.has(value) || item === answer) continue
    seen.add(value)
    unique.push(item)
  }
  let bump = 2
  while (unique.length < 3) {
    const candidate = formatFraction(bump, bump + 3)
    const value = fractionValue(candidate)
    if (!seen.has(value)) {
      seen.add(value)
      unique.push(candidate)
    }
    bump += 1
  }
  return shuffle([answer, ...unique.slice(0, 3)])
}

function percentQuestion(index: number): Question {
  const base = pick([20, 40, 50, 80, 100, 200])
  const pct = pick([10, 20, 25, 50])
  const answer = String((base * pct) / 100)
  return {
    id: qid('oral', index),
    skill: '百分数',
    prompt: `${base} 的 ${pct}% 是多少？`,
    visual: '％',
    choices: uniqueChoices(answer, [answer, String(base * pct), String(pct), String(base - pct), String((base * pct) / 10)]),
    answer,
    explain: `${pct}% = ${pct}/100，${base} × ${pct}/100 = ${answer}。`,
    input: 'choice',
  }
}

function ratioQuestion(index: number): Question {
  const a = randInt(2, 6)
  const b = randInt(2, 6)
  const k = randInt(2, 5)
  const answer = `${a * k}:${b * k}`
  return {
    id: qid('oral', index),
    skill: '比例',
    prompt: `${a}:${b} = ? ，如果前项变成 ${a * k}`,
    visual: '⚖️',
    choices: uniqueChoices(answer, [answer, `${a}:${b * k}`, `${a * k}:${b}`, `${a + k}:${b + k}`, `${b * k}:${a * k}`]),
    answer,
    explain: `比的前项和后项同时乘 ${k}，比值不变，所以 ${a}:${b} = ${answer}。`,
    input: 'choice',
  }
}

function addSubQuestion(index: number): Question {
  const kind = pick(['add', 'sub', 'mix'] as const)
  if (kind === 'add') {
    const a = randInt(12, 68)
    const b = randInt(11, 99 - a)
    return {
      id: qid('oral', index),
      skill: '加法',
      prompt: `${a} + ${b} = ?`,
      visual: '➕',
      answer: String(a + b),
      explain: `${a} + ${b} = ${a + b}。可以先算个位，再算十位。`,
      input: 'number',
    }
  }
  if (kind === 'sub') {
    const a = randInt(30, 99)
    const b = randInt(11, a - 5)
    return {
      id: qid('oral', index),
      skill: '减法',
      prompt: `${a} − ${b} = ?`,
      visual: '➖',
      answer: String(a - b),
      explain: `${a} − ${b} = ${a - b}。不够减时要向前一位借1。`,
      input: 'number',
    }
  }
  const a = randInt(10, 40)
  const b = randInt(8, 30)
  const c = randInt(5, 20)
  const answer = a + b - c
  return {
    id: qid('oral', index),
    skill: '加减混合',
    prompt: `${a} + ${b} − ${c} = ?`,
    visual: '🧮',
    answer: String(answer),
    explain: `先算 ${a} + ${b} = ${a + b}，再减 ${c}，得 ${answer}。`,
    input: 'number',
  }
}

function multiplyQuestion(index: number, pair?: [number, number], max = 9): Question {
  const a = pair?.[0] ?? randInt(2, max)
  const b = pair?.[1] ?? randInt(2, max)
  const product = a * b
  const wrong = uniqueChoices(
    String(product),
    [product + a, product - b, product + 1, product - 1, a + b, a * (b + 1)].map(String).filter((n) => Number(n) > 0),
  )
  return {
    id: qid('mul', index),
    skill: '乘法口诀',
    prompt: `${a} × ${b} = ?`,
    hint: `${Math.min(a, b)}和${Math.max(a, b)}的乘法口诀`,
    visual: '✖️',
    choices: wrong,
    answer: String(product),
    explain: `口诀：${koujue(a, b)}，所以 ${a} × ${b} = ${product}。`,
    input: 'choice',
  }
}

function divideQuestion(index: number, pair?: [number, number], max = 9, remainder = false): Question {
  const b = pair?.[0] ?? randInt(2, max)
  const q = pair?.[1] ?? randInt(2, max)
  if (remainder) {
    const rem = randInt(1, Math.max(1, b - 1))
    const a = b * q + rem
    const answer = `${q}余${rem}`
    const choices = uniqueChoices(answer, [
      `${q}余${rem}`,
      `${q}余${Math.max(0, rem - 1)}`,
      `${q + 1}余${rem}`,
      `${Math.max(1, q - 1)}余${rem}`,
      `${q}余0`,
    ])
    return {
      id: qid('div', index),
      skill: '有余数除法',
      prompt: `${a} ÷ ${b} = ?`,
      hint: '先想乘法口诀，再看余数',
      visual: '➗',
      choices,
      answer,
      explain: `${b} × ${q} = ${b * q}，还余 ${rem}，所以 ${a} ÷ ${b} = ${q} 余 ${rem}。`,
      input: 'choice',
    }
  }
  const a = b * q
  return {
    id: qid('div', index),
    skill: '表内除法',
    prompt: `${a} ÷ ${b} = ?`,
    hint: `想：${b} 和几相乘得 ${a}？`,
    visual: '➗',
    answer: String(q),
    explain: `因为 ${b} × ${q} = ${a}，所以 ${a} ÷ ${b} = ${q}。`,
    input: 'number',
  }
}

function compareQuestion(index: number, max = 9800): Question {
  const left = randInt(1, Math.max(1, max))
  const span = Math.max(1, Math.min(Math.max(3, Math.floor(max / 5)), max))
  const delta = pick([-span, -1, 0, 1, span])
  const right = Math.max(1, Math.min(max, left + delta))
  const answer = left === right ? '=' : left > right ? '>' : '<'
  return {
    id: qid('compare', index),
    skill: '比大小',
    prompt: `${left} ○ ${right}`,
    hint: max <= 20 ? '看看哪个数更大' : '先看位数，再从高位比起',
    visual: '⚖️',
    choices: ['>', '<', '='],
    answer,
    explain: `${left} ${answer} ${right}`,
    input: 'choice',
  }
}

function storyQuestion(index: number, settings?: Settings): Question {
  const profile = settings ? mathProfile(settings) : null
  const grade = settings?.grade ?? 2
  const oral = profile?.oral ?? 'addsub'
  if (oral === 'fraction') {
    const title = settings ? currentMathTitle(settings) : ''
    if (title.includes('乘')) {
      const kind = pick(['share', 'part', 'product'] as const)
      if (kind === 'share') {
        const people = randInt(2, 5)
        const eachDen = pick([2, 3, 4, 5])
        const answer = formatFraction(people, eachDen)
        return {
          id: qid('story', index),
          skill: '分数应用题',
          prompt: `每人分到1/${eachDen}个西瓜，${people}人一共分到多少个？`,
          visual: '🍉',
          choices: fractionChoices(answer, [formatFraction(people + 1, eachDen), `${people}/${eachDen + 1}`, formatFraction(1, eachDen)]),
          answer,
          explain: `求几个几分之几，用乘法：${people} × 1/${eachDen} = ${answer}。`,
          input: 'choice',
        }
      }
      if (kind === 'part') {
        const read = properFraction()
        const partDen = pick([2, 3])
        const answer = formatFraction(read.num, read.den * partDen)
        return {
          id: qid('story', index),
          skill: '分数应用题',
          prompt: `一本书看了${read.text}，其中又看了已看部分的1/${partDen}。这本书被看了全书的几分之几？`,
          visual: '📘',
          choices: fractionChoices(answer, [read.text, formatFraction(1, partDen), formatFraction(read.num + 1, read.den * partDen)]),
          answer,
          explain: `求一个分数的几分之一，用乘法：${read.text} × 1/${partDen} = ${answer}。`,
          input: 'choice',
        }
      }
      const field = properFraction()
      const cabbage = properFraction()
      const answer = formatFraction(field.num * cabbage.num, field.den * cabbage.den)
      return {
        id: qid('story', index),
        skill: '分数应用题',
        prompt: `一块菜地的${field.text}种了青菜，青菜地的${cabbage.text}种了白菜。白菜地占整块菜地的几分之几？`,
        visual: '🥬',
        choices: fractionChoices(answer, [field.text, cabbage.text, formatFraction(field.num + cabbage.num, field.den + cabbage.den)]),
        answer,
        explain: `求一个分数的几分之几，用乘法：${field.text} × ${cabbage.text} = ${answer}。`,
        input: 'choice',
      }
    }
    if (title.includes('除')) {
      const den = pick([2, 3, 4])
      const groups = randInt(2, 4)
      const total = formatFraction(groups, den)
      return {
        id: qid('story', index),
        skill: '分数应用题',
        prompt: `一根绳子长${total === '1' ? `1` : total}米，每段${1}/${den}米，可以剪成几段？`,
        visual: '📏',
        answer: String(groups),
        explain: `求里面有几个几分之一，用除法：${total} ÷ 1/${den} = ${groups}。`,
        input: 'number',
      }
    }
    return oralQuestion(index, oral, settings)
  }
  if (oral === 'percent' || oral === 'decimal' || oral === 'ratio') {
    return oralQuestion(index, oral, settings)
  }
  const max = Math.max(5, Math.min(profile?.compareMax ?? 20, grade === 1 ? 10 : grade === 2 ? 60 : 200))
  const kinds: Array<'more' | 'less' | 'mul' | 'div'> = ['more', 'less']
  if (profile?.hasMul || grade >= 2) kinds.push('mul')
  if (profile?.hasDiv || grade >= 2) kinds.push('div')
  const kind = pick(grade === 1 ? (['more', 'less'] as const) : kinds)
  if (kind === 'more') {
    const a = randInt(2, Math.max(3, Math.floor(max * 0.6)))
    const b = randInt(1, Math.max(2, max - a))
    return {
      id: qid('story', index),
      skill: '应用题',
      prompt: `树上有${a}只鸟，又飞来${b}只。现在一共有多少只？`,
      visual: '🐦',
      answer: String(a + b),
      explain: `求一共有多少，用加法：${a} + ${b} = ${a + b}。`,
      input: 'number',
    }
  }
  if (kind === 'less') {
    const a = randInt(Math.min(6, max), max)
    const b = randInt(1, Math.max(1, a - 1))
    return {
      id: qid('story', index),
      skill: '应用题',
      prompt: `图书角有${a}本书，借走${b}本。还剩多少本？`,
      visual: '📚',
      answer: String(a - b),
      explain: `求还剩多少，用减法：${a} − ${b} = ${a - b}。`,
      input: 'number',
    }
  }
  if (kind === 'mul') {
    const a = randInt(3, grade >= 3 ? 12 : 9)
    const b = randInt(3, 8)
    return {
      id: qid('story', index),
      skill: '应用题',
      prompt: `每盒有${a}支铅笔，${b}盒一共有多少支？`,
      visual: '✏️',
      answer: String(a * b),
      explain: `求几个几，用乘法：${a} × ${b} = ${a * b}。`,
      input: 'number',
    }
  }
  const b = randInt(3, 8)
  const q = randInt(3, grade >= 3 ? 12 : 8)
  const a = b * q
  return {
    id: qid('story', index),
    skill: '应用题',
    prompt: `${a}个苹果平均分给${b}个小朋友，每人分到几个？`,
    visual: '🍎',
    answer: String(q),
    explain: `平均分用除法：${a} ÷ ${b} = ${q}。`,
    input: 'number',
  }
}

function lifeQuestion(
  index: number,
  kinds: string[] = ['length', 'time', 'money'],
): Question {
  const mapped = kinds.map((kind) => (kind === 'time' ? 'clock' : kind))
  const kind = pick(mapped.length ? mapped : ['clock', 'money', 'length'])
  const extra = extraLifeQuestion(index, kind)
  if (extra) return extra
  if (kind === 'classify') {
    const item = pick([
      { prompt: '下面哪一个和其他三个不是一类？', answer: '汽车', choices: ['苹果', '香蕉', '梨', '汽车'], explain: '苹果、香蕉、梨都是水果，汽车不是。' },
      { prompt: '下面哪一个和其他三个不是一类？', answer: '书包', choices: ['猫', '狗', '鸟', '书包'], explain: '猫、狗、鸟都是动物，书包不是。' },
      { prompt: '整理学具时，铅笔应该和哪一类放在一起？', answer: '尺子', choices: ['尺子', '苹果', '袜子', '树叶'], explain: '铅笔和尺子都是学习用品。' },
      { prompt: '下面哪一个和其他三个不是一类？', answer: '桌子', choices: ['圆形', '三角形', '正方形', '桌子'], explain: '圆形、三角形、正方形都是图形，桌子不是。' },
      { prompt: '下面哪一个和其他三个不是一类？', answer: '牛奶', choices: ['上衣', '裤子', '裙子', '牛奶'], explain: '上衣、裤子、裙子都是衣服，牛奶不是。' },
      { prompt: '把物品分类时，应先确定什么？', answer: '分类标准', choices: ['分类标准', '随便放', '只看颜色', '只看大小'], explain: '分类前要先确定按什么标准来分。' },
      { prompt: '下面哪一个和其他三个不是一类？', answer: '飞机', choices: ['太阳', '月亮', '星星', '飞机'], explain: '太阳、月亮、星星都在天上，飞机是交通工具。' },
      { prompt: '整理图书时，故事书应该和哪一类放在一起？', answer: '绘本', choices: ['绘本', '香蕉', '鞋子', '水杯'], explain: '故事书和绘本都是书。' },
    ])
    return {
      id: qid('life', index),
      skill: '分类与整理',
      prompt: item.prompt,
      visual: '📦',
      choices: shuffle(item.choices),
      answer: item.answer,
      explain: item.explain,
      input: 'choice',
    }
  }
  if (kind === 'direction') {
    const item = pick([
      { prompt: '太阳从哪边升起？', answer: '东方', choices: ['东方', '西方', '南方', '北方'] },
      { prompt: '面向北，右手边是哪一边？', answer: '东方', choices: ['东方', '西方', '南方', '北方'] },
      { prompt: '面向东，前面是哪一边？', answer: '东方', choices: ['东方', '西方', '南方', '北方'] },
      { prompt: '太阳从哪边落下？', answer: '西方', choices: ['东方', '西方', '南方', '北方'] },
      { prompt: '面向南，后面是哪一边？', answer: '北方', choices: ['东方', '西方', '南方', '北方'] },
      { prompt: '面向西，左手边是哪一边？', answer: '南方', choices: ['东方', '西方', '南方', '北方'] },
      { prompt: '地图上通常哪一边是北方？', answer: '上方', choices: ['上方', '下方', '左边', '右边'] },
      { prompt: '面向北，前面是哪一边？', answer: '北方', choices: ['东方', '西方', '南方', '北方'] },
    ])
    return {
      id: qid('life', index),
      skill: '认识方向',
      prompt: item.prompt,
      visual: '🧭',
      choices: shuffle(item.choices),
      answer: item.answer,
      explain: '早上太阳从东方升起。面向北时，右手边是东方。',
      input: 'choice',
    }
  }
  if (kind === 'body') {
    const item = pick([
      { prompt: '量课桌的长度，用哪一种方法更合适？', answer: '用尺子量', choices: ['用尺子量', '用拃随便估', '用眼睛看', '用脚步跳'] },
      { prompt: '小朋友的一拃大约有多长？', answer: '约10厘米', choices: ['约10厘米', '约1米', '约1毫米', '约10米'] },
      { prompt: '教室门的高度更接近？', answer: '约2米', choices: ['约2米', '约2厘米', '约20厘米', '约20米'] },
      { prompt: '小朋友走一步，大约有多长？', answer: '约50厘米', choices: ['约50厘米', '约5厘米', '约5米', '约50米'] },
      { prompt: '量铅笔的长度，用什么最合适？', answer: '尺子', choices: ['尺子', '体温计', '钟表', '秤'] },
      { prompt: '一度大约相当于身体的哪一段？', answer: '两臂伸开', choices: ['两臂伸开', '一根手指', '一只脚', '一拃'] },
      { prompt: '课桌的高度更接近？', answer: '约70厘米', choices: ['约70厘米', '约7厘米', '约7米', '约70米'] },
      { prompt: '用身体估长度后，还应该怎样做？', answer: '再用尺子量一量', choices: ['再用尺子量一量', '不用再量', '只用眼睛看', '随便猜一个数'] },
    ])
    return {
      id: qid('life', index),
      skill: '身体上的尺子',
      prompt: item.prompt,
      visual: '✋',
      choices: shuffle(item.choices),
      answer: item.answer,
      explain: '身体上的尺子可以估一估，精确测量还是要用尺子。',
      input: 'choice',
    }
  }
  if (kind === 'angle') {
    const item = pick([
      { prompt: '比直角小的角叫什么？', answer: '锐角' },
      { prompt: '三角板上最大的那个角通常是什么角？', answer: '直角' },
      { prompt: '比直角大的角叫什么？', answer: '钝角' },
    ])
    return {
      id: qid('life', index),
      skill: '认识角',
      prompt: item.prompt,
      visual: '📐',
      choices: shuffle(['锐角', '直角', '钝角']),
      answer: item.answer,
      explain: '比直角小的是锐角，三角板上最大的角通常是直角，比直角大的是钝角。',
      input: 'choice',
    }
  }
  if (kind === 'mass') {
    const kg = randInt(1, 5)
    if (pick([true, false])) {
      return {
        id: qid('life', index),
        skill: '克和千克',
        prompt: `${kg}千克 = ? 克`,
        hint: '1千克=1000克',
        visual: '⚖️',
        answer: String(kg * 1000),
        explain: `${kg}千克就是${kg * 1000}克。`,
        input: 'number',
      }
    }
    const item = pick([
      { name: '一个鸡蛋', value: '约50克' },
      { name: '一袋盐', value: '约500克' },
      { name: '一袋大米', value: '约5千克' },
      { name: '一名小学生', value: '约25千克' },
    ])
    return {
      id: qid('life', index),
      skill: '克和千克',
      prompt: `${item.name}更接近？`,
      visual: '⚖️',
      choices: shuffle(['约50克', '约500克', '约5千克', '约25千克']),
      answer: item.value,
      explain: `${item.name}大约是${item.value}。`,
      input: 'choice',
    }
  }
  if (kind === 'clock') {
    const hour = randInt(1, 12)
    const minute = pick([0, 5, 10, 15, 20, 30, 40, 45, 50])
    const shown = `${hour}:${String(minute).padStart(2, '0')}`
    const spoken =
      minute === 0 ? `${hour}时整` : minute === 30 ? `${hour}时半` : `${hour}时${minute}分`
    const pool = [
      spoken,
      `${hour}时${(minute + 10) % 60}分`,
      `${(hour % 12) + 1}时${minute}分`,
      `${hour}时${Math.max(0, minute - 5)}分`,
    ]
    return {
      id: qid('life', index),
      skill: '认识时间',
      prompt: `钟面上是 ${shown}，用汉字怎么说？`,
      visual: '🕒',
      choices: uniqueChoices(spoken, pool, 4),
      answer: spoken,
      explain: `${shown} 读作${spoken}。`,
      input: 'choice',
    }
  }
  if (kind === 'money') {
    const yuan = randInt(1, 9)
    const jiao = randInt(0, 9)
    const fen = pick([0, 5])
    const totalFen = yuan * 100 + jiao * 10 + fen
    const label = `${yuan}元${jiao}角${fen}分`
    return {
      id: qid('life', index),
      skill: '人民币',
      prompt: `${label} = ? 分`,
      hint: '1元=10角=100分',
      visual: '💴',
      answer: String(totalFen),
      explain: `${yuan}元是${yuan * 100}分，${jiao}角是${jiao * 10}分，一共${totalFen}分。`,
      input: 'number',
    }
  }
  const meters = randInt(1, 4)
  const cm = pick([0, 20, 50])
  if (pick([true, false])) {
    const total = meters * 100 + cm
    return {
      id: qid('life', index),
      skill: '长度单位',
      prompt: `${meters}米${cm}厘米 = ? 厘米`,
      hint: '1米=100厘米',
      visual: '📏',
      answer: String(total),
      explain: `${meters}米是${meters * 100}厘米，再加${cm}厘米，一共${total}厘米。`,
      input: 'number',
    }
  }
  const items = [
    { name: '铅笔', value: '约18厘米' },
    { name: '课桌高', value: '约70厘米' },
    { name: '教室门高', value: '约2米' },
    { name: '旗杆', value: '约8米' },
  ]
  const item = pick(items)
  return {
    id: qid('life', index),
    skill: '长度单位',
    prompt: `${item.name}的长度更接近？`,
    visual: '📐',
    choices: shuffle(items.map((entry) => entry.value)),
    answer: item.value,
    explain: `${item.name}大约是${item.value}。`,
    input: 'choice',
  }
}

function extraLifeQuestion(index: number, kind: string): Question | null {
  const banks: Record<string, { skill: string; visual: string; items: { prompt: string; answer: string; choices: string[]; explain: string }[] }> = {
    shape: {
      skill: '认识图形',
      visual: '🔷',
      items: [
        { prompt: '长方体有几个面？', answer: '6个', choices: ['6个', '4个', '8个', '2个'], explain: '长方体有6个面。' },
        { prompt: '圆柱上下两个面是什么形状？', answer: '圆形', choices: ['圆形', '正方形', '三角形', '梯形'], explain: '圆柱的上下底面是圆形。' },
        { prompt: '三角形有几条边？', answer: '3条', choices: ['3条', '4条', '5条', '2条'], explain: '三角形有3条边。' },
        { prompt: '平行四边形的对边？', answer: '平行且相等', choices: ['平行且相等', '互相垂直', '都不相等', '只有一条边'], explain: '平行四边形对边平行且相等。' },
      ],
    },
    observe: {
      skill: '观察物体',
      visual: '👀',
      items: [
        { prompt: '从正面看一个正方体，看到的是？', answer: '正方形', choices: ['正方形', '圆形', '三角形', '梯形'], explain: '正方体每个面都是正方形。' },
        { prompt: '观察组合体时，应该？', answer: '从不同方向看一看', choices: ['从不同方向看一看', '只看一个角', '闭眼猜测', '只看颜色'], explain: '从正面、上面、侧面观察才能看清形状。' },
        { prompt: '从上面看圆柱，通常看到？', answer: '圆形', choices: ['圆形', '长方形', '三角形', '梯形'], explain: '圆柱的底面是圆。' },
      ],
    },
    area: {
      skill: '面积',
      visual: '▭',
      items: [
        { prompt: '长方形面积等于？', answer: '长×宽', choices: ['长×宽', '长+宽', '长×2', '宽×2'], explain: '长方形面积=长×宽。' },
        { prompt: '边长4厘米的正方形面积是？', answer: '16平方厘米', choices: ['16平方厘米', '8平方厘米', '12平方厘米', '4平方厘米'], explain: '4×4=16平方厘米。' },
        { prompt: '面积单位常用？', answer: '平方厘米', choices: ['平方厘米', '厘米', '千克', '升'], explain: '面积用平方单位。' },
      ],
    },
    perimeter: {
      skill: '周长',
      visual: '📏',
      items: [
        { prompt: '正方形周长等于？', answer: '边长×4', choices: ['边长×4', '边长×边长', '边长×2', '边长+4'], explain: '正方形四条边相等，周长=边长×4。' },
        { prompt: '长5厘米、宽3厘米的长方形周长是？', answer: '16厘米', choices: ['16厘米', '15厘米', '8厘米', '30厘米'], explain: '(5+3)×2=16厘米。' },
        { prompt: '周长是指？', answer: '封闭图形一周的长度', choices: ['封闭图形一周的长度', '图形内部的大小', '物体的重量', '图形的颜色'], explain: '周长是一周的长度。' },
      ],
    },
    volume: {
      skill: '体积',
      visual: '📦',
      items: [
        { prompt: '长方体体积等于？', answer: '长×宽×高', choices: ['长×宽×高', '长×宽', '长+宽+高', '棱长×4'], explain: '长方体体积=长×宽×高。' },
        { prompt: '棱长3厘米的正方体体积是？', answer: '27立方厘米', choices: ['27立方厘米', '9立方厘米', '18立方厘米', '12立方厘米'], explain: '3×3×3=27立方厘米。' },
        { prompt: '圆柱体积等于？', answer: '底面积×高', choices: ['底面积×高', '底面周长×高', '半径×高', '直径+高'], explain: '圆柱体积=底面积×高。' },
      ],
    },
    chart: {
      skill: '统计',
      visual: '📊',
      items: [
        { prompt: '条形统计图主要用来？', answer: '比较数量多少', choices: ['比较数量多少', '测量长度', '称重量', '看时间'], explain: '条形图便于比较数量。' },
        { prompt: '折线统计图更适合表示？', answer: '数量的变化趋势', choices: ['数量的变化趋势', '物体的颜色', '图形的边数', '声音的高低'], explain: '折线图能看出增减变化。' },
        { prompt: '一组数据 2、4、6 的平均数是？', answer: '4', choices: ['4', '6', '2', '12'], explain: '(2+4+6)÷3=4。' },
      ],
    },
    motion: {
      skill: '图形运动',
      visual: '🔄',
      items: [
        { prompt: '平移后图形的形状和大小？', answer: '不变', choices: ['不变', '变大', '变小', '变成圆形'], explain: '平移不改变形状和大小。' },
        { prompt: '旋转需要确定？', answer: '旋转中心、方向和角度', choices: ['旋转中心、方向和角度', '只看颜色', '只看重量', '只看名字'], explain: '描述旋转要说清中心、方向和角度。' },
        { prompt: '轴对称图形沿对称轴对折后？', answer: '两边重合', choices: ['两边重合', '变成圆形', '面积加倍', '完全分开'], explain: '轴对称图形对折后两边重合。' },
      ],
    },
    factor: {
      skill: '因数与倍数',
      visual: '🔢',
      items: [
        { prompt: '12的因数有？', answer: '1、2、3、4、6、12', choices: ['1、2、3、4、6、12', '1、5、12', '2、8、12', '3、9、12'], explain: '能整除12的数是12的因数。' },
        { prompt: '既是2的倍数又是5的倍数的数，个位是？', answer: '0', choices: ['0', '2', '5', '1'], explain: '同时是2和5的倍数，个位必须是0。' },
        { prompt: '质数只有几个因数？', answer: '2个', choices: ['2个', '1个', '3个', '无数个'], explain: '质数只有1和它本身两个因数。' },
      ],
    },
    circle: {
      skill: '圆',
      visual: '⭕',
      items: [
        { prompt: '圆的半径和直径的关系是？', answer: '直径=半径×2', choices: ['直径=半径×2', '直径=半径', '半径=直径×2', '没有关系'], explain: '直径是半径的2倍。' },
        { prompt: '圆周率π约等于？', answer: '3.14', choices: ['3.14', '2.14', '1.34', '4.13'], explain: '圆周率约等于3.14。' },
        { prompt: '圆的周长等于？', answer: 'π×直径', choices: ['π×直径', 'π×半径', '直径×直径', '半径+直径'], explain: '圆周长=πd。' },
      ],
    },
    ratio: {
      skill: '比和比例',
      visual: '⚖️',
      items: [
        { prompt: '比的前项和后项同时乘相同的数，比值？', answer: '不变', choices: ['不变', '变大', '变小', '变成0'], explain: '比的基本性质：同时乘或除以相同的数，比值不变。' },
        { prompt: '比例表示两个比？', answer: '相等', choices: ['相等', '相加', '相乘为0', '没有关系'], explain: '表示两个比相等的式子叫比例。' },
        { prompt: '2:4化成最简整数比是？', answer: '1:2', choices: ['1:2', '2:4', '4:2', '1:4'], explain: '前后项同时除以2，得1:2。' },
      ],
    },
    negative: {
      skill: '负数',
      visual: '🌡️',
      items: [
        { prompt: '零下3摄氏度记作？', answer: '-3℃', choices: ['-3℃', '3℃', '0℃', '-30℃'], explain: '零下温度用负数表示。' },
        { prompt: '海拔-155米表示？', answer: '低于海平面155米', choices: ['低于海平面155米', '高于海平面155米', '正好在海平面', '高度是1550米'], explain: '负海拔表示低于海平面。' },
        { prompt: '-2和3比较，较大的是？', answer: '3', choices: ['3', '-2', '一样大', '无法比较'], explain: '正数大于负数。' },
      ],
    },
  }
  const bank = banks[kind]
  if (!bank) return null
  const item = pick(bank.items)
  return {
    id: qid('life', index),
    skill: bank.skill,
    prompt: item.prompt,
    visual: bank.visual,
    choices: shuffle(item.choices),
    answer: item.answer,
    explain: item.explain,
    input: 'choice',
  }
}

function defaultLifeKinds(grade: Settings['grade']) {
  if (grade <= 1) return ['shape']
  if (grade === 2) return ['length', 'time', 'money']
  if (grade === 3) return ['length', 'area', 'perimeter']
  if (grade === 4) return ['angle', 'chart', 'shape']
  if (grade === 5) return ['volume', 'factor', 'area']
  return ['circle', 'ratio', 'negative']
}

function extraRound(settings: Settings, subject: ExtraSubject, count: number): Question[] {
  const units = syncedExtraUnits(settings, subject)
  let pool = units.flatMap((unit) => unit.questions)
  if (pool.length < count) {
    const book = EXTRA_BOOKS[subject].units[settings.grade]
    pool = [...book.up, ...book.down].flatMap((unit) => unit.questions)
  }
  const source = pool.length > 0 ? pool : EXTRA_BOOKS[subject].units[settings.grade][settings.semester].flatMap((unit) => unit.questions)
  const picked = source.length >= count ? pickMany(source, count) : fillPick(source, count)
  return picked.map((item, index) => ({
    id: qid(subject, index),
    skill: EXTRA_BOOKS[subject].book,
    prompt: item.prompt,
    visual: '📘',
    speak: item.prompt,
    speakLang: 'zh-CN',
    choices: shuffle(item.choices),
    answer: item.answer,
    explain: item.explain,
    input: 'choice',
  }))
}

function uniqueFactPairs(count: number, max = 9): [number, number][] {
  const pairs: [number, number][] = []
  for (let a = 2; a <= max; a += 1) {
    for (let b = a; b <= max; b += 1) pairs.push([a, b])
  }
  const picked = pickMany(pairs, Math.min(count, pairs.length))
  while (picked.length < count) picked.push(pick(pairs))
  return picked.map(([a, b]) => (Math.random() < 0.5 ? [a, b] : [b, a]))
}

function uniqueQuestions(count: number, make: (index: number) => Question): Question[] {
  const questions: Question[] = []
  const seen = new Set<string>()
  let guard = 0
  while (questions.length < count && guard < count * 20) {
    const question = make(questions.length)
    guard += 1
    const key = `${question.prompt}|${question.answer}`
    if (seen.has(key)) continue
    seen.add(key)
    questions.push(question)
  }
  while (questions.length < count) questions.push(make(questions.length))
  return questions
}

function mathRound(settings: Settings, count: number): Question[] {
  const profile = mathProfile(settings)
  const makers: Array<(index: number) => Question> = []
  if (profile.hasOral) makers.push((index) => oralQuestion(index, profile.oral, settings))
  if (profile.games.includes('story')) makers.push((index) => storyQuestion(index, settings))
  if (profile.hasMul) makers.push((index) => multiplyQuestion(index, undefined, profile.mulMax))
  if (profile.hasDiv) makers.push((index) => divideQuestion(index, undefined, profile.divMax, profile.remainder))
  if (profile.games.includes('life')) makers.push((index) => lifeQuestion(index, profile.life.length ? profile.life : defaultLifeKinds(settings.grade)))
  if (profile.games.includes('compare')) makers.push((index) => compareQuestion(index, profile.compareMax))
  if (makers.length === 0) makers.push((index) => oralQuestion(index, profile.oral))
  return uniqueQuestions(count, (index) => makers[index % makers.length](index))
}

function englishPicture(settings: Settings, count: number): Question[] {
  const pool = englishPool(settings)
  return pickEnglish(settings, count).map((item, index) => ({
    id: qid('picture', index),
    skill: '看图选词',
    prompt: '这是什么？选出英文单词',
    visual: item.emoji,
    speak: item.en,
    speakLang: 'en-US',
    choices: uniqueChoices(
      item.en,
      choicePool(
        pool.map((entry) => entry.en),
        ENGLISH_BANK.map((entry) => entry.en),
      ),
    ),
    answer: item.en,
    explain: `${item.emoji} 是 ${item.en}，意思是${item.zh}。`,
    input: 'choice',
  }))
}

function englishListen(settings: Settings, count: number): Question[] {
  const pool = englishPool(settings)
  return pickEnglish(settings, count).map((item, index) => ({
    id: qid('listen', index),
    skill: '听音选词',
    prompt: '听一听，选出你听到的单词',
    visual: '🔊',
    speak: item.en,
    speakLang: 'en-US',
    choices: uniqueChoices(
      item.en,
      choicePool(
        pool.map((entry) => entry.en),
        ENGLISH_BANK.map((entry) => entry.en),
      ),
    ),
    answer: item.en,
    explain: `听到的是 ${item.en}，意思是${item.zh}。`,
    input: 'choice',
  }))
}

function englishZh2En(settings: Settings, count: number): Question[] {
  const pool = englishPool(settings)
  return pickEnglish(settings, count).map((item, index) => ({
    id: qid('zh2en', index),
    skill: '中英互译',
    prompt: `“${item.zh}”用英语怎么说？`,
    visual: item.emoji,
    speak: item.en,
    speakLang: 'en-US',
    choices: uniqueChoices(
      item.en,
      choicePool(
        pool.map((entry) => entry.en),
        ENGLISH_BANK.map((entry) => entry.en),
      ),
    ),
    answer: item.en,
    explain: `${item.zh} 是 ${item.en}。`,
    input: 'choice',
  }))
}

function englishSpell(settings: Settings, count: number): Question[] {
  const spellable = (item: EnglishWord) => item.en.length <= 7 && /^[a-z]+$/i.test(item.en)
  const pool = englishPool(settings).filter(spellable)
  const fallback = ENGLISH_BANK.filter(spellable)
  const source = pool.length > 0 ? pool : fallback
  const homework = settings.homeworkEnglish.filter(spellable)
  const picked =
    homework.length === 0
      ? fillPick(source, count)
      : [
          ...pickMany(homework, Math.min(count, homework.length)),
          ...fillPick(
            source.filter((item) => !homework.some((entry) => entry.en === item.en)),
            Math.max(0, count - Math.min(count, homework.length)),
          ),
        ]
  return picked.map((item, index) => ({
    id: qid('spell', index),
    skill: '拼单词',
    prompt: `把字母排成单词：${item.zh}`,
    visual: item.emoji,
    speak: item.en,
    speakLang: 'en-US',
    letters: shuffle(item.en.toLowerCase().split('')),
    answer: item.en.toLowerCase(),
    explain: `${item.zh} 拼作 ${item.en}。`,
    input: 'spell',
  }))
}

function englishSentence(settings: Settings, count: number): Question[] {
  const sentences = syncedEnglishSentences(settings)
  const pool = sentences.length > 0 ? sentences : ENGLISH_SENTENCES
  return fillPick(pool, count).map((item, index) => ({
    id: qid('sentence', index),
    skill: '句子填空',
    prompt: item.prompt,
    hint: item.zh,
    visual: '💬',
    speak: item.prompt.replace('____', item.answer),
    speakLang: 'en-US',
    choices: shuffle(item.choices),
    answer: item.answer,
    explain: `${item.prompt.replace('____', item.answer)} ${item.zh}`,
    input: 'choice',
  }))
}

export function buildRound(gameId: string, settings: Settings): Question[] {
  switch (gameId) {
    case 'pinyin':
      return chinesePinyin(settings, ROUND)
    case 'read-char':
      return chineseReadChar(settings, ROUND)
    case 'words':
      return chineseWords(settings, ROUND)
    case 'poem':
      return chinesePoem(settings, ROUND)
    case 'synonym':
      return chineseSynonym(ROUND)
    case 'measure':
      return chineseMeasure(ROUND)
    case 'read':
      return chineseRead(settings, ROUND)
    case 'oral':
      return uniqueQuestions(ROUND, (index) => oralQuestion(index, mathProfile(settings).oral, settings))
    case 'multiply': {
      const profile = mathProfile(settings)
      const max = profile.hasMul ? profile.mulMax : 9
      return uniqueFactPairs(ROUND, Math.max(2, max)).map((pair, index) => multiplyQuestion(index, pair, max))
    }
    case 'divide': {
      const profile = mathProfile(settings)
      const max = profile.hasDiv ? profile.divMax : 9
      return uniqueFactPairs(ROUND, Math.max(2, max)).map((pair, index) =>
        divideQuestion(index, pair, max, profile.remainder),
      )
    }
    case 'compare':
      return uniqueQuestions(ROUND, (index) => compareQuestion(index, mathProfile(settings).compareMax))
    case 'story':
      return uniqueQuestions(ROUND, (index) => storyQuestion(index, settings))
    case 'life': {
      const life = mathProfile(settings).life
      return uniqueQuestions(ROUND, (index) => lifeQuestion(index, life.length ? life : defaultLifeKinds(settings.grade)))
    }
    case 'picture':
      return englishPicture(settings, ROUND)
    case 'listen':
      return englishListen(settings, ROUND)
    case 'zh2en':
      return englishZh2En(settings, ROUND)
    case 'spell':
      return englishSpell(settings, ROUND)
    case 'sentence':
      return englishSentence(settings, ROUND)
    case 'morality-judge':
    case 'science-quiz':
    case 'music-quiz':
    case 'art-quiz':
    case 'pe-quiz':
    case 'labor-quiz':
    case 'it-quiz': {
      const subject = gameId.split('-')[0] as ExtraSubject
      return extraRound(settings, subject, ROUND)
    }
    case 'daily':
    case 'unit': {
      const poemOrChars = poemsFor(settings).length > 0 ? chinesePoem(settings, 1) : chineseReadChar(settings, 1)
      return shuffle([
        ...chinesePinyin(settings, 2),
        ...poemOrChars,
        ...mathRound(settings, 3),
        ...englishPicture(settings, 1),
        ...englishListen(settings, 1),
      ])
    }
    default:
      return chinesePinyin(settings, ROUND)
  }
}

export function parseHomeworkChars(text: string): string[] {
  return [...text].filter((ch) => /[\u4e00-\u9fff]/.test(ch))
}

export function parseHomeworkEnglish(text: string): EnglishWord[] {
  return text
    .split(/[\n,，;；]+/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const parts = line.split(/[\s:：\-—]+/).filter(Boolean)
      const en = (parts[0] ?? '').toLowerCase()
      const known = ENGLISH_BY_EN.get(en)
      if (known) return known
      const zh = parts.slice(1).join('') || en
      return { en, zh, emoji: '🔤', topic: 'homework' }
    })
    .filter((item) => item.en.length > 0)
}

export function subjectLabel(subject: Subject | 'daily') {
  if (subject === 'chinese') return '语文'
  if (subject === 'math') return '数学'
  if (subject === 'english') return '英语'
  if (subject === 'morality') return '道德与法治'
  if (subject === 'science') return '科学'
  if (subject === 'music') return '音乐'
  if (subject === 'art') return '美术'
  if (subject === 'pe') return '体育'
  if (subject === 'labor') return '劳动'
  if (subject === 'it') return '信息科技'
  return '综合闯关'
}

export function extraGameId(subject: ExtraSubject) {
  return `${subject}-quiz`.replace('morality-quiz', 'morality-judge').replace('science-quiz', 'science-quiz')
}

export function isExtraGame(gameId: string) {
  const subject = gameId.split('-')[0]
  return isExtraSubject(subject as Subject)
}
