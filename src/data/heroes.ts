import type { HeroId, Subject } from '../types'

export type HeroDef = {
  id: HeroId
  name: string
  title: string
  role: string
  specialty: string
  accent: string
  glow: string
  lineSelect: string
  lineCheer: string
  lineWin: string
}

export const HEROES: HeroDef[] = [
  {
    id: 'yaya',
    name: '芽芽小剑仙',
    title: '语文剑客',
    role: '识字 · 古诗',
    specialty: '生字古诗一剑斩',
    accent: '#2fe0a6',
    glow: 'rgba(47, 224, 166, 0.36)',
    lineSelect: '芽芽小剑仙报到！生字古诗，一剑搞定！',
    lineCheer: '太厉害啦，继续往前冲呀！',
    lineWin: '耶！我们是最强学习拍档！',
  },
  {
    id: 'xingchen',
    name: '星辰小法师',
    title: '数学天才',
    role: '口诀 · 速算',
    specialty: '星辉口诀百算百中',
    accent: '#38d9ff',
    glow: 'rgba(56, 217, 255, 0.36)',
    lineSelect: '星辰小法师就绪！口诀魔法，百算百中！',
    lineCheer: '漂亮！算得又快又准！',
    lineWin: '胜利属于爱动脑筋的你！',
  },
  {
    id: 'lingyi',
    name: '灵翼小射手',
    title: '英语达人',
    role: '听说 · 拼读',
    specialty: '双语箭矢百发百中',
    accent: '#b784ff',
    glow: 'rgba(183, 132, 255, 0.36)',
    lineSelect: 'Ready! 灵翼小射手出击，单词百发百中！',
    lineCheer: 'Awesome! 你答得太棒了！',
    lineWin: 'Victory! 你是英语小王者！',
  },
  {
    id: 'linglu',
    name: '祥云小灵鹿',
    title: '暖心守护',
    role: '全科 · 陪伴',
    specialty: '温柔守护稳步上分',
    accent: '#ff8f70',
    glow: 'rgba(255, 143, 112, 0.36)',
    lineSelect: '祥云小灵鹿来啦，我会一直守护你！',
    lineCheer: '好样的，一题比一题更棒！',
    lineWin: '真开心，又拿到大星星啦！',
  },
]

export function heroById(id: HeroId): HeroDef {
  return HEROES.find((hero) => hero.id === id) ?? HEROES[0]
}

export type RankInfo = {
  index: number
  name: string
  badge: string
  color: string
  minStars: number
  nextStars: number | null
  nextName: string | null
  progressPct: number
  starsToNext: number
}

const RANK_TIERS = [
  { name: '倔强青铜', badge: '青铜', color: '#cd8c52', minStars: 0 },
  { name: '秩序白银', badge: '白银', color: '#c4d4e8', minStars: 6 },
  { name: '荣耀黄金', badge: '黄金', color: '#f7c948', minStars: 15 },
  { name: '尊贵铂金', badge: '铂金', color: '#58e1c1', minStars: 30 },
  { name: '永恒钻石', badge: '钻石', color: '#79b8ff', minStars: 50 },
  { name: '至尊星耀', badge: '星耀', color: '#d094ff', minStars: 75 },
  { name: '最强王者', badge: '王者', color: '#ffcf54', minStars: 105 },
] as const

export function rankForStars(stars: number): RankInfo {
  let currentIndex = 0
  for (let i = 0; i < RANK_TIERS.length; i += 1) {
    if (stars >= RANK_TIERS[i].minStars) currentIndex = i
  }
  const current = RANK_TIERS[currentIndex]
  const next = RANK_TIERS[currentIndex + 1] ?? null
  if (!next) {
    return {
      index: currentIndex,
      name: current.name,
      badge: current.badge,
      color: current.color,
      minStars: current.minStars,
      nextStars: null,
      nextName: null,
      progressPct: 100,
      starsToNext: 0,
    }
  }
  const span = next.minStars - current.minStars
  const into = Math.max(0, stars - current.minStars)
  return {
    index: currentIndex,
    name: current.name,
    badge: current.badge,
    color: current.color,
    minStars: current.minStars,
    nextStars: next.minStars,
    nextName: next.name,
    progressPct: Math.min(100, Math.round((into / span) * 100)),
    starsToNext: Math.max(0, next.minStars - stars),
  }
}

export type BossDef = {
  name: string
  tag: string
  emoji: string
  color: string
}

export function bossForBattle(subject: Subject | 'daily', gameId: string): BossDef {
  if (gameId === 'unit') {
    return { name: '单元大魔王', tag: '排位守关BOSS', emoji: '🐉', color: '#f6c95e' }
  }
  if (subject === 'chinese') {
    return { name: '墨灵书怪', tag: '语文峡谷守卫', emoji: '🦊', color: '#ff7d6b' }
  }
  if (subject === 'math') {
    return { name: '算盘机关兽', tag: '数学峡谷守卫', emoji: '🤖', color: '#38d9ff' }
  }
  if (subject === 'english') {
    return { name: '字母飞龙', tag: '英语峡谷守卫', emoji: '🦄', color: '#b784ff' }
  }
  if (subject === 'morality') {
    return { name: '品德守护者', tag: '道德峡谷守卫', emoji: '🛡️', color: '#f6c95e' }
  }
  if (subject === 'science') {
    return { name: '实验魔像', tag: '科学峡谷守卫', emoji: '🧪', color: '#2fe0a6' }
  }
  if (subject === 'music') {
    return { name: '节拍精灵', tag: '音乐峡谷守卫', emoji: '🎶', color: '#ff8fb8' }
  }
  if (subject === 'art') {
    return { name: '调色巨龙', tag: '美术峡谷守卫', emoji: '🖌️', color: '#ffd166' }
  }
  if (subject === 'pe') {
    return { name: '疾风裁判', tag: '体育峡谷守卫', emoji: '🏆', color: '#8aa0c8' }
  }
  if (subject === 'labor') {
    return { name: '巧手工匠', tag: '劳动峡谷守卫', emoji: '🛠️', color: '#c4a1ff' }
  }
  if (subject === 'it') {
    return { name: '数据守卫', tag: '信息峡谷守卫', emoji: '🛰️', color: '#43dbff' }
  }
  return { name: '星光试炼兽', tag: '每日赏金守卫', emoji: '🦁', color: '#ffd166' }
}

export type ComboCallout = {
  key: 'first_blood' | 'double_kill' | 'triple_kill' | 'quadra_kill' | 'penta_kill' | 'legendary'
  en: string
  zh: string
  tone: 'gold' | 'cyan' | 'purple' | 'legend'
}

export function calloutForStreak(combo: number, isFirstRight: boolean): ComboCallout | null {
  if (isFirstRight && combo === 1) {
    return { key: 'first_blood', en: 'FIRST BLOOD', zh: '第一滴血！', tone: 'gold' }
  }
  if (combo === 2) return { key: 'double_kill', en: 'DOUBLE KILL', zh: '二连击破！', tone: 'cyan' }
  if (combo === 3) return { key: 'triple_kill', en: 'TRIPLE KILL', zh: '三连决胜！', tone: 'gold' }
  if (combo === 4) return { key: 'quadra_kill', en: 'QUADRA KILL', zh: '四连超凡！', tone: 'purple' }
  if (combo === 5) return { key: 'penta_kill', en: 'PENTA KILL', zh: '五连绝世！', tone: 'legend' }
  if (combo >= 6) return { key: 'legendary', en: 'LEGENDARY', zh: '超神啦！', tone: 'legend' }
  return null
}
