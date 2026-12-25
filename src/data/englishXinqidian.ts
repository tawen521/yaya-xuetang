import type { EnglishUnit } from './textbook'
import type { Grade, Semester } from '../types'

export const XINQIDIAN_BY_GRADE: Partial<Record<Grade, Record<Semester, EnglishUnit[]>>> = {
  1: {
    up: [
      {
        unit: 1,
        title: "Unit 1 School",
        words: [
          { en: "school", zh: "学校", emoji: "🏫", topic: "unit" },
          { en: "book", zh: "书", emoji: "📘", topic: "unit" },
          { en: "pen", zh: "钢笔", emoji: "🖊️", topic: "unit" },
          { en: "pencil", zh: "铅笔", emoji: "✏️", topic: "unit" },
          { en: "bag", zh: "书包", emoji: "🎒", topic: "unit" },
          { en: "ruler", zh: "尺子", emoji: "📏", topic: "unit" },
        ],
        sentences: [
          { prompt: "This is my ____.", answer: "book", choices: ["book", "cat", "red", "sun"], zh: "这是我的书。" },
          { prompt: "I have a ____.", answer: "pencil", choices: ["pencil", "dog", "blue", "moon"], zh: "我有一支铅笔。" },
        ],
      },
      {
        unit: 2,
        title: "Unit 2 Face",
        words: [
          { en: "face", zh: "脸", emoji: "🙂", topic: "unit" },
          { en: "eye", zh: "眼睛", emoji: "👁️", topic: "unit" },
          { en: "ear", zh: "耳朵", emoji: "👂", topic: "unit" },
          { en: "nose", zh: "鼻子", emoji: "👃", topic: "unit" },
          { en: "mouth", zh: "嘴", emoji: "👄", topic: "unit" },
          { en: "hair", zh: "头发", emoji: "💇", topic: "unit" },
        ],
        sentences: [
          { prompt: "Touch your ____.", answer: "nose", choices: ["nose", "bag", "red", "pen"], zh: "摸摸你的鼻子。" },
          { prompt: "This is my ____.", answer: "face", choices: ["face", "zoo", "six", "milk"], zh: "这是我的脸。" },
        ],
      },
      {
        unit: 3,
        title: "Unit 3 Animals",
        words: [
          { en: "cat", zh: "猫", emoji: "🐱", topic: "unit" },
          { en: "dog", zh: "狗", emoji: "🐶", topic: "unit" },
          { en: "bird", zh: "鸟", emoji: "🐦", topic: "unit" },
          { en: "panda", zh: "熊猫", emoji: "🐼", topic: "unit" },
          { en: "monkey", zh: "猴子", emoji: "🐵", topic: "unit" },
          { en: "tiger", zh: "老虎", emoji: "🐯", topic: "unit" },
        ],
        sentences: [
          { prompt: "I see a ____.", answer: "panda", choices: ["panda", "pen", "red", "book"], zh: "我看见一只熊猫。" },
          { prompt: "The ____ is cute.", answer: "cat", choices: ["cat", "bag", "six", "milk"], zh: "这只猫很可爱。" },
        ],
      },
      {
        unit: 4,
        title: "Unit 4 Numbers",
        words: [
          { en: "one", zh: "一", emoji: "1️⃣", topic: "unit" },
          { en: "two", zh: "二", emoji: "2️⃣", topic: "unit" },
          { en: "three", zh: "三", emoji: "3️⃣", topic: "unit" },
          { en: "four", zh: "四", emoji: "4️⃣", topic: "unit" },
          { en: "five", zh: "五", emoji: "5️⃣", topic: "unit" },
          { en: "six", zh: "六", emoji: "6️⃣", topic: "unit" },
          { en: "seven", zh: "七", emoji: "📘", topic: "unit" },
          { en: "eight", zh: "八", emoji: "🔤", topic: "unit" },
          { en: "nine", zh: "九", emoji: "⭐", topic: "unit" },
          { en: "ten", zh: "十", emoji: "🎯", topic: "unit" },
        ],
        sentences: [
          { prompt: "I have ____ books.", answer: "three", choices: ["three", "cat", "red", "bag"], zh: "我有三本书。" },
          { prompt: "Show me ____.", answer: "five", choices: ["five", "dog", "blue", "pen"], zh: "给我看数字五。" },
        ],
      },
      {
        unit: 5,
        title: "Unit 5 Colours",
        words: [
          { en: "red", zh: "红色", emoji: "🔴", topic: "unit" },
          { en: "blue", zh: "蓝色", emoji: "🔵", topic: "unit" },
          { en: "green", zh: "绿色", emoji: "🟢", topic: "unit" },
          { en: "yellow", zh: "黄色", emoji: "🟡", topic: "unit" },
          { en: "black", zh: "黑色", emoji: "⚫", topic: "unit" },
          { en: "white", zh: "白色", emoji: "⚪", topic: "unit" },
        ],
        sentences: [
          { prompt: "The apple is ____.", answer: "red", choices: ["red", "ten", "bag", "cat"], zh: "苹果是红色的。" },
          { prompt: "I like ____.", answer: "blue", choices: ["blue", "dog", "six", "pen"], zh: "我喜欢蓝色。" },
        ],
      },
      {
        unit: 6,
        title: "Unit 6 Fruit",
        words: [
          { en: "apple", zh: "苹果", emoji: "🍎", topic: "unit" },
          { en: "banana", zh: "香蕉", emoji: "🍌", topic: "unit" },
          { en: "pear", zh: "梨", emoji: "🍐", topic: "unit" },
          { en: "orange", zh: "橙子", emoji: "🍊", topic: "unit" },
          { en: "grape", zh: "葡萄", emoji: "🍇", topic: "unit" },
          { en: "peach", zh: "桃子", emoji: "🍑", topic: "unit" },
        ],
        sentences: [
          { prompt: "I like ____.", answer: "apple", choices: ["apple", "cat", "red", "bag"], zh: "我喜欢苹果。" },
          { prompt: "Have a ____.", answer: "banana", choices: ["banana", "dog", "six", "pen"], zh: "吃一根香蕉吧。" },
        ],
      },
    ],
    down: [
      {
        unit: 1,
        title: "Unit 1 Classroom",
        words: [
          { en: "desk", zh: "课桌", emoji: "🪑", topic: "unit" },
          { en: "chair", zh: "椅子", emoji: "💺", topic: "unit" },
          { en: "door", zh: "门", emoji: "🚪", topic: "unit" },
          { en: "window", zh: "窗户", emoji: "🪟", topic: "unit" },
          { en: "blackboard", zh: "黑板", emoji: "🧩", topic: "unit" },
          { en: "light", zh: "灯", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "Open the ____.", answer: "door", choices: ["door", "apple", "cat", "red"], zh: "打开门。" },
          { prompt: "This is a ____.", answer: "desk", choices: ["desk", "dog", "blue", "pen"], zh: "这是一张课桌。" },
        ],
      },
      {
        unit: 2,
        title: "Unit 2 My Room",
        words: [
          { en: "bed", zh: "床", emoji: "🛏️", topic: "unit" },
          { en: "room", zh: "房间", emoji: "🏠", topic: "unit" },
          { en: "lamp", zh: "台灯", emoji: "💡", topic: "unit" },
          { en: "clock", zh: "钟", emoji: "🕒", topic: "unit" },
          { en: "toy", zh: "玩具", emoji: "🧸", topic: "unit" },
          { en: "box", zh: "盒子", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "This is my ____.", answer: "room", choices: ["room", "cat", "red", "bag"], zh: "这是我的房间。" },
          { prompt: "The ____ is on the desk.", answer: "lamp", choices: ["lamp", "dog", "six", "pen"], zh: "台灯在桌子上。" },
        ],
      },
      {
        unit: 3,
        title: "Unit 3 Toys",
        words: [
          { en: "doll", zh: "玩偶", emoji: "🪆", topic: "unit" },
          { en: "ball", zh: "球", emoji: "⚽", topic: "unit" },
          { en: "car", zh: "小汽车", emoji: "⭐", topic: "unit" },
          { en: "kite", zh: "风筝", emoji: "🎯", topic: "unit" },
          { en: "robot", zh: "机器人", emoji: "🧩", topic: "unit" },
          { en: "bear", zh: "玩具熊", emoji: "🐻", topic: "unit" },
        ],
        sentences: [
          { prompt: "I have a ____.", answer: "doll", choices: ["doll", "desk", "red", "book"], zh: "我有一个玩偶。" },
          { prompt: "Let's play with the ____.", answer: "ball", choices: ["ball", "door", "six", "lamp"], zh: "我们一起玩球吧。" },
        ],
      },
      {
        unit: 4,
        title: "Unit 4 Shapes",
        words: [
          { en: "circle", zh: "圆形", emoji: "⭕", topic: "unit" },
          { en: "square", zh: "正方形", emoji: "⬜", topic: "unit" },
          { en: "triangle", zh: "三角形", emoji: "🔺", topic: "unit" },
          { en: "star", zh: "星形", emoji: "⭐", topic: "unit" },
          { en: "heart", zh: "心形", emoji: "❤️", topic: "unit" },
          { en: "rectangle", zh: "长方形", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "This is a ____.", answer: "circle", choices: ["circle", "doll", "bed", "cat"], zh: "这是一个圆形。" },
          { prompt: "I see a ____.", answer: "star", choices: ["star", "door", "bag", "pen"], zh: "我看见一个星形。" },
        ],
      },
      {
        unit: 5,
        title: "Unit 5 Clothes",
        words: [
          { en: "shirt", zh: "衬衫", emoji: "👕", topic: "unit" },
          { en: "dress", zh: "连衣裙", emoji: "👗", topic: "unit" },
          { en: "shoes", zh: "鞋子", emoji: "⭐", topic: "unit" },
          { en: "hat", zh: "帽子", emoji: "🎩", topic: "unit" },
          { en: "socks", zh: "袜子", emoji: "🧩", topic: "unit" },
          { en: "coat", zh: "外套", emoji: "🧥", topic: "unit" },
        ],
        sentences: [
          { prompt: "Put on your ____.", answer: "coat", choices: ["coat", "circle", "bed", "cat"], zh: "穿上你的外套。" },
          { prompt: "These are my ____.", answer: "shoes", choices: ["shoes", "star", "lamp", "pen"], zh: "这是我的鞋子。" },
        ],
      },
      {
        unit: 6,
        title: "Unit 6 Food and Drink",
        words: [
          { en: "rice", zh: "米饭", emoji: "🍚", topic: "unit" },
          { en: "noodles", zh: "面条", emoji: "🔤", topic: "unit" },
          { en: "milk", zh: "牛奶", emoji: "🥛", topic: "unit" },
          { en: "water", zh: "水", emoji: "💧", topic: "unit" },
          { en: "juice", zh: "果汁", emoji: "🧩", topic: "unit" },
          { en: "bread", zh: "面包", emoji: "🍞", topic: "unit" },
        ],
        sentences: [
          { prompt: "I like ____.", answer: "milk", choices: ["milk", "coat", "star", "desk"], zh: "我喜欢牛奶。" },
          { prompt: "Have some ____.", answer: "bread", choices: ["bread", "shoes", "circle", "doll"], zh: "吃点面包吧。" },
        ],
      },
    ],
  },
  3: {
    up: [
      {
        unit: 1,
        title: "Unit 1 Myself",
        words: [
          { en: "name", zh: "名字", emoji: "📛", topic: "unit" },
          { en: "boy", zh: "男孩", emoji: "👦", topic: "unit" },
          { en: "girl", zh: "女孩", emoji: "👧", topic: "unit" },
          { en: "China", zh: "中国", emoji: "🇨🇳", topic: "unit" },
          { en: "hello", zh: "你好", emoji: "👋", topic: "unit" },
          { en: "friend", zh: "朋友", emoji: "🤝", topic: "unit" },
        ],
        sentences: [
          { prompt: "My ____ is Tom.", answer: "name", choices: ["name", "rice", "desk", "star"], zh: "我的名字叫汤姆。" },
          { prompt: "I am from ____.", answer: "China", choices: ["China", "milk", "coat", "ball"], zh: "我来自中国。" },
        ],
      },
      {
        unit: 2,
        title: "Unit 2 My Body",
        words: [
          { en: "head", zh: "头", emoji: "🙂", topic: "unit" },
          { en: "arm", zh: "手臂", emoji: "💪", topic: "unit" },
          { en: "leg", zh: "腿", emoji: "🦵", topic: "unit" },
          { en: "hand", zh: "手", emoji: "✋", topic: "unit" },
          { en: "foot", zh: "脚", emoji: "🦶", topic: "unit" },
          { en: "body", zh: "身体", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "Touch your ____.", answer: "head", choices: ["head", "rice", "name", "milk"], zh: "摸摸你的头。" },
          { prompt: "This is my ____.", answer: "hand", choices: ["hand", "China", "desk", "ball"], zh: "这是我的手。" },
        ],
      },
      {
        unit: 3,
        title: "Unit 3 My Food",
        words: [
          { en: "rice", zh: "米饭", emoji: "🍚", topic: "unit" },
          { en: "fish", zh: "鱼", emoji: "🐟", topic: "unit" },
          { en: "egg", zh: "鸡蛋", emoji: "🥚", topic: "unit" },
          { en: "cake", zh: "蛋糕", emoji: "🍰", topic: "unit" },
          { en: "juice", zh: "果汁", emoji: "🧩", topic: "unit" },
          { en: "hungry", zh: "饿的", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "I am ____.", answer: "hungry", choices: ["hungry", "head", "China", "desk"], zh: "我饿了。" },
          { prompt: "I like ____.", answer: "fish", choices: ["fish", "arm", "name", "coat"], zh: "我喜欢鱼。" },
        ],
      },
      {
        unit: 4,
        title: "Unit 4 My Pet",
        words: [
          { en: "pet", zh: "宠物", emoji: "📘", topic: "unit" },
          { en: "dog", zh: "狗", emoji: "🐶", topic: "unit" },
          { en: "cat", zh: "猫", emoji: "🐱", topic: "unit" },
          { en: "bird", zh: "鸟", emoji: "🐦", topic: "unit" },
          { en: "cute", zh: "可爱的", emoji: "🧩", topic: "unit" },
          { en: "small", zh: "小的", emoji: "🐭", topic: "unit" },
        ],
        sentences: [
          { prompt: "I have a ____.", answer: "pet", choices: ["pet", "rice", "head", "China"], zh: "我有一只宠物。" },
          { prompt: "My dog is ____.", answer: "cute", choices: ["cute", "fish", "arm", "desk"], zh: "我的狗很可爱。" },
        ],
      },
      {
        unit: 5,
        title: "Unit 5 My Clothes",
        words: [
          { en: "T-shirt", zh: "T恤", emoji: "📘", topic: "unit" },
          { en: "shorts", zh: "短裤", emoji: "🔤", topic: "unit" },
          { en: "skirt", zh: "裙子", emoji: "⭐", topic: "unit" },
          { en: "sweater", zh: "毛衣", emoji: "🎯", topic: "unit" },
          { en: "cap", zh: "帽子", emoji: "🧩", topic: "unit" },
          { en: "wear", zh: "穿", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "I ____ a T-shirt.", answer: "wear", choices: ["wear", "pet", "fish", "head"], zh: "我穿着一件T恤。" },
          { prompt: "This is my ____.", answer: "skirt", choices: ["skirt", "cute", "rice", "arm"], zh: "这是我的裙子。" },
        ],
      },
      {
        unit: 6,
        title: "Unit 6 My Birthday",
        words: [
          { en: "birthday", zh: "生日", emoji: "📘", topic: "unit" },
          { en: "gift", zh: "礼物", emoji: "🎁", topic: "unit" },
          { en: "cake", zh: "蛋糕", emoji: "🍰", topic: "unit" },
          { en: "happy", zh: "快乐的", emoji: "😊", topic: "unit" },
          { en: "card", zh: "贺卡", emoji: "🧩", topic: "unit" },
          { en: "party", zh: "聚会", emoji: "🎉", topic: "unit" },
        ],
        sentences: [
          { prompt: "Happy ____!", answer: "birthday", choices: ["birthday", "skirt", "pet", "fish"], zh: "生日快乐！" },
          { prompt: "Here is a ____ for you.", answer: "gift", choices: ["gift", "wear", "cute", "head"], zh: "这是给你的礼物。" },
        ],
      },
    ],
    down: [
      {
        unit: 1,
        title: "Unit 1 My School",
        words: [
          { en: "school", zh: "学校", emoji: "🏫", topic: "unit" },
          { en: "classroom", zh: "教室", emoji: "🏫", topic: "unit" },
          { en: "library", zh: "图书馆", emoji: "📚", topic: "unit" },
          { en: "playground", zh: "操场", emoji: "🎯", topic: "unit" },
          { en: "teacher", zh: "老师", emoji: "👩‍🏫", topic: "unit" },
          { en: "pupil", zh: "小学生", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "This is my ____.", answer: "school", choices: ["school", "cake", "gift", "skirt"], zh: "这是我的学校。" },
          { prompt: "Our ____ is big.", answer: "playground", choices: ["playground", "birthday", "wear", "pet"], zh: "我们的操场很大。" },
        ],
      },
      {
        unit: 2,
        title: "Unit 2 My Classes",
        words: [
          { en: "Chinese", zh: "语文", emoji: "📘", topic: "unit" },
          { en: "maths", zh: "数学", emoji: "🔤", topic: "unit" },
          { en: "English", zh: "英语", emoji: "🔤", topic: "unit" },
          { en: "music", zh: "音乐", emoji: "🎵", topic: "unit" },
          { en: "art", zh: "美术", emoji: "🎨", topic: "unit" },
          { en: "PE", zh: "体育", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "I like ____.", answer: "English", choices: ["English", "school", "cake", "gift"], zh: "我喜欢英语。" },
          { prompt: "We have ____ today.", answer: "maths", choices: ["maths", "playground", "birthday", "wear"], zh: "我们今天有数学课。" },
        ],
      },
      {
        unit: 3,
        title: "Unit 3 After School",
        words: [
          { en: "football", zh: "足球", emoji: "📘", topic: "unit" },
          { en: "swim", zh: "游泳", emoji: "🏊", topic: "unit" },
          { en: "dance", zh: "跳舞", emoji: "💃", topic: "unit" },
          { en: "read", zh: "阅读", emoji: "📖", topic: "unit" },
          { en: "draw", zh: "画画", emoji: "🧩", topic: "unit" },
          { en: "sing", zh: "唱歌", emoji: "🎤", topic: "unit" },
        ],
        sentences: [
          { prompt: "I can ____.", answer: "swim", choices: ["swim", "English", "school", "cake"], zh: "我会游泳。" },
          { prompt: "Let's ____ together.", answer: "sing", choices: ["sing", "maths", "playground", "gift"], zh: "我们一起唱歌吧。" },
        ],
      },
      {
        unit: 4,
        title: "Unit 4 My Home",
        words: [
          { en: "home", zh: "家", emoji: "📘", topic: "unit" },
          { en: "kitchen", zh: "厨房", emoji: "🔤", topic: "unit" },
          { en: "bedroom", zh: "卧室", emoji: "⭐", topic: "unit" },
          { en: "bathroom", zh: "浴室", emoji: "🎯", topic: "unit" },
          { en: "garden", zh: "花园", emoji: "🧩", topic: "unit" },
          { en: "living", zh: "客厅", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "Welcome to my ____.", answer: "home", choices: ["home", "swim", "English", "school"], zh: "欢迎来我家。" },
          { prompt: "Mum is in the ____.", answer: "kitchen", choices: ["kitchen", "sing", "maths", "cake"], zh: "妈妈在厨房。" },
        ],
      },
      {
        unit: 5,
        title: "Unit 5 My Family",
        words: [
          { en: "family", zh: "家庭", emoji: "👨‍👩‍👧", topic: "unit" },
          { en: "father", zh: "爸爸", emoji: "👨", topic: "unit" },
          { en: "mother", zh: "妈妈", emoji: "👩", topic: "unit" },
          { en: "brother", zh: "兄弟", emoji: "👦", topic: "unit" },
          { en: "sister", zh: "姐妹", emoji: "👧", topic: "unit" },
          { en: "cousin", zh: "堂表亲", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "This is my ____.", answer: "family", choices: ["family", "home", "swim", "English"], zh: "这是我的家庭。" },
          { prompt: "I love my ____.", answer: "mother", choices: ["mother", "kitchen", "sing", "school"], zh: "我爱我的妈妈。" },
        ],
      },
      {
        unit: 6,
        title: "Unit 6 Family Activities",
        words: [
          { en: "cook", zh: "做饭", emoji: "📘", topic: "unit" },
          { en: "clean", zh: "打扫", emoji: "🔤", topic: "unit" },
          { en: "walk", zh: "散步", emoji: "⭐", topic: "unit" },
          { en: "picnic", zh: "野餐", emoji: "🎯", topic: "unit" },
          { en: "visit", zh: "拜访", emoji: "🧩", topic: "unit" },
          { en: "together", zh: "一起", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "We ____ together.", answer: "cook", choices: ["cook", "family", "home", "swim"], zh: "我们一起做饭。" },
          { prompt: "Let's have a ____.", answer: "picnic", choices: ["picnic", "mother", "kitchen", "English"], zh: "我们去野餐吧。" },
        ],
      },
    ],
  },
  4: {
    up: [
      {
        unit: 1,
        title: "Unit 1 Having a Party",
        words: [
          { en: "party", zh: "聚会", emoji: "🎉", topic: "unit" },
          { en: "invite", zh: "邀请", emoji: "🔤", topic: "unit" },
          { en: "balloon", zh: "气球", emoji: "⭐", topic: "unit" },
          { en: "candle", zh: "蜡烛", emoji: "🎯", topic: "unit" },
          { en: "present", zh: "礼物", emoji: "🧩", topic: "unit" },
          { en: "fun", zh: "有趣的", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "Let's have a ____.", answer: "party", choices: ["party", "cook", "family", "home"], zh: "我们来办个聚会吧。" },
          { prompt: "Here is a ____.", answer: "present", choices: ["present", "picnic", "mother", "swim"], zh: "这是一份礼物。" },
        ],
      },
      {
        unit: 2,
        title: "Unit 2 Sports and Games",
        words: [
          { en: "sport", zh: "运动", emoji: "🏅", topic: "unit" },
          { en: "basketball", zh: "篮球", emoji: "🔤", topic: "unit" },
          { en: "tennis", zh: "网球", emoji: "⭐", topic: "unit" },
          { en: "race", zh: "赛跑", emoji: "🎯", topic: "unit" },
          { en: "team", zh: "队伍", emoji: "🧩", topic: "unit" },
          { en: "win", zh: "获胜", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "I like ____.", answer: "basketball", choices: ["basketball", "party", "cook", "family"], zh: "我喜欢篮球。" },
          { prompt: "Our ____ can win.", answer: "team", choices: ["team", "present", "picnic", "home"], zh: "我们的队伍能赢。" },
        ],
      },
      {
        unit: 3,
        title: "Unit 3 Having Fun",
        words: [
          { en: "fun", zh: "乐趣", emoji: "📘", topic: "unit" },
          { en: "park", zh: "公园", emoji: "🌳", topic: "unit" },
          { en: "slide", zh: "滑梯", emoji: "⭐", topic: "unit" },
          { en: "swing", zh: "秋千", emoji: "🎯", topic: "unit" },
          { en: "picnic", zh: "野餐", emoji: "🧩", topic: "unit" },
          { en: "happy", zh: "快乐的", emoji: "😊", topic: "unit" },
        ],
        sentences: [
          { prompt: "We have ____ in the park.", answer: "fun", choices: ["fun", "team", "party", "cook"], zh: "我们在公园玩得很开心。" },
          { prompt: "I like the ____.", answer: "swing", choices: ["swing", "basketball", "present", "family"], zh: "我喜欢秋千。" },
        ],
      },
      {
        unit: 4,
        title: "Unit 4 Safety",
        words: [
          { en: "safe", zh: "安全的", emoji: "📘", topic: "unit" },
          { en: "stop", zh: "停", emoji: "🔤", topic: "unit" },
          { en: "light", zh: "灯", emoji: "⭐", topic: "unit" },
          { en: "cross", zh: "穿过", emoji: "🎯", topic: "unit" },
          { en: "careful", zh: "小心的", emoji: "🧩", topic: "unit" },
          { en: "rule", zh: "规则", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "Be ____!", answer: "careful", choices: ["careful", "swing", "fun", "team"], zh: "小心！" },
          { prompt: "Wait for the green ____.", answer: "light", choices: ["light", "park", "basketball", "party"], zh: "等绿灯。" },
        ],
      },
      {
        unit: 5,
        title: "Unit 5 Asking for Help",
        words: [
          { en: "help", zh: "帮助", emoji: "📘", topic: "unit" },
          { en: "lost", zh: "迷路的", emoji: "🔤", topic: "unit" },
          { en: "police", zh: "警察", emoji: "⭐", topic: "unit" },
          { en: "please", zh: "请", emoji: "🙏", topic: "unit" },
          { en: "sorry", zh: "对不起", emoji: "🙇", topic: "unit" },
          { en: "excuse", zh: "原谅", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "Can you ____ me?", answer: "help", choices: ["help", "light", "careful", "swing"], zh: "你能帮我吗？" },
          { prompt: "I am ____.", answer: "lost", choices: ["lost", "park", "fun", "team"], zh: "我迷路了。" },
        ],
      },
      {
        unit: 6,
        title: "Unit 6 Jobs",
        words: [
          { en: "job", zh: "工作", emoji: "📘", topic: "unit" },
          { en: "doctor", zh: "医生", emoji: "🩺", topic: "unit" },
          { en: "nurse", zh: "护士", emoji: "💉", topic: "unit" },
          { en: "driver", zh: "司机", emoji: "🚗", topic: "unit" },
          { en: "farmer", zh: "农民", emoji: "👨‍🌾", topic: "unit" },
          { en: "worker", zh: "工人", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "My father is a ____.", answer: "doctor", choices: ["doctor", "lost", "help", "light"], zh: "我爸爸是医生。" },
          { prompt: "She is a ____.", answer: "nurse", choices: ["nurse", "careful", "park", "fun"], zh: "她是一名护士。" },
        ],
      },
    ],
    down: [
      {
        unit: 1,
        title: "Unit 1 My Neighbourhood",
        words: [
          { en: "street", zh: "街道", emoji: "📘", topic: "unit" },
          { en: "shop", zh: "商店", emoji: "🏪", topic: "unit" },
          { en: "bank", zh: "银行", emoji: "⭐", topic: "unit" },
          { en: "cinema", zh: "电影院", emoji: "🎬", topic: "unit" },
          { en: "near", zh: "附近", emoji: "🧩", topic: "unit" },
          { en: "far", zh: "远的", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "The shop is ____ my home.", answer: "near", choices: ["near", "doctor", "help", "lost"], zh: "商店在我家附近。" },
          { prompt: "There is a ____ on the street.", answer: "bank", choices: ["bank", "nurse", "light", "careful"], zh: "街上有一家银行。" },
        ],
      },
      {
        unit: 2,
        title: "Unit 2 Cities",
        words: [
          { en: "city", zh: "城市", emoji: "🏙️", topic: "unit" },
          { en: "Beijing", zh: "北京", emoji: "🔤", topic: "unit" },
          { en: "building", zh: "建筑物", emoji: "⭐", topic: "unit" },
          { en: "bridge", zh: "桥", emoji: "🎯", topic: "unit" },
          { en: "river", zh: "河流", emoji: "🏞️", topic: "unit" },
          { en: "famous", zh: "著名的", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "Beijing is a big ____.", answer: "city", choices: ["city", "near", "doctor", "help"], zh: "北京是一座大城市。" },
          { prompt: "The ____ is famous.", answer: "bridge", choices: ["bridge", "bank", "nurse", "lost"], zh: "这座桥很有名。" },
        ],
      },
      {
        unit: 3,
        title: "Unit 3 Travel Plans",
        words: [
          { en: "travel", zh: "旅行", emoji: "✈️", topic: "unit" },
          { en: "train", zh: "火车", emoji: "🚆", topic: "unit" },
          { en: "plane", zh: "飞机", emoji: "⭐", topic: "unit" },
          { en: "ticket", zh: "票", emoji: "🎯", topic: "unit" },
          { en: "visit", zh: "参观", emoji: "🧩", topic: "unit" },
          { en: "map", zh: "地图", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "I will ____ by train.", answer: "travel", choices: ["travel", "city", "near", "doctor"], zh: "我将坐火车旅行。" },
          { prompt: "Here is my ____.", answer: "ticket", choices: ["ticket", "bridge", "bank", "help"], zh: "这是我的票。" },
        ],
      },
      {
        unit: 4,
        title: "Unit 4 Hobbies",
        words: [
          { en: "hobby", zh: "爱好", emoji: "📘", topic: "unit" },
          { en: "collect", zh: "收集", emoji: "🔤", topic: "unit" },
          { en: "stamp", zh: "邮票", emoji: "⭐", topic: "unit" },
          { en: "photo", zh: "照片", emoji: "🎯", topic: "unit" },
          { en: "model", zh: "模型", emoji: "🧩", topic: "unit" },
          { en: "enjoy", zh: "喜欢", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "My ____ is collecting stamps.", answer: "hobby", choices: ["hobby", "ticket", "travel", "city"], zh: "我的爱好是集邮。" },
          { prompt: "I ____ taking photos.", answer: "enjoy", choices: ["enjoy", "map", "bridge", "near"], zh: "我喜欢拍照。" },
        ],
      },
      {
        unit: 5,
        title: "Unit 5 Free Time",
        words: [
          { en: "free", zh: "空闲的", emoji: "📘", topic: "unit" },
          { en: "weekend", zh: "周末", emoji: "🗓️", topic: "unit" },
          { en: "movie", zh: "电影", emoji: "⭐", topic: "unit" },
          { en: "game", zh: "游戏", emoji: "🎯", topic: "unit" },
          { en: "rest", zh: "休息", emoji: "🧩", topic: "unit" },
          { en: "often", zh: "经常", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "I ____ read books.", answer: "often", choices: ["often", "hobby", "ticket", "travel"], zh: "我经常读书。" },
          { prompt: "Let's watch a ____.", answer: "movie", choices: ["movie", "enjoy", "map", "city"], zh: "我们看电影吧。" },
        ],
      },
      {
        unit: 6,
        title: "Unit 6 Countries",
        words: [
          { en: "country", zh: "国家", emoji: "📘", topic: "unit" },
          { en: "China", zh: "中国", emoji: "🇨🇳", topic: "unit" },
          { en: "flag", zh: "国旗", emoji: "⭐", topic: "unit" },
          { en: "language", zh: "语言", emoji: "🎯", topic: "unit" },
          { en: "capital", zh: "首都", emoji: "🧩", topic: "unit" },
          { en: "world", zh: "世界", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "China is my ____.", answer: "country", choices: ["country", "movie", "often", "hobby"], zh: "中国是我的国家。" },
          { prompt: "Beijing is the ____.", answer: "capital", choices: ["capital", "weekend", "enjoy", "ticket"], zh: "北京是首都。" },
        ],
      },
    ],
  },
  5: {
    up: [
      {
        unit: 1,
        title: "Unit 1 My Classmates",
        words: [
          { en: "classmate", zh: "同学", emoji: "📘", topic: "unit" },
          { en: "clever", zh: "聪明的", emoji: "🔤", topic: "unit" },
          { en: "quiet", zh: "安静的", emoji: "⭐", topic: "unit" },
          { en: "active", zh: "活跃的", emoji: "🎯", topic: "unit" },
          { en: "kind", zh: "友善的", emoji: "🧩", topic: "unit" },
          { en: "funny", zh: "有趣的", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "My classmate is ____.", answer: "kind", choices: ["kind", "country", "movie", "often"], zh: "我的同学很友善。" },
          { prompt: "He is very ____.", answer: "clever", choices: ["clever", "capital", "weekend", "hobby"], zh: "他很聪明。" },
        ],
      },
      {
        unit: 2,
        title: "Unit 2 Who Is Taller",
        words: [
          { en: "tall", zh: "高的", emoji: "📏", topic: "unit" },
          { en: "taller", zh: "更高的", emoji: "🔤", topic: "unit" },
          { en: "short", zh: "矮的", emoji: "📐", topic: "unit" },
          { en: "young", zh: "年轻的", emoji: "🎯", topic: "unit" },
          { en: "old", zh: "年长的", emoji: "📜", topic: "unit" },
          { en: "heavy", zh: "重的", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "Tom is ____ than me.", answer: "taller", choices: ["taller", "kind", "country", "movie"], zh: "汤姆比我高。" },
          { prompt: "Who is ____?", answer: "taller", choices: ["taller", "clever", "capital", "often"], zh: "谁更高？" },
        ],
      },
      {
        unit: 3,
        title: "Unit 3 The Biggest and the Best",
        words: [
          { en: "big", zh: "大的", emoji: "🐘", topic: "unit" },
          { en: "bigger", zh: "更大的", emoji: "🔤", topic: "unit" },
          { en: "biggest", zh: "最大的", emoji: "⭐", topic: "unit" },
          { en: "best", zh: "最好的", emoji: "🎯", topic: "unit" },
          { en: "long", zh: "长的", emoji: "📏", topic: "unit" },
          { en: "strong", zh: "强壮的", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "This is the ____ park.", answer: "biggest", choices: ["biggest", "taller", "kind", "country"], zh: "这是最大的公园。" },
          { prompt: "She is the ____.", answer: "best", choices: ["best", "clever", "movie", "capital"], zh: "她是最棒的。" },
        ],
      },
      {
        unit: 4,
        title: "Unit 4 Shopping",
        words: [
          { en: "shop", zh: "商店", emoji: "🏪", topic: "unit" },
          { en: "price", zh: "价格", emoji: "🔤", topic: "unit" },
          { en: "cheap", zh: "便宜的", emoji: "⭐", topic: "unit" },
          { en: "expensive", zh: "贵的", emoji: "🎯", topic: "unit" },
          { en: "buy", zh: "买", emoji: "🧩", topic: "unit" },
          { en: "size", zh: "尺码", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "This shirt is ____.", answer: "cheap", choices: ["cheap", "biggest", "taller", "kind"], zh: "这件衬衫很便宜。" },
          { prompt: "I want to ____ a gift.", answer: "buy", choices: ["buy", "best", "clever", "country"], zh: "我想买一份礼物。" },
        ],
      },
      {
        unit: 5,
        title: "Unit 5 Cooking",
        words: [
          { en: "cook", zh: "烹饪", emoji: "📘", topic: "unit" },
          { en: "kitchen", zh: "厨房", emoji: "🔤", topic: "unit" },
          { en: "soup", zh: "汤", emoji: "⭐", topic: "unit" },
          { en: "vegetable", zh: "蔬菜", emoji: "🎯", topic: "unit" },
          { en: "fresh", zh: "新鲜的", emoji: "🧩", topic: "unit" },
          { en: "taste", zh: "味道", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "Mum can ____ well.", answer: "cook", choices: ["cook", "buy", "cheap", "biggest"], zh: "妈妈很会做饭。" },
          { prompt: "The soup ____ good.", answer: "tastes", choices: ["tastes", "size", "best", "taller"], zh: "这汤味道很好。" },
        ],
      },
      {
        unit: 6,
        title: "Unit 6 TV Shows",
        words: [
          { en: "TV", zh: "电视", emoji: "📘", topic: "unit" },
          { en: "show", zh: "节目", emoji: "🔤", topic: "unit" },
          { en: "news", zh: "新闻", emoji: "⭐", topic: "unit" },
          { en: "cartoon", zh: "动画片", emoji: "🎯", topic: "unit" },
          { en: "channel", zh: "频道", emoji: "🧩", topic: "unit" },
          { en: "watch", zh: "观看", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "I ____ TV at night.", answer: "watch", choices: ["watch", "cook", "buy", "cheap"], zh: "我晚上看电视。" },
          { prompt: "This ____ is funny.", answer: "cartoon", choices: ["cartoon", "taste", "size", "biggest"], zh: "这部动画片很有趣。" },
        ],
      },
    ],
    down: [
      {
        unit: 1,
        title: "Unit 1 Keeping Healthy",
        words: [
          { en: "healthy", zh: "健康的", emoji: "🥗", topic: "unit" },
          { en: "exercise", zh: "锻炼", emoji: "🏋️", topic: "unit" },
          { en: "sleep", zh: "睡觉", emoji: "😴", topic: "unit" },
          { en: "breakfast", zh: "早饭", emoji: "🍳", topic: "unit" },
          { en: "habit", zh: "习惯", emoji: "🧩", topic: "unit" },
          { en: "early", zh: "早的", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "Eat a good ____.", answer: "breakfast", choices: ["breakfast", "watch", "cook", "buy"], zh: "吃一顿好早饭。" },
          { prompt: "____ every day.", answer: "Exercise", choices: ["Exercise", "cartoon", "taste", "cheap"], zh: "每天锻炼。" },
        ],
      },
      {
        unit: 2,
        title: "Unit 2 Special Days",
        words: [
          { en: "festival", zh: "节日", emoji: "📘", topic: "unit" },
          { en: "Spring", zh: "春天", emoji: "🌱", topic: "unit" },
          { en: "lantern", zh: "灯笼", emoji: "⭐", topic: "unit" },
          { en: "dumpling", zh: "饺子", emoji: "🎯", topic: "unit" },
          { en: "celebrate", zh: "庆祝", emoji: "🧩", topic: "unit" },
          { en: "wish", zh: "祝愿", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "We ____ the festival.", answer: "celebrate", choices: ["celebrate", "breakfast", "watch", "cook"], zh: "我们庆祝这个节日。" },
          { prompt: "Happy New Year! Best ____!", answer: "wishes", choices: ["wishes", "Exercise", "cartoon", "buy"], zh: "新年快乐！致以最美好的祝愿！" },
        ],
      },
      {
        unit: 3,
        title: "Unit 3 Making Contact",
        words: [
          { en: "email", zh: "电子邮件", emoji: "📘", topic: "unit" },
          { en: "phone", zh: "电话", emoji: "📱", topic: "unit" },
          { en: "message", zh: "消息", emoji: "⭐", topic: "unit" },
          { en: "call", zh: "打电话", emoji: "🎯", topic: "unit" },
          { en: "address", zh: "地址", emoji: "🧩", topic: "unit" },
          { en: "send", zh: "发送", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "Please ____ me an email.", answer: "send", choices: ["send", "celebrate", "breakfast", "watch"], zh: "请给我发一封电子邮件。" },
          { prompt: "I will ____ you tonight.", answer: "call", choices: ["call", "wishes", "Exercise", "cook"], zh: "我今晚给你打电话。" },
        ],
      },
      {
        unit: 4,
        title: "Unit 4 Last Weekend",
        words: [
          { en: "weekend", zh: "周末", emoji: "🗓️", topic: "unit" },
          { en: "yesterday", zh: "昨天", emoji: "🔤", topic: "unit" },
          { en: "visited", zh: "参观了", emoji: "⭐", topic: "unit" },
          { en: "played", zh: "玩了", emoji: "🎯", topic: "unit" },
          { en: "watched", zh: "看了", emoji: "🧩", topic: "unit" },
          { en: "stayed", zh: "待了", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "I ____ my grandma yesterday.", answer: "visited", choices: ["visited", "send", "celebrate", "breakfast"], zh: "我昨天去看望了奶奶。" },
          { prompt: "We ____ football last weekend.", answer: "played", choices: ["played", "call", "wishes", "watch"], zh: "我们上周末踢了足球。" },
        ],
      },
      {
        unit: 5,
        title: "Unit 5 Having a Great Trip",
        words: [
          { en: "trip", zh: "旅行", emoji: "📘", topic: "unit" },
          { en: "museum", zh: "博物馆", emoji: "🏛️", topic: "unit" },
          { en: "mountain", zh: "山", emoji: "⛰️", topic: "unit" },
          { en: "beach", zh: "海滩", emoji: "🎯", topic: "unit" },
          { en: "photo", zh: "照片", emoji: "🧩", topic: "unit" },
          { en: "wonderful", zh: "精彩的", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "We had a ____ trip.", answer: "wonderful", choices: ["wonderful", "played", "visited", "send"], zh: "我们度过了一次精彩的旅行。" },
          { prompt: "I took many ____.", answer: "photos", choices: ["photos", "call", "celebrate", "breakfast"], zh: "我拍了很多照片。" },
        ],
      },
      {
        unit: 6,
        title: "Unit 6 Growing Up",
        words: [
          { en: "grow", zh: "成长", emoji: "📘", topic: "unit" },
          { en: "dream", zh: "梦想", emoji: "🔤", topic: "unit" },
          { en: "future", zh: "未来", emoji: "⭐", topic: "unit" },
          { en: "learn", zh: "学习", emoji: "🎯", topic: "unit" },
          { en: "change", zh: "变化", emoji: "🧩", topic: "unit" },
          { en: "proud", zh: "自豪的", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "I want to ____ up.", answer: "grow", choices: ["grow", "photos", "wonderful", "played"], zh: "我想长大。" },
          { prompt: "My ____ is to be a teacher.", answer: "dream", choices: ["dream", "museum", "visited", "send"], zh: "我的梦想是当老师。" },
        ],
      },
    ],
  },
  6: {
    up: [
      {
        unit: 1,
        title: "Unit 1 In China",
        words: [
          { en: "China", zh: "中国", emoji: "🇨🇳", topic: "unit" },
          { en: "palace", zh: "宫殿", emoji: "🔤", topic: "unit" },
          { en: "wall", zh: "城墙", emoji: "⭐", topic: "unit" },
          { en: "square", zh: "广场", emoji: "⬜", topic: "unit" },
          { en: "history", zh: "历史", emoji: "🧩", topic: "unit" },
          { en: "culture", zh: "文化", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "The Great ____ is famous.", answer: "Wall", choices: ["Wall", "dream", "grow", "photos"], zh: "长城很有名。" },
          { prompt: "I love Chinese ____.", answer: "culture", choices: ["culture", "museum", "wonderful", "played"], zh: "我热爱中国文化。" },
        ],
      },
      {
        unit: 2,
        title: "Unit 2 Around the World",
        words: [
          { en: "world", zh: "世界", emoji: "📘", topic: "unit" },
          { en: "country", zh: "国家", emoji: "🔤", topic: "unit" },
          { en: "ocean", zh: "海洋", emoji: "⭐", topic: "unit" },
          { en: "continent", zh: "大洲", emoji: "🎯", topic: "unit" },
          { en: "travel", zh: "旅行", emoji: "✈️", topic: "unit" },
          { en: "different", zh: "不同的", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "There are many countries in the ____.", answer: "world", choices: ["world", "culture", "Wall", "dream"], zh: "世界上有许多国家。" },
          { prompt: "People speak ____ languages.", answer: "different", choices: ["different", "grow", "photos", "museum"], zh: "人们说不同的语言。" },
        ],
      },
      {
        unit: 3,
        title: "Unit 3 Animal World",
        words: [
          { en: "animal", zh: "动物", emoji: "📘", topic: "unit" },
          { en: "wild", zh: "野生的", emoji: "🔤", topic: "unit" },
          { en: "protect", zh: "保护", emoji: "⭐", topic: "unit" },
          { en: "forest", zh: "森林", emoji: "🎯", topic: "unit" },
          { en: "endangered", zh: "濒危的", emoji: "🧩", topic: "unit" },
          { en: "nature", zh: "自然", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "We should ____ animals.", answer: "protect", choices: ["protect", "different", "world", "culture"], zh: "我们应该保护动物。" },
          { prompt: "Pandas live in the ____.", answer: "forest", choices: ["forest", "Wall", "dream", "grow"], zh: "熊猫生活在森林里。" },
        ],
      },
      {
        unit: 4,
        title: "Unit 4 Feelings",
        words: [
          { en: "feeling", zh: "感受", emoji: "📘", topic: "unit" },
          { en: "excited", zh: "兴奋的", emoji: "🔤", topic: "unit" },
          { en: "worried", zh: "担心的", emoji: "⭐", topic: "unit" },
          { en: "proud", zh: "自豪的", emoji: "🎯", topic: "unit" },
          { en: "lonely", zh: "孤单的", emoji: "🧩", topic: "unit" },
          { en: "surprised", zh: "惊讶的", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "I feel ____ today.", answer: "excited", choices: ["excited", "forest", "protect", "different"], zh: "我今天感到兴奋。" },
          { prompt: "Don't be ____.", answer: "worried", choices: ["worried", "world", "culture", "Wall"], zh: "别担心。" },
        ],
      },
      {
        unit: 5,
        title: "Unit 5 Famous People",
        words: [
          { en: "famous", zh: "著名的", emoji: "📘", topic: "unit" },
          { en: "scientist", zh: "科学家", emoji: "🔤", topic: "unit" },
          { en: "writer", zh: "作家", emoji: "⭐", topic: "unit" },
          { en: "artist", zh: "艺术家", emoji: "🎯", topic: "unit" },
          { en: "hero", zh: "英雄", emoji: "🧩", topic: "unit" },
          { en: "invent", zh: "发明", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "He is a ____ scientist.", answer: "famous", choices: ["famous", "worried", "excited", "forest"], zh: "他是一位著名的科学家。" },
          { prompt: "She wants to be a ____.", answer: "writer", choices: ["writer", "protect", "different", "world"], zh: "她想成为一名作家。" },
        ],
      },
      {
        unit: 6,
        title: "Unit 6 Future",
        words: [
          { en: "future", zh: "未来", emoji: "📘", topic: "unit" },
          { en: "robot", zh: "机器人", emoji: "🔤", topic: "unit" },
          { en: "space", zh: "太空", emoji: "⭐", topic: "unit" },
          { en: "planet", zh: "行星", emoji: "🪐", topic: "unit" },
          { en: "hope", zh: "希望", emoji: "🧩", topic: "unit" },
          { en: "dream", zh: "梦想", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "In the ____, I will travel in space.", answer: "future", choices: ["future", "writer", "famous", "worried"], zh: "将来我要去太空旅行。" },
          { prompt: "I ____ to see the stars.", answer: "hope", choices: ["hope", "hero", "excited", "forest"], zh: "我希望看到星星。" },
        ],
      },
    ],
    down: [
      {
        unit: 1,
        title: "Unit 1 Visiting Canada",
        words: [
          { en: "Canada", zh: "加拿大", emoji: "📘", topic: "unit" },
          { en: "visit", zh: "参观", emoji: "🔤", topic: "unit" },
          { en: "maple", zh: "枫树", emoji: "⭐", topic: "unit" },
          { en: "snow", zh: "雪", emoji: "🌨️", topic: "unit" },
          { en: "friend", zh: "朋友", emoji: "🤝", topic: "unit" },
          { en: "welcome", zh: "欢迎", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "Welcome to ____.", answer: "Canada", choices: ["Canada", "hope", "future", "writer"], zh: "欢迎来到加拿大。" },
          { prompt: "I will ____ my friend.", answer: "visit", choices: ["visit", "famous", "worried", "excited"], zh: "我将去拜访我的朋友。" },
        ],
      },
      {
        unit: 2,
        title: "Unit 2 All Around Me",
        words: [
          { en: "around", zh: "周围", emoji: "📘", topic: "unit" },
          { en: "community", zh: "社区", emoji: "🔤", topic: "unit" },
          { en: "neighbour", zh: "邻居", emoji: "⭐", topic: "unit" },
          { en: "library", zh: "图书馆", emoji: "📚", topic: "unit" },
          { en: "market", zh: "市场", emoji: "🧩", topic: "unit" },
          { en: "quiet", zh: "安静的", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "The library is ____ my home.", answer: "near", choices: ["near", "visit", "Canada", "hope"], zh: "图书馆在我家附近。" },
          { prompt: "My ____ is kind.", answer: "neighbour", choices: ["neighbour", "future", "writer", "famous"], zh: "我的邻居很友善。" },
        ],
      },
      {
        unit: 3,
        title: "Unit 3 Daily Life",
        words: [
          { en: "daily", zh: "日常的", emoji: "📘", topic: "unit" },
          { en: "routine", zh: "惯例", emoji: "🔤", topic: "unit" },
          { en: "wake", zh: "醒来", emoji: "⭐", topic: "unit" },
          { en: "brush", zh: "刷", emoji: "🎯", topic: "unit" },
          { en: "homework", zh: "作业", emoji: "🧩", topic: "unit" },
          { en: "bedtime", zh: "就寝时间", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "I ____ up at seven.", answer: "wake", choices: ["wake", "neighbour", "near", "visit"], zh: "我七点醒来。" },
          { prompt: "I do my ____ after school.", answer: "homework", choices: ["homework", "Canada", "hope", "future"], zh: "我放学后做作业。" },
        ],
      },
      {
        unit: 4,
        title: "Unit 4 Free Time",
        words: [
          { en: "hobby", zh: "爱好", emoji: "📘", topic: "unit" },
          { en: "music", zh: "音乐", emoji: "🎵", topic: "unit" },
          { en: "sport", zh: "运动", emoji: "🏅", topic: "unit" },
          { en: "club", zh: "社团", emoji: "🎯", topic: "unit" },
          { en: "practice", zh: "练习", emoji: "🧩", topic: "unit" },
          { en: "relax", zh: "放松", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "I ____ the piano.", answer: "practice", choices: ["practice", "homework", "wake", "neighbour"], zh: "我练习钢琴。" },
          { prompt: "Reading helps me ____.", answer: "relax", choices: ["relax", "near", "visit", "Canada"], zh: "阅读帮助我放松。" },
        ],
      },
      {
        unit: 5,
        title: "Unit 5 Nature and Culture",
        words: [
          { en: "nature", zh: "自然", emoji: "📘", topic: "unit" },
          { en: "culture", zh: "文化", emoji: "🔤", topic: "unit" },
          { en: "festival", zh: "节日", emoji: "⭐", topic: "unit" },
          { en: "protect", zh: "保护", emoji: "🎯", topic: "unit" },
          { en: "earth", zh: "地球", emoji: "🌍", topic: "unit" },
          { en: "tradition", zh: "传统", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "We should protect the ____.", answer: "earth", choices: ["earth", "relax", "practice", "homework"], zh: "我们应该保护地球。" },
          { prompt: "This ____ is important.", answer: "tradition", choices: ["tradition", "wake", "neighbour", "near"], zh: "这个传统很重要。" },
        ],
      },
      {
        unit: 6,
        title: "Unit 6 Summer Vacation",
        words: [
          { en: "vacation", zh: "假期", emoji: "📘", topic: "unit" },
          { en: "summer", zh: "夏天", emoji: "🌞", topic: "unit" },
          { en: "plan", zh: "计划", emoji: "⭐", topic: "unit" },
          { en: "camp", zh: "营地", emoji: "🎯", topic: "unit" },
          { en: "memory", zh: "回忆", emoji: "🧩", topic: "unit" },
          { en: "goodbye", zh: "再见", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "Have a nice ____!", answer: "vacation", choices: ["vacation", "tradition", "earth", "relax"], zh: "假期愉快！" },
          { prompt: "I will go to summer ____.", answer: "camp", choices: ["camp", "practice", "homework", "wake"], zh: "我要去夏令营。" },
        ],
      },
    ],
  },
}
