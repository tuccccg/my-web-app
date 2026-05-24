const { createApp, ref, computed, watch, nextTick, onMounted } = Vue;

createApp({
  setup() {
    // ===== Page State =====
    const currentPage = ref(1);
    const selectedMood = ref("");
    const selectedEmotion = ref(null);
    const toastMessage = ref("");
    const selectedHealingOptions = ref([]);
    const recommendationQueue = ref([]);
    const recommendationIndex = ref(0);
    const isShowingRecommendation = ref(false);
    const moodCard = ref(null);
    const isGeneratingMoodCard = ref(false);

    // ===== Mood Emotions =====
    const emotions = ref([
      { id: 1, name: "极致上头", desc: "遇到好剧 多巴胺狂飙", emoji: "🤩", color: "#FFB22C", gradient: "linear-gradient(145deg, #fff5c8 0%, #ffd16a 52%, #f19a2e 100%)", glow: "rgba(255, 178, 44, 0.72)" },
      { id: 2, name: "顶级松弛", desc: "平静躺赢 感受慢节奏", emoji: "🌿", color: "#7DD3A8", gradient: "linear-gradient(145deg, #f5ffe6 0%, #cde7b7 54%, #89bc7a 100%)", glow: "rgba(125, 211, 168, 0.70)" },
      { id: 3, name: "满血复活", desc: "充满能量 大干一场", emoji: "🔥", color: "#FF7A59", gradient: "linear-gradient(145deg, #ffe8d8 0%, #ffad83 55%, #ef704d 100%)", glow: "rgba(255, 122, 89, 0.72)" },
      { id: 4, name: "深夜 Emo", desc: "难过疲惫 需要安慰", emoji: "🌙", color: "#6FA8FF", gradient: "linear-gradient(145deg, #eff5ff 0%, #b5c5d7 54%, #7c899b 100%)", glow: "rgba(111, 168, 255, 0.68)" },
      { id: 5, name: "严重内耗", desc: "想太多 焦虑 脑子打架", emoji: "🌀", color: "#B89EFF", gradient: "linear-gradient(145deg, #fff3e5 0%, #d9b98b 55%, #a87847 100%)", glow: "rgba(184, 158, 255, 0.70)" },
      { id: 6, name: "电量告急", desc: "身心快撑不住 需要充电", emoji: "🔋", color: "#8CB9D9", gradient: "linear-gradient(145deg, #fff8e8 0%, #e3c58f 54%, #b78b4f 100%)", glow: "rgba(140, 185, 217, 0.68)" },
      { id: 7, name: "美丽发疯", desc: "追剧无法理 直接发疯", emoji: "💥", color: "#FF72B5", gradient: "linear-gradient(145deg, #ffe9dc 0%, #ffb28c 55%, #ee7b57 100%)", glow: "rgba(255, 114, 181, 0.72)" },
      { id: 8, name: "灵魂出窍", desc: "发呆 空白 不知道干嘛", emoji: "☁️", color: "#C9B8FF", gradient: "linear-gradient(145deg, #fff8ef 0%, #dfd1c0 55%, #ada397 100%)", glow: "rgba(201, 184, 255, 0.68)" },
      { id: 9, name: "前排吃瓜", desc: "保持乐观 做瓜永子", emoji: "🍉", color: "#FF5E6C", gradient: "linear-gradient(145deg, #ffe4dd 0%, #ffb986 55%, #e99252 100%)", glow: "rgba(255, 94, 108, 0.72)" }
    ]);

    // ===== Tarot — Full 10-card GSAP deck =====
    const tarotFullCards = ref([
      { id: 1,  roman: '0',      name: '愚者',   englishName: 'THE FOOL',           upright: '正位 · 新的开始', reversed: '逆位 · 鲁莽冒险', icon: '🌅', meaning: '不要害怕未知，今天适合打破常规，去尝试一件你一直想做却没敢做的小事。世界正悄悄向你敞开。' },
      { id: 2,  roman: 'I',      name: '魔术师', englishName: 'THE MAGICIAN',       upright: '正位 · 创造力',   reversed: '逆位 · 资源浪费', icon: '🎩', meaning: '你拥有所需的一切工具。把那个搁置已久的想法重新拿出来，今天就是动手实现它的好日子。' },
      { id: 3,  roman: 'II',     name: '女祭司', englishName: 'THE HIGH PRIESTESS', upright: '正位 · 直觉洞察', reversed: '逆位 · 隐藏真相', icon: '🌙', meaning: '答案就在你的内心深处。安静下来，相信你第一秒的直觉，那是宇宙对你的悄悄话。' },
      { id: 4,  roman: 'III',    name: '女皇',   englishName: 'THE EMPRESS',        upright: '正位 · 丰盛滋养', reversed: '逆位 · 过度依赖', icon: '🌸', meaning: '允许自己被善待，也温柔地对待身边的人和事。丰盛会以你意想不到的方式悄然到来。' },
      { id: 5,  roman: 'IV',     name: '皇帝',   englishName: 'THE EMPEROR',        upright: '正位 · 权威稳定', reversed: '逆位 · 控制僵化', icon: '👑', meaning: '为自己的生活划定清晰的边界。稳定不是束缚，而是让心自由飞翔的地基。' },
      { id: 6,  roman: 'VI',     name: '恋人',   englishName: 'THE LOVERS',         upright: '正位 · 爱情选择', reversed: '逆位 · 关系失衡', icon: '💞', meaning: '面前有一个重要的选择，听从内心的声音，选那个能让你成为更好自己的人或事。' },
      { id: 7,  roman: 'VIII',   name: '力量',   englishName: 'THE STRENGTH',       upright: '正位 · 内在力量', reversed: '逆位 · 自我怀疑', icon: '🦁', meaning: '真正的力量是温柔的坚持。今天面对挑战时，用耐心代替对抗，你会比想象中更有力量。' },
      { id: 8,  roman: 'IX',     name: '隐士',   englishName: 'THE HERMIT',         upright: '正位 · 内在智慧', reversed: '逆位 · 孤立封闭', icon: '🏮', meaning: '今天给自己留一段独处的时间。在安静里，你会听见那些平时被噪音掩盖的真实需求。' },
      { id: 9,  roman: 'XVII',   name: '星辰',   englishName: 'THE STAR',           upright: '正位 · 希望疗愈', reversed: '逆位 · 失去信心', icon: '⭐', meaning: '代表内在的修复力。你正在悄悄好起来，不需要逼自己跑得太快，每一步都算数。' },
      { id: 10, roman: 'XVIII',  name: '月亮',   englishName: 'THE MOON',           upright: '正位 · 直觉探索', reversed: '逆位 · 迷茫困惑', icon: '🌝', meaning: '迷雾终将散去。允许自己暂时看不清，黑夜里走过的路，月光都会替你记得。' },
    ]);

    // ===== Tarot GSAP Refs & State =====
    const tCardRefs = ref([]);
    const tSceneRef = ref(null);
    const tSceneInnerRef = ref(null);
    const tarotRevealPanelRef = ref(null);
    const tGhostContainerRef = ref(null);
    const tCenterRingRef = ref(null);
    const tOverlayRef = ref(null);
    const tarotContainerRef = ref(null);
    const isShuffling = ref(false);
    const tarotRevealed = ref(false);
    const tarotSelectedCard = ref(null);
    const revealedCard = ref(null); // index, kept for compatibility

    let breathingTweens = [];
    let shuffleTimeline = null;

    const tarotCardPositions = [
      { x: 50, y: 32, z: 25, rot: -6,  rotY: -5 },
      { x: 22, y: 38, z: 10, rot: -16, rotY: 8  },
      { x: 78, y: 36, z: 15, rot: 14,  rotY: -10},
      { x: 38, y: 50, z: 30, rot: -4,  rotY: 3  },
      { x: 66, y: 50, z: 20, rot: 8,   rotY: -4 },
      { x: 14, y: 62, z: 5,  rot: -18, rotY: 12 },
      { x: 86, y: 60, z: 12, rot: 18,  rotY: -12},
      { x: 30, y: 75, z: 18, rot: -10, rotY: 6  },
      { x: 50, y: 78, z: 35, rot: 2,   rotY: 0  },
      { x: 72, y: 73, z: 22, rot: 12,  rotY: -7 },
    ];

    function setTarotInitialPositions() {
      const scene = tSceneRef.value;
      if (!scene) return;
      const rect = scene.getBoundingClientRect();
      tCardRefs.value.forEach((el, i) => {
        if (!el) return;
        const pos = tarotCardPositions[i];
        const x = (pos.x / 100) * rect.width - 39;
        const y = (pos.y / 100) * rect.height - 58;
        gsap.set(el, {
          x, y,
          z: pos.z,
          rotationZ: pos.rot,
          rotationY: pos.rotY,
          rotationX: 0,
          opacity: 1,
          scale: 1,
          transformOrigin: '50% 50%',
          zIndex: 50 + Math.floor(pos.z),
        });
      });
    }

    function startTarotBreathing() {
      stopTarotBreathing();
      tCardRefs.value.forEach((el) => {
        if (!el) return;
        const tw = gsap.to(el, {
          y: '+=' + (8 + Math.random() * 6),
          rotationZ: '+=' + (Math.random() * 4 - 2),
          duration: 2 + Math.random() * 1.5,
          yoyo: true,
          repeat: -1,
          ease: 'sine.inOut',
          delay: Math.random() * 1.5,
        });
        breathingTweens.push(tw);
      });
    }

    function stopTarotBreathing() {
      breathingTweens.forEach(t => t.kill());
      breathingTweens = [];
    }

    function onTarotMouseMove(e) {
      if (isShuffling.value || tarotRevealed.value) return;
      const scene = tSceneRef.value;
      if (!scene) return;
      const rect = scene.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      gsap.to(tSceneInnerRef.value, { rotationY: x * 8, rotationX: -y * 6, duration: 0.6, ease: 'power2.out' });
    }

    function onTarotTouchMove(e) {
      if (isShuffling.value || tarotRevealed.value) return;
      const t = e.touches[0];
      if (!t || !tSceneRef.value) return;
      const rect = tSceneRef.value.getBoundingClientRect();
      const x = (t.clientX - rect.left) / rect.width - 0.5;
      const y = (t.clientY - rect.top) / rect.height - 0.5;
      gsap.to(tSceneInnerRef.value, { rotationY: x * 8, rotationX: -y * 6, duration: 0.4, ease: 'power2.out' });
    }

    function onTarotMouseLeave() {
      if (!tSceneInnerRef.value) return;
      gsap.to(tSceneInnerRef.value, { rotationY: 0, rotationX: 0, duration: 0.8, ease: 'power2.out' });
    }

    function spawnGhostCards() {
      const container = tGhostContainerRef.value;
      const scene = tSceneRef.value;
      if (!container || !scene) return;
      const rect = scene.getBoundingClientRect();
      const cx = rect.width / 2;
      const cy = rect.height * 0.45;

      for (let i = 0; i < 50; i++) {
        const g = document.createElement('div');
        g.className = 't-ghost-card';
        container.appendChild(g);
        const angle = Math.random() * Math.PI * 2;
        const radius = 40 + Math.random() * 80;
        const targetX = cx + Math.cos(angle) * radius - 30;
        const targetY = cy + Math.sin(angle) * radius * 0.4 - 44;
        const delay = Math.random() * 1.2;

        gsap.set(g, { x: cx - 30, y: cy - 44, rotationY: Math.random() * 360, rotationZ: Math.random() * 60 - 30, scale: 0.5, opacity: 0 });
        gsap.timeline({ delay: 0.4 + delay, onComplete: () => g.remove() })
          .to(g, { x: targetX, y: targetY, opacity: 0.7, scale: 1, duration: 0.25, ease: 'power2.out' })
          .to(g, { rotationY: '+=720', rotationZ: '+=360', x: cx + Math.cos(angle + Math.PI * 2) * radius * 1.2 - 30, y: cy + Math.sin(angle + Math.PI * 2) * radius * 0.4 - 44, duration: 0.9, ease: 'power1.inOut' })
          .to(g, { opacity: 0, scale: 0.4, duration: 0.3, ease: 'power2.in' });
      }
    }

    function startTarotShuffle() {
      if (isShuffling.value || tarotRevealed.value) return;
      isShuffling.value = true;
      stopTarotBreathing();
      onTarotMouseLeave();

      const cards = tCardRefs.value.filter(el => el);
      const scene = tSceneRef.value;
      if (!scene || !cards.length) return;
      const rect = scene.getBoundingClientRect();
      const cx = rect.width / 2 - 39;
      const cy = rect.height * 0.45 - 58;

      const selectedIndex = Math.floor(Math.random() * cards.length);
      tarotSelectedCard.value = tarotFullCards.value[selectedIndex];

      gsap.to(tOverlayRef.value, { opacity: 1, duration: 0.6, ease: 'power2.out' });
      gsap.to(tCenterRingRef.value, { opacity: 1, rotation: 360, duration: 1.8, ease: 'power2.inOut' });

      shuffleTimeline = gsap.timeline({
        onComplete: () => {
          gsap.to(tCenterRingRef.value, { opacity: 0, duration: 0.4 });
          gsap.to(tOverlayRef.value, { opacity: 0, duration: 0.4 });
          isShuffling.value = false;
          revealedCard.value = selectedIndex;
          showTarotReveal();
        }
      });

      // Phase 1: converge
      cards.forEach((el, i) => {
        shuffleTimeline.to(el, { x: cx, y: cy, rotationZ: 0, rotationY: 0, z: 0, scale: 0.85, duration: 0.5, ease: 'power3.inOut', delay: i * 0.015 }, 0);
      });

      shuffleTimeline.add(() => spawnGhostCards(), 0.4);

      // Phase 2: ring
      cards.forEach((el, i) => {
        const angle = (360 / cards.length) * i;
        const rad = angle * Math.PI / 180;
        shuffleTimeline.to(el, { x: cx + Math.cos(rad) * 70, y: cy + Math.sin(rad) * 70 * 0.45, rotationY: angle, rotationZ: 0, z: Math.sin(rad) * 30, scale: 1, duration: 0.5, ease: 'power2.out' }, 0.6);
      });

      // Phase 2b: spin ring
      shuffleTimeline.to({}, {
        duration: 1.2,
        onUpdate: function() {
          const progress = this.progress();
          const spin = progress * progress * 1080;
          cards.forEach((el, i) => {
            const angle = (360 / cards.length) * i + spin;
            const rad = angle * Math.PI / 180;
            const ringR = 70 + Math.sin(progress * Math.PI * 4 + i) * 10;
            gsap.set(el, {
              x: cx + Math.cos(rad) * ringR,
              y: cy + Math.sin(rad) * ringR * 0.45,
              z: Math.sin(rad) * 40,
              rotationY: angle,
              zIndex: 50 + Math.floor(Math.sin(rad) * 40),
            });
          });
        }
      }, 1.1);

      // Phase 3: reveal
      cards.forEach((el, i) => {
        if (i === selectedIndex) {
          shuffleTimeline.to(el, {
            x: cx, y: cy - 20, z: 100,
            rotationY: 0, rotationZ: 0, rotationX: 0,
            scale: 1.7, duration: 0.9, ease: 'back.out(1.4)', zIndex: 200,
            onStart: () => el.classList.add('t-card-selected'),
          }, 2.3);
        } else {
          const angle = (360 / cards.length) * i + 720;
          const rad = angle * Math.PI / 180;
          shuffleTimeline.to(el, {
            x: cx + Math.cos(rad) * 500,
            y: cy + Math.sin(rad) * 350,
            opacity: 0, scale: 0.3,
            rotationZ: '+=' + (Math.random() * 540 - 270),
            duration: 0.7, ease: 'power2.in',
          }, 2.3);
        }
      });
    }

    function showTarotReveal() {
      tarotRevealed.value = true;
      nextTick(() => {
        if (tarotRevealPanelRef.value) {
          gsap.fromTo(tarotRevealPanelRef.value,
            { y: '100%' },
            { y: 0, duration: 0.8, ease: 'power3.out', delay: 0.1 }
          );
        }
      });
    }

    function resetTarotShuffle() {
      const panel = tarotRevealPanelRef.value;
      const doReset = () => {
        tarotRevealed.value = false;
        tarotSelectedCard.value = null;
        revealedCard.value = null;
        tCardRefs.value.forEach(el => { if (el) el.classList.remove('t-card-selected'); });
        setTimeout(() => {
          setTarotInitialPositions();
          startTarotBreathing();
        }, 100);
      };
      if (panel) {
        gsap.to(panel, { y: '100%', duration: 0.45, ease: 'power2.in', onComplete: doReset });
      } else {
        doReset();
      }
    }

    // Watch page 2 mount → init tarot positions
    watch(currentPage, (val, old) => {
      if (val === 2) {
        nextTick(() => {
          setTimeout(() => {
            tCardRefs.value = tCardRefs.value.filter(Boolean);
            setTarotInitialPositions();
            startTarotBreathing();
          }, 100);
        });
      }
      // If leaving page 2, kill all animations and reset state
      if (old === 2 && val !== 2) {
        stopTarotBreathing();
        if (shuffleTimeline) { shuffleTimeline.kill(); shuffleTimeline = null; }
        gsap.killTweensOf(tSceneInnerRef.value);
        gsap.killTweensOf(tOverlayRef.value);
        gsap.killTweensOf(tCenterRingRef.value);
        tCardRefs.value.forEach(el => { if (el) { gsap.killTweensOf(el); el.classList.remove('t-card-selected'); } });
        isShuffling.value = false;
        tarotRevealed.value = false;
        tarotSelectedCard.value = null;
        revealedCard.value = null;
        if (tarotRevealPanelRef.value) {
          gsap.set(tarotRevealPanelRef.value, { y: '100%' });
        }
      }
    });

    // Reposition cards on resize when on page 2
    if (typeof window !== 'undefined') {
      window.addEventListener('resize', () => {
        if (currentPage.value === 2 && !isShuffling.value && !tarotRevealed.value) {
          setTarotInitialPositions();
        }
      });
    }

    // ===== Healing Options =====
    const healingOptions = ref([
      { key: "movies", title: "电影", desc: "光影治愈心灵，故事温暖人生", icon: "fa-solid fa-clapperboard" },
      { key: "music",  title: "音乐", desc: "旋律抚平情绪，让心情随乐起舞", icon: "fa-solid fa-music" },
      { key: "sports", title: "体育", desc: "运动释放压力，活力点亮生活", icon: "fa-solid fa-person-running" },
      { key: "food",   title: "美食", desc: "美味治愈心情，幸福就在舌尖", icon: "fa-solid fa-burger" }
    ]);

    const warmQuotes = ref({
      "极致上头": "开心就让它跳起来吧！你值得拥有这种闪闪发亮的好心情。",
      "顶级松弛": "不用急着证明什么，能安稳地享受当下，本身就是一种厉害。",
      "满血复活": "今天的能量正在回到你身上，慢慢来，也可以很有力量。",
      "深夜 Emo": "生活已经很不容易了，能把自己照顾好，已经是一种超能力啦！",
      "严重内耗": "停止思考，去感受风。你不需要对所有事情都有答案。",
      "电量告急": "先别硬撑，允许自己充一会儿电，休息不是退步，是恢复。",
      "美丽发疯": "你不需要一直冷静，偶尔脆弱、偶尔爆炸，也是在保护自己。",
      "灵魂出窍": "空白不是坏事，那是大脑在帮你把世界调成静音。",
      "前排吃瓜": "保持一点好奇和轻松，今天就把快乐放在第一排。",
      default: "今天也要好好爱自己呀，每一个努力的瞬间都值得被温柔以待。"
    });

    const recommendationDetails = ref({
      movies: {
        label: "电影", summary: "《天使爱美丽》", icon: "fa-solid fa-clapperboard",
        items: [
          { title: "《天使爱美丽》", year: "2001", stars: "★★★★☆", score: "8.7 / 10", posterText: "《天使爱美丽》", poster: "linear-gradient(145deg, #c72f46, #86202f)", desc: "一个关于细小善意、生活奇遇和重新拥抱世界的温柔故事。", reason: "它适合把注意力从消耗里轻轻拉回来，重新看见生活里那些微小但真实存在的善意。" },
          { title: "《海街日记》", year: "2015", stars: "★★★★☆", score: "8.8 / 10", posterText: "《海街日记》", poster: "linear-gradient(145deg, #72b7dc, #0e4d73)", desc: "像海风一样慢慢吹过心口的日常故事，适合在疲惫时安静恢复。", reason: "它不催你变好，只是陪你把生活一点点过回温柔的样子。" }
        ]
      },
      music: {
        label: "音乐", summary: "Lemon - 米津玄师", icon: "fa-solid fa-music",
        items: [
          { title: "Lemon", artist: "米津玄师", vibe: "柔和回弹", emoji: "🍋", desc: "旋律像一束缓慢的光，把心里拧紧的地方慢慢松开。" },
          { title: "雨夜 Lo-fi", artist: "MoodFeed Pick", vibe: "低噪陪伴", emoji: "🌧️", desc: "适合把脑内噪音调小，给自己一个不会被打扰的角落。" }
        ]
      },
      sports: {
        label: "运动", summary: "睡前 5 分钟婴儿式瑜伽拉伸", icon: "fa-solid fa-person-running",
        items: [
          { title: "睡前 5 分钟婴儿式瑜伽拉伸", duration: "15 分钟", level: "低强度", kcal: "35 kcal", emoji: "🧘", btn: "今晚推荐", btnIcon: "fa-solid fa-star", desc: "铺一张垫子或坐在床边，保持婴儿式 60 秒，缓慢呼吸 5 次，轻轻伸展肩颈，对自己说：我已经做得够好了。" },
          { title: "日间轻有氧", duration: "25 分钟", level: "中等", kcal: "180 kcal", emoji: "🏃", btn: "明日计划", btnIcon: "fa-regular fa-calendar", desc: "慢跑 + 间歇拉伸，让心肺激活，恢复活力。明日推荐，给今天的自己少一点压力。" }
        ]
      },
      food: {
        label: "美食", summary: "街角热汤面", icon: "fa-solid fa-bowl-food",
        items: [
          { title: "街角热汤面", distance: "1.2km", rating: "4.8", emoji: "🍜", address: "苏州市姑苏区平江路", bg: "linear-gradient(145deg, #ffd6a6, #f6a866)", desc: "熟悉却安稳的热食，适合把心里的褶皱慢慢抚平。", reason: "热汤会先安抚身体，身体安定下来以后，心里的结也会松开一点。" },
          { title: "平江路暖灯茶室", distance: "1.2km", rating: "4.8", emoji: "🍲", address: "苏州市姑苏区平江路", bg: "linear-gradient(145deg, #ffb394, #ed765d)", desc: "一碗微甜热饮配软糯点心，给情绪一点温柔的缓冲。", reason: "不用立刻满血复活，先吃点热的，慢慢回到自己身边。" }
        ]
      }
    });

    const safePosterUrl = (url) => {
      if (typeof url !== "string") return "";
      const trimmed = url.trim();
      return /^https?:\/\//i.test(trimmed) ? trimmed : "";
    };

    const hideBrokenImage = (event) => {
      if (event && event.target) event.target.style.display = "none";
    };

    const applyMoodCard = (card) => {
      if (!card) return;

      if (card.warmText) {
        warmQuotes.value = {
          ...warmQuotes.value,
          default: card.warmText,
          ...(selectedMood.value ? { [selectedMood.value]: card.warmText } : {})
        };
      }

      const movie = card.movieRecommendation || {};
      if (movie.title || movie.reason) {
        const movieItem = {
          title: movie.title || "《天使爱美丽》",
          year: movie.year || "2001",
          stars: movie.stars || "★★★★☆",
          score: movie.score || "8.7 / 10",
          posterText: (movie.title || "治愈电影").replace(/[《》]/g, ""),
          poster: movie.poster || "linear-gradient(145deg, #c72f46, #86202f)",
          posterUrl: safePosterUrl(movie.posterUrl),
          desc: movie.description || "一部适合慢慢安放心情的治愈电影。",
          reason: movie.reason || "它会轻轻把你从消耗里拉回来。"
        };
        recommendationDetails.value.movies = {
          ...recommendationDetails.value.movies,
          summary: movieItem.title,
          items: [movieItem, ...recommendationDetails.value.movies.items.slice(1)]
        };
      }

      const food = card.foodRecommendation || {};
      if (food.name || food.reason) {
        const foodItem = {
          title: food.name || "街角热汤面",
          distance: "1.2km",
          rating: "4.8",
          emoji: "🍜",
          address: "苏州市姑苏区平江路",
          bg: "linear-gradient(145deg, #ffd6a6, #f6a866)",
          desc: food.description || "熟悉却安稳的热食，适合把心里的褶皱慢慢抚平。",
          reason: food.reason || "热汤会先安抚身体，身体安定下来以后，心里的结也会松开一点。"
        };
        recommendationDetails.value.food = {
          ...recommendationDetails.value.food,
          summary: foodItem.title,
          items: [foodItem, ...recommendationDetails.value.food.items.slice(1)]
        };
      }

      const activity = card.activityRecommendation || {};
      if (activity.name || activity.reason) {
        const sportItem = {
          title: activity.name || "睡前 5 分钟婴儿式瑜伽拉伸",
          duration: "15 分钟",
          level: "低强度",
          kcal: "35 kcal",
          emoji: "🧘",
          btn: "今晚推荐",
          btnIcon: "fa-solid fa-star",
          desc: activity.reason || "把注意力交还给呼吸，给今天一个柔软的收尾。"
        };
        recommendationDetails.value.sports = {
          ...recommendationDetails.value.sports,
          summary: sportItem.title,
          items: [sportItem, ...recommendationDetails.value.sports.items.slice(1)]
        };
      }
    };

    // ===== Computed =====
    const currentWarmQuote = computed(() => warmQuotes.value[selectedMood.value] || warmQuotes.value.default);
    const currentRecommendationKey = computed(() => recommendationQueue.value[recommendationIndex.value] || "");

    const pageViewKey = computed(() => {
      if (currentPage.value === 3 && isShowingRecommendation.value) return "p3-" + currentRecommendationKey.value;
      return "p" + currentPage.value + "-" + (isShowingRecommendation.value ? "rec" : "base");
    });

    const revealedTarotName = computed(() => {
      if (moodCard.value && moodCard.value.tarot) return moodCard.value.tarot.name;
      if (!tarotSelectedCard.value) return "星辰 · 希望疗愈";
      return tarotSelectedCard.value.name + " · " + tarotSelectedCard.value.upright.replace("正位 · ", "");
    });

    const tarotPhase = computed(() => {
      if (isShuffling.value) return "能量正在旋转，等一张牌靠近你";
      if (tarotRevealed.value) return "你的今日之牌已揭晓";
      return "探索不同角度的你 ✦";
    });

    const summaryMoodText = computed(() => {
      if (selectedMood.value === "极致上头") return "开心得跳起来！";
      if (selectedMood.value === "深夜 Emo") return "今晚也被温柔接住";
      if (selectedMood.value === "严重内耗") return "脑子终于安静一点";
      return (selectedMood.value || "今天") + "，也值得被理解";
    });

    const nextButtonLabel = computed(() => {
      if (currentPage.value === 1) return selectedMood.value ? "开始" : "选心情";
      if (currentPage.value === 2) {
        if (isShuffling.value) return "洗牌中…";
        return tarotRevealed.value ? "下一步" : "开始探索";
      }
      if (currentPage.value === 3 && !isShowingRecommendation.value) return "生成";
      if (currentPage.value === 3 && isShowingRecommendation.value) {
        return recommendationIndex.value < recommendationQueue.value.length - 1 ? "下一个" : "治愈卡";
      }
      return "完成";
    });

    const summaryItems = computed(() => recommendationQueue.value.map(key => ({
      key,
      label: recommendationDetails.value[key].label,
      value: recommendationDetails.value[key].summary,
      icon: recommendationDetails.value[key].icon
    })));

    // ===== Toast =====
    let toastTimer = null;
    const showToast = (msg) => {
      toastMessage.value = msg;
      if (toastTimer) clearTimeout(toastTimer);
      toastTimer = setTimeout(() => { toastMessage.value = ""; }, 1800);
    };

    // ===== Navigation =====
    const selectEmotion = (emotion) => {
      selectedEmotion.value = emotion;
      selectedMood.value = emotion.name;
    };

    const startJourney = () => {
      if (!selectedEmotion.value) { showToast("先选择一种此刻的情绪"); return; }
      currentPage.value = 2;
    };

    const toggleHealingOption = (key) => {
      if (selectedHealingOptions.value.includes(key)) {
        selectedHealingOptions.value = selectedHealingOptions.value.filter(k => k !== key);
      } else {
        selectedHealingOptions.value = [...selectedHealingOptions.value, key];
      }
    };

    const startRecommendations = async () => {
      if (!selectedHealingOptions.value.length) { showToast("至少选择一种治愈方案"); return; }
      if (isGeneratingMoodCard.value) return;
      isGeneratingMoodCard.value = true;
      showToast("AI 正在生成今日情绪卡");
      try {
        const generator = window.generateMoodCard;
        if (typeof generator === "function") {
          const card = await generator(selectedMood.value || "今天", "苏州", null);
          moodCard.value = card;
          applyMoodCard(card);
        }
      } catch (error) {
        console.warn("MoodFeed local mock failed, using built-in recommendations.", error);
        showToast("本地推荐已就绪");
      } finally {
        isGeneratingMoodCard.value = false;
      }
      const order = ["movies", "music", "sports", "food"];
      recommendationQueue.value = order.filter(k => selectedHealingOptions.value.includes(k));
      recommendationIndex.value = 0;
      isShowingRecommendation.value = true;
    };

    const nextRecommendationStep = () => {
      if (recommendationIndex.value < recommendationQueue.value.length - 1) {
        recommendationIndex.value += 1;
      } else {
        currentPage.value = 4;
      }
    };

    const nextPage = () => {
      if (currentPage.value === 1) return startJourney();
      if (currentPage.value === 2) {
        if (isShuffling.value) return;
        if (!tarotRevealed.value) {
          startTarotShuffle();
          return;
        }
        // Close reveal panel then go to page 3
        const panel = tarotRevealPanelRef.value;
        const go = () => {
          tarotRevealed.value = false;
          currentPage.value = 3;
        };
        if (panel) {
          gsap.to(panel, { y: '100%', duration: 0.35, ease: 'power2.in', onComplete: go });
        } else {
          go();
        }
        return;
      }
      if (currentPage.value === 3) {
        if (!isShowingRecommendation.value) return startRecommendations();
        return nextRecommendationStep();
      }
      if (currentPage.value === 4) showToast("今日治愈卡已经生成");
    };

    const prevPage = () => {
      if (currentPage.value === 2 && isShuffling.value) return; // block back during shuffle
      if (currentPage.value === 3 && isShowingRecommendation.value) {
        isShowingRecommendation.value = false;
        recommendationIndex.value = 0;
        recommendationQueue.value = [];
        return;
      }
      if (currentPage.value > 1) currentPage.value -= 1;
    };

    const resetDemo = () => {
      currentPage.value = 1;
      selectedMood.value = "";
      selectedEmotion.value = null;
      selectedHealingOptions.value = [];
      recommendationQueue.value = [];
      recommendationIndex.value = 0;
      isShowingRecommendation.value = false;
      isShuffling.value = false;
      tarotRevealed.value = false;
      tarotSelectedCard.value = null;
      revealedCard.value = null;
      toastMessage.value = "";
      if (tarotRevealPanelRef.value) gsap.set(tarotRevealPanelRef.value, { y: '100%' });
      tCardRefs.value.forEach(el => { if (el) el.classList.remove('t-card-selected'); });
    };

    return {
      currentPage, selectedMood, selectedEmotion, toastMessage,
      moodCard, isGeneratingMoodCard,
      emotions, tarotFullCards,
      tCardRefs, tSceneRef, tSceneInnerRef, tarotRevealPanelRef,
      tGhostContainerRef, tCenterRingRef, tOverlayRef, tarotContainerRef,
      isShuffling, tarotRevealed, tarotSelectedCard, revealedCard,
      selectedHealingOptions, recommendationQueue, recommendationIndex,
      isShowingRecommendation, currentRecommendationKey,
      healingOptions, currentWarmQuote, recommendationDetails,
      summaryItems, pageViewKey, revealedTarotName, tarotPhase,
      summaryMoodText, nextButtonLabel,
      selectEmotion, startJourney, startTarotShuffle, resetTarotShuffle,
      toggleHealingOption, startRecommendations, nextRecommendationStep,
      nextPage, prevPage, resetDemo,
      hideBrokenImage,
      onTarotMouseMove, onTarotTouchMove, onTarotMouseLeave,
    };
  }
}).mount("#app");
