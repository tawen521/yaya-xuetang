import { HANZI_BANK, HANZI_BY_CHAR, MEASURE_WORDS, SYNONYMS } from '../data/chinese'
import { ENGLISH_BY_EN, ENGLISH_SENTENCES, ENGLISH_WORDS } from '../data/english'
import { POEMS } from '../data/poems'
import { READINGS } from '../data/reading'
import type { EnglishWord, Hanzi, MathFocus, Question, Semester, Settings, Subject } from '../types'
import { pick, pickMany, randInt, shuffle, uniqueChoices } from './random'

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

function homeworkHanzi(settings: Settings): Hanzi[] {
  const found = recognizedHomeworkHanzi(settings)
  if (found.length === 0) return HANZI_BANK
  const extras = HANZI_BANK.filter((item) => !found.some((entry) => entry.char === item.char))
  return [...found, ...extras]
}

function pickHanzi(settings: Settings, count: number): Hanzi[] {
  const homework = recognizedHomeworkHanzi(settings)
  if (homework.length === 0) return pickMany(HANZI_BANK, count)
  const chosen = pickMany(homework, Math.min(count, homework.length))
  if (chosen.length >= count) return chosen
  const extras = HANZI_BANK.filter((item) => !homework.some((entry) => entry.char === item.char))
  return [...chosen, ...pickMany(extras, count - chosen.length)]
}

function englishPool(settings: Settings): EnglishWord[] {
  if (settings.homeworkEnglish.length === 0) return ENGLISH_WORDS
  const extras = ENGLISH_WORDS.filter(
    (item) => !settings.homeworkEnglish.some((entry) => entry.en === item.en),
  )
  return [...settings.homeworkEnglish, ...extras]
}

function pickEnglish(settings: Settings, count: number): EnglishWord[] {
  if (settings.homeworkEnglish.length === 0) return pickMany(ENGLISH_WORDS, count)
  const chosen = pickMany(settings.homeworkEnglish, Math.min(count, settings.homeworkEnglish.length))
  if (chosen.length >= count) return chosen
  const extras = ENGLISH_WORDS.filter(
    (item) => !settings.homeworkEnglish.some((entry) => entry.en === item.en),
  )
  return [...chosen, ...pickMany(extras, count - chosen.length)]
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

function poemsFor(semester: Semester) {
  return POEMS.filter((poem) => poem.semester === semester || poem.semester === 'both')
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
      bank.map((entry) => entry.char),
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
      bank.map((entry) => entry.pinyin),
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
      bank.flatMap((entry) => entry.words).filter((word) => !word.includes(item.char)),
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
  const poems = poemsFor(settings.semester)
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

function chineseRead(count: number): Question[] {
  const items = shuffle(READINGS.flatMap((reading) => reading.questions.map((question) => ({ reading, question }))))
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

function multiplyQuestion(index: number, pair?: [number, number]): Question {
  const a = pair?.[0] ?? randInt(2, 9)
  const b = pair?.[1] ?? randInt(2, 9)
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

function divideQuestion(index: number, pair?: [number, number]): Question {
  const b = pair?.[0] ?? randInt(2, 9)
  const q = pair?.[1] ?? randInt(2, 9)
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

function compareQuestion(index: number): Question {
  const left = randInt(120, 9800)
  const delta = pick([-120, -15, 0, 18, 240])
  const right = Math.max(10, left + delta)
  const answer = left === right ? '=' : left > right ? '>' : '<'
  return {
    id: qid('compare', index),
    skill: '比大小',
    prompt: `${left} ○ ${right}`,
    hint: '先看位数，再从高位比起',
    visual: '⚖️',
    choices: ['>', '<', '='],
    answer,
    explain: `${left} ${answer} ${right}`,
    input: 'choice',
  }
}

function storyQuestion(index: number): Question {
  const kind = pick(['more', 'less', 'mul', 'div'] as const)
  if (kind === 'more') {
    const a = randInt(12, 36)
    const b = randInt(5, 18)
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
    const a = randInt(28, 60)
    const b = randInt(6, 19)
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
    const a = randInt(3, 9)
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
  const q = randInt(3, 8)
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

function lifeQuestion(index: number): Question {
  const kind = pick(['clock', 'money', 'length'] as const)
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

function uniqueFactPairs(count: number): [number, number][] {
  const pairs: [number, number][] = []
  for (let a = 2; a <= 9; a += 1) {
    for (let b = a; b <= 9; b += 1) pairs.push([a, b])
  }
  return pickMany(pairs, count).map(([a, b]) => (Math.random() < 0.5 ? [a, b] : [b, a]))
}

function uniqueQuestions(count: number, make: (index: number) => Question): Question[] {
  const questions: Question[] = []
  const seen = new Set<string>()
  let guard = 0
  while (questions.length < count && guard < count * 20) {
    const question = make(questions.length)
    guard += 1
    if (seen.has(question.prompt)) continue
    seen.add(question.prompt)
    questions.push(question)
  }
  while (questions.length < count) questions.push(make(questions.length))
  return questions
}

function mathRound(focus: MathFocus, count: number): Question[] {
  const makers: Array<(index: number) => Question> = []
  if (focus === 'addsub' || focus === 'mix') makers.push(addSubQuestion, storyQuestion)
  if (focus === 'mul' || focus === 'mix') makers.push((index) => multiplyQuestion(index))
  if (focus === 'div' || focus === 'mix') makers.push((index) => divideQuestion(index))
  if (focus === 'life' || focus === 'mix') makers.push(lifeQuestion, compareQuestion)
  if (makers.length === 0) makers.push(addSubQuestion)
  return uniqueQuestions(count, (index) => pick(makers)(index))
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
      pool.map((entry) => entry.en),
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
      pool.map((entry) => entry.en),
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
      pool.map((entry) => entry.en),
    ),
    answer: item.en,
    explain: `${item.zh} 是 ${item.en}。`,
    input: 'choice',
  }))
}

function englishSpell(settings: Settings, count: number): Question[] {
  const pool = englishPool(settings).filter((item) => item.en.length <= 7 && /^[a-z]+$/i.test(item.en))
  const homework = settings.homeworkEnglish.filter((item) => item.en.length <= 7 && /^[a-z]+$/i.test(item.en))
  const picked =
    homework.length === 0
      ? pickMany(pool, count)
      : [
          ...pickMany(homework, Math.min(count, homework.length)),
          ...pickMany(
            pool.filter((item) => !homework.some((entry) => entry.en === item.en)),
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

function englishSentence(count: number): Question[] {
  return pickMany(ENGLISH_SENTENCES, count).map((item, index) => ({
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
      return chineseRead(ROUND)
    case 'oral':
      return uniqueQuestions(ROUND, addSubQuestion)
    case 'multiply':
      return uniqueFactPairs(ROUND).map((pair, index) => multiplyQuestion(index, pair))
    case 'divide':
      return uniqueFactPairs(ROUND).map((pair, index) => divideQuestion(index, pair))
    case 'compare':
      return uniqueQuestions(ROUND, compareQuestion)
    case 'story':
      return uniqueQuestions(ROUND, storyQuestion)
    case 'life':
      return uniqueQuestions(ROUND, lifeQuestion)
    case 'picture':
      return englishPicture(settings, ROUND)
    case 'listen':
      return englishListen(settings, ROUND)
    case 'zh2en':
      return englishZh2En(settings, ROUND)
    case 'spell':
      return englishSpell(settings, ROUND)
    case 'sentence':
      return englishSentence(ROUND)
    case 'daily':
      return shuffle([
        ...chinesePinyin(settings, 2),
        ...chinesePoem(settings, 1),
        ...mathRound(settings.mathFocus, 3),
        ...englishPicture(settings, 1),
        ...englishListen(settings, 1),
      ])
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
  return '今日闯关'
}
