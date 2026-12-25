import type { GameDef, Settings, Subject } from '../types'
import { mathProfile } from '../lib/sync'

export const GAMES: GameDef[] = [
  { id: 'pinyin', subject: 'chinese', title: '拼音认字', blurb: '看拼音，找出正确的汉字', emoji: '🔤' },
  { id: 'read-char', subject: 'chinese', title: '看字读音', blurb: '看汉字，选出正确拼音', emoji: '👀' },
  { id: 'words', subject: 'chinese', title: '组词小火车', blurb: '给生字找到合适的词语', emoji: '🚂' },
  { id: 'poem', subject: 'chinese', title: '古诗填空', blurb: '补上诗句里缺的字', emoji: '📜' },
  { id: 'synonym', subject: 'chinese', title: '近反义词', blurb: '找出意思相近或相反的词', emoji: '🔁' },
  { id: 'measure', subject: 'chinese', title: '量词搭配', blurb: '一条鱼、一朵花，量词要对', emoji: '🌸' },
  { id: 'read', subject: 'chinese', title: '阅读小侦探', blurb: '读短文，找出正确答案', emoji: '🕵️' },
  { id: 'oral', subject: 'math', title: '口算冲刺', blurb: '跟着当前单元练口算', emoji: '⚡' },
  { id: 'multiply', subject: 'math', title: '乘法口诀', blurb: '对上口诀，点亮乘法星', emoji: '✖️' },
  { id: 'divide', subject: 'math', title: '表内除法', blurb: '用乘法口诀来求商', emoji: '➗' },
  { id: 'compare', subject: 'math', title: '比大小', blurb: '比较数的大小，填上符号', emoji: '⚖️' },
  { id: 'story', subject: 'math', title: '应用题侦探', blurb: '读题、列式、解决问题', emoji: '🧩' },
  { id: 'life', subject: 'math', title: '生活数学', blurb: '图形、方向、长度、统计和更多', emoji: '📏' },
  { id: 'picture', subject: 'english', title: '看图选词', blurb: '看图选出正确的英语单词', emoji: '🖼️' },
  { id: 'listen', subject: 'english', title: '听音选词', blurb: '听一听，选出听到的单词', emoji: '🎧' },
  { id: 'zh2en', subject: 'english', title: '中英对对碰', blurb: '看到中文，选出英文', emoji: '🀄' },
  { id: 'spell', subject: 'english', title: '拼单词', blurb: '把字母排成正确的单词', emoji: '🔡' },
  { id: 'sentence', subject: 'english', title: '句子填空', blurb: '把句子补充完整', emoji: '💬' },
  { id: 'morality-judge', subject: 'morality', title: '品德判断', blurb: '遇到事情，选出更合适的做法', emoji: '💛' },
  { id: 'science-quiz', subject: 'science', title: '科学探究', blurb: '观察、实验，找出科学答案', emoji: '🔬' },
  { id: 'music-quiz', subject: 'music', title: '音乐常识', blurb: '节奏、乐器和欣赏小问答', emoji: '🎵' },
  { id: 'art-quiz', subject: 'art', title: '美术常识', blurb: '颜色、线条和欣赏小问答', emoji: '🎨' },
  { id: 'pe-quiz', subject: 'pe', title: '体育健康', blurb: '运动安全与健康习惯', emoji: '🏅' },
  { id: 'labor-quiz', subject: 'labor', title: '劳动实践', blurb: '整理、清洁和劳动安全', emoji: '🧹' },
  { id: 'it-quiz', subject: 'it', title: '信息科技', blurb: '设备、网络安全和信息辨别', emoji: '💻' },
]

export const SUBJECT_META: Record<
  Subject,
  { title: string; subtitle: string; emoji: string; color: string; arenaTag: string }
> = {
  chinese: { title: '语文峡谷', subtitle: '识字 · 古诗 · 阅读', emoji: '📖', color: 'coral', arenaTag: '文墨战场' },
  math: { title: '数学峡谷', subtitle: '口算 · 口诀 · 应用题', emoji: '🔢', color: 'teal', arenaTag: '算力战场' },
  english: { title: '英语峡谷', subtitle: '单词 · 听说 · 句子', emoji: '🗣️', color: 'indigo', arenaTag: '星语战场' },
  morality: { title: '道德峡谷', subtitle: '品德 · 规则 · 责任', emoji: '💛', color: 'amber', arenaTag: '品德战场' },
  science: { title: '科学峡谷', subtitle: '观察 · 实验 · 探究', emoji: '🔬', color: 'green', arenaTag: '探究战场' },
  music: { title: '音乐峡谷', subtitle: '节奏 · 乐器 · 欣赏', emoji: '🎵', color: 'rose', arenaTag: '乐音战场' },
  art: { title: '美术峡谷', subtitle: '色彩 · 造型 · 欣赏', emoji: '🎨', color: 'gold', arenaTag: '色彩战场' },
  pe: { title: '体育峡谷', subtitle: '运动 · 安全 · 健康', emoji: '🏅', color: 'slate', arenaTag: '活力战场' },
  labor: { title: '劳动峡谷', subtitle: '整理 · 实践 · 合作', emoji: '🧹', color: 'violet', arenaTag: '实践战场' },
  it: { title: '信息峡谷', subtitle: '设备 · 网络 · 安全', emoji: '💻', color: 'cyan', arenaTag: '数字战场' },
}

export function gamesFor(subject: Subject, settings?: Settings): GameDef[] {
  const games = GAMES.filter((game) => game.subject === subject)
  if (subject !== 'math' || !settings) return games
  const profile = mathProfile(settings)
  return games.filter((game) => profile.games.includes(game.id) || (game.id === 'oral' && profile.hasOral))
}

export function gameById(id: string): GameDef | undefined {
  if (id === 'daily') {
    return { id: 'daily', subject: 'daily', title: '每日赏金试炼', blurb: '语数英各练几题', emoji: '⚡' }
  }
  if (id === 'unit') {
    return { id: 'unit', subject: 'daily', title: '本单元排位赛', blurb: '跟着课本当前单元冲分', emoji: '⚔️' }
  }
  return GAMES.find((game) => game.id === id)
}
