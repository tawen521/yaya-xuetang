import { HANZI_BANK, HANZI_BY_CHAR, MEASURE_WORDS, SYNONYMS } from '../data/chinese'
import { ENGLISH_BY_EN, ENGLISH_SENTENCES, ENGLISH_WORDS } from '../data/english'
import { POEMS } from '../data/poems'
import { READINGS } from '../data/reading'
import type { EnglishWord, Hanzi, Question, Settings, Subject } from '../types'
import { pick, pickMany, randInt, shuffle, uniqueChoices } from './random'
import {
  mathProfile,
  syncedEnglishSentences,
  syncedEnglishWords,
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
  return unit.length >= 4 ? unit : ENGLISH_WORDS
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

function oralQuestion(index: number, oral: string = 'addsub'): Question {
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
  const left = randInt(Math.min(20, max), max)
  const delta = pick([-120, -15, 0, 18, 240].map((item) => Math.sign(item) * Math.min(Math.abs(item), Math.max(3, Math.floor(max / 20)))))
  const right = Math.max(1, Math.min(max, left + delta))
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

function storyQuestion(index: number, settings?: Settings): Question {
  const profile = settings ? mathProfile(settings) : null
  const kinds: Array<'more' | 'less' | 'mul' | 'div'> = ['more', 'less']
  if (!profile || profile.hasMul) kinds.push('mul')
  if (!profile || profile.hasDiv) kinds.push('div')
  const kind = pick(kinds)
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

function lifeQuestion(
  index: number,
  kinds: Array<'length' | 'time' | 'money' | 'mass' | 'angle' | 'direction' | 'classify' | 'body'> = ['length', 'time', 'money'],
): Question {
  const mapped = kinds.map((kind) =>
    kind === 'time' ? 'clock' : kind === 'length' ? 'length' : kind === 'mass' ? 'mass' : kind === 'angle' ? 'angle' : kind === 'direction' ? 'direction' : kind === 'classify' ? 'classify' : kind === 'body' ? 'body' : 'money',
  )
  const kind = pick(mapped.length ? mapped : (['clock', 'money', 'length'] as const))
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
  if (profile.hasOral) makers.push((index) => oralQuestion(index, profile.oral))
  if (profile.games.includes('story')) makers.push((index) => storyQuestion(index, settings))
  if (profile.hasMul) makers.push((index) => multiplyQuestion(index, undefined, profile.mulMax))
  if (profile.hasDiv) makers.push((index) => divideQuestion(index, undefined, profile.divMax, profile.remainder))
  if (profile.games.includes('life')) makers.push((index) => lifeQuestion(index, profile.life))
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
        ENGLISH_WORDS.map((entry) => entry.en),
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
        ENGLISH_WORDS.map((entry) => entry.en),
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
        ENGLISH_WORDS.map((entry) => entry.en),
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
  const fallback = ENGLISH_WORDS.filter(spellable)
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
      return chineseRead(ROUND)
    case 'oral':
      return uniqueQuestions(ROUND, (index) => oralQuestion(index, mathProfile(settings).oral))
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
      return uniqueQuestions(ROUND, (index) => lifeQuestion(index, life.length ? life : ['length', 'time']))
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
  return '综合闯关'
}
