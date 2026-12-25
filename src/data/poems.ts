import { PRIMARY_POEMS } from './poemsPrimary'

export type Poem = {
  title: string
  author: string
  lines: string[]
  semester: 'up' | 'down' | 'both'
}

const GRADE2_POEMS: Poem[] = [
  {
    title: '登鹳雀楼',
    author: '王之涣',
    semester: 'up',
    lines: ['白日依山尽', '黄河入海流', '欲穷千里目', '更上一层楼'],
  },
  {
    title: '望庐山瀑布',
    author: '李白',
    semester: 'up',
    lines: ['日照香炉生紫烟', '遥看瀑布挂前川', '飞流直下三千尺', '疑是银河落九天'],
  },
  {
    title: '江雪',
    author: '柳宗元',
    semester: 'up',
    lines: ['千山鸟飞绝', '万径人踪灭', '孤舟蓑笠翁', '独钓寒江雪'],
  },
  {
    title: '敕勒歌',
    author: '北朝民歌',
    semester: 'up',
    lines: ['敕勒川', '阴山下', '天似穹庐', '笼盖四野', '天苍苍', '野茫茫', '风吹草低见牛羊'],
  },
  {
    title: '咏柳',
    author: '贺知章',
    semester: 'down',
    lines: ['碧玉妆成一树高', '万条垂下绿丝绦', '不知细叶谁裁出', '二月春风似剪刀'],
  },
  {
    title: '村居',
    author: '高鼎',
    semester: 'down',
    lines: ['草长莺飞二月天', '拂堤杨柳醉春烟', '儿童散学归来早', '忙趁东风放纸鸢'],
  },
  {
    title: '赋得古原草送别',
    author: '白居易',
    semester: 'down',
    lines: ['离离原上草', '一岁一枯荣', '野火烧不尽', '春风吹又生'],
  },
  {
    title: '晓出净慈寺送林子方',
    author: '杨万里',
    semester: 'down',
    lines: ['毕竟西湖六月中', '风光不与四时同', '接天莲叶无穷碧', '映日荷花别样红'],
  },
  {
    title: '绝句',
    author: '杜甫',
    semester: 'down',
    lines: ['两个黄鹂鸣翠柳', '一行白鹭上青天', '窗含西岭千秋雪', '门泊东吴万里船'],
  },
]

const poemMap = new Map<string, Poem>()
for (const poem of [...GRADE2_POEMS, ...PRIMARY_POEMS]) {
  if (!poemMap.has(poem.title)) poemMap.set(poem.title, poem)
}

export const POEMS: Poem[] = [...poemMap.values()]
