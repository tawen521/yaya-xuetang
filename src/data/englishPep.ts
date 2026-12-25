import type { EnglishUnit } from './textbook'
import type { Grade, Semester } from '../types'

export const PEP_BY_GRADE: Partial<Record<Grade, Record<Semester, EnglishUnit[]>>> = {
  1: {
    up: [
      {
        unit: 1,
        title: "Unit 1 Hello!",
        words: [
          { en: "hello", zh: "你好", emoji: "👋", topic: "unit" },
          { en: "hi", zh: "嗨", emoji: "🔤", topic: "unit" },
          { en: "bye", zh: "再见", emoji: "⭐", topic: "unit" },
          { en: "I", zh: "我", emoji: "🎯", topic: "unit" },
          { en: "am", zh: "是", emoji: "🧩", topic: "unit" },
          { en: "name", zh: "名字", emoji: "📛", topic: "unit" },
        ],
        sentences: [
          { prompt: "____! I'm Wu Binbin.", answer: "Hello", choices: ["Hello", "book", "red", "cat"], zh: "你好！我是吴斌斌。" },
          { prompt: "What's your ____?", answer: "name", choices: ["name", "dog", "blue", "pen"], zh: "你叫什么名字？" },
        ],
      },
      {
        unit: 2,
        title: "Unit 2 My first class",
        words: [
          { en: "book", zh: "书", emoji: "📘", topic: "unit" },
          { en: "ruler", zh: "尺子", emoji: "📏", topic: "unit" },
          { en: "pencil", zh: "铅笔", emoji: "✏️", topic: "unit" },
          { en: "eraser", zh: "橡皮", emoji: "🎯", topic: "unit" },
          { en: "crayon", zh: "蜡笔", emoji: "🧩", topic: "unit" },
          { en: "bag", zh: "书包", emoji: "🎒", topic: "unit" },
        ],
        sentences: [
          { prompt: "Show me your ____.", answer: "pencil", choices: ["pencil", "hello", "cat", "red"], zh: "给我看看你的铅笔。" },
          { prompt: "This is my ____.", answer: "bag", choices: ["bag", "bye", "dog", "blue"], zh: "这是我的书包。" },
        ],
      },
      {
        unit: 3,
        title: "Unit 3 Look, listen and learn",
        words: [
          { en: "look", zh: "看", emoji: "📘", topic: "unit" },
          { en: "listen", zh: "听", emoji: "🎧", topic: "unit" },
          { en: "say", zh: "说", emoji: "⭐", topic: "unit" },
          { en: "read", zh: "读", emoji: "📖", topic: "unit" },
          { en: "write", zh: "写", emoji: "✍️", topic: "unit" },
          { en: "learn", zh: "学习", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "____ and listen.", answer: "Look", choices: ["Look", "bag", "hello", "cat"], zh: "看一看，听一听。" },
          { prompt: "I can ____.", answer: "read", choices: ["read", "pencil", "bye", "dog"], zh: "我会读。" },
        ],
      },
      {
        unit: 4,
        title: "Unit 4 Ready for school",
        words: [
          { en: "school", zh: "学校", emoji: "🏫", topic: "unit" },
          { en: "ready", zh: "准备好", emoji: "🔤", topic: "unit" },
          { en: "late", zh: "迟到", emoji: "⭐", topic: "unit" },
          { en: "early", zh: "早的", emoji: "🎯", topic: "unit" },
          { en: "teacher", zh: "老师", emoji: "👩‍🏫", topic: "unit" },
          { en: "friend", zh: "朋友", emoji: "🤝", topic: "unit" },
        ],
        sentences: [
          { prompt: "I'm ____ for school.", answer: "ready", choices: ["ready", "read", "bag", "hello"], zh: "我准备好上学了。" },
          { prompt: "Good morning, ____!", answer: "teacher", choices: ["teacher", "Look", "pencil", "cat"], zh: "老师早上好！" },
        ],
      },
      {
        unit: 5,
        title: "Unit 5 People around me",
        words: [
          { en: "father", zh: "爸爸", emoji: "👨", topic: "unit" },
          { en: "mother", zh: "妈妈", emoji: "👩", topic: "unit" },
          { en: "brother", zh: "兄弟", emoji: "👦", topic: "unit" },
          { en: "sister", zh: "姐妹", emoji: "👧", topic: "unit" },
          { en: "grandpa", zh: "爷爷", emoji: "🧩", topic: "unit" },
          { en: "grandma", zh: "奶奶", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "This is my ____.", answer: "mother", choices: ["mother", "ready", "read", "bag"], zh: "这是我的妈妈。" },
          { prompt: "I love my ____.", answer: "father", choices: ["father", "teacher", "Look", "hello"], zh: "我爱我的爸爸。" },
        ],
      },
    ],
    down: [
      {
        unit: 1,
        title: "Unit 1 Nice boys and girls",
        words: [
          { en: "nice", zh: "友好的", emoji: "📘", topic: "unit" },
          { en: "boy", zh: "男孩", emoji: "👦", topic: "unit" },
          { en: "girl", zh: "女孩", emoji: "👧", topic: "unit" },
          { en: "friend", zh: "朋友", emoji: "🤝", topic: "unit" },
          { en: "share", zh: "分享", emoji: "🧩", topic: "unit" },
          { en: "help", zh: "帮助", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "She is a ____ girl.", answer: "nice", choices: ["nice", "father", "mother", "ready"], zh: "她是一个友好的女孩。" },
          { prompt: "Let's ____ toys.", answer: "share", choices: ["share", "teacher", "read", "bag"], zh: "我们一起分享玩具吧。" },
        ],
      },
      {
        unit: 2,
        title: "Unit 2 Wash, brush, clean!",
        words: [
          { en: "wash", zh: "洗", emoji: "📘", topic: "unit" },
          { en: "brush", zh: "刷", emoji: "🔤", topic: "unit" },
          { en: "clean", zh: "打扫", emoji: "⭐", topic: "unit" },
          { en: "face", zh: "脸", emoji: "🙂", topic: "unit" },
          { en: "teeth", zh: "牙齿", emoji: "🧩", topic: "unit" },
          { en: "hands", zh: "手", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "____ your hands.", answer: "Wash", choices: ["Wash", "share", "nice", "father"], zh: "洗洗手。" },
          { prompt: "Brush your ____.", answer: "teeth", choices: ["teeth", "help", "mother", "ready"], zh: "刷刷牙。" },
        ],
      },
      {
        unit: 3,
        title: "Unit 3 Eat well",
        words: [
          { en: "eat", zh: "吃", emoji: "📘", topic: "unit" },
          { en: "fruit", zh: "水果", emoji: "🔤", topic: "unit" },
          { en: "vegetable", zh: "蔬菜", emoji: "⭐", topic: "unit" },
          { en: "milk", zh: "牛奶", emoji: "🥛", topic: "unit" },
          { en: "water", zh: "水", emoji: "💧", topic: "unit" },
          { en: "healthy", zh: "健康的", emoji: "🥗", topic: "unit" },
        ],
        sentences: [
          { prompt: "____ an apple.", answer: "Eat", choices: ["Eat", "teeth", "Wash", "share"], zh: "吃一个苹果。" },
          { prompt: "Drink some ____.", answer: "milk", choices: ["milk", "hands", "nice", "father"], zh: "喝点牛奶。" },
        ],
      },
      {
        unit: 4,
        title: "Unit 4 My pet",
        words: [
          { en: "pet", zh: "宠物", emoji: "📘", topic: "unit" },
          { en: "dog", zh: "狗", emoji: "🐶", topic: "unit" },
          { en: "cat", zh: "猫", emoji: "🐱", topic: "unit" },
          { en: "fish", zh: "鱼", emoji: "🐟", topic: "unit" },
          { en: "bird", zh: "鸟", emoji: "🐦", topic: "unit" },
          { en: "cute", zh: "可爱的", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "I have a ____.", answer: "pet", choices: ["pet", "milk", "Eat", "teeth"], zh: "我有一只宠物。" },
          { prompt: "My cat is ____.", answer: "cute", choices: ["cute", "healthy", "Wash", "share"], zh: "我的猫很可爱。" },
        ],
      },
      {
        unit: 5,
        title: "Unit 5 Everyone is special!",
        words: [
          { en: "special", zh: "特别的", emoji: "📘", topic: "unit" },
          { en: "everyone", zh: "每个人", emoji: "🔤", topic: "unit" },
          { en: "smile", zh: "微笑", emoji: "⭐", topic: "unit" },
          { en: "kind", zh: "友善的", emoji: "🎯", topic: "unit" },
          { en: "brave", zh: "勇敢的", emoji: "🧩", topic: "unit" },
          { en: "happy", zh: "快乐的", emoji: "😊", topic: "unit" },
        ],
        sentences: [
          { prompt: "Everyone is ____.", answer: "special", choices: ["special", "cute", "pet", "milk"], zh: "每个人都很特别。" },
          { prompt: "Give me a ____.", answer: "smile", choices: ["smile", "fish", "Eat", "teeth"], zh: "给我一个微笑。" },
        ],
      },
    ],
  },
  3: {
    up: [
      {
        unit: 1,
        title: "Unit 1 Making friends",
        words: [
          { en: "friend", zh: "朋友", emoji: "🤝", topic: "unit" },
          { en: "name", zh: "名字", emoji: "📛", topic: "unit" },
          { en: "boy", zh: "男孩", emoji: "👦", topic: "unit" },
          { en: "girl", zh: "女孩", emoji: "👧", topic: "unit" },
          { en: "China", zh: "中国", emoji: "🇨🇳", topic: "unit" },
          { en: "UK", zh: "英国", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "What's your ____?", answer: "name", choices: ["name", "smile", "special", "cute"], zh: "你叫什么名字？" },
          { prompt: "I'm from ____.", answer: "China", choices: ["China", "pet", "milk", "Eat"], zh: "我来自中国。" },
        ],
      },
      {
        unit: 2,
        title: "Unit 2 Different families",
        words: [
          { en: "family", zh: "家庭", emoji: "👨‍👩‍👧", topic: "unit" },
          { en: "father", zh: "爸爸", emoji: "👨", topic: "unit" },
          { en: "mother", zh: "妈妈", emoji: "👩", topic: "unit" },
          { en: "brother", zh: "兄弟", emoji: "👦", topic: "unit" },
          { en: "sister", zh: "姐妹", emoji: "👧", topic: "unit" },
          { en: "baby", zh: "婴儿", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "This is my ____.", answer: "family", choices: ["family", "China", "name", "smile"], zh: "这是我的家庭。" },
          { prompt: "I have a ____.", answer: "sister", choices: ["sister", "UK", "pet", "milk"], zh: "我有一个姐妹。" },
        ],
      },
      {
        unit: 3,
        title: "Unit 3 Amazing animals",
        words: [
          { en: "animal", zh: "动物", emoji: "📘", topic: "unit" },
          { en: "panda", zh: "熊猫", emoji: "🐼", topic: "unit" },
          { en: "lion", zh: "狮子", emoji: "🦁", topic: "unit" },
          { en: "elephant", zh: "大象", emoji: "🐘", topic: "unit" },
          { en: "monkey", zh: "猴子", emoji: "🐵", topic: "unit" },
          { en: "zoo", zh: "动物园", emoji: "🦁", topic: "unit" },
        ],
        sentences: [
          { prompt: "I like the ____.", answer: "panda", choices: ["panda", "sister", "family", "China"], zh: "我喜欢熊猫。" },
          { prompt: "Let's go to the ____.", answer: "zoo", choices: ["zoo", "baby", "name", "smile"], zh: "我们去动物园吧。" },
        ],
      },
      {
        unit: 4,
        title: "Unit 4 Plants around us",
        words: [
          { en: "plant", zh: "植物", emoji: "📘", topic: "unit" },
          { en: "tree", zh: "树", emoji: "🌲", topic: "unit" },
          { en: "flower", zh: "花", emoji: "🌸", topic: "unit" },
          { en: "grass", zh: "草", emoji: "🎯", topic: "unit" },
          { en: "leaf", zh: "叶子", emoji: "🧩", topic: "unit" },
          { en: "seed", zh: "种子", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "This ____ is tall.", answer: "tree", choices: ["tree", "zoo", "panda", "sister"], zh: "这棵树很高。" },
          { prompt: "I see a red ____.", answer: "flower", choices: ["flower", "family", "China", "name"], zh: "我看见一朵红花。" },
        ],
      },
      {
        unit: 5,
        title: "Unit 5 The colourful world",
        words: [
          { en: "colour", zh: "颜色", emoji: "📘", topic: "unit" },
          { en: "red", zh: "红色", emoji: "🔴", topic: "unit" },
          { en: "blue", zh: "蓝色", emoji: "🔵", topic: "unit" },
          { en: "green", zh: "绿色", emoji: "🟢", topic: "unit" },
          { en: "yellow", zh: "黄色", emoji: "🟡", topic: "unit" },
          { en: "rainbow", zh: "彩虹", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "The sky is ____.", answer: "blue", choices: ["blue", "flower", "tree", "zoo"], zh: "天空是蓝色的。" },
          { prompt: "I see a ____.", answer: "rainbow", choices: ["rainbow", "leaf", "panda", "sister"], zh: "我看见一道彩虹。" },
        ],
      },
      {
        unit: 6,
        title: "Unit 6 Useful numbers",
        words: [
          { en: "number", zh: "数字", emoji: "📘", topic: "unit" },
          { en: "eleven", zh: "十一", emoji: "🔤", topic: "unit" },
          { en: "twelve", zh: "十二", emoji: "⭐", topic: "unit" },
          { en: "thirteen", zh: "十三", emoji: "🎯", topic: "unit" },
          { en: "twenty", zh: "二十", emoji: "🧩", topic: "unit" },
          { en: "count", zh: "数数", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "Let's ____ to twenty.", answer: "count", choices: ["count", "rainbow", "blue", "flower"], zh: "我们数到二十吧。" },
          { prompt: "I am ____.", answer: "twelve", choices: ["twelve", "tree", "zoo", "panda"], zh: "我十二岁。" },
        ],
      },
    ],
    down: [
      {
        unit: 1,
        title: "Unit 1 Meeting new people",
        words: [
          { en: "meet", zh: "遇见", emoji: "📘", topic: "unit" },
          { en: "new", zh: "新的", emoji: "✨", topic: "unit" },
          { en: "classmate", zh: "同学", emoji: "⭐", topic: "unit" },
          { en: "welcome", zh: "欢迎", emoji: "🎯", topic: "unit" },
          { en: "nice", zh: "高兴的", emoji: "🧩", topic: "unit" },
          { en: "too", zh: "也", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "Nice to ____ you.", answer: "meet", choices: ["meet", "count", "rainbow", "blue"], zh: "很高兴见到你。" },
          { prompt: "____ to our class!", answer: "Welcome", choices: ["Welcome", "twelve", "flower", "tree"], zh: "欢迎来到我们班！" },
        ],
      },
      {
        unit: 2,
        title: "Unit 2 My words and actions",
        words: [
          { en: "word", zh: "话语", emoji: "📘", topic: "unit" },
          { en: "action", zh: "行动", emoji: "🔤", topic: "unit" },
          { en: "please", zh: "请", emoji: "🙏", topic: "unit" },
          { en: "thanks", zh: "谢谢", emoji: "😊", topic: "unit" },
          { en: "sorry", zh: "对不起", emoji: "🙇", topic: "unit" },
          { en: "help", zh: "帮助", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "____ help me?", answer: "Can", choices: ["Can", "Welcome", "meet", "count"], zh: "你能帮我吗？" },
          { prompt: "____ you!", answer: "Thank", choices: ["Thank", "classmate", "rainbow", "blue"], zh: "谢谢你！" },
        ],
      },
      {
        unit: 3,
        title: "Unit 3 Tools and senses for learning",
        words: [
          { en: "eye", zh: "眼睛", emoji: "👁️", topic: "unit" },
          { en: "ear", zh: "耳朵", emoji: "👂", topic: "unit" },
          { en: "hand", zh: "手", emoji: "✋", topic: "unit" },
          { en: "look", zh: "看", emoji: "🎯", topic: "unit" },
          { en: "listen", zh: "听", emoji: "🎧", topic: "unit" },
          { en: "touch", zh: "触摸", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "____ with your eyes.", answer: "Look", choices: ["Look", "Thank", "Can", "Welcome"], zh: "用眼睛看。" },
          { prompt: "____ carefully.", answer: "Listen", choices: ["Listen", "help", "meet", "count"], zh: "仔细听。" },
        ],
      },
      {
        unit: 4,
        title: "Unit 4 Healthy food",
        words: [
          { en: "healthy", zh: "健康的", emoji: "🥗", topic: "unit" },
          { en: "food", zh: "食物", emoji: "🔤", topic: "unit" },
          { en: "fruit", zh: "水果", emoji: "⭐", topic: "unit" },
          { en: "vegetable", zh: "蔬菜", emoji: "🎯", topic: "unit" },
          { en: "candy", zh: "糖果", emoji: "🧩", topic: "unit" },
          { en: "should", zh: "应该", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "Eat ____ food.", answer: "healthy", choices: ["healthy", "Listen", "Look", "Thank"], zh: "吃健康的食物。" },
          { prompt: "I like ____.", answer: "fruit", choices: ["fruit", "touch", "meet", "count"], zh: "我喜欢水果。" },
        ],
      },
      {
        unit: 5,
        title: "Unit 5 Old things",
        words: [
          { en: "old", zh: "旧的", emoji: "📜", topic: "unit" },
          { en: "reuse", zh: "再利用", emoji: "🔤", topic: "unit" },
          { en: "box", zh: "盒子", emoji: "⭐", topic: "unit" },
          { en: "bottle", zh: "瓶子", emoji: "🎯", topic: "unit" },
          { en: "paper", zh: "纸", emoji: "🧩", topic: "unit" },
          { en: "useful", zh: "有用的", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "We can ____ old things.", answer: "reuse", choices: ["reuse", "fruit", "healthy", "Listen"], zh: "我们可以再利用旧物品。" },
          { prompt: "This box is still ____.", answer: "useful", choices: ["useful", "candy", "Look", "Thank"], zh: "这个盒子仍然有用。" },
        ],
      },
      {
        unit: 6,
        title: "Unit 6 Numbers in life",
        words: [
          { en: "number", zh: "数字", emoji: "📘", topic: "unit" },
          { en: "phone", zh: "电话", emoji: "📱", topic: "unit" },
          { en: "bus", zh: "公交车", emoji: "🚌", topic: "unit" },
          { en: "floor", zh: "楼层", emoji: "🎯", topic: "unit" },
          { en: "page", zh: "页", emoji: "🧩", topic: "unit" },
          { en: "life", zh: "生活", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "What ____ is your room?", answer: "floor", choices: ["floor", "useful", "reuse", "fruit"], zh: "你的房间在几楼？" },
          { prompt: "Numbers are in ____.", answer: "life", choices: ["life", "paper", "healthy", "Listen"], zh: "数字就在生活中。" },
        ],
      },
    ],
  },
  4: {
    up: [
      {
        unit: 1,
        title: "Unit 1 Helping at home",
        words: [
          { en: "chore", zh: "家务", emoji: "📘", topic: "unit" },
          { en: "cook", zh: "做饭", emoji: "🔤", topic: "unit" },
          { en: "clean", zh: "打扫", emoji: "⭐", topic: "unit" },
          { en: "sweep", zh: "扫", emoji: "🎯", topic: "unit" },
          { en: "wash", zh: "洗", emoji: "🧩", topic: "unit" },
          { en: "help", zh: "帮助", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "I can ____ the floor.", answer: "sweep", choices: ["sweep", "life", "floor", "useful"], zh: "我会扫地。" },
          { prompt: "We ____ our parents.", answer: "help", choices: ["help", "paper", "reuse", "fruit"], zh: "我们帮助父母。" },
        ],
      },
      {
        unit: 2,
        title: "Unit 2 My friends",
        words: [
          { en: "friend", zh: "朋友", emoji: "🤝", topic: "unit" },
          { en: "kind", zh: "友善的", emoji: "🔤", topic: "unit" },
          { en: "funny", zh: "有趣的", emoji: "⭐", topic: "unit" },
          { en: "quiet", zh: "安静的", emoji: "🎯", topic: "unit" },
          { en: "strong", zh: "强壮的", emoji: "🧩", topic: "unit" },
          { en: "hair", zh: "头发", emoji: "💇", topic: "unit" },
        ],
        sentences: [
          { prompt: "My friend is ____.", answer: "kind", choices: ["kind", "help", "sweep", "life"], zh: "我的朋友很友善。" },
          { prompt: "He has short ____.", answer: "hair", choices: ["hair", "floor", "paper", "reuse"], zh: "他留着短发。" },
        ],
      },
      {
        unit: 3,
        title: "Unit 3 Places we live in",
        words: [
          { en: "place", zh: "地方", emoji: "📘", topic: "unit" },
          { en: "park", zh: "公园", emoji: "🌳", topic: "unit" },
          { en: "shop", zh: "商店", emoji: "🏪", topic: "unit" },
          { en: "library", zh: "图书馆", emoji: "📚", topic: "unit" },
          { en: "gym", zh: "体育馆", emoji: "🧩", topic: "unit" },
          { en: "community", zh: "社区", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "There is a ____ near my home.", answer: "park", choices: ["park", "hair", "kind", "help"], zh: "我家附近有一个公园。" },
          { prompt: "I often go to the ____.", answer: "library", choices: ["library", "sweep", "life", "floor"], zh: "我经常去图书馆。" },
        ],
      },
      {
        unit: 4,
        title: "Unit 4 Helping in the community",
        words: [
          { en: "community", zh: "社区", emoji: "📘", topic: "unit" },
          { en: "doctor", zh: "医生", emoji: "🩺", topic: "unit" },
          { en: "nurse", zh: "护士", emoji: "💉", topic: "unit" },
          { en: "driver", zh: "司机", emoji: "🚗", topic: "unit" },
          { en: "police", zh: "警察", emoji: "🧩", topic: "unit" },
          { en: "firefighter", zh: "消防员", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "The ____ helps sick people.", answer: "doctor", choices: ["doctor", "library", "park", "hair"], zh: "医生帮助病人。" },
          { prompt: "A ____ puts out fires.", answer: "firefighter", choices: ["firefighter", "kind", "help", "sweep"], zh: "消防员灭火。" },
        ],
      },
      {
        unit: 5,
        title: "Unit 5 The weather and us",
        words: [
          { en: "weather", zh: "天气", emoji: "📘", topic: "unit" },
          { en: "sunny", zh: "晴朗的", emoji: "🔤", topic: "unit" },
          { en: "rainy", zh: "下雨的", emoji: "⭐", topic: "unit" },
          { en: "cloudy", zh: "多云的", emoji: "🎯", topic: "unit" },
          { en: "windy", zh: "有风的", emoji: "🧩", topic: "unit" },
          { en: "snowy", zh: "下雪的", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "It's ____ today.", answer: "sunny", choices: ["sunny", "firefighter", "doctor", "library"], zh: "今天天气晴朗。" },
          { prompt: "Take an umbrella. It's ____.", answer: "rainy", choices: ["rainy", "park", "hair", "kind"], zh: "带上伞，下雨了。" },
        ],
      },
      {
        unit: 6,
        title: "Unit 6 Changing for the seasons",
        words: [
          { en: "season", zh: "季节", emoji: "📘", topic: "unit" },
          { en: "spring", zh: "春天", emoji: "🌱", topic: "unit" },
          { en: "summer", zh: "夏天", emoji: "🌞", topic: "unit" },
          { en: "autumn", zh: "秋天", emoji: "🍂", topic: "unit" },
          { en: "winter", zh: "冬天", emoji: "❄️", topic: "unit" },
          { en: "change", zh: "变化", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "I like ____.", answer: "spring", choices: ["spring", "rainy", "sunny", "firefighter"], zh: "我喜欢春天。" },
          { prompt: "Leaves ____ colour in autumn.", answer: "change", choices: ["change", "doctor", "library", "park"], zh: "秋天树叶会变色。" },
        ],
      },
    ],
    down: [
      {
        unit: 1,
        title: "Unit 1 Class rules",
        words: [
          { en: "rule", zh: "规则", emoji: "📘", topic: "unit" },
          { en: "quiet", zh: "安静的", emoji: "🔤", topic: "unit" },
          { en: "listen", zh: "听", emoji: "🎧", topic: "unit" },
          { en: "raise", zh: "举起", emoji: "🎯", topic: "unit" },
          { en: "hand", zh: "手", emoji: "✋", topic: "unit" },
          { en: "tidy", zh: "整洁的", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "Keep the classroom ____.", answer: "tidy", choices: ["tidy", "change", "spring", "rainy"], zh: "保持教室整洁。" },
          { prompt: "____ your hand, please.", answer: "Raise", choices: ["Raise", "sunny", "firefighter", "doctor"], zh: "请举手。" },
        ],
      },
      {
        unit: 2,
        title: "Unit 2 Family rules",
        words: [
          { en: "family", zh: "家庭", emoji: "👨‍👩‍👧", topic: "unit" },
          { en: "rule", zh: "规则", emoji: "🔤", topic: "unit" },
          { en: "bed", zh: "床", emoji: "🛏️", topic: "unit" },
          { en: "early", zh: "早的", emoji: "🎯", topic: "unit" },
          { en: "screen", zh: "屏幕", emoji: "🧩", topic: "unit" },
          { en: "should", zh: "应该", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "I ____ go to bed early.", answer: "should", choices: ["should", "Raise", "tidy", "change"], zh: "我应该早点睡觉。" },
          { prompt: "Don't use the ____ too long.", answer: "screen", choices: ["screen", "spring", "rainy", "sunny"], zh: "不要长时间看屏幕。" },
        ],
      },
      {
        unit: 3,
        title: "Unit 3 Time for school",
        words: [
          { en: "time", zh: "时间", emoji: "⏰", topic: "unit" },
          { en: "clock", zh: "钟", emoji: "🕒", topic: "unit" },
          { en: "o'clock", zh: "点钟", emoji: "⭐", topic: "unit" },
          { en: "hurry", zh: "赶快", emoji: "🎯", topic: "unit" },
          { en: "late", zh: "迟到", emoji: "🧩", topic: "unit" },
          { en: "ready", zh: "准备好", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "It's seven ____.", answer: "o'clock", choices: ["o'clock", "screen", "should", "Raise"], zh: "现在七点整。" },
          { prompt: "Don't be ____.", answer: "late", choices: ["late", "tidy", "change", "spring"], zh: "不要迟到。" },
        ],
      },
      {
        unit: 4,
        title: "Unit 4 Going shopping",
        words: [
          { en: "shop", zh: "商店", emoji: "🏪", topic: "unit" },
          { en: "buy", zh: "买", emoji: "🔤", topic: "unit" },
          { en: "price", zh: "价格", emoji: "⭐", topic: "unit" },
          { en: "yuan", zh: "元", emoji: "🎯", topic: "unit" },
          { en: "cheap", zh: "便宜的", emoji: "🧩", topic: "unit" },
          { en: "expensive", zh: "贵的", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "How much is it? Ten ____.", answer: "yuan", choices: ["yuan", "late", "o'clock", "screen"], zh: "多少钱？十元。" },
          { prompt: "This bag is ____.", answer: "cheap", choices: ["cheap", "should", "Raise", "tidy"], zh: "这个包很便宜。" },
        ],
      },
      {
        unit: 5,
        title: "Unit 5 Farms and us",
        words: [
          { en: "farm", zh: "农场", emoji: "🚜", topic: "unit" },
          { en: "cow", zh: "奶牛", emoji: "🐮", topic: "unit" },
          { en: "horse", zh: "马", emoji: "🐴", topic: "unit" },
          { en: "sheep", zh: "绵羊", emoji: "🎯", topic: "unit" },
          { en: "tomato", zh: "西红柿", emoji: "🧩", topic: "unit" },
          { en: "carrot", zh: "胡萝卜", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "There are ____ on the farm.", answer: "cows", choices: ["cows", "cheap", "yuan", "late"], zh: "农场里有奶牛。" },
          { prompt: "I like ____.", answer: "tomatoes", choices: ["tomatoes", "o'clock", "screen", "should"], zh: "我喜欢西红柿。" },
        ],
      },
      {
        unit: 6,
        title: "Unit 6 From farm to table",
        words: [
          { en: "farm", zh: "农场", emoji: "🚜", topic: "unit" },
          { en: "table", zh: "餐桌", emoji: "🔤", topic: "unit" },
          { en: "bread", zh: "面包", emoji: "🍞", topic: "unit" },
          { en: "milk", zh: "牛奶", emoji: "🥛", topic: "unit" },
          { en: "fresh", zh: "新鲜的", emoji: "🧩", topic: "unit" },
          { en: "thank", zh: "感谢", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "Food comes from the ____.", answer: "farm", choices: ["farm", "tomatoes", "cows", "cheap"], zh: "食物来自农场。" },
          { prompt: "The milk is ____.", answer: "fresh", choices: ["fresh", "yuan", "late", "o'clock"], zh: "牛奶很新鲜。" },
        ],
      },
    ],
  },
  5: {
    up: [
      {
        unit: 1,
        title: "Unit 1 Different friends",
        words: [
          { en: "friend", zh: "朋友", emoji: "🤝", topic: "unit" },
          { en: "different", zh: "不同的", emoji: "🔤", topic: "unit" },
          { en: "hobby", zh: "爱好", emoji: "⭐", topic: "unit" },
          { en: "same", zh: "相同的", emoji: "🎯", topic: "unit" },
          { en: "both", zh: "两者都", emoji: "🧩", topic: "unit" },
          { en: "together", zh: "一起", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "We have ____ hobbies.", answer: "different", choices: ["different", "fresh", "farm", "tomatoes"], zh: "我们有不同的爱好。" },
          { prompt: "Let's play ____.", answer: "together", choices: ["together", "cows", "cheap", "yuan"], zh: "我们一起玩吧。" },
        ],
      },
      {
        unit: 2,
        title: "Unit 2 My feelings",
        words: [
          { en: "feeling", zh: "感受", emoji: "📘", topic: "unit" },
          { en: "happy", zh: "高兴的", emoji: "😊", topic: "unit" },
          { en: "sad", zh: "难过的", emoji: "😢", topic: "unit" },
          { en: "angry", zh: "生气的", emoji: "😠", topic: "unit" },
          { en: "worried", zh: "担心的", emoji: "🧩", topic: "unit" },
          { en: "excited", zh: "兴奋的", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "I feel ____ today.", answer: "happy", choices: ["happy", "together", "different", "fresh"], zh: "我今天感到高兴。" },
          { prompt: "Don't be ____.", answer: "sad", choices: ["sad", "farm", "cows", "cheap"], zh: "别难过。" },
        ],
      },
      {
        unit: 3,
        title: "Unit 3 Work and play",
        words: [
          { en: "work", zh: "工作", emoji: "📘", topic: "unit" },
          { en: "play", zh: "玩耍", emoji: "🔤", topic: "unit" },
          { en: "finish", zh: "完成", emoji: "⭐", topic: "unit" },
          { en: "first", zh: "首先", emoji: "🎯", topic: "unit" },
          { en: "then", zh: "然后", emoji: "🧩", topic: "unit" },
          { en: "balance", zh: "平衡", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "____ finish your work.", answer: "First", choices: ["First", "sad", "happy", "together"], zh: "先完成你的功课。" },
          { prompt: "Then you can ____.", answer: "play", choices: ["play", "different", "fresh", "farm"], zh: "然后你就可以玩了。" },
        ],
      },
      {
        unit: 4,
        title: "Unit 4 Healthy habits",
        words: [
          { en: "habit", zh: "习惯", emoji: "📘", topic: "unit" },
          { en: "healthy", zh: "健康的", emoji: "🥗", topic: "unit" },
          { en: "exercise", zh: "锻炼", emoji: "🏋️", topic: "unit" },
          { en: "sleep", zh: "睡觉", emoji: "😴", topic: "unit" },
          { en: "teeth", zh: "牙齿", emoji: "🧩", topic: "unit" },
          { en: "early", zh: "早的", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "Good ____ keep us healthy.", answer: "habits", choices: ["habits", "play", "First", "sad"], zh: "好习惯让我们健康。" },
          { prompt: "Brush your ____.", answer: "teeth", choices: ["teeth", "happy", "together", "different"], zh: "刷刷牙。" },
        ],
      },
      {
        unit: 5,
        title: "Unit 5 Food we eat",
        words: [
          { en: "food", zh: "食物", emoji: "📘", topic: "unit" },
          { en: "rice", zh: "米饭", emoji: "🍚", topic: "unit" },
          { en: "noodle", zh: "面条", emoji: "⭐", topic: "unit" },
          { en: "dumpling", zh: "饺子", emoji: "🎯", topic: "unit" },
          { en: "soup", zh: "汤", emoji: "🧩", topic: "unit" },
          { en: "delicious", zh: "美味的", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "The dumplings are ____.", answer: "delicious", choices: ["delicious", "teeth", "habits", "play"], zh: "饺子很美味。" },
          { prompt: "I like ____.", answer: "noodles", choices: ["noodles", "First", "sad", "happy"], zh: "我喜欢面条。" },
        ],
      },
      {
        unit: 6,
        title: "Unit 6 Nature and us",
        words: [
          { en: "nature", zh: "自然", emoji: "📘", topic: "unit" },
          { en: "river", zh: "河流", emoji: "🏞️", topic: "unit" },
          { en: "mountain", zh: "山", emoji: "⛰️", topic: "unit" },
          { en: "forest", zh: "森林", emoji: "🎯", topic: "unit" },
          { en: "protect", zh: "保护", emoji: "🧩", topic: "unit" },
          { en: "earth", zh: "地球", emoji: "🌍", topic: "unit" },
        ],
        sentences: [
          { prompt: "We should ____ nature.", answer: "protect", choices: ["protect", "noodles", "delicious", "teeth"], zh: "我们应该保护自然。" },
          { prompt: "The ____ is beautiful.", answer: "forest", choices: ["forest", "habits", "play", "First"], zh: "森林很美。" },
        ],
      },
    ],
    down: [
      {
        unit: 1,
        title: "Unit 1 Following the rules",
        words: [
          { en: "rule", zh: "规则", emoji: "📘", topic: "unit" },
          { en: "follow", zh: "遵守", emoji: "🔤", topic: "unit" },
          { en: "cross", zh: "穿过", emoji: "⭐", topic: "unit" },
          { en: "light", zh: "灯", emoji: "🎯", topic: "unit" },
          { en: "safe", zh: "安全的", emoji: "🧩", topic: "unit" },
          { en: "must", zh: "必须", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "We must ____ the rules.", answer: "follow", choices: ["follow", "forest", "protect", "noodles"], zh: "我们必须遵守规则。" },
          { prompt: "Wait for the green ____.", answer: "light", choices: ["light", "delicious", "teeth", "habits"], zh: "等绿灯。" },
        ],
      },
      {
        unit: 2,
        title: "Unit 2 Our community",
        words: [
          { en: "community", zh: "社区", emoji: "📘", topic: "unit" },
          { en: "library", zh: "图书馆", emoji: "📚", topic: "unit" },
          { en: "hospital", zh: "医院", emoji: "🏥", topic: "unit" },
          { en: "post", zh: "邮局", emoji: "🎯", topic: "unit" },
          { en: "office", zh: "办公室", emoji: "🧩", topic: "unit" },
          { en: "near", zh: "附近", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "The hospital is ____.", answer: "near", choices: ["near", "light", "follow", "forest"], zh: "医院就在附近。" },
          { prompt: "I read books in the ____.", answer: "library", choices: ["library", "protect", "noodles", "delicious"], zh: "我在图书馆读书。" },
        ],
      },
      {
        unit: 3,
        title: "Unit 3 Life in different seasons",
        words: [
          { en: "season", zh: "季节", emoji: "📘", topic: "unit" },
          { en: "spring", zh: "春天", emoji: "🌱", topic: "unit" },
          { en: "summer", zh: "夏天", emoji: "🌞", topic: "unit" },
          { en: "autumn", zh: "秋天", emoji: "🍂", topic: "unit" },
          { en: "winter", zh: "冬天", emoji: "❄️", topic: "unit" },
          { en: "activity", zh: "活动", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "I swim in ____.", answer: "summer", choices: ["summer", "library", "near", "light"], zh: "我夏天游泳。" },
          { prompt: "We ski in ____.", answer: "winter", choices: ["winter", "follow", "forest", "protect"], zh: "我们冬天滑雪。" },
        ],
      },
      {
        unit: 4,
        title: "Unit 4 My hometown",
        words: [
          { en: "hometown", zh: "家乡", emoji: "📘", topic: "unit" },
          { en: "river", zh: "河流", emoji: "🏞️", topic: "unit" },
          { en: "bridge", zh: "桥", emoji: "⭐", topic: "unit" },
          { en: "famous", zh: "著名的", emoji: "🎯", topic: "unit" },
          { en: "food", zh: "食物", emoji: "🧩", topic: "unit" },
          { en: "people", zh: "人们", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "My ____ is beautiful.", answer: "hometown", choices: ["hometown", "winter", "summer", "library"], zh: "我的家乡很美。" },
          { prompt: "The ____ is famous.", answer: "bridge", choices: ["bridge", "near", "light", "follow"], zh: "这座桥很有名。" },
        ],
      },
      {
        unit: 5,
        title: "Unit 5 Travelling around",
        words: [
          { en: "travel", zh: "旅行", emoji: "✈️", topic: "unit" },
          { en: "train", zh: "火车", emoji: "🚆", topic: "unit" },
          { en: "plane", zh: "飞机", emoji: "⭐", topic: "unit" },
          { en: "ticket", zh: "票", emoji: "🎯", topic: "unit" },
          { en: "map", zh: "地图", emoji: "🧩", topic: "unit" },
          { en: "visit", zh: "参观", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "We ____ by train.", answer: "travel", choices: ["travel", "bridge", "hometown", "winter"], zh: "我们坐火车旅行。" },
          { prompt: "Here is the ____.", answer: "ticket", choices: ["ticket", "summer", "library", "near"], zh: "这是票。" },
        ],
      },
      {
        unit: 6,
        title: "Unit 6 Making a travel plan",
        words: [
          { en: "plan", zh: "计划", emoji: "📘", topic: "unit" },
          { en: "trip", zh: "旅行", emoji: "🔤", topic: "unit" },
          { en: "hotel", zh: "旅馆", emoji: "⭐", topic: "unit" },
          { en: "arrive", zh: "到达", emoji: "🎯", topic: "unit" },
          { en: "leave", zh: "离开", emoji: "🧩", topic: "unit" },
          { en: "enjoy", zh: "享受", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "Let's make a travel ____.", answer: "plan", choices: ["plan", "ticket", "travel", "bridge"], zh: "我们来制定旅行计划吧。" },
          { prompt: "We will ____ on Monday.", answer: "arrive", choices: ["arrive", "hometown", "winter", "summer"], zh: "我们将在星期一到达。" },
        ],
      },
    ],
  },
  6: {
    up: [
      {
        unit: 1,
        title: "Unit 1 Amazing places",
        words: [
          { en: "place", zh: "地方", emoji: "📘", topic: "unit" },
          { en: "amazing", zh: "令人惊奇的", emoji: "🔤", topic: "unit" },
          { en: "palace", zh: "宫殿", emoji: "⭐", topic: "unit" },
          { en: "museum", zh: "博物馆", emoji: "🏛️", topic: "unit" },
          { en: "square", zh: "广场", emoji: "⬜", topic: "unit" },
          { en: "famous", zh: "著名的", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "This place is ____.", answer: "amazing", choices: ["amazing", "arrive", "plan", "ticket"], zh: "这个地方令人惊奇。" },
          { prompt: "Let's visit the ____.", answer: "museum", choices: ["museum", "travel", "bridge", "hometown"], zh: "我们去参观博物馆吧。" },
        ],
      },
      {
        unit: 2,
        title: "Unit 2 Getting together",
        words: [
          { en: "together", zh: "一起", emoji: "📘", topic: "unit" },
          { en: "party", zh: "聚会", emoji: "🎉", topic: "unit" },
          { en: "invite", zh: "邀请", emoji: "⭐", topic: "unit" },
          { en: "prepare", zh: "准备", emoji: "🎯", topic: "unit" },
          { en: "share", zh: "分享", emoji: "🧩", topic: "unit" },
          { en: "happy", zh: "快乐的", emoji: "😊", topic: "unit" },
        ],
        sentences: [
          { prompt: "Let's get ____.", answer: "together", choices: ["together", "museum", "amazing", "arrive"], zh: "我们聚一聚吧。" },
          { prompt: "I will ____ my friends.", answer: "invite", choices: ["invite", "plan", "ticket", "travel"], zh: "我会邀请我的朋友。" },
        ],
      },
      {
        unit: 3,
        title: "Unit 3 Healthy life",
        words: [
          { en: "healthy", zh: "健康的", emoji: "🥗", topic: "unit" },
          { en: "life", zh: "生活", emoji: "🔤", topic: "unit" },
          { en: "exercise", zh: "锻炼", emoji: "🏋️", topic: "unit" },
          { en: "diet", zh: "饮食", emoji: "🎯", topic: "unit" },
          { en: "sleep", zh: "睡眠", emoji: "😴", topic: "unit" },
          { en: "habit", zh: "习惯", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "A ____ life is important.", answer: "healthy", choices: ["healthy", "invite", "together", "museum"], zh: "健康的生活很重要。" },
          { prompt: "Keep a good ____.", answer: "habit", choices: ["habit", "amazing", "arrive", "plan"], zh: "保持好习惯。" },
        ],
      },
      {
        unit: 4,
        title: "Unit 4 Managing money well",
        words: [
          { en: "money", zh: "钱", emoji: "💰", topic: "unit" },
          { en: "save", zh: "节省", emoji: "🏦", topic: "unit" },
          { en: "spend", zh: "花费", emoji: "⭐", topic: "unit" },
          { en: "need", zh: "需要", emoji: "🎯", topic: "unit" },
          { en: "want", zh: "想要", emoji: "🧩", topic: "unit" },
          { en: "budget", zh: "预算", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "I ____ money for books.", answer: "save", choices: ["save", "habit", "healthy", "invite"], zh: "我存钱买书。" },
          { prompt: "Don't ____ too much.", answer: "spend", choices: ["spend", "together", "museum", "amazing"], zh: "不要花太多钱。" },
        ],
      },
      {
        unit: 5,
        title: "Unit 5 Exploring space",
        words: [
          { en: "space", zh: "太空", emoji: "📘", topic: "unit" },
          { en: "planet", zh: "行星", emoji: "🪐", topic: "unit" },
          { en: "star", zh: "星星", emoji: "⭐", topic: "unit" },
          { en: "moon", zh: "月亮", emoji: "🌙", topic: "unit" },
          { en: "rocket", zh: "火箭", emoji: "🚀", topic: "unit" },
          { en: "explore", zh: "探索", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "Astronauts ____ space.", answer: "explore", choices: ["explore", "spend", "save", "habit"], zh: "宇航员探索太空。" },
          { prompt: "The ____ goes around the Earth.", answer: "moon", choices: ["moon", "healthy", "invite", "together"], zh: "月亮绕着地球转。" },
        ],
      },
      {
        unit: 6,
        title: "Unit 6 Energy, nature and us",
        words: [
          { en: "energy", zh: "能源", emoji: "📘", topic: "unit" },
          { en: "nature", zh: "自然", emoji: "🔤", topic: "unit" },
          { en: "solar", zh: "太阳能的", emoji: "⭐", topic: "unit" },
          { en: "wind", zh: "风", emoji: "🌬️", topic: "unit" },
          { en: "save", zh: "节约", emoji: "🏦", topic: "unit" },
          { en: "earth", zh: "地球", emoji: "🌍", topic: "unit" },
        ],
        sentences: [
          { prompt: "We should ____ energy.", answer: "save", choices: ["save", "moon", "explore", "spend"], zh: "我们应该节约能源。" },
          { prompt: "____ power is clean.", answer: "Solar", choices: ["Solar", "save", "habit", "healthy"], zh: "太阳能是清洁的。" },
        ],
      },
    ],
    down: [
      {
        unit: 1,
        title: "Unit 1 How tall are you?",
        words: [
          { en: "tall", zh: "高的", emoji: "📏", topic: "unit" },
          { en: "taller", zh: "更高的", emoji: "🔤", topic: "unit" },
          { en: "short", zh: "矮的", emoji: "📐", topic: "unit" },
          { en: "heavy", zh: "重的", emoji: "🎯", topic: "unit" },
          { en: "than", zh: "比", emoji: "🧩", topic: "unit" },
          { en: "metre", zh: "米", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "I am ____ than you.", answer: "taller", choices: ["taller", "Solar", "save", "moon"], zh: "我比你高。" },
          { prompt: "How ____ are you?", answer: "tall", choices: ["tall", "explore", "spend", "habit"], zh: "你有多高？" },
        ],
      },
      {
        unit: 2,
        title: "Unit 2 Last weekend",
        words: [
          { en: "weekend", zh: "周末", emoji: "🗓️", topic: "unit" },
          { en: "last", zh: "上一个", emoji: "🔤", topic: "unit" },
          { en: "visited", zh: "参观了", emoji: "⭐", topic: "unit" },
          { en: "cleaned", zh: "打扫了", emoji: "🎯", topic: "unit" },
          { en: "watched", zh: "看了", emoji: "🧩", topic: "unit" },
          { en: "stayed", zh: "待了", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "I ____ my grandparents last weekend.", answer: "visited", choices: ["visited", "tall", "taller", "Solar"], zh: "我上周末看望了祖父母。" },
          { prompt: "We ____ TV.", answer: "watched", choices: ["watched", "save", "moon", "explore"], zh: "我们看了电视。" },
        ],
      },
      {
        unit: 3,
        title: "Unit 3 Where did you go?",
        words: [
          { en: "went", zh: "去了", emoji: "📘", topic: "unit" },
          { en: "camp", zh: "营地", emoji: "🔤", topic: "unit" },
          { en: "mule", zh: "骡子", emoji: "⭐", topic: "unit" },
          { en: "basket", zh: "篮子", emoji: "🎯", topic: "unit" },
          { en: "gift", zh: "礼物", emoji: "🎁", topic: "unit" },
          { en: "could", zh: "能够", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "Where did you ____?", answer: "go", choices: ["go", "watched", "visited", "tall"], zh: "你去了哪里？" },
          { prompt: "I ____ to the park.", answer: "went", choices: ["went", "taller", "Solar", "save"], zh: "我去了公园。" },
        ],
      },
      {
        unit: 4,
        title: "Unit 4 Then and now",
        words: [
          { en: "then", zh: "那时", emoji: "📘", topic: "unit" },
          { en: "now", zh: "现在", emoji: "🔤", topic: "unit" },
          { en: "ago", zh: "以前", emoji: "⭐", topic: "unit" },
          { en: "change", zh: "变化", emoji: "🎯", topic: "unit" },
          { en: "before", zh: "以前", emoji: "🧩", topic: "unit" },
          { en: "different", zh: "不同的", emoji: "🌈", topic: "unit" },
        ],
        sentences: [
          { prompt: "There was no library ____.", answer: "then", choices: ["then", "went", "go", "watched"], zh: "那时还没有图书馆。" },
          { prompt: "Now it is ____.", answer: "different", choices: ["different", "visited", "tall", "taller"], zh: "现在不一样了。" },
        ],
      },
    ],
  },
}
