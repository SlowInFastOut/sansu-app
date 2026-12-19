/* =========================================================
   たまごを かえそう！ ひきざん  - アプリ ほんたい
   ========================================================= */
(() => {
  'use strict';

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const rand = n => Math.floor(Math.random() * n);
  const pick = a => a[rand(a.length)];
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = rand(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const { MONSTERS, renderMonster } = window;
  // たまごが かえるまでの 問題数（さくらんぼの コースは 1問が 長いので 5問）
  const SET_SIZE = { hosu: 10, from10: 10, guided: 5, self: 5, oyako: 5 };

  /* ---------------------------------------------------------
     ほぞん（localStorage）
     --------------------------------------------------------- */
  const KEY = 'tamago-hikizan-v1';
  const defaults = () => ({ sound: true, collection: {}, history: [] });
  function load() {
    try {
      const d = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (d && typeof d === 'object') return Object.assign(defaults(), d);
    } catch (e) { /* noop */ }
    return defaults();
  }
  const data = load();
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) { /* noop */ }
  }

  /* ---------------------------------------------------------
     こうかおん（Web Audio API）
     iPad Safari では ユーザーの さいしょの タップで AudioContext を つくる
     --------------------------------------------------------- */
  const Sound = {
    ctx: null, master: null, noiseBuf: null, tagUnlocked: false,
    init() {
      try {
        // iPad / iPhone の Safari は、サイレント（しょうおん）モードだと Web Audio が なりません。
        // 「playback」に すると、しょうおんモードでも こうかおんが なります（iOS 16.4 いこう）。
        if (navigator.audioSession && navigator.audioSession.type !== 'playback') {
          try { navigator.audioSession.type = 'playback'; } catch (e) { /* noop */ }
        }
        // ふるい iOS むけ：むおんの <audio> を 1かい ならして おなじ こうかを えます
        if (!navigator.audioSession && !this.tagUnlocked) this.unlockWithTag();
        if (!this.ctx) {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (!AC) return;
          this.ctx = new AC();
          const comp = this.ctx.createDynamicsCompressor();
          this.master = this.ctx.createGain();
          this.master.gain.value = 0.75;
          this.master.connect(comp);
          comp.connect(this.ctx.destination);
          // むおんの バッファを ならして iOS の ロックを かいじょ
          const b = this.ctx.createBuffer(1, 1, 22050);
          const s = this.ctx.createBufferSource();
          s.buffer = b; s.connect(this.ctx.destination); s.start(0);
          // ノイズ（ヒビの おと よう）
          const len = Math.floor(this.ctx.sampleRate * 0.4);
          this.noiseBuf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
          const d = this.noiseBuf.getChannelData(0);
          for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
        }
        // がめんロックや アプリの きりかえで とまった ときも、つぎの タップで さいかい
        if (this.ctx.state !== 'running') {
          const r = this.ctx.resume();
          if (r && r.catch) r.catch(() => { /* noop */ });
        }
      } catch (e) { /* noop */ }
    },
    unlockWithTag() {
      try {
        const n = 800; // 0.1びょうの むおん（8kHz・8bit・モノラル の WAV）
        const buf = new ArrayBuffer(44 + n);
        const v = new DataView(buf);
        const w = (o, s) => [...s].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0)));
        w(0, 'RIFF'); v.setUint32(4, 36 + n, true); w(8, 'WAVE'); w(12, 'fmt ');
        v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
        v.setUint32(24, 8000, true); v.setUint32(28, 8000, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true);
        w(36, 'data'); v.setUint32(40, n, true);
        for (let i = 0; i < n; i++) v.setUint8(44 + i, 128);
        const a = document.createElement('audio');
        a.setAttribute('playsinline', '');
        a.src = URL.createObjectURL(new Blob([buf], { type: 'audio/wav' }));
        const p = a.play();
        if (p && p.then) p.then(() => { this.tagUnlocked = true; }).catch(() => { /* つぎの タップで もういちど */ });
        else this.tagUnlocked = true;
      } catch (e) { /* noop */ }
    },
    get ok() { return data.sound && !!this.ctx; },
    tone(f, t, dur, { type = 'sine', vol = 0.2, slide = null, attack = 0.008 } = {}) {
      const c = this.ctx;
      const o = c.createOscillator();
      const g = c.createGain();
      o.type = type;
      o.frequency.setValueAtTime(f, t);
      if (slide) o.frequency.exponentialRampToValueAtTime(slide, t + dur);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(vol, t + attack);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g); g.connect(this.master);
      o.start(t); o.stop(t + dur + 0.05);
    },
    noise(t, dur, { vol = 0.3, freq = 2000, q = 1 } = {}) {
      const c = this.ctx;
      const s = c.createBufferSource();
      s.buffer = this.noiseBuf;
      const f = c.createBiquadFilter();
      f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = q;
      const g = c.createGain();
      g.gain.setValueAtTime(vol, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      s.connect(f); f.connect(g); g.connect(this.master);
      s.start(t); s.stop(t + dur + 0.02);
    },
    tap() {
      if (!this.ok) return;
      const t = this.ctx.currentTime;
      this.tone(760, t, 0.08, { vol: 0.12, slide: 1100 });
    },
    correct() {
      if (!this.ok) return;
      const t = this.ctx.currentTime;
      [1046.5, 1318.5, 1568, 2093].forEach((f, i) => {
        this.tone(f, t + i * 0.075, 0.32, { type: 'triangle', vol: 0.22 });
        this.tone(f * 2, t + i * 0.075, 0.18, { type: 'sine', vol: 0.05 });
      });
      [2637, 3136, 3951].forEach((f, i) => this.tone(f, t + 0.34 + i * 0.06, 0.25, { vol: 0.05 }));
    },
    step() {
      if (!this.ok) return;
      const t = this.ctx.currentTime;
      this.tone(1318.5, t, 0.16, { type: 'triangle', vol: 0.18 });
      this.tone(1760, t + 0.08, 0.22, { type: 'triangle', vol: 0.18 });
    },
    land() {
      if (!this.ok) return;
      this.tone(988, this.ctx.currentTime, 0.12, { type: 'triangle', vol: 0.1, slide: 1318 });
    },
    crack() {
      if (!this.ok) return;
      const t = this.ctx.currentTime + 0.12;
      this.noise(t, 0.09, { vol: 0.5, freq: 2600, q: 0.9 });
      this.noise(t + 0.06, 0.06, { vol: 0.35, freq: 3800, q: 1.2 });
      this.tone(180, t, 0.14, { type: 'triangle', vol: 0.18, slide: 90 });
    },
    oops() {
      if (!this.ok) return;
      const t = this.ctx.currentTime;
      this.tone(523, t, 0.2, { vol: 0.15, slide: 466 });
      this.tone(440, t + 0.17, 0.3, { vol: 0.13, slide: 392 });
    },
    rumble() {
      if (!this.ok) return;
      const t = this.ctx.currentTime;
      for (let i = 0; i < 9; i++) {
        const tt = t + i * 0.2;
        this.noise(tt, 0.08, { vol: 0.2 + i * 0.04, freq: 1800 + i * 200, q: 0.8 });
        this.tone(140 + i * 10, tt, 0.12, { type: 'triangle', vol: 0.1 + i * 0.015, slide: 80 });
      }
    },
    hatch() {
      if (!this.ok) return;
      const t = this.ctx.currentTime;
      this.noise(t, 0.25, { vol: 0.6, freq: 1200, q: 0.5 });
      this.tone(220, t, 0.3, { type: 'triangle', vol: 0.3, slide: 880 });
      const mel = [[784, 0.15], [1047, 0.27], [1319, 0.39], [1568, 0.51], [1319, 0.66], [1568, 0.78]];
      mel.forEach(([f, d]) => {
        this.tone(f, t + d, 0.16, { type: 'square', vol: 0.06 });
        this.tone(f, t + d, 0.2, { type: 'triangle', vol: 0.18 });
      });
      const end = t + 0.95;
      this.tone(2093, end, 1.1, { type: 'triangle', vol: 0.2 });
      [523, 659, 784, 1047].forEach(f => this.tone(f, end, 1.2, { type: 'triangle', vol: 0.09 }));
      [3136, 3520, 3951, 4699].forEach((f, i) => this.tone(f, end + 0.1 + i * 0.08, 0.3, { vol: 0.04 }));
    }
  };

  // iOS では「ゆびを はなした とき（touchend / click）」が ユーザー そうさとして みとめられます。
  // ゆびが ふれた しゅんかん（タッチの pointerdown）では おとを はじめられないので つかいません。
  // とまって しまった ときに そなえて、タップの たびに じゅんびを たしかめます。
  function unlockAudio(e) {
    if (e.type === 'pointerdown' && e.pointerType !== 'mouse') return;
    if (Sound.ctx && Sound.ctx.state === 'running' && (Sound.tagUnlocked || navigator.audioSession)) return;
    Sound.init();
  }
  ['touchend', 'click', 'pointerdown', 'keydown'].forEach(ev => document.addEventListener(ev, unlockAudio, true));

  function renderSoundBtn() {
    const on = data.sound;
    $('#sndIcon').innerHTML = on
      ? '<path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>'
      : '<path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor"/><path d="M16 9l6 6M22 9l-6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>';
    $('#sndLabel').textContent = on ? '音 あり' : '音 なし';
    $('#btnSound').classList.toggle('off', !on);
  }

  /* ---------------------------------------------------------
     かみふぶき・ほし エフェクト（canvas）
     --------------------------------------------------------- */
  const FX = {
    cv: null, ctx: null, parts: [], raf: 0, w: 0, h: 0,
    COLORS: ['#ff6fa8', '#ffd23f', '#4aa8ff', '#33cc77', '#a77bff', '#ff8a3d', '#ffffff'],
    init() {
      this.cv = $('#fx');
      this.ctx = this.cv.getContext('2d');
      this.resize();
      window.addEventListener('resize', () => this.resize());
    },
    resize() {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      this.w = window.innerWidth; this.h = window.innerHeight;
      this.cv.width = this.w * dpr; this.cv.height = this.h * dpr;
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    },
    add(p) {
      this.parts.push(Object.assign({
        life: 0, rot: Math.random() * 6, vr: (Math.random() - 0.5) * 0.4,
        size: 7 + Math.random() * 9, color: pick(this.COLORS),
        shape: Math.random() < 0.4 ? 'star' : (Math.random() < 0.6 ? 'rect' : 'circle')
      }, p));
    },
    burst(x, y, n = 36, power = 1) {
      for (let i = 0; i < n; i++) {
        const a = Math.random() * Math.PI * 2;
        const s = (3 + Math.random() * 7) * power;
        this.add({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 3 * power, g: 0.3, drag: 0.975, max: 55 + Math.random() * 40 });
      }
      this.start();
    },
    rain(n = 120) {
      for (let i = 0; i < n; i++) {
        this.add({
          x: Math.random() * this.w, y: -20 - Math.random() * this.h * 0.6,
          vx: (Math.random() - 0.5) * 2, vy: 2 + Math.random() * 3, g: 0.04, drag: 0.995,
          max: 220 + Math.random() * 80, shape: Math.random() < 0.3 ? 'star' : 'rect'
        });
      }
      this.start();
    },
    start() { if (!this.raf) this.raf = requestAnimationFrame(() => this.tick()); },
    star(c, r) {
      c.beginPath();
      for (let i = 0; i < 10; i++) {
        const a = -Math.PI / 2 + i * Math.PI / 5;
        const rr = i % 2 ? r * 0.45 : r;
        c.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
      }
      c.closePath(); c.fill();
    },
    tick() {
      const c = this.ctx;
      c.clearRect(0, 0, this.w, this.h);
      this.parts = this.parts.filter(p => {
        p.life++;
        p.vx *= p.drag; p.vy = p.vy * p.drag + p.g;
        p.x += p.vx; p.y += p.vy; p.rot += p.vr;
        if (p.life > p.max || p.y > this.h + 40) return false;
        const fade = Math.min(1, (p.max - p.life) / 20);
        c.save();
        c.globalAlpha = fade;
        c.translate(p.x, p.y);
        c.rotate(p.rot);
        c.fillStyle = p.color;
        if (p.shape === 'star') this.star(c, p.size * 0.75);
        else if (p.shape === 'circle') { c.beginPath(); c.arc(0, 0, p.size * 0.4, 0, Math.PI * 2); c.fill(); }
        else { c.scale(1, Math.cos(p.life * 0.15 + p.rot)); c.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2); }
        c.restore();
        return true;
      });
      if (this.parts.length) this.raf = requestAnimationFrame(() => this.tick());
      else { this.raf = 0; c.clearRect(0, 0, this.w, this.h); }
    }
  };

  function centerOf(el) {
    const r = el.getBoundingClientRect();
    return [r.left + r.width / 2, r.top + r.height / 2];
  }

  /* ---------------------------------------------------------
     たまご SVG
     --------------------------------------------------------- */
  function shade(hex, amt) {
    const n = parseInt(hex.slice(1), 16);
    return '#' + [n >> 16, (n >> 8) & 255, n & 255]
      .map(v => Math.max(0, Math.min(255, Math.round(amt < 0 ? v * (1 + amt) : v + (255 - v) * amt))).toString(16).padStart(2, '0'))
      .join('');
  }

  const EGG = 'M100 12 C146 12 184 92 184 148 C184 204 146 232 100 232 C54 232 16 204 16 148 C16 92 54 12 100 12Z';
  const ZIG = '0,120 20,132 40,116 60,134 80,116 100,134 120,114 140,134 160,116 180,132 200,120';
  const CRACKS = [
    'M68 58 L78 72 L70 82 L82 94',
    'M132 50 L124 64 L134 74 L126 88',
    'M36 150 L50 146 L46 160 L60 166',
    'M164 150 L150 156 L156 168 L142 178',
    'M100 26 L94 42 L104 50 L96 64',
    'M88 192 L100 198 L92 210 L106 218',
    'M17 122 L20 132 L40 116 L60 134',
    'M60 134 L80 116 L100 134',
    'M100 134 L120 114 L140 134',
    'M140 134 L160 116 L180 132 L184 122'
  ];
  const SPOTS = [[62, 70, 14], [134, 98, 18], [84, 150, 20], [150, 172, 12], [52, 192, 10], [112, 56, 9], [38, 120, 9], [122, 206, 13]];

  function eggSVG(p, [base, spot], nest = true) {
    const art =
      `<path d="${EGG}" fill="url(#${p}g)"/>` +
      `<g clip-path="url(#${p}c)">` +
      SPOTS.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${spot}" opacity=".85"/>`).join('') +
      `<path d="M0 190 Q100 168 200 190 L200 240 L0 240Z" fill="#3a2a55" opacity=".07"/></g>` +
      `<path d="${EGG}" fill="none" stroke="#4a3550" stroke-width="4"/>` +
      `<ellipse cx="64" cy="66" rx="12" ry="24" transform="rotate(25 64 66)" fill="#fff" opacity=".6"/>`;
    const nestBack = nest
      ? `<ellipse cx="100" cy="230" rx="94" ry="24" fill="#a8743f"/><path d="M14 226 Q60 214 100 218 Q140 214 186 226" stroke="#7a4f26" stroke-width="3" fill="none"/>`
      : '';
    const nestFront = nest
      ? `<path d="M6 228 Q100 266 194 228 Q198 250 172 256 Q100 272 28 256 Q2 250 6 228Z" fill="#c8904f" stroke="#7a4f26" stroke-width="3.5" stroke-linejoin="round"/>
         <path d="M24 240 Q60 252 96 248 M104 252 Q140 252 178 238 M40 252 Q80 262 120 260" stroke="#8d5d2f" stroke-width="3" fill="none" stroke-linecap="round"/>
         <path d="M18 232 L6 222 M186 232 L198 220 M60 246 L52 234 M146 246 L156 234" stroke="#c8904f" stroke-width="4" stroke-linecap="round"/>`
      : '';
    const vb = nest ? '0 0 200 266' : '0 4 200 236';
    return `<svg class="egg-svg idle" viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <radialGradient id="${p}g" cx="36%" cy="28%" r="80%"><stop offset="0" stop-color="#ffffff"/><stop offset=".35" stop-color="${base}"/><stop offset="1" stop-color="${shade(base, -0.2)}"/></radialGradient>
        <clipPath id="${p}c"><path d="${EGG}"/></clipPath>
        <clipPath id="${p}t"><polygon points="0,0 200,0 ${ZIG.split(' ').reverse().join(' ')}"/></clipPath>
        <clipPath id="${p}b"><polygon points="${ZIG} 200,266 0,266"/></clipPath>
      </defs>
      ${nestBack}
      <g class="egg-body">
        <g class="egg-whole">${art}</g>
        <g class="egg-top" clip-path="url(#${p}t)">${art}</g>
        <g class="egg-bot" clip-path="url(#${p}b)">${art}</g>
        <g class="cracks">${CRACKS.map((d, i) => `<path class="crack" data-i="${i + 1}" d="${d}"/>`).join('')}</g>
      </g>
      ${nestFront}
    </svg>`;
  }

  function setCracks(root, n) {
    $$('.crack', root).forEach(c => c.classList.toggle('on', +c.dataset.i <= n));
  }

  /* ---------------------------------------------------------
     がめん きりかえ
     --------------------------------------------------------- */
  let current = 'start';
  let timers = [];
  const later = (fn, ms) => { const id = setTimeout(fn, ms); timers.push(id); return id; };
  const clearTimers = () => { timers.forEach(clearTimeout); timers = []; };

  function show(name) {
    clearTimers();
    Fly.stop();
    Hold.done = null;
    current = name;
    $$('.screen').forEach(s => s.classList.toggle('active', s.id === 'screen-' + name));
    $('#btnBack').classList.toggle('hide', name === 'start');
    let title = '';
    if (name === 'quiz' && game) title = COURSE_NAME[game.course];
    $('#topTitle').textContent = title;
    if (name === 'start') renderStart();
    if (name === 'zukan') renderZukan();
  }

  /* ---------------------------------------------------------
     スタート
     --------------------------------------------------------- */
  function renderTitle() {
    const colors = ['#ff6fa8', '#ff8a3d', '#f6b800', '#33cc77', '#22bccd', '#4a90ff', '#8b6bff', '#cc66ff'];
    let i = 0;
    $('#titleH1').innerHTML = [...'たまごを かえそう！'].map(ch =>
      ch === ' ' ? '<span class="sp"></span>' : `<span class="ch" style="--c:${colors[i % colors.length]};--i:${i++}">${ch}</span>`
    ).join('');
  }

  function renderStart() {
    const got = MONSTERS.filter(m => data.collection[m.id]).length;
    $('#zukanCount').textContent = `${got}/${MONSTERS.length}`;
    $$('.course').forEach(b => {
      const c = b.dataset.course;
      let el = b.querySelector('.cgot');
      if (!el) { el = document.createElement('span'); el.className = 'cgot'; b.appendChild(el); }
      const g = courseGot(c), all = courseMonsters(c).length;
      el.textContent = `${g}/${all}`;
      el.classList.toggle('full', g === all);
    });
    const n = data.history.length;
    $('#record').textContent = n ? `かえした たまご ${n}こ` : '';
  }

  /* ---------------------------------------------------------
     もんだい
     --------------------------------------------------------- */
  const PRAISE = ['正かい！', 'すごい！', 'やったね！', 'その 調子！', 'かんぺき！', '天才！', 'ばっちり！'];
  const STEP_PRAISE = ['いいね！', 'そう！', 'その 調子！', 'ばっちり！'];
  const COURSE_NAME = {
    hosu: '合わせて 10',
    from10: '10から 引く',
    guided: 'さくらんぼ 練習',
    self: 'さくらんぼ チャレンジ',
    oyako: '親子で さくらんぼ'
  };
  const SPEED_COURSES = ['hosu', 'from10']; // すばやく こたえる れんしゅう
  const FAST_MS = 7000; // この じかん いないに こたえたら 「はやい！」
  const SLOT_IDS = ['sCl', 'sCr', 'sS1', 'sS2', 'sFin'];
  let game = null;
  const isSpeed = () => SPEED_COURSES.includes(game.course);
  const isGuide = () => game.course === 'guided' || game.course === 'oyako'; // ヒントを 見ながら すすむ コース

  // 10この まる（●=のこる、○=たりない、×=とった）
  const dots = (n, kind) =>
    `<span class="dots">${Array.from({ length: 10 }, (_, i) => `<i class="${i < n ? '' : kind}"></i>`).join('')}</span>`;

  function makeProblems(course) {
    if (SPEED_COURSES.includes(course)) {
      // 1〜9 を ぜんぶ 1かいずつ ＋ 1もん。となりどうしが おなじに ならないように
      let list;
      do {
        list = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]);
        list.push(1 + rand(9));
        list = shuffle(list);
      } while (list.some((b, i) => i && list[i - 1] === b));
      return list.map(b => ({ a: 10, b, ans: 10 - b }));
    }
    // 11〜18 − 1けた で くりさがりの ある もんだい（げんかほう で とく）
    const list = [];
    for (let a = 11; a <= 18; a++) for (let b = 2; b <= 9; b++) if (a - 10 < b) list.push({ a, b });
    return shuffle(list).slice(0, SET_SIZE[course]).map(p => ({ ...p, ones: p.a - 10, ten: 10 - p.b, ans: p.a - p.b }));
  }

  // 1もんを だんかいに わける
  function buildSteps(p, course) {
    if (course === 'hosu') {
      return [{
        slot: 'sCr', val: p.ans, focus: [],
        base: `${p.b}と いくつで 10？ 声に 出して 言ってみよう！`,
        m1: `白い 丸は いくつ？ {dots}`,
        reveal: `${p.b}と ${p.ans}で 10 だよ`,
        dots: dots(p.b, 'e'),
        done: `${p.b}と ${p.ans}で 10！`
      }];
    }
    if (course === 'from10') {
      return [{
        slot: 'sFin', val: p.ans, focus: [],
        base: `10 − ${p.b} は？ 声に 出して 言ってみよう！`,
        m1: `10こ から ${p.b}こ 取ると？ {dots}`,
        reveal: `10 − ${p.b} = ${p.ans} だよ`,
        dots: dots(p.ans, 'x'),
        done: `10 − ${p.b} = ${p.ans}！`
      }];
    }
    // さくらんぼ：「わける → 10から ひく → たす」
    const guided = course === 'guided' || course === 'oyako';
    const steps = [];
    if (!guided) {
      steps.push({
        slot: 'sCl', val: 10, focus: ['#qa'],
        base: `${p.a}を さくらんぼで 分けよう。左は いくつ？`,
        m1: 'まずは 10の まとまりを 作ろう',
        reveal: '左の さくらんぼは 10 だよ'
      });
    }
    steps.push({
      slot: 'sCr', val: p.ones, focus: ['#qa'],
      base: guided ? `${p.a}を 10と いくつに 分けよう` : '右の さくらんぼは いくつ？',
      m1: `10と いくつで ${p.a}に なるかな？`,
      reveal: `${p.a}は 10と ${p.ones} だよ`,
      cue: `${p.a}は 10と いくつかな？`
    });
    steps.push({
      slot: 'sS1', val: p.ten, line: 'line1', focus: ['#l1ten', '#l1b'],
      base: guided ? `10から ${p.b}を 引こう` : '10から 引こう',
      m1: `10は ${p.b}と いくつ かな？`,
      reveal: `10 − ${p.b} = ${p.ten} だよ`,
      cue: `10から ${p.b}を 取ると、いくつ のこる？`
    });
    steps.push({
      slot: 'sS2', val: p.ans, line: 'line2', focus: ['#l2a', '#l2b'],
      base: guided ? `${p.ten}と のこりの ${p.ones}を 足そう` : 'のこりを 足そう',
      m1: `${p.ten} + ${p.ones} は？ 指で 数えても いいよ`,
      reveal: `${p.ten} + ${p.ones} = ${p.ans} だよ`,
      cue: `${p.ten}と ${p.ones}を 合わせると いくつ？`
    });
    return steps;
  }

  const COURSES = ['hosu', 'from10', 'guided', 'self', 'oyako'];
  const courseMonsters = c => MONSTERS.filter(m => m.course === c);
  const courseGot = c => courseMonsters(c).filter(m => data.collection[m.id]).length;
  const monById = id => MONSTERS.find(m => m.id === id);

  // そのコースの なかまから、まだ 会っていない 子を ゆうせんして えらぶ
  function pickMonster(course) {
    const list = courseMonsters(course);
    const notYet = list.filter(m => !data.collection[m.id]);
    return pick(notYet.length ? notYet : list);
  }

  function startGame(course) {
    game = {
      course,
      probs: makeProblems(course),
      idx: 0,
      miss: 0,
      fast: 0,
      missList: [],
      input: '',
      locked: false,
      mon: pickMonster(course),
      t0: Date.now()
    };
    $('#quizEgg').innerHTML = eggSVG('qe', game.mon.egg);
    const size = SET_SIZE[course];
    $('#qAll').textContent = size;
    $('#gTicks').innerHTML = '<i></i>'.repeat(size);
    $('#gTicks').style.gridTemplateColumns = `repeat(${size}, 1fr)`;
    updateGauge();
    show('quiz');
    showProblem();
  }

  const curStep = () => game.steps[game.step];
  const curSlot = () => $('#' + curStep().slot);

  /* ---------------------------------------------------------
     数字が もとの 場所から 式へ とんでいく アニメーション
     --------------------------------------------------------- */
  const Fly = {
    DUR: 700,      // 1つの 数字が とぶ 時間
    GAP: 780,      // つぎの 数字が とび出すまで
    KEEP: 1600,    // 点線を のこす 時間
    raf: 0, timers: [], layer: null, waiting: [],
    reduced: window.matchMedia('(prefers-reduced-motion: reduce)'),

    // list: [{ from, to, sx, bow }]  sx=出発する 横の 位置（0〜1）、bow=よこへの ふくらみ
    play(list, { delay = 0, hideNow = false } = {}) {
      this.stop();
      if (!list.length) return;
      this.layer = document.createElement('div');
      this.layer.className = 'fly-layer';
      document.body.appendChild(this.layer);
      if (hideNow) list.forEach(f => this.hide($(f.to)));
      list.forEach((f, i) => this.wait(() => this.launch(f), delay + i * this.GAP));
      const end = delay + (list.length - 1) * this.GAP + this.DUR + this.KEEP;
      this.wait(() => this.layer.classList.add('out'), end);
      this.wait(() => this.stop(), end + 450);
    },
    wait(fn, ms) { this.timers.push(setTimeout(fn, ms)); },
    hide(el) { el.classList.add('fly-wait'); this.waiting.push(el); },

    launch(f) {
      const src = $(f.from), dst = $(f.to), layer = this.layer;
      // 「視差効果を減らす」の 設定でも、数字の 動きは 学習に 必要なので 動かす（ふくらむ 動きだけ やめる）
      const bulge = this.reduced.matches ? 0 : 0.25;
      const cs = getComputedStyle(dst);
      const size = parseFloat(cs.fontSize);
      const grow = parseFloat(getComputedStyle(src).fontSize) / size;
      const color = cs.color;
      const num = document.createElement('span');
      num.className = 'fly-num';
      num.textContent = dst.textContent;
      num.style.cssText = `color:${color};font-size:${size}px`;
      this.hide(dst);
      layer.appendChild(num);
      restartClass(src, 'fly-from');

      const DOTS = 11;
      let shown = 0;
      const t0 = performance.now();
      const frame = now => {
        if (this.layer !== layer) return;
        const t = Math.min(1, Math.max(0, (now - t0) / this.DUR));
        const k = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
        const r = src.getBoundingClientRect();
        const x0 = r.left + r.width * (f.sx === undefined ? 0.5 : f.sx), y0 = r.top + r.height / 2;
        const [x1, y1] = centerOf(dst);
        const cx = (x0 + x1) / 2 + (f.bow || 0) * Math.hypot(x1 - x0, y1 - y0), cy = (y0 + y1) / 2;
        const at = u => [
          (1 - u) * (1 - u) * x0 + 2 * u * (1 - u) * cx + u * u * x1,
          (1 - u) * (1 - u) * y0 + 2 * u * (1 - u) * cy + u * u * y1
        ];
        while (shown < DOTS && (shown + 1) / (DOTS + 1) <= k) {
          const [dx, dy] = at(++shown / (DOTS + 1));
          const d = document.createElement('i');
          d.style.cssText = `left:${dx}px;top:${dy}px;background:${color}`;
          layer.appendChild(d);
        }
        const [x, y] = at(k);
        // 点線と 同じ left / top で 動かす（iPad で 数字だけ 出ない ことが あったため）
        num.style.left = `${x}px`;
        num.style.top = `${y}px`;
        num.style.transform = `translate(-50%,-50%) scale(${(grow + (1 - grow) * k) * (1 + bulge * Math.sin(Math.PI * k))})`;
        if (t < 1) { requestAnimationFrame(frame); return; }
        num.remove();
        dst.classList.remove('fly-wait');
        restartClass(dst, 'fly-land');
        Sound.land();
      };
      requestAnimationFrame(frame);
    },

    // とちゅうで 止めても、数字は かならず 見える ように もどす
    stop() {
      this.timers.forEach(clearTimeout);
      this.timers = [];
      if (this.layer) this.layer.remove();
      this.layer = null;
      this.waiting.forEach(el => el.classList.remove('fly-wait'));
      this.waiting = [];
      $$('.fly-from, .fly-land').forEach(el => el.classList.remove('fly-from', 'fly-land'));
    }
  };
  // iPad の Safari は 遊んでいる 間にも resize を 出すので、止めずに 古い 点線だけ 消す（数字は 毎回 位置を はかり直す）
  window.addEventListener('resize', () => $$('.fly-layer i').forEach(d => d.remove()));

  // いまの 手順で つかう 数字が どこから 来たか
  const FLIGHTS = {
    sCr: [{ from: '#qa', to: '#sCl', sx: 0.3, bow: -0.2 }],
    sS1: [{ from: '#sCl', to: '#l1ten', bow: -0.25 }, { from: '#qb', to: '#l1b', bow: 0.2 }],
    sS2: [{ from: '#sS1', to: '#l2a', bow: 0.1 }, { from: '#sCr', to: '#l2b', bow: 0.3 }]
  };
  const isCherry = () => isGuide() || game.course === 'self';
  const flights = () => (isCherry() && FLIGHTS[curStep().slot]) || [];

  // 「練習」は いつでも、「チャレンジ」は まちがえた あとだけ 見られる
  function updateReplay() {
    const on = !game.locked && flights().length > 0 && (isGuide() || game.stepMiss > 0);
    $('#btnReplay').classList.toggle('show', on);
  }
  function replayFly() {
    if (!game || game.locked || current !== 'quiz' || !flights().length) return;
    Fly.play(flights());
  }

  function showProblem() {
    const p = game.probs[game.idx];
    Fly.stop();
    $('#qa').textContent = p.a;
    $('#qb').textContent = p.b;
    $('#l1b').textContent = p.b;
    $('#l2a').textContent = p.ten;
    $('#l2b').textContent = p.ones;
    $('#qNo').textContent = game.idx + 1;
    SLOT_IDS.forEach(id => {
      const el = $('#' + id);
      el.classList.remove('active', 'done', 'given', 'empty', 'shake');
      el.textContent = '';
    });
    $$('.line').forEach(l => l.classList.remove('show'));
    // 教科書の ように、10に ななめ線・10の 下に 答え・2つの 数字を 丸で かこむ
    $('#sCl').parentNode.classList.remove('struck');
    $('#cUnder').classList.remove('show');
    $('#cPair').classList.remove('show');
    $('#prob').className = `prob panel mode-${game.course}`;
    if (isGuide() || game.course === 'hosu') {
      const cl = $('#sCl');
      cl.textContent = game.course === 'hosu' ? p.b : '10';
      cl.classList.add('done', 'given');
    }
    game.steps = buildSteps(p, game.course);
    game.step = 0;
    activateStep();
  }

  /* 親子コース：1手ずつ 交代。3手なので、次の 問題では 役が 入れかわる */
  const TURN_NAME = { child: '子ども', parent: 'おうちの 人' };
  const turnOf = (idx, step) => ((idx + step) % 2 === 0 ? 'child' : 'parent');
  function updateTurn() {
    const scr = $('#screen-quiz');
    if (game.course !== 'oyako') { delete scr.dataset.turn; return; }
    const who = turnOf(game.idx, game.step);
    scr.dataset.turn = who;
    $('#turn').textContent = `${TURN_NAME[who]}の 番`;
    restartClass($('#turn'), 'bump');
    if (game.idx === 0 && game.step === 0) showMsg('子どもから スタート！', 'good');
  }
  // おうちの 人への 声かけの れい
  function cueHTML(s, lv) {
    if (game.course !== 'oyako') return '';
    const who = turnOf(game.idx, game.step);
    if (who === 'parent') return lv ? '' : `<span class="cue"><i>声かけ</i>「${s.cue}」</span>`;
    return lv ? '<span class="cue"><i>おうちの 人へ</i>答えは 言わずに、いっしょに 数えて みよう</span>' : '';
  }

  function activateStep() {
    const s = curStep();
    updateTurn();
    game.input = '';
    game.stepMiss = 0;
    game.locked = false;
    if (s.line) $('#' + s.line).classList.add('show');
    if (s.slot === 'sS2') $('#cPair').classList.add('show');
    curSlot().classList.add('active');
    updateAnswer();
    updateHint();
    updateReplay();
    // はじめの 1問は 画面が 出てくるのを まってから
    if (isGuide()) Fly.play(flights(), { delay: s.line ? 150 : 550, hideNow: true });
    game.stepT0 = performance.now();
  }

  function updateAnswer() {
    const el = curSlot();
    el.textContent = game.input || '?';
    el.classList.toggle('empty', !game.input);
  }

  // ヒントの ふきだしと ちゅうもく ひょうじ
  function updateHint() {
    const s = curStep();
    const lv = game.stepMiss;
    const text = lv >= 3 ? s.reveal : lv >= 1 ? s.m1 : s.base;
    const el = $('#hint');
    el.innerHTML = text.replace(/(\d+)/g, '<b>$1</b>').replace('{dots}', '<br>' + (s.dots || '')) + cueHTML(s, lv);
    el.classList.toggle('reveal', lv >= 3);
    restartClass(el, 'bump');
    $$('#prob .focus').forEach(f => f.classList.remove('focus'));
    if (isGuide() || lv >= 1) s.focus.forEach(sel => $(sel).classList.add('focus'));
  }

  function updateGauge() {
    const n = game.idx;
    const size = SET_SIZE[game.course];
    $('#gFill').style.width = (n / size * 100) + '%';
    $('#gNum').textContent = `${n}/${size}`;
  }

  function showMsg(text, type) {
    const el = $('#msg');
    el.className = 'msg';
    void el.offsetWidth; // アニメーションを さいせい
    el.textContent = text;
    el.className = `msg show ${type}`;
  }

  function restartClass(el, cls) {
    el.classList.remove(cls);
    void el.getBoundingClientRect();
    el.classList.add(cls);
  }

  function pressKey(d) {
    if (!game || game.locked || current !== 'quiz') return;
    if (game.input.length >= 2) return;
    game.input = game.input === '0' ? d : game.input + d;
    curSlot().classList.remove('shake');
    updateAnswer();
  }

  function delKey() {
    if (!game || game.locked) return;
    game.input = game.input.slice(0, -1);
    updateAnswer();
  }

  function submit() {
    if (!game || game.locked || current !== 'quiz') return;
    if (!game.input) { restartClass(curSlot(), 'shake'); Sound.tap(); return; }
    if (+game.input === curStep().val) onStepCorrect(); else onWrong();
  }

  function onStepCorrect() {
    const s = curStep();
    const el = curSlot();
    Fly.stop();
    $('#btnReplay').classList.remove('show');
    el.classList.remove('active', 'empty', 'shake');
    el.textContent = s.val;
    el.classList.add('done');
    $$('#prob .focus').forEach(f => f.classList.remove('focus'));
    if (s.slot === 'sS1') {
      $('#sCl').parentNode.classList.add('struck');
      $('#cUnder').textContent = s.val;
      $('#cUnder').classList.add('show');
    }
    game.step++;
    if (game.step >= game.steps.length) {
      // すばやく いえたか（まちがえずに 3びょう いない）
      const fast = isSpeed() && game.stepMiss === 0 && performance.now() - game.stepT0 <= FAST_MS;
      if (fast) game.fast++;
      onQuestionDone(s, el, fast);
      return;
    }

    game.locked = true;
    Sound.step();
    showMsg(game.course === 'oyako' ? `次は ${TURN_NAME[turnOf(game.idx, game.step)]}！` : pick(STEP_PRAISE), 'good');
    const [x, y] = centerOf(el);
    FX.burst(x, y, 14, 0.6);
    // 正かいした あとに、分けた 数字を さくらんぼへ とばす
    const split = isGuide() && s.slot === 'sCr';
    if (split) Fly.play([{ from: '#qa', to: '#sCr', sx: 0.75, bow: 0.2 }], { hideNow: true });
    later(activateStep, split ? 1100 : 550);
  }

  function onQuestionDone(s, lastEl, fast) {
    game.locked = true;
    game.idx++;
    const p = game.probs[game.idx - 1];
    let fin = lastEl;
    if (game.course !== 'hosu') {
      fin = $('#sFin');
      fin.textContent = p.ans;
      fin.classList.add('done');
    }
    const doneText = s.done || `${p.a} − ${p.b} = ${p.ans} できたね！`;
    $('#hint').innerHTML = doneText.replace(/(\d+)/g, '<b>$1</b>');
    $('#hint').classList.remove('reveal');
    showMsg(fast ? '速い！' : pick(PRAISE), 'good');
    Sound.correct();
    Sound.crack();

    const egg = $('#quizEgg .egg-svg');
    restartClass(egg, 'wiggle');
    setCracks(egg, game.idx / SET_SIZE[game.course] * CRACKS.length);
    updateGauge();
    restartClass($('.gauge'), 'bump');

    const [ax, ay] = centerOf(fin);
    FX.burst(ax, ay, 30, 0.9);
    const [ex, ey] = centerOf($('#quizEgg'));
    later(() => FX.burst(ex, ey, 26, 0.8), 150);

    later(() => {
      if (game.idx >= SET_SIZE[game.course]) startHatch();
      else showProblem();
    }, isSpeed() ? 1100 : 1800);
  }

  function onWrong() {
    const p = game.probs[game.idx];
    game.miss++;
    game.stepMiss++;
    game.missList.push(`${p.a}-${p.b} ${curStep().slot}:${game.input}`);
    showMsg('おしい！ もう一度！', 'oops');
    Sound.oops();
    restartClass(curSlot(), 'shake');
    // すぐに にゅうりょく しなおせるように けす
    game.input = '';
    updateAnswer();
    updateHint();
    updateReplay();
    if (game.course === 'self') Fly.play(flights(), { delay: 500 });
  }

  /* ---------------------------------------------------------
     たまごが かえる
     --------------------------------------------------------- */
  function startHatch() {
    const m = game.mon;
    const isNew = !data.collection[m.id];
    data.collection[m.id] = (data.collection[m.id] || 0) + 1;
    data.history.push({
      date: new Date().toISOString(),
      course: game.course,
      miss: game.miss,
      missList: game.missList,
      fast: isSpeed() ? game.fast : undefined,
      sec: Math.round((Date.now() - game.t0) / 1000),
      monster: m.id
    });
    if (data.history.length > 300) data.history.splice(0, data.history.length - 300);
    save();

    const scr = $('#screen-hatch');
    scr.classList.remove('opened', 'done', 'holding', 'held');
    $('#hatchEgg').innerHTML = eggSVG('he', m.egg);
    const egg = $('#hatchEgg .egg-svg');
    egg.classList.remove('idle');
    setCracks(egg, CRACKS.length);
    $('#hatchMon').innerHTML = renderMonster(m);
    $('#hatchText').textContent = 'あれれ？ たまごが…！';
    $('#hatchName').textContent = m.name;
    $('#hatchResult').style.setProperty('--mc', m.color);
    $('#hatchDesc').textContent = m.desc;
    let stat = game.miss === 0
      ? '全部 1回で 正かい！ すごい！'
      : `${SET_SIZE[game.course]}問 クリア！ よく がんばったね！`;
    if (isSpeed()) stat += `\n速く 言えた 数 ${game.fast}/${SET_SIZE[game.course]}`;
    const cg = courseGot(game.course), ca = courseMonsters(game.course).length;
    stat += cg === ca && isNew
      ? `\n「${COURSE_NAME[game.course]}」の なかま コンプリート！`
      : `\n「${COURSE_NAME[game.course]}」の なかま ${cg}/${ca}`;
    $('#hatchStat').textContent = stat;
    $('#newBadge').classList.toggle('show', isNew);

    show('hatch');
    Hold.start(game.course === 'oyako', () => openEgg(egg));
  }

  function openEgg(egg) {
    const scr = $('#screen-hatch');
    egg.classList.add('shake-hard');
    Sound.rumble();

    later(() => {
      scr.classList.remove('holding', 'held');
      $('#flash').classList.remove('go'); void $('#flash').offsetWidth; $('#flash').classList.add('go');
      egg.classList.remove('shake-hard');
      egg.classList.add('open');
      scr.classList.add('opened');
      Sound.hatch();
      $('#hatchText').textContent = game.course === 'oyako' ? '2人の 力で 生まれたよ！' : 'やったー！ 生まれたよ！';
      const [x, y] = centerOf($('.hatch-stage'));
      FX.burst(x, y, 90, 1.5);
      FX.rain(140);
    }, 1950);

    later(() => {
      scr.classList.add('done');
      const [x, y] = centerOf($('.hatch-stage'));
      FX.burst(x - 120, y - 60, 30, 1);
      FX.burst(x + 120, y - 60, 30, 1);
    }, 3000);
  }

  /* ---------------------------------------------------------
     手の マークを おさえて たまごを かえす（親子コースは 2人で 同時に）
     --------------------------------------------------------- */
  const Hold = {
    NEED: 1300, // おさえつづける 時間
    pair: false, done: null, timer: 0, on: { child: new Set(), parent: new Set() },
    start(pair, done) {
      this.pair = pair;
      this.done = done;
      $('#screen-hatch').classList.toggle('solo', !pair);
      $('#holdC span').textContent = pair ? '子ども' : 'おさえてね';
      this.on.child.clear(); this.on.parent.clear();
      $('#screen-hatch').classList.add('holding');
      $('#holdSkip').classList.remove('show');
      this.update();
      later(() => $('#holdSkip').classList.add('show'), 9000); // うまく おせない ときの ために
    },
    active() { return current === 'hatch' && !!this.done; },
    down(who, e) {
      if (!this.active()) return;
      e.preventDefault();
      // マウスは 1つしか おせないので、クリックで おしたままに できる
      if (e.pointerType === 'mouse') {
        if (!this.on[who].delete('mouse')) this.on[who].add('mouse');
      } else this.on[who].add(e.pointerId);
      Sound.tap();
      this.update();
    },
    up(e) {
      if (!this.active() || e.pointerType === 'mouse') return;
      const hit = [this.on.child.delete(e.pointerId), this.on.parent.delete(e.pointerId)];
      if (hit.some(Boolean)) this.update();
    },
    update() {
      const c = this.on.child.size > 0, p = this.on.parent.size > 0;
      $('#holdC').classList.toggle('on', c);
      $('#holdP').classList.toggle('on', p);
      clearTimeout(this.timer);
      const ready = c && (p || !this.pair);
      $('.hatch-stage').classList.toggle('charging', ready);
      $('#hatchText').textContent = ready ? 'そのまま… そのまま…！'
        : !this.pair ? '手の マークを おさえてね！'
        : c ? 'おうちの 人も おさえてね！'
        : p ? '子どもも おさえてね！'
        : '2人で 手を おさえてね！';
      if (ready) this.timer = later(() => this.finish(), this.NEED);
    },
    finish() {
      if (!this.active()) return;
      const done = this.done;
      this.done = null;
      clearTimeout(this.timer);
      $('.hatch-stage').classList.remove('charging');
      $('#screen-hatch').classList.add('held');
      $('#hatchText').textContent = 'あれれ？ たまごが…！';
      done();
    }
  };
  [['#holdC', 'child'], ['#holdP', 'parent']].forEach(([sel, who]) =>
    $(sel).addEventListener('pointerdown', e => Hold.down(who, e)));
  ['pointerup', 'pointercancel'].forEach(ev => window.addEventListener(ev, e => Hold.up(e)));

  /* ---------------------------------------------------------
     ずかん
     --------------------------------------------------------- */
  const TAB_NAME = { hosu: '合わせて 10', from10: '10から 引く', guided: '練習', self: 'チャレンジ', oyako: '親子' };
  let zukanTab = 'hosu';
  function renderZukan() {
    const got = MONSTERS.filter(m => data.collection[m.id]).length;
    $('#zukanGot').textContent = got;
    $('#zukanAll').textContent = MONSTERS.length;
    $('#zukanTabs').innerHTML = COURSES.map((c, k) =>
      `<button class="ztab pop t-${c} ${c === zukanTab ? 'on' : ''}" data-act="ztab" data-course="${c}">
        <span class="zt-no">${k + 1}</span>${TAB_NAME[c]} <span class="zt-got">${courseGot(c)}/${courseMonsters(c).length}</span>
      </button>`).join('');
    $('#zukanGrid').innerHTML = MONSTERS.map((m, i) => {
      if (m.course !== zukanTab) return '';
      const n = data.collection[m.id] || 0;
      return `<button class="zcard pop ${n ? 'got' : 'unknown'}" data-act="zcard" data-i="${i}">
        <span class="zno">${i + 1}</span>
        ${n ? `<span class="zcount">×${n}</span>` : ''}
        <div class="zimg">${renderMonster(m)}</div>
        <div class="zname">${n ? m.name : '？？？'}</div>
      </button>`;
    }).join('');
  }

  function openZukanCard(i) {
    const m = MONSTERS[i];
    const n = data.collection[m.id] || 0;
    if (n) {
      openModal(`
        <div class="big-mon">${renderMonster(m)}</div>
        <h3 style="color:${m.color}">${m.name}</h3>
        <p>${m.desc}</p>
        <p><b>生まれた 数：${n}回</b></p>
        <div class="mbtns"><button class="btn pop b-purple" data-act="close">とじる</button></div>`);
    } else {
      openModal(`
        <div class="big-mon unknown">${renderMonster(m)}</div>
        <h3>？？？</h3>
        <p>まだ 見つけて いないよ。<br>たまごを かえして 見つけよう！</p>
        <div class="mbtns"><button class="btn pop b-purple" data-act="close">とじる</button></div>`);
    }
  }

  /* ---------------------------------------------------------
     モーダル
     --------------------------------------------------------- */
  function openModal(html) {
    $('#modalCard').innerHTML = html;
    $('#modal').classList.add('show');
  }
  function closeModal() { $('#modal').classList.remove('show'); }

  function confirmQuit() {
    openModal(`
      <h3>やめて もどる？</h3>
      <p>今の たまごは<br>まだ かえって いないよ。</p>
      <div class="mbtns">
        <button class="btn pop b-green" data-act="close">つづける</button>
        <button class="btn pop b-white" data-act="quit">もどる</button>
      </div>`);
  }

  /* ---------------------------------------------------------
     そうさ
     --------------------------------------------------------- */
  const actions = {
    course: b => startGame(b.dataset.course),
    zukan: () => { if (game && game.course) zukanTab = game.course; show('zukan'); },
    top: () => show('start'),
    again: () => startGame(game ? game.course : 'guided'),
    back: () => {
      if (current === 'quiz' && game && game.idx > 0) confirmQuit();
      else show('start');
    },
    sound: () => { data.sound = !data.sound; save(); renderSoundBtn(); },
    key: b => pressKey(b.dataset.k),
    del: () => delKey(),
    ok: () => submit(),
    replay: () => replayFly(),
    holdskip: () => Hold.finish(),
    zcard: b => openZukanCard(+b.dataset.i),
    ztab: b => { zukanTab = b.dataset.course; renderZukan(); },
    close: () => closeModal(),
    quit: () => { closeModal(); show('start'); }
  };

  document.addEventListener('click', e => {
    const b = e.target.closest('[data-act]');
    if (!b) {
      if (e.target === $('#modal')) closeModal();
      return;
    }
    const act = b.dataset.act;
    if (act !== 'ok' && act !== 'sound') Sound.tap();
    if (actions[act]) actions[act](b);
    if (act === 'sound') Sound.tap();
  });

  // パソコンで ためす とき よう
  document.addEventListener('keydown', e => {
    if (current !== 'quiz' || $('#modal').classList.contains('show')) return;
    let btn = null;
    if (/^[0-9]$/.test(e.key)) btn = $(`.key[data-k="${e.key}"]`);
    else if (e.key === 'Backspace') btn = $('.key.del');
    else if (e.key === 'Enter') btn = $('.key.ok');
    if (btn) {
      e.preventDefault();
      btn.classList.add('pressed');
      setTimeout(() => btn.classList.remove('pressed'), 100);
      btn.click();
    }
  });

  // ズーム・スクロールの ぼうし
  ['gesturestart', 'gesturechange', 'gestureend'].forEach(ev =>
    document.addEventListener(ev, e => e.preventDefault(), { passive: false }));
  document.addEventListener('dblclick', e => e.preventDefault(), { passive: false });
  document.addEventListener('touchmove', e => e.preventDefault(), { passive: false });
  document.addEventListener('touchstart', () => {}, { passive: true }); // iOS で :active を ゆうこうに

  /* ---------------------------------------------------------
     新しい 版が 公開されていたら、スタート画面に いる ときだけ 読みこみ直す
     --------------------------------------------------------- */
  const verIn = text => +(/app\.js\?v=(\d+)/.exec(text) || [])[1] || 0;
  const VERSION = verIn(($('script[src*="app.js"]') || {}).src || '');
  async function checkUpdate() {
    if (!VERSION || current !== 'start' || document.visibilityState !== 'visible') return;
    try {
      const res = await fetch(`./?check=${Date.now()}`, { cache: 'no-store' });
      const latest = res.ok ? verIn(await res.text()) : 0;
      if (latest <= VERSION || current !== 'start') return;
      if (sessionStorage.getItem('tried') === String(latest)) return; // 何度も くり返さない
      sessionStorage.setItem('tried', latest);
      location.replace(`./?v=${latest}`);
    } catch (e) { /* 電波が ない ときは そのまま 遊べる */ }
  }
  document.addEventListener('visibilitychange', checkUpdate);

  /* ---------------------------------------------------------
     はじまり
     --------------------------------------------------------- */
  function init() {
    FX.init();
    renderTitle();
    renderSoundBtn();
    $('#ceggA').innerHTML = eggSVG('ce3', monById('mofuran').egg, false);
    $('#ceggB').innerHTML = eggSVG('ce4', monById('stegon').egg, false);
    $('#ceggEasy').innerHTML = eggSVG('ce1', monById('trikeran').egg, false);
    $('#ceggOya').innerHTML = eggSVG('ce5', monById('mamoridora').egg, false);
    $('#ceggHard').innerHTML = eggSVG('ce2', monById('gaorex').egg, false);
    $$('.cegg .egg-svg').forEach(s => s.classList.remove('idle'));
    $('#decoL').innerHTML = renderMonster(monById('gaorex'));
    $('#decoR').innerHTML = renderMonster(monById('poyorin'));
    show('start');
    $('#ver').textContent = VERSION ? `v${VERSION}` : '';
    checkUpdate();
  }
  init();
})();
