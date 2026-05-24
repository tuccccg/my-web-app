async function generateMoodCard(mood, city, coords) {
  const moodKey = mood || "今天";
  const cityName = city || "苏州";
  const locationText = coords && typeof coords.latitude === "number" && typeof coords.longitude === "number"
    ? `${cityName} · ${coords.latitude.toFixed(2)}, ${coords.longitude.toFixed(2)}`
    : cityName;

  const moodCopy = {
    "极致上头": {
      warmText: "快乐不是幼稚，它是你认真生活之后，身体给你的掌声。",
      tarot: {
        name: "太阳 / The Sun",
        explanation: "这张牌提醒你，今天适合把开心摊开晒一晒。好运会被你的明亮吸引，也会被你的行动放大。",
        tip: "把最想分享的一件小事发给一个懂你的人。"
      },
      food: "蜂蜜黄油松饼",
      movie: "《阳光小美女》",
      activity: "听一首能让你走路带风的歌，然后出门散步十分钟。"
    },
    "顶级松弛": {
      warmText: "你不需要一直向前冲，慢下来，也是在认真照顾自己。",
      tarot: {
        name: "节制 / Temperance",
        explanation: "节制代表柔和的平衡。今天不必给自己太多指标，只要把身心调回舒服的频率。",
        tip: "留出一段没有任务的时间，只做一件让呼吸变慢的事。"
      },
      food: "桂花酒酿圆子",
      movie: "《海街日记》",
      activity: "给手机静音十五分钟，泡一杯热饮，坐着发会儿呆。"
    },
    "满血复活": {
      warmText: "能量回来的时候，请允许自己闪闪发光，不必把热情藏起来。",
      tarot: {
        name: "魔术师 / The Magician",
        explanation: "你手里已经有足够的工具。今天适合把一个小想法落地，哪怕只完成第一步。",
        tip: "选一件最容易开始的小事，立刻做五分钟。"
      },
      food: "番茄牛腩饭",
      movie: "《心灵奇旅》",
      activity: "做一组舒展热身，让身体先替你喊一声出发。"
    },
    "深夜 Emo": {
      warmText: "你不需要一直坚强，偶尔脆弱，也是勇敢。",
      tarot: {
        name: "星辰 / The Star",
        explanation: "星辰代表缓慢恢复的希望。它不是催你马上变好，而是告诉你：此刻的你也值得被温柔接住。",
        tip: "把今天最累的地方写下来，然后对自己说一句没关系。"
      },
      food: "深夜热汤面",
      movie: "《天使爱美丽》",
      activity: "睡前做 5 分钟婴儿式拉伸，把肩颈和心事一起放低。"
    },
    "严重内耗": {
      warmText: "不是所有问题都要立刻想明白，有些答案会在你先休息之后出现。",
      tarot: {
        name: "隐士 / The Hermit",
        explanation: "隐士把光举向内心。今天最重要的不是加速解决，而是先听见自己真正累在哪里。",
        tip: "把脑子里的担心列成三条，只处理最小的一条。"
      },
      food: "山药鸡汤粥",
      movie: "《小森林》",
      activity: "离开屏幕十分钟，慢慢整理桌面的一小角。"
    },
    "电量告急": {
      warmText: "休息不是退步，是你把自己重新还给自己。",
      tarot: {
        name: "女皇 / The Empress",
        explanation: "女皇代表滋养和照料。今天不用逞强，先让身体被热量、柔软和安全感补回来。",
        tip: "早点关灯，给自己安排一个没有负担的夜晚。"
      },
      food: "南瓜奶油浓汤",
      movie: "《帕丁顿熊》",
      activity: "做三次深呼吸，再把明天的事明天再说。"
    },
    "美丽发疯": {
      warmText: "情绪很满的时候，也可以很可爱。你只是需要一个出口，不是需要被责怪。",
      tarot: {
        name: "力量 / Strength",
        explanation: "力量不是压住情绪，而是温柔地牵住它。今天适合把能量转成表达、创作或走动。",
        tip: "找一个安全的方式释放：唱歌、快走、写字都可以。"
      },
      food: "芝士辣年糕",
      movie: "《瞬息全宇宙》",
      activity: "戴上耳机快走一首歌的时间，让风把情绪带走一点。"
    },
    "灵魂出窍": {
      warmText: "空白不是坏事，那是大脑在帮你把世界调成静音。",
      tarot: {
        name: "月亮 / The Moon",
        explanation: "月亮提醒你，迷糊和不确定也可以被允许。看不清的时候，就先照顾脚下这一小步。",
        tip: "喝水、洗脸、站到窗边，看三样真实存在的东西。"
      },
      food: "热可可配吐司",
      movie: "《白日梦想家》",
      activity: "做一个 3 分钟感官锚定：看见、听见、触碰，各说出三件。"
    },
    "前排吃瓜": {
      warmText: "保持一点好奇和轻松，今天就把快乐放在第一排。",
      tarot: {
        name: "愚者 / The Fool",
        explanation: "愚者带来轻盈的新鲜感。今天可以暂时放下过度判断，给生活一点即兴发挥的空间。",
        tip: "挑一件没那么重要但很好玩的事，允许自己试试看。"
      },
      food: "爆米花拿铁套餐",
      movie: "《布达佩斯大饭店》",
      activity: "把今天的一个小趣事记下来，留给未来的自己笑一下。"
    }
  };

  const selected = moodCopy[moodKey] || {
    warmText: "今天也要好好爱自己，每一个努力撑住的瞬间，都值得被温柔以待。",
    tarot: {
      name: "星辰 / The Star",
      explanation: "星辰象征安静的修复力。你不需要马上完美，只要继续把自己带回光亮里。",
      tip: "把今天切成很小的一步，完成它就已经很好。"
    },
    food: "街角热汤面",
    movie: "《天使爱美丽》",
    activity: "睡前 5 分钟拉伸，给身体一个温柔的收尾。"
  };

  await new Promise((resolve) => setTimeout(resolve, 1500));

  return {
    mood: moodKey,
    city: locationText,
    generatedAt: new Date().toISOString(),
    warmText: selected.warmText,
    tarot: selected.tarot,
    foodRecommendation: {
      name: selected.food,
      reason: `${moodKey}的时候，先用一份热乎、熟悉、没有压力的味道安抚身体。身体放松下来，心也会慢慢跟上。`
    },
    movieRecommendation: {
      title: selected.movie,
      reason: "这部电影适合把注意力从消耗里轻轻拉回来，不用逼你立刻振作，只是陪你重新看见生活里微小但真实的善意。",
      posterUrl: ""
    },
    activityRecommendation: {
      name: selected.activity,
      reason: "它足够轻，不会增加负担；又足够具体，能帮你把情绪从脑海里带回身体和当下。"
    }
  };
}

window.generateMoodCard = generateMoodCard;
