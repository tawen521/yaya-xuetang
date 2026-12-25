import type { EnglishBook, EnglishWord, Grade, Semester } from '../types'
import { CHINESE_BY_GRADE } from './chineseCatalog'
import { PEP_BY_GRADE } from './englishPep'
import { XINQIDIAN_BY_GRADE } from './englishXinqidian'
import { MATH_BY_GRADE } from './mathCatalog'

export type ChineseUnit = {
  unit: number
  title: string
  lessons: string[]
  chars: string[]
  poems: string[]
}

export type MathUnit = {
  unit: number
  title: string
  games: string[]
  mulMax?: number
  divMax?: number
  oral?:
    | 'addsub'
    | 'mixed'
    | 'hundreds'
    | 'wan'
    | 'muladd'
    | 'times'
    | 'within10'
    | 'within20'
    | 'borrow20'
    | 'within100'
    | 'mul1'
    | 'div1'
    | 'mul2'
    | 'decimal'
    | 'fraction'
    | 'percent'
    | 'ratio'
  compareMax?: number
  life?: Array<
    | 'length'
    | 'time'
    | 'money'
    | 'mass'
    | 'angle'
    | 'direction'
    | 'classify'
    | 'body'
    | 'shape'
    | 'observe'
    | 'area'
    | 'perimeter'
    | 'volume'
    | 'chart'
    | 'motion'
    | 'factor'
    | 'circle'
    | 'ratio'
    | 'negative'
  >
  remainder?: boolean
}

export type EnglishUnit = {
  unit: number
  title: string
  words: EnglishWord[]
  sentences: { prompt: string; answer: string; choices: string[]; zh: string }[]
}

const w = (en: string, zh: string, emoji: string, topic: string): EnglishWord => ({
  en,
  zh,
  emoji,
  topic,
})

export const CHINESE_BOOK = '统编语文（2024）'
export const MATH_BOOK = '人教数学（2024）'

export const CHINESE_UNITS: Record<Semester, ChineseUnit[]> = {
  up: [
    {
      unit: 1,
      title: '第一单元 · 大自然的秘密',
      lessons: ['小蝌蚪找妈妈', '我是什么', '植物妈妈有办法'],
      chars: ['塘', '脑', '袋', '灰', '捕', '迎', '阿', '姨', '宽', '龟', '顶', '披', '鼓', '晒', '极', '洋', '越', '滴', '溪', '奔', '植', '如', '旅', '备', '纷', '刺', '底'],
      poems: [],
    },
    {
      unit: 2,
      title: '第二单元 · 识字',
      lessons: ['场景歌', '树之歌', '拍手歌', '田家四季歌'],
      chars: ['帆', '艘', '军', '舰', '稻', '园', '翠', '队', '铜', '号', '梧', '桐', '掌', '枫', '松', '柏', '装', '桦', '耐', '守', '疆', '银', '杉', '化', '桂', '孔', '雀', '锦', '雄', '鹰', '翔', '雁', '丛', '猛', '灵', '休'],
      poems: [],
    },
    {
      unit: 3,
      title: '第三单元 · 儿童生活',
      lessons: ['彩虹', '去外婆家', '数星星的孩子'],
      chars: ['虹', '浇', '提', '洒', '挑', '兴', '镜', '拿', '照', '裙', '婆', '候', '珍', '珠', '碧', '仰', '望', '距', '离'],
      poems: [],
    },
    {
      unit: 4,
      title: '第四单元 · 家乡风光',
      lessons: ['古诗二首', '黄山奇石', '日月潭', '葡萄沟'],
      chars: ['湾', '名', '胜', '迹', '央', '丽', '展', '现', '披', '坡', '枝', '起', '客', '老', '收', '城', '市', '利', '葡', '萄', '紫', '沟'],
      poems: ['登鹳雀楼', '望庐山瀑布'],
    },
    {
      unit: 5,
      title: '第五单元 · 思维方法',
      lessons: ['坐井观天', '寒号鸟', '我要的是葫芦'],
      chars: ['井', '观', '沿', '答', '渴', '喝', '话', '际', '脚', '抬', '信', '号', '阵', '朗', '枯', '却', '将', '夜', '喜', '鹊', '窝'],
      poems: [],
    },
    {
      unit: 6,
      title: '第六单元 · 伟人故事',
      lessons: ['八角楼上', '朱德的扁担', '难忘的泼水节', '刘胡兰'],
      chars: ['楼', '扁', '担', '敌', '泼', '民', '族', '度', '敲', '龙', '驶', '容', '踩', '铺', '盛', '碗', '祝', '福', '健', '康'],
      poems: [],
    },
    {
      unit: 7,
      title: '第七单元 · 冬天',
      lessons: ['古诗二首', '雾在哪里', '雪孩子'],
      chars: ['雾', '淘', '暗', '街', '躲', '失', '船', '岸', '屋', '切', '久', '散', '步', '唱', '赶', '旺', '旁', '浑', '候', '谁', '轻', '汽'],
      poems: ['江雪', '敕勒歌'],
    },
    {
      unit: 8,
      title: '第八单元 · 相处',
      lessons: ['称赞', '纸船和风筝', '快乐的小河'],
      chars: ['称', '赞', '板', '凳', '但', '傍', '椅', '瞧', '纸', '折', '张', '祝', '扎', '抓', '吵', '哭', '取'],
      poems: [],
    },
  ],
  down: [
    {
      unit: 1,
      title: '第一单元 · 春天',
      lessons: ['古诗二首', '找春天', '开满鲜花的小路', '邓小平爷爷植树'],
      chars: ['诗', '童', '碧', '妆', '绿', '丝', '剪', '冲', '寻', '姑', '娘', '吐', '柳', '荡', '桃', '杏', '鲜', '邮', '递', '员', '原', '叔', '局', '堆', '礼', '植', '格', '引', '注', '满', '休'],
      poems: ['咏柳', '村居'],
    },
    {
      unit: 2,
      title: '第二单元 · 关爱',
      lessons: ['雷锋叔叔，你在哪里', '千人糕', '一匹出色的马'],
      chars: ['锋', '昨', '冒', '留', '弯', '糕', '特', '买', '粉', '糖', '汁', '菜', '熬', '算', '劳', '确', '应', '顺', '郊', '泛', '波', '纹', '葱', '软', '毯', '异', '恋', '舍', '求', '株', '拾', '骑', '跨'],
      poems: [],
    },
    {
      unit: 3,
      title: '第三单元 · 传统文化',
      lessons: ['神州谣', '传统节日', '“贝”的故事', '中国美食'],
      chars: ['州', '华', '岛', '峡', '谊', '齐', '奋', '贴', '街', '舟', '艾', '敬', '转', '团', '热', '闹', '贝', '壳', '甲', '骨', '钱', '币', '财', '购', '烧', '烤', '煮', '蒸', '饺', '炸', '酱', '粥'],
      poems: [],
    },
    {
      unit: 4,
      title: '第四单元 · 童心',
      lessons: ['彩色的梦', '枫树上的喜鹊', '沙滩上的童话', '我是一只小虫子'],
      chars: ['梦', '盒', '般', '精', '灵', '渡', '荫', '撑', '拼', '懂', '堡', '插', '凶', '补', '充', '攻', '商', '驾', '轰', '药', '赞', '合', '记', '屁', '股', '昏', '泡', '醒', '晃'],
      poems: [],
    },
    {
      unit: 5,
      title: '第五单元 · 办法',
      lessons: ['寓言二则', '画杨桃', '小马过河'],
      chars: ['亡', '牢', '钻', '劝', '丢', '告', '筋', '疲', '喘', '截', '靠', '而', '班', '哈', '倒', '页', '抢', '嘻', '愿', '意', '麦', '该', '伯', '刻', '突', '掉', '湖', '哩', '秆', '膛', '意'],
      poems: [],
    },
    {
      unit: 6,
      title: '第六单元 · 自然奥秘',
      lessons: ['古诗二首', '雷雨', '要是你在野外迷了路', '太空生活趣事多'],
      chars: ['湖', '莲', '穷', '荷', '绝', '鸣', '岭', '泊', '压', '垂', '户', '迎', '扑', '指', '针', '帮', '助', '导', '永', '碰', '特', '积', '杯', '饮', '题', '浴', '桶', '馆'],
      poems: ['晓出净慈寺送林子方', '绝句'],
    },
    {
      unit: 7,
      title: '第七单元 · 改变',
      lessons: ['大象的耳朵', '蜘蛛开店', '青蛙卖泥塘', '小毛虫'],
      chars: ['扇', '慢', '遇', '兔', '安', '根', '痛', '最', '店', '决', '定', '商', '夫', '终', '完', '换', '期', '蛙', '卖', '搬', '倒', '籽', '泉', '破', '应', '整', '抽', '纺', '织', '编', '怎', '布', '消'],
      poems: [],
    },
    {
      unit: 8,
      title: '第八单元 · 世界之初',
      lessons: ['祖先的摇篮', '羿射九日', '黄帝的传说'],
      chars: ['祖', '掏', '逗', '蔷', '薇', '逮', '忆', '射', '值', '类', '艰', '箭', '裂', '炎', '庄', '稼', '帝', '创', '启', '召', '退', '继', '续', '功'],
      poems: [],
    },
  ],
}

export const MATH_UNITS: Record<Semester, MathUnit[]> = {
  up: [
    { unit: 1, title: '第一单元 · 分类与整理', games: ['compare', 'story', 'life'], compareMax: 100, life: ['classify'] },
    { unit: 2, title: '第二单元 · 1～6的表内乘法', games: ['multiply', 'story'], mulMax: 6 },
    { unit: 3, title: '第三单元 · 1～6的表内除法', games: ['divide', 'story'], divMax: 6 },
    { unit: 4, title: '校园小导游 · 认识方向', games: ['life'], life: ['direction'] },
    { unit: 5, title: '第四单元 · 厘米和米', games: ['life', 'story'], life: ['length'] },
    { unit: 6, title: '身体上的尺子', games: ['life'], life: ['body', 'length'] },
    { unit: 7, title: '第五单元 · 7～9的表内乘、除法', games: ['multiply', 'divide', 'story'], mulMax: 9, divMax: 9 },
    { unit: 8, title: '第六单元 · 复习与关联', games: ['oral', 'multiply', 'divide', 'compare', 'life', 'story'], mulMax: 9, divMax: 9, oral: 'muladd', compareMax: 100, life: ['length', 'direction', 'classify', 'body'] },
  ],
  down: [
    { unit: 1, title: '时间在哪里 · 认识时间', games: ['life'], life: ['time'] },
    { unit: 2, title: '第一单元 · 有余数的除法', games: ['divide', 'story'], divMax: 9, remainder: true },
    { unit: 3, title: '第二单元 · 数量间的乘除关系', games: ['multiply', 'divide', 'story', 'oral'], mulMax: 9, divMax: 9, oral: 'times' },
    { unit: 4, title: '第三单元 · 万以内数的认识', games: ['compare', 'oral'], compareMax: 10000, oral: 'hundreds' },
    { unit: 5, title: '第四单元 · 万以内的加法和减法', games: ['oral', 'story'], oral: 'wan' },
    { unit: 6, title: '数学连环画', games: ['story', 'multiply', 'divide'], mulMax: 9, divMax: 9 },
    { unit: 7, title: '第五单元 · 复习与关联', games: ['oral', 'multiply', 'divide', 'compare', 'life', 'story'], oral: 'wan', mulMax: 9, divMax: 9, remainder: true, compareMax: 10000, life: ['time'] },
  ],
}

const XINQIDIAN_UP: EnglishUnit[] = [
  {
    unit: 1,
    title: 'Unit 1 My Family',
    words: [
      w('father', '爸爸', '👨', 'family'),
      w('mother', '妈妈', '👩', 'family'),
      w('brother', '兄弟', '👦', 'family'),
      w('sister', '姐妹', '👧', 'family'),
      w('grandmother', '奶奶', '👵', 'family'),
      w('grandfather', '爷爷', '👴', 'family'),
      w('who', '谁', '❓', 'family'),
      w('he', '他', '👦', 'family'),
      w('she', '她', '👧', 'family'),
    ],
    sentences: [
      { prompt: "Who's he? He is my ____.", answer: 'father', choices: ['father', 'park', 'sunny', 'card'], zh: '他是谁？他是我爸爸。' },
      { prompt: "Who's she? She is my ____.", answer: 'mother', choices: ['mother', 'zoo', 'winter', 'boat'], zh: '她是谁？她是我妈妈。' },
    ],
  },
  {
    unit: 2,
    title: 'Unit 2 Boys and Girls',
    words: [
      w('classmate', '同学', '🧒', 'people'),
      w('friend', '朋友', '🤝', 'people'),
      w('woman', '女人', '👩', 'people'),
      w('girl', '女孩', '👧', 'people'),
      w('man', '男人', '👨', 'people'),
      w('boy', '男孩', '👦', 'people'),
      w('name', '名字', '📛', 'people'),
      w('look', '看', '👀', 'people'),
    ],
    sentences: [
      { prompt: "What's his ____?", answer: 'name', choices: ['name', 'tree', 'milk', 'rainy'], zh: '他叫什么名字？' },
      { prompt: 'This is my ____.', answer: 'friend', choices: ['friend', 'lake', 'card', 'winter'], zh: '这是我的朋友。' },
    ],
  },
  {
    unit: 3,
    title: 'Unit 3 My Friends',
    words: [
      w('big', '大的', '🐘', 'look'),
      w('tall', '高的', '🦒', 'look'),
      w('pretty', '漂亮的', '🌸', 'look'),
      w('thin', '瘦的', '📏', 'look'),
      w('short', '矮的', '🧒', 'look'),
      w('handsome', '英俊的', '😎', 'look'),
      w('new', '新的', '✨', 'look'),
    ],
    sentences: [
      { prompt: 'He is ____.', answer: 'tall', choices: ['tall', 'zoo', 'card', 'Monday'], zh: '他很高。' },
      { prompt: 'She is ____.', answer: 'pretty', choices: ['pretty', 'hospital', 'snowy', 'boat'], zh: '她很漂亮。' },
    ],
  },
  {
    unit: 4,
    title: 'Unit 4 In the Community',
    words: [
      w('bookshop', '书店', '📚', 'place'),
      w('zoo', '动物园', '🦁', 'place'),
      w('school', '学校', '🏫', 'place'),
      w('supermarket', '超市', '🛒', 'place'),
      w('park', '公园', '🌳', 'place'),
      w('hospital', '医院', '🏥', 'place'),
      w('go', '去', '🚶', 'place'),
    ],
    sentences: [
      { prompt: "Where are you going? I'm going to the ____.", answer: 'zoo', choices: ['zoo', 'tall', 'who', 'thin'], zh: '你要去哪里？我要去动物园。' },
      { prompt: 'She is at the ____.', answer: 'park', choices: ['park', 'he', 'new', 'short'], zh: '她在公园。' },
    ],
  },
  {
    unit: 5,
    title: 'Unit 5 In the Park',
    words: [
      w('grass', '草', '🌱', 'park'),
      w('tree', '树', '🌳', 'park'),
      w('flower', '花', '🌸', 'park'),
      w('boat', '小船', '⛵', 'park'),
      w('lake', '湖', '🏞️', 'park'),
      w('hill', '小山', '⛰️', 'park'),
    ],
    sentences: [
      { prompt: 'There is a ____ on the lake.', answer: 'boat', choices: ['boat', 'father', 'name', 'thin'], zh: '湖上有一只小船。' },
      { prompt: 'There are ____ in the park.', answer: 'trees', choices: ['trees', 'mothers', 'cards', 'weeks'], zh: '公园里有树。' },
    ],
  },
  {
    unit: 6,
    title: 'Unit 6 Happy Holidays',
    words: [
      w('Christmas', '圣诞节', '🎄', 'holiday'),
      w('card', '贺卡', '💌', 'holiday'),
      w('present', '礼物', '🎁', 'holiday'),
      w('merry', '愉快的', '😊', 'holiday'),
      w('happy', '快乐的', '😄', 'holiday'),
      w('thank', '谢谢', '🙏', 'holiday'),
    ],
    sentences: [
      { prompt: 'Merry ____!', answer: 'Christmas', choices: ['Christmas', 'hospital', 'classmate', 'grass'], zh: '圣诞快乐！' },
      { prompt: 'Here is a ____ for you.', answer: 'present', choices: ['present', 'hill', 'boy', 'thin'], zh: '这是给你的礼物。' },
    ],
  },
]

const XINQIDIAN_DOWN: EnglishUnit[] = [
  {
    unit: 1,
    title: 'Unit 1 Playtime',
    words: [
      w('swim', '游泳', '🏊', 'play'),
      w('football', '足球', '⚽', 'play'),
      w('kite', '风筝', '🪁', 'play'),
      w('bike', '自行车', '🚲', 'play'),
      w('snowman', '雪人', '⛄', 'play'),
    ],
    sentences: [
      { prompt: 'Can you ____?', answer: 'swim', choices: ['swim', 'Monday', 'rainy', 'thirty'], zh: '你会游泳吗？' },
      { prompt: "Let's fly a ____.", answer: 'kite', choices: ['kite', 'winter', 'lunch', 'Friday'], zh: '我们去放风筝吧。' },
    ],
  },
  {
    unit: 2,
    title: 'Unit 2 Weather',
    words: [
      w('rainy', '下雨的', '🌧️', 'weather'),
      w('cloudy', '多云的', '☁️', 'weather'),
      w('snowy', '下雪的', '🌨️', 'weather'),
      w('windy', '有风的', '🌬️', 'weather'),
      w('sunny', '晴朗的', '☀️', 'weather'),
      w('umbrella', '雨伞', '☂️', 'weather'),
      w('weather', '天气', '🌤️', 'weather'),
    ],
    sentences: [
      { prompt: "What's the weather like? It's ____.", answer: 'sunny', choices: ['sunny', 'Monday', 'kite', 'dinner'], zh: '天气怎么样？今天晴朗。' },
      { prompt: 'Take an ____.', answer: 'umbrella', choices: ['umbrella', 'bike', 'week', 'lunch'], zh: '带上雨伞。' },
    ],
  },
  {
    unit: 3,
    title: 'Unit 3 Seasons',
    words: [
      w('spring', '春天', '🌱', 'season'),
      w('summer', '夏天', '🍉', 'season'),
      w('autumn', '秋天', '🍁', 'season'),
      w('winter', '冬天', '❄️', 'season'),
      w('hot', '热的', '🥵', 'season'),
      w('warm', '温暖的', '🌤️', 'season'),
      w('cool', '凉爽的', '🍃', 'season'),
      w('cold', '寒冷的', '🥶', 'season'),
      w('season', '季节', '📅', 'season'),
    ],
    sentences: [
      { prompt: 'I like ____.', answer: 'spring', choices: ['spring', 'kite', 'Monday', 'lunch'], zh: '我喜欢春天。' },
      { prompt: "It's ____ in summer.", answer: 'hot', choices: ['hot', 'kite', 'card', 'swim'], zh: '夏天很热。' },
    ],
  },
  {
    unit: 4,
    title: 'Unit 4 Time',
    words: [
      w('eleven', '十一', '🕚', 'time'),
      w('twelve', '十二', '🕛', 'time'),
      w('thirteen', '十三', '🔢', 'time'),
      w('twenty', '二十', '🔢', 'time'),
      w('thirty', '三十', '🔢', 'time'),
      w('forty', '四十', '🔢', 'time'),
      w('fifty', '五十', '🔢', 'time'),
      w('time', '时间', '⏰', 'time'),
    ],
    sentences: [
      { prompt: "What's the ____?", answer: 'time', choices: ['time', 'kite', 'rainy', 'spring'], zh: '几点了？' },
      { prompt: "It's ____ o'clock.", answer: 'twelve', choices: ['twelve', 'sunny', 'kite', 'cold'], zh: '现在十二点。' },
    ],
  },
  {
    unit: 5,
    title: 'Unit 5 My Day',
    words: [
      w('breakfast', '早饭', '🥣', 'day'),
      w('lunch', '午饭', '🍱', 'day'),
      w('dinner', '晚饭', '🍽️', 'day'),
      w('school', '学校', '🏫', 'day'),
      w('home', '家', '🏠', 'day'),
    ],
    sentences: [
      { prompt: 'I eat ____ at seven.', answer: 'breakfast', choices: ['breakfast', 'kite', 'rainy', 'Monday'], zh: '我七点吃早饭。' },
      { prompt: 'I go to ____.', answer: 'school', choices: ['school', 'snowman', 'autumn', 'fifty'], zh: '我去上学。' },
    ],
  },
  {
    unit: 6,
    title: 'Unit 6 My Week',
    words: [
      w('Sunday', '星期日', '📅', 'week'),
      w('Monday', '星期一', '📅', 'week'),
      w('Tuesday', '星期二', '📅', 'week'),
      w('Wednesday', '星期三', '📅', 'week'),
      w('Thursday', '星期四', '📅', 'week'),
      w('Friday', '星期五', '📅', 'week'),
      w('Saturday', '星期六', '📅', 'week'),
      w('today', '今天', '🌞', 'week'),
    ],
    sentences: [
      { prompt: 'Today is ____.', answer: 'Monday', choices: ['Monday', 'kite', 'rainy', 'lunch'], zh: '今天是星期一。' },
      { prompt: 'I play on ____.', answer: 'Sunday', choices: ['Sunday', 'umbrella', 'twelve', 'cold'], zh: '我星期日玩耍。' },
    ],
  },
]

const PEP_UP: EnglishUnit[] = [
  {
    unit: 1,
    title: 'Unit 1 Fun numbers and letters',
    words: [
      w('one', '一', '1️⃣', 'number'),
      w('two', '二', '2️⃣', 'number'),
      w('three', '三', '3️⃣', 'number'),
      w('four', '四', '4️⃣', 'number'),
      w('five', '五', '5️⃣', 'number'),
      w('six', '六', '6️⃣', 'number'),
      w('seven', '七', '7️⃣', 'number'),
      w('eight', '八', '8️⃣', 'number'),
      w('nine', '九', '9️⃣', 'number'),
      w('ten', '十', '🔟', 'number'),
    ],
    sentences: [
      { prompt: 'I see number ____.', answer: 'five', choices: ['five', 'red', 'bag', 'cat'], zh: '我看到数字五。' },
      { prompt: 'I have ____ pencils.', answer: 'three', choices: ['three', 'green', 'dog', 'milk'], zh: '我有三支铅笔。' },
    ],
  },
  {
    unit: 2,
    title: 'Unit 2 A great picture',
    words: [
      w('red', '红色', '🔴', 'color'),
      w('green', '绿色', '🟢', 'color'),
      w('yellow', '黄色', '🟡', 'color'),
      w('blue', '蓝色', '🔵', 'color'),
      w('brown', '棕色', '🟤', 'color'),
      w('orange', '橙色', '🟠', 'color'),
    ],
    sentences: [
      { prompt: 'The apple is ____.', answer: 'red', choices: ['red', 'ten', 'bag', 'school'], zh: '苹果是红色的。' },
      { prompt: 'I see a ____ bird.', answer: 'blue', choices: ['blue', 'five', 'table', 'feed'], zh: '我看见一只蓝色的鸟。' },
    ],
  },
  {
    unit: 3,
    title: 'Unit 3 Helpful hands',
    words: [
      w('clean', '打扫', '🧹', 'home'),
      w('floor', '地板', '🏠', 'home'),
      w('table', '桌子', '🪑', 'home'),
      w('feed', '喂', '🥣', 'home'),
      w('help', '帮助', '🤝', 'home'),
    ],
    sentences: [
      { prompt: 'I can ____ the floor.', answer: 'clean', choices: ['clean', 'red', 'ten', 'bird'], zh: '我会扫地。' },
      { prompt: 'I can ____ you.', answer: 'help', choices: ['help', 'blue', 'five', 'apple'], zh: '我可以帮助你。' },
    ],
  },
  {
    unit: 4,
    title: "Unit 4 I'm happy!",
    words: [
      w('happy', '高兴的', '😄', 'feeling'),
      w('sad', '难过的', '😢', 'feeling'),
      w('angry', '生气的', '😠', 'feeling'),
      w('hungry', '饿的', '🍽️', 'feeling'),
      w('tired', '疲劳的', '😪', 'feeling'),
    ],
    sentences: [
      { prompt: "I'm ____.", answer: 'happy', choices: ['happy', 'table', 'five', 'clean'], zh: '我很高兴。' },
      { prompt: 'She is ____.', answer: 'tired', choices: ['tired', 'red', 'ten', 'floor'], zh: '她累了。' },
    ],
  },
  {
    unit: 5,
    title: 'Unit 5 Work time',
    words: [
      w('toy', '玩具', '🧸', 'toy'),
      w('car', '小汽车', '🚗', 'toy'),
      w('doll', '玩偶', '🪆', 'toy'),
      w('ball', '球', '⚽', 'toy'),
      w('boat', '小船', '⛵', 'toy'),
    ],
    sentences: [
      { prompt: 'I have a ____.', answer: 'doll', choices: ['doll', 'happy', 'five', 'clean'], zh: '我有一个玩偶。' },
      { prompt: "Let's play with the ____.", answer: 'ball', choices: ['ball', 'sad', 'ten', 'floor'], zh: '我们一起玩球吧。' },
    ],
  },
]

const PEP_DOWN: EnglishUnit[] = [
  {
    unit: 1,
    title: 'Unit 1 Put on my coat!',
    words: [
      w('coat', '外套', '🧥', 'clothes'),
      w('sweater', '毛衣', '🧶', 'clothes'),
      w('shirt', 'T恤', '👕', 'clothes'),
      w('skirt', '裙子', '👗', 'clothes'),
      w('dress', '连衣裙', '👗', 'clothes'),
    ],
    sentences: [
      { prompt: 'Put on your ____.', answer: 'coat', choices: ['coat', 'jump', 'lake', 'arm'], zh: '穿上你的外套。' },
      { prompt: 'This is my ____.', answer: 'skirt', choices: ['skirt', 'push', 'hill', 'leg'], zh: '这是我的裙子。' },
    ],
  },
  {
    unit: 2,
    title: 'Unit 2 Play safely',
    words: [
      w('push', '推', '👐', 'play'),
      w('jump', '跳', '🦘', 'play'),
      w('shout', '喊', '📢', 'play'),
      w('climb', '爬', '🧗', 'play'),
      w('run', '跑', '🏃', 'play'),
    ],
    sentences: [
      { prompt: "Don't ____!", answer: 'push', choices: ['push', 'coat', 'lake', 'arm'], zh: '不要推！' },
      { prompt: 'I can ____ a tree.', answer: 'climb', choices: ['climb', 'skirt', 'house', 'leg'], zh: '我会爬树。' },
    ],
  },
  {
    unit: 3,
    title: 'Unit 3 I can do it!',
    words: [
      w('bounce', '拍', '🏀', 'sport'),
      w('ball', '球', '⚽', 'sport'),
      w('rope', '绳子', '🪢', 'sport'),
      w('jump', '跳', '🦘', 'sport'),
      w('run', '跑', '🏃', 'sport'),
    ],
    sentences: [
      { prompt: 'I can bounce a ____.', answer: 'ball', choices: ['ball', 'coat', 'lake', 'arm'], zh: '我会拍球。' },
      { prompt: 'I can jump ____.', answer: 'rope', choices: ['rope', 'skirt', 'hill', 'leg'], zh: '我会跳绳。' },
    ],
  },
  {
    unit: 4,
    title: "Unit 4 Let's design a park!",
    words: [
      w('flower', '花', '🌸', 'park'),
      w('lake', '湖', '🏞️', 'park'),
      w('house', '房屋', '🏠', 'park'),
      w('tree', '树', '🌳', 'park'),
      w('hill', '小山', '⛰️', 'park'),
    ],
    sentences: [
      { prompt: 'There is a ____ in the park.', answer: 'lake', choices: ['lake', 'coat', 'jump', 'arm'], zh: '公园里有一个湖。' },
      { prompt: 'I see a ____.', answer: 'flower', choices: ['flower', 'skirt', 'push', 'leg'], zh: '我看见一朵花。' },
    ],
  },
  {
    unit: 5,
    title: "Unit 5 Let's play together!",
    words: [
      w('pass', '传递', '🤲', 'play'),
      w('use', '使用', '🛠️', 'play'),
      w('head', '头', '🙂', 'body'),
      w('arm', '手臂', '💪', 'body'),
      w('leg', '腿', '🦵', 'body'),
    ],
    sentences: [
      { prompt: '____ the ball.', answer: 'Pass', choices: ['Pass', 'Coat', 'Lake', 'Hill'], zh: '把球传过来。' },
      { prompt: 'Touch your ____.', answer: 'arm', choices: ['arm', 'coat', 'lake', 'jump'], zh: '摸摸你的手臂。' },
    ],
  },
]

export const ENGLISH_BOOKS: Record<EnglishBook, { name: string; units: Record<Semester, EnglishUnit[]> }> = {
  xinqidian: { name: '人教新起点', units: { up: XINQIDIAN_UP, down: XINQIDIAN_DOWN } },
  pep: { name: '人教PEP（2024）', units: { up: PEP_UP, down: PEP_DOWN } },
}

export function chineseUnits(grade: Grade, semester: Semester) {
  if (grade === 2) return CHINESE_UNITS[semester]
  return CHINESE_BY_GRADE[grade]?.[semester] ?? CHINESE_UNITS[semester]
}

export function mathUnits(grade: Grade, semester: Semester) {
  if (grade === 2) return MATH_UNITS[semester]
  return MATH_BY_GRADE[grade]?.[semester] ?? MATH_UNITS[semester]
}

export function englishUnits(book: EnglishBook, grade: Grade, semester: Semester) {
  if (grade === 2) return ENGLISH_BOOKS[book].units[semester]
  const catalog = book === 'pep' ? PEP_BY_GRADE : XINQIDIAN_BY_GRADE
  return catalog[grade]?.[semester] ?? ENGLISH_BOOKS[book].units[semester]
}

export const GRADE_NAMES: Record<Grade, string> = {
  1: '一年级',
  2: '二年级',
  3: '三年级',
  4: '四年级',
  5: '五年级',
  6: '六年级',
}

export function gradeLabel(grade: Grade, semester: Semester) {
  return `${GRADE_NAMES[grade]}${semester === 'up' ? '上册' : '下册'}`
}

export function clampUnit(unit: number, max: number) {
  if (!Number.isFinite(unit) || unit < 1) return 1
  return Math.min(Math.floor(unit), max)
}
