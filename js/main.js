(function () {
  "use strict";

  const OUTFITS = [
    { id: "default", name: "原味战袍", tag: "初始套装", icon: "🧥", file: "pet.png", unlock: "deck" },
    { id: "school", name: "三好学生", tag: "蓝白校服", icon: "🎒", file: "outfit-school.png", unlock: "deck" },
    { id: "suit", name: "职场精英", tag: "笔挺西装", icon: "👔", file: "outfit-suit.png", unlock: "deck" },
    { id: "uniform", name: "仪仗队员", tag: "礼宾军装", icon: "🎖️", file: "outfit-uniform.png", unlock: "deck" },
    { id: "pajamas", name: "躺平达人", tag: "云朵睡衣", icon: "🛌", file: "outfit-pajamas.png", unlock: "deck" },
    { id: "marshal", name: "大元帅", tag: "黄金战袍", icon: "👑", file: "outfit-marshal.png", unlock: "deck" },
    { id: "doctor", name: "首席专家", tag: "医生白褂", icon: "🩺", file: "outfit-doctor.png", unlock: "deck" },
    { id: "chef", name: "金牌大厨", tag: "厨师套装", icon: "🍳", file: "outfit-chef.png", unlock: "deck" },
    { id: "courier", name: "金牌骑手", tag: "骑手制服", icon: "🛵", file: "outfit-courier.png", unlock: "deck" },
    { id: "guard", name: "金牌保安", tag: "保安制服", icon: "🛡️", file: "outfit-guard.png", unlock: "deck" },
    { id: "coder", name: "资深码农", tag: "格子衬衫", icon: "💻", file: "outfit-coder.png", unlock: "deck" },
    { id: "hanfu", name: "古风公子", tag: "青白汉服", icon: "🏮", file: "outfit-hanfu.png", unlock: "deck" },
    { id: "pilot", name: "王牌机长", tag: "机长制服", icon: "✈️", file: "outfit-pilot.png", unlock: "deck" },
    { id: "fireman", name: "逆行英雄", tag: "消防战衣", icon: "🚒", file: "outfit-fireman.png", unlock: "deck" },
    { id: "basketball", name: "灌篮高手", tag: "红色球衣", icon: "🏀", file: "outfit-basketball.png", unlock: "deck" },
    { id: "astronaut", name: "太空宇航", tag: "宇航战服", icon: "🚀", file: "outfit-astronaut.png", unlock: "deck" },
    { id: "wuxia", name: "江湖少侠", tag: "武侠劲装", icon: "⚔️", file: "outfit-wuxia.png", unlock: "deck" },
    { id: "dinosaur", name: "奶凶恐龙", tag: "恐龙玩偶", icon: "🦖", file: "outfit-dinosaur.png", unlock: "deck" },
    { id: "caishen", name: "新年财神", tag: "红金财神", icon: "🧧", file: "outfit-caishen.png", unlock: "deck" },
    { id: "wizard", name: "魔法学徒", tag: "魔法长袍", icon: "🪄", file: "outfit-wizard.png", unlock: "deck" },
    { id: "jk", name: "校园JK", tag: "水手短裙", icon: "🎀", file: "outfit-jk.png", unlock: "juggle", need: 100 },
    { id: "xmas", name: "圣诞女装", tag: "红裙厚丝", icon: "🎄", file: "outfit-xmas.png", unlock: "juggle", need: 200 },
    { id: "bunny", name: "圣诞兔兔", tag: "兔耳红裙", icon: "🐰", file: "outfit-bunny.png", unlock: "juggle", need: 300 }
  ];

  const byId = {};
  OUTFITS.forEach(function (o) {
    byId[o.id] = o;
  });

  const OUTFIT_LINES = {
    default: ["老板好！鑫鑫前来报到！", "今天也是被生活敬礼的一天。"],
    school: ["蓝白校服一穿，感觉自己又是三好学生了！", "报告老师……啊不，报告老板！"],
    uniform: ["仪仗队员上线！这个敬礼是不是更标准了？", "礼宾军装一穿，感觉自己能去升旗了！"],
    marshal: ["黄金战袍加身！从今天起我就是鑫鑫大元帅！", "披风一甩，千军万马来相见！"],
    pajamas: ["云朵睡衣加睡帽，现在只想原地躺平！", "晚安老板，梦里全是自助餐……"],
    doctor: ["白大褂一穿，鑫鑫专家门诊正式开张！", "听诊器一挂，我听出来你心跳里全是想下班。"],
    chef: ["高帽一戴，今天米其林三星由我来守护！", "先尝尝我的拿手好菜——泡面加蛋。"],
    courier: ["金牌骑手已上线！您的外卖正在派送中……"],
    guard: ["保安制服一穿，鑫鑫保安正式上岗！", "有我在，这个桌面连蚊子都飞不进来！"],
    coder: ["格子衫一穿，代码灵感就来了！", "资深码农上线，这需求得加个鸡腿。"],
    hanfu: ["一袭汉服在身，说话都要文绉绉的了。"],
    pilot: ["王牌机长报到！本航班目的地：下班！"],
    fireman: ["消防战衣已就位！哪里有火情？"],
    basketball: ["二十三号球衣加身！看我这记三分球！"],
    astronaut: ["宇航服穿戴完毕！目的地：摸鱼星球。"],
    wuxia: ["江湖少侠在此！江湖路远，以后我罩着你。"],
    dinosaur: ["嗷呜——奶凶小恐龙登场！怕不怕？", "尾巴一甩能打三个，你信不信？"],
    caishen: ["财神到！恭喜发财，红包拿来——啊不，我给你留着！"],
    wizard: ["魔法长袍一披，看好了——摸鱼咒！"],
    jk: ["水手服一穿，瞬间回到十八岁！作业借我抄抄？"],
    xmas: ["圣诞女装登场！红裙配厚丝，礼物准备好了吗？"],
    bunny: ["兔耳一戴，圣诞兔兔闪亮登场！"]
  };

  const HERO_IDS = ["default", "uniform", "marshal", "school", "coder", "pajamas", "dinosaur", "caishen", "bunny", "wizard", "astronaut", "xmas"];

  const heroPet = document.getElementById("heroPet");
  const heroBubble = document.getElementById("heroBubble");
  const heroBubbleText = document.getElementById("heroBubbleText");
  const heroThumbs = document.getElementById("heroThumbs");
  let heroIndex = 0;
  let heroAutoTimer = null;
  let bubbleTimer = null;
  let manualStopped = false;

  function setHeroOutfit(index) {
    heroIndex = (index + HERO_IDS.length) % HERO_IDS.length;
    const o = byId[HERO_IDS[heroIndex]];
    if (!o) return;
    heroPet.classList.remove("pop");
    heroPet.src = "assets/" + o.file;
    heroPet.alt = "鑫鑫桌宠 · " + o.name;
    void heroPet.offsetWidth;
    heroPet.classList.add("pop");
    Array.prototype.forEach.call(heroThumbs.children, function (btn, i) {
      btn.classList.toggle("active", i === heroIndex);
    });
    setHeroBubble(o.id);
  }

  function setHeroBubble(outfitId) {
    const lines = OUTFIT_LINES[outfitId] || ["老板好！鑫鑫前来报到！"];
    showBubble(lines[Math.floor(Math.random() * lines.length)]);
  }

  function showBubble(text) {
    if (!heroBubble || !heroBubbleText) return;
    heroBubbleText.textContent = text;
    heroBubble.style.animation = "none";
    void heroBubble.offsetWidth;
    heroBubble.style.animation = "";
  }

  HERO_IDS.forEach(function (id, i) {
    const o = byId[id];
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "hero-thumb" + (i === 0 ? " active" : "");
    btn.textContent = o.icon;
    btn.title = "试穿：" + o.name;
    btn.setAttribute("aria-label", "试穿 " + o.name);
    btn.addEventListener("click", function () {
      manualStopped = true;
      clearInterval(heroAutoTimer);
      clearInterval(bubbleTimer);
      setHeroOutfit(i);
    });
    heroThumbs.appendChild(btn);
  });

  heroAutoTimer = setInterval(function () {
    if (manualStopped) return;
    setHeroOutfit(heroIndex + 1);
  }, 3400);

  bubbleTimer = setInterval(function () {
    if (manualStopped) return;
    const o = byId[HERO_IDS[heroIndex]];
    const lines = OUTFIT_LINES[o.id] || ["老板好！鑫鑫前来报到！"];
    showBubble(lines[Math.floor(Math.random() * lines.length)]);
  }, 5200);

  /* ---------- reveal on scroll ---------- */
  let revealObs = null;
  if ("IntersectionObserver" in window) {
    revealObs = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            revealObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: "0px 0px -20px 0px" }
    );
  }

  function revealObserve() {
    const els = document.querySelectorAll(".reveal:not(.in)");
    Array.prototype.forEach.call(els, function (el, i) {
      if (revealObs) {
        el.style.transitionDelay = Math.min(i % 8, 5) * 60 + "ms";
        revealObs.observe(el);
      } else {
        el.classList.add("in");
      }
    });
  }

  // 兜底：无论如何，加载后 900ms 内把已在视口内的内容显示出来，避免出现空白区块
  function revealFallback() {
    const els = document.querySelectorAll(".reveal:not(.in)");
    Array.prototype.forEach.call(els, function (el) {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight + 40) el.classList.add("in");
    });
  }
  revealObserve();
  window.addEventListener("load", function () {
    setTimeout(revealFallback, 300);
  });
  setTimeout(revealFallback, 900);

  /* ---------- outfit grid ---------- */
  const outfitGrid = document.getElementById("outfitGrid");
  const filterRow = document.getElementById("outfitFilters");
  let currentFilter = "all";

  function renderOutfits() {
    if (!outfitGrid) return;
    outfitGrid.innerHTML = "";
    OUTFITS.forEach(function (o) {
      if (currentFilter === "deck" && o.unlock !== "deck") return;
      if (currentFilter === "juggle" && o.unlock !== "juggle") return;
      const card = document.createElement("article");
      card.className = "outfit-card reveal" + (o.unlock === "juggle" ? " challenge" : "");
      const thumb = document.createElement("div");
      thumb.className = "outfit-thumb";
      const img = document.createElement("img");
      img.src = "assets/" + o.file;
      img.alt = o.name + " · " + o.tag;
      img.loading = "lazy";
      thumb.appendChild(img);
      const info = document.createElement("div");
      info.className = "outfit-info";
      const name = document.createElement("div");
      name.className = "outfit-name";
      const ic = document.createElement("span");
      ic.textContent = o.icon;
      name.appendChild(ic);
      name.appendChild(document.createTextNode(o.name));
      const tag = document.createElement("div");
      tag.className = "outfit-tag";
      tag.textContent = o.tag;
      const lock = document.createElement("span");
      lock.className = "outfit-lock";
      lock.textContent = o.unlock === "juggle" ? "举高高 " + o.need + " 连击解锁" : "随机初始 / 升级解锁";
      info.appendChild(name);
      info.appendChild(tag);
      info.appendChild(lock);
      card.appendChild(thumb);
      card.appendChild(info);
      outfitGrid.appendChild(card);
    });
    revealObserve();
  }

  if (filterRow) {
    filterRow.addEventListener("click", function (e) {
      const btn = e.target.closest(".filter");
      if (!btn) return;
      currentFilter = btn.getAttribute("data-filter");
      Array.prototype.forEach.call(filterRow.children, function (b) {
        b.classList.toggle("active", b === btn);
      });
      renderOutfits();
    });
  }
  renderOutfits();

  /* ---------- year ---------- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
