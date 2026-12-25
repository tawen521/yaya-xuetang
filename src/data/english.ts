import type { EnglishWord } from '../types'
import { PEP_BY_GRADE } from './englishPep'
import { XINQIDIAN_BY_GRADE } from './englishXinqidian'

export const ENGLISH_WORDS: EnglishWord[] = [
  { en: 'father', zh: '爸爸', emoji: '👨', topic: 'family' },
  { en: 'mother', zh: '妈妈', emoji: '👩', topic: 'family' },
  { en: 'brother', zh: '兄弟', emoji: '👦', topic: 'family' },
  { en: 'sister', zh: '姐妹', emoji: '👧', topic: 'family' },
  { en: 'grandpa', zh: '爷爷', emoji: '👴', topic: 'family' },
  { en: 'grandma', zh: '奶奶', emoji: '👵', topic: 'family' },
  { en: 'family', zh: '家庭', emoji: '👪', topic: 'family' },
  { en: 'friend', zh: '朋友', emoji: '🤝', topic: 'family' },
  { en: 'red', zh: '红色', emoji: '🔴', topic: 'color' },
  { en: 'blue', zh: '蓝色', emoji: '🔵', topic: 'color' },
  { en: 'green', zh: '绿色', emoji: '🟢', topic: 'color' },
  { en: 'yellow', zh: '黄色', emoji: '🟡', topic: 'color' },
  { en: 'black', zh: '黑色', emoji: '⚫', topic: 'color' },
  { en: 'white', zh: '白色', emoji: '⚪', topic: 'color' },
  { en: 'orange', zh: '橙色', emoji: '🟠', topic: 'color' },
  { en: 'pink', zh: '粉色', emoji: '💗', topic: 'color' },
  { en: 'cat', zh: '猫', emoji: '🐱', topic: 'animal' },
  { en: 'dog', zh: '狗', emoji: '🐶', topic: 'animal' },
  { en: 'bird', zh: '鸟', emoji: '🐦', topic: 'animal' },
  { en: 'panda', zh: '熊猫', emoji: '🐼', topic: 'animal' },
  { en: 'monkey', zh: '猴子', emoji: '🐵', topic: 'animal' },
  { en: 'tiger', zh: '老虎', emoji: '🐯', topic: 'animal' },
  { en: 'fish', zh: '鱼', emoji: '🐟', topic: 'animal' },
  { en: 'duck', zh: '鸭子', emoji: '🦆', topic: 'animal' },
  { en: 'apple', zh: '苹果', emoji: '🍎', topic: 'food' },
  { en: 'banana', zh: '香蕉', emoji: '🍌', topic: 'food' },
  { en: 'rice', zh: '米饭', emoji: '🍚', topic: 'food' },
  { en: 'milk', zh: '牛奶', emoji: '🥛', topic: 'food' },
  { en: 'cake', zh: '蛋糕', emoji: '🎂', topic: 'food' },
  { en: 'egg', zh: '鸡蛋', emoji: '🥚', topic: 'food' },
  { en: 'bread', zh: '面包', emoji: '🍞', topic: 'food' },
  { en: 'water', zh: '水', emoji: '💧', topic: 'food' },
  { en: 'book', zh: '书', emoji: '📘', topic: 'school' },
  { en: 'pen', zh: '钢笔', emoji: '🖊️', topic: 'school' },
  { en: 'pencil', zh: '铅笔', emoji: '✏️', topic: 'school' },
  { en: 'bag', zh: '书包', emoji: '🎒', topic: 'school' },
  { en: 'ruler', zh: '尺子', emoji: '📏', topic: 'school' },
  { en: 'school', zh: '学校', emoji: '🏫', topic: 'school' },
  { en: 'teacher', zh: '老师', emoji: '👩‍🏫', topic: 'school' },
  { en: 'zoo', zh: '动物园', emoji: '🦁', topic: 'place' },
  { en: 'park', zh: '公园', emoji: '🌳', topic: 'place' },
  { en: 'hospital', zh: '医院', emoji: '🏥', topic: 'place' },
  { en: 'shop', zh: '商店', emoji: '🏪', topic: 'place' },
  { en: 'one', zh: '一', emoji: '1️⃣', topic: 'number' },
  { en: 'two', zh: '二', emoji: '2️⃣', topic: 'number' },
  { en: 'three', zh: '三', emoji: '3️⃣', topic: 'number' },
  { en: 'four', zh: '四', emoji: '4️⃣', topic: 'number' },
  { en: 'five', zh: '五', emoji: '5️⃣', topic: 'number' },
  { en: 'six', zh: '六', emoji: '6️⃣', topic: 'number' },
  { en: 'seven', zh: '七', emoji: '7️⃣', topic: 'number' },
  { en: 'eight', zh: '八', emoji: '8️⃣', topic: 'number' },
  { en: 'nine', zh: '九', emoji: '9️⃣', topic: 'number' },
  { en: 'ten', zh: '十', emoji: '🔟', topic: 'number' },
  { en: 'eye', zh: '眼睛', emoji: '👁️', topic: 'body' },
  { en: 'ear', zh: '耳朵', emoji: '👂', topic: 'body' },
  { en: 'nose', zh: '鼻子', emoji: '👃', topic: 'body' },
  { en: 'mouth', zh: '嘴巴', emoji: '👄', topic: 'body' },
  { en: 'hand', zh: '手', emoji: '✋', topic: 'body' },
  { en: 'foot', zh: '脚', emoji: '🦶', topic: 'body' },
  { en: 'hello', zh: '你好', emoji: '👋', topic: 'talk' },
  { en: 'thanks', zh: '谢谢', emoji: '🙏', topic: 'talk' },
  { en: 'please', zh: '请', emoji: '😊', topic: 'talk' },
]

const primaryWords = [...Object.values(XINQIDIAN_BY_GRADE), ...Object.values(PEP_BY_GRADE)].flatMap((book) =>
  book ? [...book.up, ...book.down].flatMap((unit) => unit.words) : [],
)

const englishUnique = new Map<string, EnglishWord>()
for (const item of [...ENGLISH_WORDS, ...primaryWords]) {
  if (!englishUnique.has(item.en.toLowerCase())) englishUnique.set(item.en.toLowerCase(), item)
}

export const ENGLISH_BANK = [...englishUnique.values()]

export const ENGLISH_BY_EN = englishUnique

export const ENGLISH_SENTENCES: {
  prompt: string
  answer: string
  choices: string[]
  zh: string
}[] = [
  {
    prompt: 'This is my ____.',
    answer: 'mother',
    choices: ['mother', 'yellow', 'zoo', 'ten'],
    zh: '这是我的妈妈。',
  },
  {
    prompt: "What's this? It's a ____.",
    answer: 'panda',
    choices: ['panda', 'milk', 'hand', 'blue'],
    zh: '这是什么？这是一只熊猫。',
  },
  {
    prompt: 'The apple is ____.',
    answer: 'red',
    choices: ['red', 'book', 'sister', 'park'],
    zh: '苹果是红色的。',
  },
  {
    prompt: 'I have ____ pencils.',
    answer: 'three',
    choices: ['three', 'green', 'father', 'cake'],
    zh: '我有三支铅笔。',
  },
  {
    prompt: "Where are you going? I'm going to the ____.",
    answer: 'zoo',
    choices: ['zoo', 'ear', 'rice', 'white'],
    zh: '你要去哪里？我要去动物园。',
  },
  {
    prompt: 'I like ____. They are sweet.',
    answer: 'bananas',
    choices: ['bananas', 'rulers', 'hospitals', 'feet'],
    zh: '我喜欢香蕉。它们是甜的。',
  },
  {
    prompt: 'Good ____, Miss Li!',
    answer: 'morning',
    choices: ['morning', 'panda', 'orange', 'bag'],
    zh: '早上好，李老师！',
  },
  {
    prompt: 'How are you? I am ____, thank you.',
    answer: 'fine',
    choices: ['fine', 'fish', 'six', 'shop'],
    zh: '你好吗？我很好，谢谢。',
  },
]
