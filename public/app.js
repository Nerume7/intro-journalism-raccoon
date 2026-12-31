/* ============================================================================
   Introduction to Journalism (COM112) — Cartoon Raccoon Interactive Engine
   Slate Indigo Editorial Theme · Zero-Flicker 4-Slot Architecture · Mobile Polish
   - Bold-Outlined Cartoon Raccoon SVG Mascot (Body Emerging Inside Circle Badge)
   - Winding Stepping-Stones Path + 5 Harmonious Unit Banners (11 Lessons, 120 Qs)
   - Instant-Click Grading (Zero Confirm Button) + Zero Hearts + Live Combo
   - Study Hub: Exam Radar · 5 Study Units · Essay Bank (Lec 7 Priority) · Compare Lab
   - Official 50-Mark Final Exam (20 T/F + 20 MCQ + Choose 2 of 3 Essays × 5 = 10m)
   ============================================================================ */
(() => {
  'use strict';
  const DATA = window.COURSE_DATA;
  const STORAGE_KEY = 'journalism_raccoon_v1';

  const UNIT_COLORS = ['rac', 'steel', 'amber', 'teal', 'plum'];
  const ALL_LESSONS = DATA.units.flatMap((u, ui) => {
    const uColor = UNIT_COLORS[ui % UNIT_COLORS.length];
    return u.lessons.map(l => ({
      ...l,
      unitId: u.id,
      unitColor: uColor,
      unitTitle: u.title,
      unitLecture: u.lecture
    }));
  });

  const QUESTION_MAP = {};
  DATA.units.forEach((u, ui) => {
    const uColor = UNIT_COLORS[ui % UNIT_COLORS.length];
    u.lessons.forEach(l => {
      [...(l.questions || []), ...(l.drills || [])].forEach(q => {
        QUESTION_MAP[q.id] = { ...q, lessonId: l.id, unitId: u.id, unitColor: uColor, unitLecture: u.lecture, unitTitle: u.title };
      });
    });
  });

  // ---- Crisp Inline SVG Icon Dictionary (Zero Emojis!) ----
  const IC = {
    path: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="19" r="3"/><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/><circle cx="18" cy="5" r="3"/></svg>',
    book: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
    trophy: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>',
    flame: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2c.7 3.2-1.8 5.2-3 7-1 1.6-1.4 3.4-.7 5.2.9 2.3 3.2 3.8 5.7 3.3 2.7-.5 4.5-3.1 4-6-.4-2.2-1.9-3.9-2.2-6.1C18.8 7 21 10.2 21 14a9 9 0 1 1-18 0c0-4.4 3.4-8.8 9-12z"/></svg>',
    bolt: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M13 2 3 14h7l-1 8 10-12h-7l1-8z"/></svg>',
    check: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    x: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
    star: '<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>',
    pen: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',
    spark: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"/></svg>',
    bulb: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/></svg>',
    sun: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>',
    moon: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>',
    vol: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>',
    mute: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>',
    gear: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l-.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/></svg>',
    refresh: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>',
    eye: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',
    back: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>',
    trash: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>'
  };

  // ---- Classic Cartoon Raccoon Mascot (Exact Fox/Owl-Series Twin Grammar!) ----
  let _racClipUid = 0;
  function raccoonSVG(mood = 'idle', size = 56, animate = false) {
    const cid = ++_racClipUid;
    const isHappy = mood === 'happy';
    const isOops  = mood === 'oops';
    const isWin   = mood === 'win';
    const animCls = animate && (isHappy || isWin) ? 'anim-hop' : '';

    const leftEar  = isOops ? 'rotate(-9 34 36)' : (isHappy || isWin ? 'rotate(-5 34 36)' : 'rotate(0 34 36)');
    const rightEar = isOops ? 'rotate(9 66 36)'  : (isHappy || isWin ? 'rotate(5 66 36)'  : 'rotate(0 66 36)');

    const eyes = (isHappy || isWin)
      ? `<circle cx="37.5" cy="50.5" r="5.6" fill="#ffffff"/>
         <circle cx="62.5" cy="50.5" r="5.6" fill="#ffffff"/>
         <path d="M33.5 51.5 Q37.5 46.5 41.5 51.5" stroke="#141820" stroke-width="2.8" fill="none" stroke-linecap="round"/>
         <path d="M58.5 51.5 Q62.5 46.5 66.5 51.5" stroke="#141820" stroke-width="2.8" fill="none" stroke-linecap="round"/>`
      : isOops
      ? `<circle cx="37.5" cy="50.5" r="5.6" fill="#ffffff"/>
         <circle cx="62.5" cy="50.5" r="5.6" fill="#ffffff"/>
         <circle cx="38" cy="51" r="4" fill="#141820"/><circle cx="62" cy="51" r="4" fill="#141820"/>
         <circle cx="39.4" cy="49.4" r="1.5" fill="#ffffff"/><circle cx="63.4" cy="49.4" r="1.5" fill="#ffffff"/>
         <path d="M32 43.5 L43 45.8 M68 43.5 L57 45.8" stroke="#f5f7fb" stroke-width="2.2" stroke-linecap="round"/>`
      : `<circle cx="37.5" cy="50.5" r="5.6" fill="#ffffff"/>
         <circle cx="62.5" cy="50.5" r="5.6" fill="#ffffff"/>
         <circle cx="38" cy="50.5" r="4.1" fill="#141820"/><circle cx="62" cy="50.5" r="4.1" fill="#141820"/>
         <circle cx="39.5" cy="48.9" r="1.6" fill="#ffffff"/><circle cx="63.5" cy="48.9" r="1.6" fill="#ffffff"/>`;

    const mouth = isOops
      ? `<path d="M45.5 68.5 Q50 65.8 54.5 68.5" stroke="#181c24" stroke-width="2.3" fill="none" stroke-linecap="round"/>`
      : `<path d="M44.5 66.2 Q50 70.6 55.5 66.2" stroke="#181c24" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;

    const crown = isWin
      ? `<path d="M40 27 L43 15 L50 22 L57 15 L60 27 Z" fill="#ffc800" stroke="#92400e" stroke-width="2" stroke-linejoin="round"/>
         <circle cx="50" cy="23" r="2" fill="#647cd6"/>`
      : '';

    const ring = isHappy || isWin ? '#10b981' : (isOops ? '#f59e0b' : '#647cd6');

    return `<svg class="${animCls}" width="${size}" height="${size}" viewBox="0 0 100 100" aria-hidden="true" style="flex-shrink:0;overflow:visible">
      <defs>
        <clipPath id="racBodyClip_${cid}">
          <circle cx="50" cy="58" r="37"/>
        </clipPath>
      </defs>
      <circle cx="50" cy="58" r="37" fill="${ring}" fill-opacity="0.16"/>
      <g clip-path="url(#racBodyClip_${cid})">
        <path d="M22 97 C25 77, 38 72, 50 72 C62 72, 75 77, 78 97 Z" fill="#626f84" stroke="#181c24" stroke-width="3" stroke-linejoin="round"/>
        <path d="M36 74 C38 89, 44 95, 50 95 C56 95, 62 89, 64 74 Z" fill="#eef2f8" stroke="#181c24" stroke-width="2" stroke-linejoin="round"/>
        <path d="M44 79 L50 84 L56 79" stroke="#626f84" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      </g>
      <circle cx="50" cy="58" r="37" fill="none" stroke="${ring}" stroke-opacity="0.40" stroke-width="2"/>
      <g transform="${leftEar}">
        <path d="M23 47 C19 36, 18 22, 23 18 C28 15, 39 22, 44 31 Z" fill="#7c899e" stroke="#181c24" stroke-width="3" stroke-linejoin="round"/>
        <path d="M25.5 41 C23.5 34, 23 25, 25.5 23 C28.5 21.5, 35 26, 39 32.5 Z" fill="#eef2f8"/>
        <path d="M27.5 39 C26.2 34.5, 26.2 28.5, 28 27.5 C30 26.5, 34 29.5, 36.5 33.5 Z" fill="#323a48"/>
      </g>
      <g transform="${rightEar}">
        <path d="M77 47 C81 36, 82 22, 77 18 C72 15, 61 22, 56 31 Z" fill="#7c899e" stroke="#181c24" stroke-width="3" stroke-linejoin="round"/>
        <path d="M74.5 41 C76.5 34, 77 25, 74.5 23 C71.5 21.5, 65 26, 61 32.5 Z" fill="#eef2f8"/>
        <path d="M72.5 39 C73.8 34.5, 73.8 28.5, 72 27.5 C70 26.5, 66 29.5, 63.5 33.5 Z" fill="#323a48"/>
      </g>
      ${crown}
      <path d="M50 28 C67 28, 78 37, 79 51 L83 56 L78 60 C74 71, 63 77, 50 78 C37 77, 26 71, 22 60 L17 56 L21 51 C22 37, 33 28, 50 28 Z" fill="#8b98ad" stroke="#181c24" stroke-width="3" stroke-linejoin="round"/>
      <path d="M46 28.5 Q50 28 54 28.5 L52 46 Q50 48 48 46 Z" fill="#303846"/>
      <path d="M21 55 C23 68, 35 77, 50 77 C65 77, 77 68, 79 55 C74 52, 66 53, 61 57 C57 59, 54 55, 50 55 C46 55, 43 59, 39 57 C34 53, 26 52, 21 55 Z" fill="#f5f7fb"/>
      <path d="M21.5 48 C24 40, 35 39, 43.5 44 C46.5 45.8, 47.5 51.5, 44.5 55 C40 59.5, 29 59.5, 23 55 Z" fill="#282f3c"/>
      <path d="M78.5 48 C76 40, 65 39, 56.5 44 C53.5 45.8, 52.5 51.5, 55.5 55 C60 59.5, 71 59.5, 77 55 Z" fill="#282f3c"/>
      ${!isOops ? `<path d="M28 42.5 Q35 38.5 42 41.5" stroke="#f5f7fb" stroke-width="2.1" fill="none" stroke-linecap="round"/><path d="M72 42.5 Q65 38.5 58 41.5" stroke="#f5f7fb" stroke-width="2.1" fill="none" stroke-linecap="round"/>` : ''}
      <path d="M22 60 C26 71, 37 77, 50 78 C63 77, 74 71, 78 60" fill="none" stroke="#181c24" stroke-width="3" stroke-linecap="round"/>
      ${eyes}
      <ellipse cx="29" cy="62" rx="4.2" ry="2.2" fill="#e5989b" opacity="0.45"/>
      <ellipse cx="71" cy="62" rx="4.2" ry="2.2" fill="#e5989b" opacity="0.45"/>
      <ellipse cx="50" cy="60.5" rx="4.5" ry="3.2" fill="#181c24"/>
      <ellipse cx="48.8" cy="59.4" rx="1.4" ry="0.7" fill="#ffffff" opacity="0.65"/>
      ${mouth}
    </svg>`;
  }

  // ---- Light Reactions (No Answer Spoilers!) ----
  const OPINIONS = {
    mcq: [
      'اقرأ الاختيارات بهدوء.. الإجابة الصح واضحة بس محتاجة عين صحفي فاهم!',
      'سؤال امتحان كلاسيكي! فكّر بذكاء قبل ما تضغط.',
      'متأكد إنك هتجيبها من أول ضغطة!',
      'دوّر على الكلمة المفتاحية داخل السؤال.'
    ],
    tf: [
      'صح ولا خطأ؟ احذر من عكس كلمة واحدة في الجملة!',
      'اقرأ العبارة مرتين لآخر كلمة.. الفخ دايمًا مستخبي في التفصيلة الصغيرة.',
      'سؤال سريع وممتع! إيه حكمك الصحفي على العبارة دي؟'
    ],
    drill: [
      'صياغة جديدة لنفس القاعدة! ورّيني تركيزك يا بطل.',
      'ده مستوى الامتحان الحقيقي.. خد نفس عميق واختار بذكاء!',
      'تحدي ذكي: نفس الفكرة لكن بزاوية مختلفة!'
    ],
    pairs: [
      'وصّل كل مفهوم أو قاعدة بالمقابل الصحيح! اضغط اليمين ثم اليسار (أو العكس).'
    ]
  };

  function pickOpinion(kind, seed) {
    const arr = OPINIONS[kind] || OPINIONS.mcq;
    return arr[Math.abs(seed) % arr.length];
  }

  // ---- Gentle Web Audio Effects (NO Speech TTS!) ----
  let audioCtx = null;
  function playTone(type) {
    if (!state.sound) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const now = audioCtx.currentTime;
      const beep = (freq, start, dur, gain = 0.08, wave = 'sine') => {
        const osc = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        osc.type = wave;
        osc.frequency.setValueAtTime(freq, now + start);
        g.gain.setValueAtTime(0.001, now + start);
        g.gain.exponentialRampToValueAtTime(gain, now + start + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0001, now + start + dur);
        osc.connect(g); g.connect(audioCtx.destination);
        osc.start(now + start); osc.stop(now + start + dur + 0.02);
      };
      if (type === 'ok')   { beep(523.25, 0, 0.11); beep(659.25, 0.08, 0.16); }
      if (type === 'no')   { beep(240, 0, 0.12, 0.07, 'triangle'); beep(195, 0.09, 0.18, 0.06, 'triangle'); }
      if (type === 'win')  { beep(523.25, 0, 0.11); beep(659.25, 0.09, 0.11); beep(783.99, 0.18, 0.14); beep(1046.5, 0.28, 0.28); }
      if (type === 'tap')  { beep(420, 0, 0.04, 0.035); }
    } catch {}
  }

  function burstConfetti() {
    const canvas = document.getElementById('confettiCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth; canvas.height = window.innerHeight;
    const colors = ['#647cd6', '#8ec9e8', '#f2cb80', '#eef2f8', '#10b981'];
    const parts = Array.from({ length: 64 }, () => ({
      x: canvas.width * (0.25 + Math.random() * 0.5),
      y: canvas.height * 0.35,
      vx: (Math.random() - 0.5) * 11,
      vy: -Math.random() * 10 - 3,
      size: 6 + Math.random() * 6,
      rot: Math.random() * 6,
      vrot: (Math.random() - 0.5) * 0.25,
      col: colors[Math.floor(Math.random() * colors.length)],
      life: 1
    }));
    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;
      for (const p of parts) {
        p.x += p.vx; p.y += p.vy; p.vy += 0.28; p.rot += p.vrot; p.life -= 0.014;
        if (p.life > 0) {
          alive = true;
          ctx.save(); ctx.globalAlpha = p.life; ctx.translate(p.x, p.y); ctx.rotate(p.rot);
          ctx.fillStyle = p.col; ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
          ctx.restore();
        }
      }
      if (alive) requestAnimationFrame(tick);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    };
    requestAnimationFrame(tick);
  }

  function showXpToast(text) {
    const el = document.createElement('div');
    el.className = 'xp-toast';
    el.textContent = text;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1100);
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function escapeHtml(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function wordCount(s) {
    const t = String(s || '').trim();
    return t ? t.split(/\s+/).length : 0;
  }

  function extractEssayPillars(points) {
    return (points || []).map(pt => {
      const m1 = String(pt).match(/<strong>([^<]+)<\/strong>/);
      if (m1 && m1[1]) return m1[1].replace(/[:：]\s*$/, '').trim();
      const m2 = String(pt).match(/<span class="imp">([^<]+)<\/span>/);
      if (m2 && m2[1]) return m2[1].trim();
      return String(pt).replace(/<[^>]+>/g, '').slice(0, 32).trim();
    }).filter(Boolean);
  }

  const TOTAL_OBJ_COUNT = ALL_LESSONS.reduce((acc, l) => acc + (l.questions?.length || 0) + (l.drills?.length || 0), 0);

  // ---- Persistent Application State ----
  const DEFAULT_STATE = {
    theme: 'dark',
    sound: true,
    fontLg: false,
    view: 'path',
    labTab: 'radar',
    guideUnit: 'u1',
    xp: 0,
    streak: 1,
    completedLessons: [],
    bestExamScore: null,
    mistakes: [],
    masteredCards: {},
    masteredEssays: {},
    revealedEssays: {},
    selfTest: false,
    revealedCards: {},
    compareIdx: 0,
    compareSolved: {},
    session: null,
    exam: null,
    resetStep: false
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_STATE);
      return { ...structuredClone(DEFAULT_STATE), ...JSON.parse(raw), resetStep: false };
    } catch {
      return structuredClone(DEFAULT_STATE);
    }
  }

  let state = loadState();
  let lastNavKey = '';

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...state, resetStep: false }));
    } catch {}
  }

  function applyThemeAndFont() {
    document.documentElement.classList.toggle('light', state.theme === 'light');
    document.documentElement.classList.toggle('font-lg', !!state.fontLg);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', state.theme === 'light' ? '#f5f7fa' : '#16191f');
  }

  // ---- Lesson Session Builder ----
  function buildSteps(lesson) {
    const steps = [];
    if (lesson.teach && lesson.teach.length) {
      steps.push({ type: 'teach', items: lesson.teach, tip: `خلاصة منظّمة لدرس «${lesson.title}» — ركّز على الكلمات المظللة بالأحمر قبل ما نبدأ التفاعل!` });
    }
    if (lesson.pairs && lesson.pairs.length) {
      const left = lesson.pairs.map((p, i) => ({ id: i, text: p.l }));
      const right = shuffle(lesson.pairs.map((p, i) => ({ id: i, text: p.r })));
      steps.push({ type: 'pairs', left, right, matched: [], selL: null, selR: null, badPair: null });
    }
    (lesson.questions || []).forEach((q, idx) => steps.push({ ...q, isDrill: false, seed: idx }));
    (lesson.drills || []).forEach((q, idx) => steps.push({ ...q, isDrill: true, seed: idx + 100 }));
    return steps;
  }

  function startLesson(lessonId) {
    const lesson = ALL_LESSONS.find(l => l.id === lessonId);
    if (!lesson) return;
    playTone('tap');
    state.session = {
      lessonId,
      title: lesson.title,
      unitColor: lesson.unitColor,
      steps: buildSteps(lesson),
      idx: 0,
      answered: null,
      picked: null,
      showHint: false,
      combo: 0,
      maxCombo: 0,
      correctCount: 0,
      totalGraded: 0,
      xpEarned: 0,
      done: false
    };
    state.view = 'lesson';
    saveState();
    render();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function startMistakesSession() {
    if (!state.mistakes.length) return;
    playTone('tap');
    state.session = {
      lessonId: '__mistakes__',
      title: 'بنك أخطائي — مراجعة ذكية',
      unitColor: 'amber',
      steps: state.mistakes.map((m, i) => ({ ...m, seed: i })),
      idx: 0,
      answered: null,
      picked: null,
      showHint: false,
      combo: 0,
      maxCombo: 0,
      correctCount: 0,
      totalGraded: 0,
      xpEarned: 0,
      done: false
    };
    state.view = 'lesson';
    saveState();
    render();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  // ---- Official 50-Mark Final Exam Builder (EXACT COM112 Blueprint!) ----
  // Q1: 20 T/F × 1 mark = 20 marks (balanced across Units 1–5: Lec 5–8 + Reading)
  // Q2: 20 MCQ × 1 mark = 20 marks (balanced across Units 1–5: Lec 5–8 + Reading)
  // Q3: Choose ANY 2 of 3 Essay Questions × 5 marks = 10 marks (2 from Lec 7 Priority + 1 from Lec 5/6/8/Reading!)
  function startMockExam() {
    playTone('tap');
    const tfPicked = [];
    const mcqPicked = [];

    const pickSmart = (arr, n) => {
      const hots = shuffle(arr.filter(x => x.hot));
      const rest = shuffle(arr.filter(x => !x.hot));
      return [...hots, ...rest].slice(0, n);
    };

    DATA.units.forEach(u => {
      const uQs = u.lessons.flatMap(l => [...(l.questions || []), ...(l.drills || [])]).map(q => ({
        ...q,
        source: `${u.lecture} · ${u.title}`
      }));
      tfPicked.push(...pickSmart(uQs.filter(q => q.type === 'tf'), 4));
      mcqPicked.push(...pickSmart(uQs.filter(q => q.type === 'mcq'), 4));
    });

    const allTF = shuffle(Object.values(QUESTION_MAP).filter(q => q.type === 'tf'));
    const allMCQ = shuffle(Object.values(QUESTION_MAP).filter(q => q.type === 'mcq'));
    for (const q of allTF) {
      if (tfPicked.length >= 20) break;
      if (!tfPicked.some(x => x.id === q.id)) tfPicked.push({ ...q, source: `${q.unitLecture} · ${q.unitTitle}` });
    }
    for (const q of allMCQ) {
      if (mcqPicked.length >= 20) break;
      if (!mcqPicked.some(x => x.id === q.id)) mcqPicked.push({ ...q, source: `${q.unitLecture} · ${q.unitTitle}` });
    }

    const q1 = shuffle(tfPicked.slice(0, 20)).map(q => ({ ...q, sec: 1, cat: 'السؤال الأول: صح أم خطأ (20 درجة)' }));
    const q2 = shuffle(mcqPicked.slice(0, 20)).map(q => ({ ...q, sec: 2, cat: 'السؤال الثاني: اختيار من متعدد (20 درجة)' }));

    const lec7Essays = shuffle(DATA.essayBank.filter(e => e.lec7));
    const otherEssays = shuffle(DATA.essayBank.filter(e => !e.lec7));
    const essayChoices = [lec7Essays[0], lec7Essays[1], otherEssays[0]].filter(Boolean);

    const q3 = {
      id: 'exam_essay_block',
      type: 'essayBlock',
      sec: 3,
      cat: 'السؤال الثالث (المقالي): اختر سؤالين فقط من ثلاثة (10 درجات · 5 لكل سؤال)',
      source: 'تركيز أساسي على المحاضرة 7 + المنهج',
      choices: essayChoices
    };

    state.exam = {
      questions: [...q1, ...q2, q3],
      idx: 0,
      answers: {},
      flagged: {},
      pickedEssays: [essayChoices[0].id, essayChoices[1].id],
      essayDrafts: {},
      essayGrades: {},
      showPillars: {},
      reviewFilter: 'wrong',
      submitted: false,
      paletteOpen: false
    };
    state.view = 'exam';
    saveState();
    render();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function startExamMistakesSession() {
    if (!state.exam) return;
    const s = calcExamSummary(state.exam);
    if (!s.wrongList.length) return;
    playTone('tap');
    state.session = {
      lessonId: '__mistakes__',
      title: `تدريب سريع على أخطاء الامتحان (${s.wrongList.length})`,
      unitColor: 'amber',
      steps: s.wrongList.map((w, idx) => ({ ...w.q, isDrill: false, seed: idx })),
      idx: 0,
      answered: null,
      picked: null,
      showHint: false,
      combo: 0,
      maxCombo: 0,
      correctCount: 0,
      totalGraded: 0,
      xpEarned: 0,
      done: false
    };
    state.view = 'lesson';
    saveState(); render();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  // ---- Header & Mobile Bottom Nav ----
  function renderHeader() {
    const h = document.getElementById('appHeader');
    if (state.view === 'lesson') { h.innerHTML = ''; return; }
    const tab = state.view;
    h.innerHTML = `
      <header class="topbar">
        <div class="topbar-inner">
          <div class="brand" data-act="go" data-v="path" role="button" tabindex="0">
            ${raccoonSVG('idle', 42)}
            <div>
              <div class="brand-title">مدخل إلى الصحافة</div>
              <div class="brand-sub">COM112 · مراجعة الفاينل (50 درجة)</div>
            </div>
          </div>
          <nav class="desktop-nav" aria-label="التنقل الرئيسي">
            <button class="nav-item ${tab === 'path' ? 'active' : ''}" data-act="go" data-v="path">${IC.path} المسار</button>
            <button class="nav-item ${tab === 'labs' ? 'active' : ''}" data-act="go" data-v="labs">${IC.book} الشرح والتدريبات</button>
            <button class="nav-item ${tab === 'exam' ? 'active' : ''}" data-act="go" data-v="exam">${IC.trophy} الامتحان النهائي</button>
          </nav>
          <div class="top-right">
            <span class="stat-inline amber" title="حماس الدراسة">${IC.flame} ${state.streak}</span>
            <span class="stat-inline rac" title="نقاط الخبرة">${IC.bolt} ${state.xp}</span>
            <button class="icon-btn ${tab === 'settings' ? 'active' : ''}" data-act="go" data-v="settings" title="الإعدادات" aria-label="الإعدادات">${IC.gear}</button>
          </div>
        </div>
      </header>
    `;
  }

  function renderMobileNav() {
    const n = document.getElementById('appNav');
    if (state.view === 'lesson') { n.innerHTML = ''; return; }
    const tab = state.view;
    n.innerHTML = `
      <nav class="mobile-nav" aria-label="تنقل الهاتف">
        <button class="mnav-btn ${tab === 'path' ? 'active' : ''}" data-act="go" data-v="path">${IC.path}<span>المسار</span></button>
        <button class="mnav-btn ${tab === 'labs' ? 'active' : ''}" data-act="go" data-v="labs">${IC.book}<span>الشرح والتدريبات</span></button>
        <button class="mnav-btn ${tab === 'exam' ? 'active' : ''}" data-act="go" data-v="exam">${IC.trophy}<span>الامتحان النهائي</span></button>
      </nav>
    `;
  }

  // ---- View 1: Winding Stepping-Stones Learning Path ----
  function renderPath() {
    const doneSet = new Set(state.completedLessons);
    const total = ALL_LESSONS.length;
    const doneCount = doneSet.size;
    const pct = Math.round((doneCount / total) * 100);
    const nextLesson = ALL_LESSONS.find(l => !doneSet.has(l.id)) || ALL_LESSONS[0];
    const hasResume = state.session && !state.session.done && state.session.lessonId !== '__mistakes__';
    const shifts = [0, -56, -74, -36, 48, 70, 26];

    let unitsHtml = '';
    let globalIdx = 0;
    DATA.units.forEach((u, ui) => {
      const uColor = UNIT_COLORS[ui % UNIT_COLORS.length];
      const uDone = u.lessons.filter(l => doneSet.has(l.id)).length;
      const nodesHtml = u.lessons.map(l => {
        const isDone = doneSet.has(l.id);
        const isNext = !isDone && nextLesson && nextLesson.id === l.id;
        const shift = shifts[globalIdx % shifts.length];
        globalIdx++;
        const nodeCls = isDone ? 'done' : isNext ? `next-${uColor}` : '';
        return `
          <div class="node-wrap" style="--shift:${shift}px">
            ${isNext ? `<div class="start-bubble">ابدأ هنا</div>` : ''}
            <button class="path-node ${nodeCls}" data-act="startLesson" data-id="${l.id}" aria-label="${l.title}">
              ${isDone ? IC.check : IC.star}
            </button>
            <div style="text-align:center;margin-top:8px;max-width:230px">
              <div style="font-size:13.5px;font-weight:900;color:var(--text);line-height:1.4">${l.title}</div>
              <div style="font-size:11.5px;font-weight:600;color:var(--text-3);margin-top:2px">${l.desc}</div>
            </div>
          </div>
        `;
      }).join('');

      unitsHtml += `
        <section>
          <div class="unit-banner ${uColor}">
            <div style="min-width:0;flex:1">
              <div style="font-size:12px;font-weight:800;opacity:0.9;margin-bottom:3px">${u.lecture} · ${uDone} / ${u.lessons.length} دروس مكتملة</div>
              <h2 style="font-size:19px;font-weight:900;line-height:1.35">${u.title}</h2>
              <div style="font-size:13px;opacity:0.92;margin-top:3px">${u.desc}</div>
            </div>
            <button class="guide-btn" data-act="openGuide" data-unit="${u.id}">${IC.book} فصول الشرح</button>
          </div>
          <div class="path-col">${nodesHtml}</div>
        </section>
      `;
    });

    const mistakesBanner = state.mistakes.length ? `
      <div class="card amber" style="margin-bottom:20px;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap">
        <div>
          <div style="font-weight:900;font-size:15px;color:var(--amber-text)">لديك ${state.mistakes.length} أخطاء في بنك المراجعة الذكي</div>
          <div style="font-size:13px;color:var(--text-2)">راجعها الآن لتثبّت الفروق والفخاخ قبل دخول الامتحان!</div>
        </div>
        <button class="duo-btn amber sm" data-act="startMistakes">${IC.refresh} راجع أخطائي الآن</button>
      </div>
    ` : '';

    return `
      <main class="container">
        <div class="card hero-card">
          <div class="hero-grid">
            <div class="hero-avatar">${raccoonSVG(doneCount === total ? 'win' : 'idle', 70)}</div>
            <div class="hero-top">
              <div class="hero-title" style="font-size:18px;font-weight:900;color:var(--text)">مدخل إلى الصحافة — 50/50</div>
              <span class="pill rac">${doneCount}/${total} · ${pct}%</span>
            </div>
            <div class="hero-prog">
              <div class="prog-track">
                <div class="prog-fill" style="width:${Math.max(pct, 3)}%"></div>
              </div>
              <div class="hero-foot">
                <div style="font-size:13px;color:var(--text-2);font-weight:700;line-height:1.65">
                  ${hasResume
                    ? `متوقف عند: <b style="color:var(--text)">${state.session.title}</b> (${state.session.idx + 1}/${state.session.steps.length})`
                    : state.bestExamScore !== null
                    ? `أفضل نتيجة في الامتحان النهائي: <b style="color:var(--emerald-text)">${state.bestExamScore} / 50</b>`
                    : `المحاضرات 5 إلى 8 + فصل التحرير الإلكتروني · ${TOTAL_OBJ_COUNT} سؤال بدون تكرار`}
                </div>
                <div style="display:flex;gap:8px;flex-wrap:wrap">
                  ${hasResume
                    ? `<button class="duo-btn rac sm" data-act="resumeLesson">${IC.bolt} كمّل من حيث توقفت</button>`
                    : `<button class="duo-btn rac sm" data-act="startLesson" data-id="${nextLesson.id}">${IC.bolt} ${doneCount ? 'الدرس التالي' : 'ابدأ أول درس'}</button>`}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="quick-strip">
          <button class="quick-tile" style="border-color:var(--red-border)" data-act="openLab" data-tab="radar">
            <div class="quick-icon red">${IC.flame}</div>
            <div>
              <div class="quick-title" style="font-size:13.5px;font-weight:900;color:var(--red-text)">رادار توقعات الامتحان</div>
              <div class="quick-sub" style="font-size:11.5px;color:var(--text-3);font-weight:700">توزيع الـ 50 درجة + أهم المقالي</div>
            </div>
          </button>
          <button class="quick-tile" data-act="openLab" data-tab="guide">
            <div class="quick-icon rac">${IC.book}</div>
            <div>
              <div class="quick-title" style="font-size:13.5px;font-weight:900;color:var(--text)">فصول الشرح الـ 5</div>
              <div class="quick-sub" style="font-size:11.5px;color:var(--text-3);font-weight:700">م5–م8 + القراءة بالتظليل الأحمر</div>
            </div>
          </button>
          <button class="quick-tile" style="border-color:var(--amber-border)" data-act="openLab" data-tab="essay">
            <div class="quick-icon amber">${IC.pen}</div>
            <div>
              <div class="quick-title" style="font-size:13.5px;font-weight:900;color:var(--amber-text)">بنك المقالي (${DATA.essayBank.length})</div>
              <div class="quick-sub" style="font-size:11.5px;color:var(--text-3);font-weight:700">م7 أولوية قصوى (10 درجات)</div>
            </div>
          </button>
          <button class="quick-tile" data-act="openLab" data-tab="compare">
            <div class="quick-icon teal">${IC.spark}</div>
            <div>
              <div class="quick-title" style="font-size:13.5px;font-weight:900;color:var(--text)">تطبيق المواقف والمقارنات</div>
              <div class="quick-sub" style="font-size:11.5px;color:var(--text-3);font-weight:700">${DATA.compareLab.length} موقفًا للتفريق السريع</div>
            </div>
          </button>
        </div>

        ${mistakesBanner}
        ${unitsHtml}
      </main>
    `;
  }

  // ---- View 2: Focused Lesson Runner ----
  function renderLesson() {
    const s = state.session;
    if (!s) { state.view = 'path'; return renderPath(); }

    if (s.done) {
      const acc = s.totalGraded ? Math.round((s.correctCount / s.totalGraded) * 100) : 100;
      return `
        <div class="lesson-shell">
          <main class="lesson-stage" style="align-items:center;justify-content:center;text-align:center;padding-bottom:60px">
            ${raccoonSVG('win', 118, true)}
            <h1 style="font-size:26px;font-weight:900;margin-top:14px;color:var(--emerald-text)">عاش يا بطل! أنهيت الدرس بنجاح</h1>
            <p style="font-size:14.5px;color:var(--text-2);margin-top:4px;font-weight:700">${s.title}</p>
            <div class="grid-3" style="width:100%;max-width:460px;margin:22px 0">
              <div class="card emerald" style="padding:14px">
                <div style="font-size:12px;font-weight:800;color:var(--emerald-text)">الدقة</div>
                <div style="font-size:22px;font-weight:900">${acc}%</div>
              </div>
              <div class="card amber" style="padding:14px">
                <div style="font-size:12px;font-weight:800;color:var(--amber-text)">أطول سلسلة</div>
                <div style="font-size:22px;font-weight:900">×${Math.max(s.maxCombo, 1)}</div>
              </div>
              <div class="card rac" style="padding:14px">
                <div style="font-size:12px;font-weight:800;color:var(--rac-text)">نقاط XP</div>
                <div style="font-size:22px;font-weight:900">+${s.xpEarned}</div>
              </div>
            </div>
            <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center">
              <button class="duo-btn rac" data-act="go" data-v="path">${IC.path} العودة للمسار</button>
              ${s.lessonId !== '__mistakes__' ? `<button class="duo-btn soft" data-act="startLesson" data-id="${s.lessonId}">${IC.refresh} إعادة التدريب</button>` : ''}
            </div>
          </main>
        </div>
      `;
    }

    const step = s.steps[s.idx];
    const pct = Math.round(((s.idx + (s.answered ? 1 : 0)) / s.steps.length) * 100);
    const mood = s.answered === 'ok' ? 'happy' : s.answered === 'no' ? 'oops' : 'idle';
    const tones = ['rac', 'steel', 'amber', 'teal'];
    let bodyHtml = '';

    if (step.type === 'teach') {
      const items = step.items;
      const masteredCount = items.filter((_, i) => state.masteredCards[`${s.lessonId}-t-${i}`]).length;
      bodyHtml = `
        <div class="coach-row">
          ${raccoonSVG('idle', 58)}
          <div class="speech-bubble">${step.tip}</div>
        </div>
        <div class="self-test-bar">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
            <span class="pill emerald">${IC.check} فهمت ${masteredCount}/${items.length}</span>
            <span style="font-size:12.5px;color:var(--text-3);font-weight:700">تظليل أحمر على كلمات الامتحان المهمة</span>
          </div>
          <button class="duo-btn sm ${state.selfTest ? 'rac' : 'soft'}" data-act="toggleSelfTest">
            ${IC.eye} ${state.selfTest ? 'إظهار كل الشرح' : 'وضع الاختبار الذاتي'}
          </button>
        </div>
        <div style="display:grid;gap:12px">
          ${items.map((it, i) => {
            const key = `${s.lessonId}-t-${i}`;
            const tone = tones[i % tones.length];
            const isM = !!state.masteredCards[key];
            const isHidden = state.selfTest && !state.revealedCards[key];
            return `
              <div class="lec-card tone-${tone} ${isM ? 'mastered' : ''}">
                <div class="lec-head">
                  <div class="lec-term ${tone}">${it.head}</div>
                  <div class="lec-actions">
                    <button class="master-btn ${isM ? 'on' : ''}" data-act="toggleMaster" data-key="${key}">
                      ${IC.check} ${isM ? 'حفظتها' : 'فهمتها'}
                    </button>
                  </div>
                </div>
                ${isHidden
                  ? `<button class="reveal-box" data-act="revealCard" data-key="${key}">${IC.eye} اضغط لإظهار النقاط والتحقق من حفظك</button>`
                  : `<ul class="lec-bullets lec-body">${it.bullets.map(b => `<li>${b}</li>`).join('')}</ul>`}
              </div>
            `;
          }).join('')}
        </div>
        <div style="margin-top:20px;display:flex;justify-content:flex-end">
          <button class="duo-btn rac" style="width:100%" data-act="nextStep">فهمت الشرح.. ابدأ التفاعل والتدريب!</button>
        </div>
      `;
    } else if (step.type === 'pairs') {
      const done = step.matched.length === step.left.length;
      bodyHtml = `
        <div class="coach-row">
          ${raccoonSVG(done ? 'happy' : 'idle', 58, done)}
          <div class="speech-bubble">${done ? 'ممتاز! وصّلت كل المفاهيم بدقة 100%!' : pickOpinion('pairs', 0)}</div>
        </div>
        <div class="pairs-head">
          <div>الوصف / الحالة</div>
          <div>المصطلح والقاعدة</div>
        </div>
        <div class="pairs-grid">
          <div class="pairs-col">
            ${step.left.map(it => {
              const ok = step.matched.includes(it.id);
              const sel = step.selL === it.id;
              const no = step.badPair && step.badPair.l === it.id;
              return `<button class="pair-tile term ${ok ? 'ok' : ''} ${sel ? 'sel' : ''} ${no ? 'no anim-shake' : ''}" ${ok ? 'disabled' : ''} data-act="pickPair" data-side="L" data-id="${it.id}">${it.text}</button>`;
            }).join('')}
          </div>
          <div class="pairs-col">
            ${step.right.map(it => {
              const ok = step.matched.includes(it.id);
              const sel = step.selR === it.id;
              const no = step.badPair && step.badPair.r === it.id;
              return `<button class="pair-tile desc ${ok ? 'ok' : ''} ${sel ? 'sel' : ''} ${no ? 'no anim-shake' : ''}" ${ok ? 'disabled' : ''} data-act="pickPair" data-side="R" data-id="${it.id}">${it.text}</button>`;
            }).join('')}
          </div>
        </div>
      `;
    } else if (step.type === 'mcq' || step.type === 'tf') {
      const letters = ['أ', 'ب', 'ج', 'د'];
      const opinion = s.answered === 'ok'
        ? (s.combo >= 3 ? `سلسلة نارية ×${s.combo}! إجابة نموذجية يا بطل!` : 'إجابة دقيقة جدًا! استمر كده.')
        : s.answered === 'no'
        ? 'ولا يهمك! الغلطة هنا بتحميك منها في ورقة الامتحان.'
        : pickOpinion(step.isDrill ? 'drill' : step.type, step.seed || s.idx);

      const optsHtml = step.type === 'mcq'
        ? `<div style="display:grid;gap:10px">
            ${step.options.map((opt, i) => {
              let cls = '';
              if (s.answered) {
                if (i === step.answer) cls = 'ok anim-pop';
                else if (i === s.picked) cls = 'no anim-shake';
              }
              return `<button class="opt-card ${cls}" ${s.answered ? 'disabled' : ''} data-act="answer" data-val="${i}">
                <span class="opt-key">${letters[i] || i + 1}</span>
                <span style="flex:1">${opt}</span>
              </button>`;
            }).join('')}
          </div>`
        : `<div class="tf-grid">
            ${[{ v: 0, l: 'صح ✓' }, { v: 1, l: 'خطأ ✕' }].map(o => {
              let cls = '';
              if (s.answered) {
                if (o.v === step.answer) cls = 'ok anim-pop';
                else if (o.v === s.picked) cls = 'no anim-shake';
              }
              return `<button class="opt-card ${cls}" style="justify-content:center;font-size:16.5px;min-height:66px" ${s.answered ? 'disabled' : ''} data-act="answer" data-val="${o.v}">
                ${o.l}
              </button>`;
            }).join('')}
          </div>`;

      const hintHtml = (!s.answered && step.hint) ? `
        <div class="hint-area">
          <button class="hint-btn ${s.showHint ? 'open' : ''}" data-act="toggleHint">
            ${IC.bulb} ${s.showHint ? 'إخفاء التلميح' : 'إظهار التلميح'}
          </button>
          ${s.showHint ? `<div class="hint-card">${raccoonSVG('idle', 38)}<div>${step.hint}</div></div>` : ''}
        </div>
      ` : '';

      bodyHtml = `
        <div class="coach-row">
          ${raccoonSVG(mood, 58, s.answered === 'ok')}
          <div class="speech-bubble">${opinion}</div>
        </div>
        ${step.hot ? `<div style="margin-bottom:8px;display:flex;align-items:center;gap:8px;flex-wrap:wrap"><span class="hot-badge">${IC.flame} مرجّح للامتحان ${step.hot}</span></div>` : ''}
        <div class="card" style="margin-bottom:16px">
          <div style="font-size:12px;font-weight:800;color:var(--rac-text);margin-bottom:6px">
            ${step.isDrill ? 'تدريب بصيغة مختلفة · ' : ''}${step.type === 'tf' ? 'صح أم خطأ؟ (ضغطة واحدة فورية)' : 'اختر الإجابة الصحيحة (ضغطة واحدة فورية)'}
          </div>
          <div class="q-prompt">${step.prompt}</div>
        </div>
        ${optsHtml}
        ${hintHtml}
      `;
    }

    return `
      <div class="lesson-shell">
        <div class="lesson-top">
          <div class="lesson-top-inner">
            <button class="icon-btn" data-act="go" data-v="path" title="خروج للرئيسية" aria-label="خروج">${IC.x}</button>
            <div class="prog-track"><div class="prog-fill" style="width:${Math.max(pct, 4)}%"></div></div>
            ${s.combo >= 2 ? `<span class="combo-pill">${IC.flame} ×${s.combo}</span>` : ''}
            <span style="font-size:12.5px;font-weight:800;color:var(--text-3);white-space:nowrap">${s.idx + 1}/${s.steps.length}</span>
          </div>
        </div>
        <main class="lesson-stage">${bodyHtml}</main>
      </div>
    `;
  }

  function renderDrawer() {
    const d = document.getElementById('appDrawer');
    if (state.view !== 'lesson' || !state.session || state.session.done) { d.innerHTML = ''; return; }
    const s = state.session;
    const step = s.steps[s.idx];
    if (!s.answered) { d.innerHTML = ''; return; }

    const ok = s.answered === 'ok';
    const isLast = s.idx >= s.steps.length - 1;
    const expText = step.type === 'pairs' ? 'أحسنت! كل الأزواج متطابقة بدقة 100%.' : (step.exp || '');

    d.innerHTML = `
      <div class="drawer ${ok ? 'ok' : 'no'} anim-drawer">
        <div class="drawer-inner">
          <div style="display:flex;align-items:flex-start;gap:11px;flex:1;min-width:220px">
            <div class="fb-badge ${ok ? 'ok' : 'no'}">${ok ? IC.check : IC.x}</div>
            <div>
              <div style="font-size:15px;font-weight:900;color:${ok ? 'var(--emerald-text)' : 'var(--red-text)'}">
                ${ok ? 'ممتاز! إجابة صحيحة' : 'انتبه للقاعدة الصحيحة:'}
              </div>
              <div class="drawer-exp">${expText}</div>
            </div>
          </div>
          <button class="duo-btn ${ok ? 'emerald' : 'red'}" data-act="nextStep">${isLast ? 'إنهاء الدرس' : 'التالي'}</button>
        </div>
      </div>
    `;
  }

  // ---- View 3: Study & Training Hub (4 Tabs) ----
  function renderLabs() {
    const t = state.labTab;
    let content = '';

    if (t === 'radar') {
      content = `
        <div class="card red" style="margin-bottom:16px">
          <div class="radar-intro-head">
            ${raccoonSVG('idle', 52)}
            <div style="font-size:16px;font-weight:900;color:var(--red-text);line-height:1.45">رادار توقعات الامتحان — مواصفات الفاينل (50 درجة)</div>
          </div>
          <ul class="lec-bullets lec-body">
            <li><span class="imp">المقرر الفعلي:</span> المحاضرات 5 و6 و7 و8 + فصل القراءة (العوامل المؤثرة في التحرير الإلكتروني) — وما قبل الميدتيرم (المحاضرات 1 إلى 4) <span class="imp">ملغي تمامًا</span>.</li>
            <li><span class="imp">السؤال الأول (20 درجة):</span> 20 عبارة صح وخطأ (درجة لكل عبارة) — اقرأ السؤال أكثر من مرة قبل كتابة الإجابة النهائية.</li>
            <li><span class="imp">السؤال الثاني (20 درجة):</span> 20 سؤال اختيار من متعدد (درجة لكل سؤال).</li>
            <li><span class="imp">السؤال الثالث — المقالي (10 درجات):</span> تختار <span class="imp">سؤالين فقط</span> من عدة أسئلة مقالية (5 درجات لكل سؤال) — وتركيز المقالي الأكبر من <span class="imp">المحاضرة السابعة (الكتابة الإلكترونية)</span>!</li>
          </ul>
          <div style="font-size:13px;color:var(--amber-text);font-weight:800;margin-top:10px;line-height:1.7">تنبيه مهم: لا تُطلب أي تواريخ أو سنوات في الامتحان؛ التركيز بالكامل على الفهم والتفريق والتطبيق العملي.</div>
        </div>
        <div style="display:grid;gap:13px">
          ${DATA.examRadar.map((r, i) => `
            <div class="radar-card">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap">
                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                  <span class="hot-badge">${IC.flame} ${r.tag}</span>
                  <span class="pill ${r.color || 'rac'}">${r.lecture}</span>
                </div>
                <div style="display:flex;align-items:center;gap:8px">
                  <span style="font-size:12px;font-weight:900;color:var(--rac-text)">توقع ${r.prob}%</span>
                  <div class="radar-bar-track"><div class="radar-bar-fill" style="width:${r.prob}%"></div></div>
                </div>
              </div>
              <div class="lec-term">${i + 1}. ${r.title}</div>
              <div class="lec-body">${r.desc}</div>
            </div>
          `).join('')}
        </div>
      `;
    } else if (t === 'guide') {
      const unit = DATA.units.find(u => u.id === state.guideUnit) || DATA.units[0];
      const uIdx = DATA.units.indexOf(unit);
      const uColor = UNIT_COLORS[uIdx % UNIT_COLORS.length];
      const allCards = unit.lessons.flatMap(l => l.teach.map((c, ci) => ({ ...c, key: `g-${l.id}-${ci}`, lessonTitle: l.title })));

      content = `
        <div class="chip-row" style="margin-bottom:16px">
          ${DATA.units.map(u => `
            <button class="chip ${u.id === unit.id ? 'active' : ''}" data-act="pickGuide" data-unit="${u.id}">
              ${u.lecture.split('·')[0].trim()}: ${u.title}
            </button>
          `).join('')}
        </div>
        <div class="card ${uColor}" style="margin-bottom:14px">
          <div style="font-size:12.5px;font-weight:800;opacity:0.9;margin-bottom:4px">${unit.lecture}</div>
          <div style="font-size:17.5px;font-weight:900;margin-bottom:6px;line-height:1.4">${unit.title}</div>
          <div class="lec-body">${unit.desc}</div>
        </div>
        <div class="self-test-bar">
          <span style="font-size:12.5px;color:var(--text-2);font-weight:700">فعّل وضع الاختبار الذاتي لإخفاء النقاط وتسميعها لنفسك</span>
          <button class="duo-btn sm ${state.selfTest ? 'rac' : 'soft'}" data-act="toggleSelfTest">
            ${IC.eye} ${state.selfTest ? 'إظهار الكل' : 'وضع الاختبار الذاتي'}
          </button>
        </div>
        <div style="display:grid;gap:12px">
          ${allCards.map(c => {
            const isM = !!state.masteredCards[c.key];
            const isHidden = state.selfTest && !state.revealedCards[c.key];
            return `
              <div class="lec-card tone-${uColor} ${isM ? 'mastered' : ''}">
                <div class="lec-head">
                  <div>
                    <div style="font-size:11.5px;font-weight:800;color:var(--text-3);margin-bottom:2px">${c.lessonTitle}</div>
                    <div class="lec-term ${uColor}">${c.head}</div>
                  </div>
                  <button class="master-btn ${isM ? 'on' : ''}" data-act="toggleMaster" data-key="${c.key}">
                    ${IC.check} ${isM ? 'حفظتها' : 'فهمتها'}
                  </button>
                </div>
                ${isHidden
                  ? `<button class="reveal-box" data-act="revealCard" data-key="${c.key}">${IC.eye} اضغط لإظهار النقاط والتحقق من حفظك</button>`
                  : `<ul class="lec-bullets lec-body">${c.bullets.map(b => `<li>${b}</li>`).join('')}</ul>`}
              </div>
            `;
          }).join('')}
        </div>
      `;
    } else if (t === 'essay') {
      const mCount = DATA.essayBank.filter(e => state.masteredEssays[e.id]).length;
      content = `
        <div class="card amber" style="margin-bottom:14px;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap">
          <div>
            <div style="font-size:16px;font-weight:900;color:var(--amber-text)">بنك المقالي الكامل (${DATA.essayBank.length} أسئلة — المحاضرة 7 أولوية قصوى!)</div>
            <div style="font-size:13px;color:var(--text)">في الامتحان النهائي: تختار سؤالين مقالي فقط (5 درجات لكل سؤال = 10 درجات). أتقن الأسئلة الـ 4 الأولى (SEO/GEO، الروابط، الكتابة الإلكترونية، الوسائط) لأنها الأعلى توقعًا!</div>
          </div>
          <span class="pill emerald">${IC.check} أتقنت ${mCount} / ${DATA.essayBank.length}</span>
        </div>
        <div style="display:grid;gap:12px">
          ${DATA.essayBank.map((e, idx) => {
            const isOpen = !!state.revealedEssays[e.id];
            const isDone = !!state.masteredEssays[e.id];
            return `
              <div class="essay-card ${isDone ? 'done' : ''}">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap">
                  <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                    <span class="pill ${e.lec7 ? 'amber' : 'rac'}">${e.lecture}</span>
                    <span class="hot-badge">${IC.flame} توقع ${e.prob}%</span>
                    ${e.lec7 ? `<span class="pill red">أولوية مقالي م7</span>` : ''}
                  </div>
                  <button class="master-btn ${isDone ? 'on' : ''}" data-act="toggleEssayMaster" data-id="${e.id}">
                    ${IC.check} ${isDone ? 'حفظته' : 'أتقنته'}
                  </button>
                </div>
                <div class="lec-term">${idx + 1}. ${e.question}</div>
                ${isOpen
                  ? `<div class="essay-ans"><ul class="lec-bullets">${e.modelPoints.map(pt => `<li>${pt}</li>`).join('')}</ul></div>
                     <button class="duo-btn sm soft" style="justify-self:start" data-act="toggleEssayReveal" data-id="${e.id}">إخفاء الإجابة</button>`
                  : `<button class="reveal-box" data-act="toggleEssayReveal" data-id="${e.id}">${IC.eye} اضغط لإظهار الإجابة النموذجية المفصّلة</button>`}
              </div>
            `;
          }).join('')}
        </div>
      `;
    } else if (t === 'compare') {
      const item = DATA.compareLab[state.compareIdx] || DATA.compareLab[0];
      const solved = state.compareSolved[item.id];
      const solvedCount = Object.values(state.compareSolved).filter(v => v === true).length;
      const letters = ['أ', 'ب', 'ج', 'د'];

      content = `
        <div class="card" style="margin-bottom:14px;display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap">
          <div>
            <div style="font-size:16px;font-weight:900">تطبيق المواقف والمقارنات السريعة</div>
            <div style="font-size:13px;color:var(--text-3);font-weight:700">${DATA.compareLab.length} موقفًا عمليًا للتفريق السريع بين أنواع الخبر، القوالب، الفنون الصحفية، الـ SEO/GEO والروابط، والأخلاقيات</div>
          </div>
          <span class="pill emerald">${solvedCount} / ${DATA.compareLab.length} موقف متقن</span>
        </div>
        <div class="chip-row" style="margin-bottom:14px">
          ${DATA.compareLab.map((c, i) => `
            <button class="chip ${i === state.compareIdx ? 'active' : ''}" data-act="pickCompareIdx" data-i="${i}">
              موقف ${i + 1} ${state.compareSolved[c.id] === true ? '✓' : ''}
            </button>
          `).join('')}
        </div>
        <div class="card">
          <div style="margin-bottom:8px"><span class="pill amber">${item.category}</span></div>
          <div class="q-prompt" style="margin-bottom:14px">${item.scenario}</div>
          <div style="display:grid;gap:9px">
            ${item.options.map((opt, i) => {
              let cls = '';
              if (solved === true && i === item.answer) cls = 'ok anim-pop';
              else if (solved === i && i !== item.answer) cls = 'no anim-shake';
              return `<button class="opt-card ${cls}" ${solved === true ? 'disabled' : ''} data-act="tryCompare" data-i="${i}">
                <span class="opt-key">${letters[i]}</span>
                <span>${opt}</span>
              </button>`;
            }).join('')}
          </div>
          ${solved === true ? `
            <div class="card emerald" style="margin-top:14px;padding:13px">
              <div style="font-weight:900;color:var(--emerald-text);margin-bottom:3px">إجابة صحيحة 100%!</div>
              <div class="lec-body">${item.exp}</div>
            </div>
          ` : typeof solved === 'number' ? `
            <div class="card red" style="margin-top:14px;padding:13px">
              <div style="font-weight:900;color:var(--red-text)">جرّب اختيارًا آخر! ركّز على الكلمة المفتاحية في الموقف.</div>
            </div>
          ` : ''}
          <div style="display:flex;justify-content:space-between;margin-top:16px;gap:8px">
            <button class="duo-btn sm soft" ${state.compareIdx === 0 ? 'disabled' : ''} data-act="pickCompareIdx" data-i="${state.compareIdx - 1}">السابق</button>
            <button class="duo-btn sm rac" ${state.compareIdx >= DATA.compareLab.length - 1 ? 'disabled' : ''} data-act="pickCompareIdx" data-i="${state.compareIdx + 1}">الموقف التالي</button>
          </div>
        </div>
      `;
    }

    return `
      <main class="container wide">
        <div class="subtabs">
          <button class="subtab ${t === 'radar' ? 'active' : ''}" data-act="openLab" data-tab="radar">توقعات الامتحان (8)</button>
          <button class="subtab ${t === 'guide' ? 'active' : ''}" data-act="openLab" data-tab="guide">فصول الشرح الـ 5</button>
          <button class="subtab ${t === 'essay' ? 'active' : ''}" data-act="openLab" data-tab="essay">بنك المقالي (${DATA.essayBank.length})</button>
          <button class="subtab ${t === 'compare' ? 'active' : ''}" data-act="openLab" data-tab="compare">المواقف والمقارنات (${DATA.compareLab.length})</button>
        </div>
        ${content}
      </main>
    `;
  }

  // ---- View 4: Official 50-Mark Final Exam Simulator ----
  function calcExamSummary(ex) {
    let tfOk = 0, mcqOk = 0;
    const wrongList = [];
    ex.questions.forEach((q, i) => {
      if (q.type === 'tf') {
        if (ex.answers[i] === q.answer) tfOk++;
        else wrongList.push({ i, q, userAns: ex.answers[i] });
      } else if (q.type === 'mcq') {
        if (ex.answers[i] === q.answer) mcqOk++;
        else wrongList.push({ i, q, userAns: ex.answers[i] });
      }
    });
    const picked = (ex.pickedEssays || []).slice(0, 2);
    const essayScore = picked.reduce((sum, eid) => sum + Number((ex.essayGrades && ex.essayGrades[eid]) || 0), 0);
    const totalScore = tfOk + mcqOk + essayScore;
    const pct = Math.round((totalScore / 50) * 100);
    return { tfOk, mcqOk, essayScore, totalScore, pct, wrongList };
  }

  function renderExam() {
    const ex = state.exam;
    if (!ex) {
      return `
        <main class="container">
          <div class="card exam-hero">
            ${raccoonSVG('happy', 98, true)}
            <h1 style="font-size:23px;font-weight:900;margin-top:12px">الامتحان النهائي الرسمي (50 درجة)</h1>
            <p class="lec-body" style="color:var(--text-2);max-width:580px;margin:10px auto 16px">
              تجربة هادئة ومطابقة لورقة الامتحان الفعلي لمادة مدخل إلى الصحافة — حل براحتك، علّم الأسئلة اللي حابب ترجعلها، واختار سؤالين مقالي مع تذكير ذكي بالعناوين بدون حرق!
            </p>
            <div class="grid-3" style="max-width:520px;margin:0 auto 16px;text-align:center">
              <div class="card rac" style="padding:12px"><div style="font-size:12px;font-weight:800;color:var(--rac-text)">س1 صح وخطأ</div><div style="font-size:22px;font-weight:900">20</div></div>
              <div class="card steel" style="padding:12px"><div style="font-size:12px;font-weight:800;color:var(--steel-text)">س2 اختياري</div><div style="font-size:22px;font-weight:900">20</div></div>
              <div class="card amber" style="padding:12px"><div style="font-size:12px;font-weight:800;color:var(--amber-text)">س3 مقالي (2 من 3)</div><div style="font-size:22px;font-weight:900">10</div></div>
            </div>
            <div class="exam-tip-strip">
              ${IC.bulb} تذكير مهم: اقرأ كل سؤال أكثر من مرة قبل الإجابة النهائية، والمقالي تركيزه الأساسي على المحاضرة السابعة (الكتابة للمواقع الإلكترونية)!
            </div>
            ${state.bestExamScore !== null ? `<div style="margin-bottom:16px"><span class="pill emerald">أفضل درجة سابقة: ${state.bestExamScore} / 50</span></div>` : ''}
            <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
              <button class="duo-btn rac" data-act="startExam">${IC.trophy} ابدأ الامتحان النهائي (50 درجة)</button>
              <button class="duo-btn soft" data-act="openLab" data-tab="essay">${IC.pen} مراجعة بنك المقالي</button>
            </div>
          </div>
        </main>
      `;
    }

    if (ex.submitted) {
      const s = calcExamSummary(ex);
      const essayBlock = ex.questions[40];
      const pickedIds = (ex.pickedEssays || []).slice(0, 2);
      const pickedObjs = pickedIds.map(id => essayBlock.choices.find(c => c.id === id)).filter(Boolean);
      const reviewFilter = ex.reviewFilter || 'wrong';
      const objItems = ex.questions.slice(0, 40).map((q, i) => ({
        i, q, userAns: ex.answers[i], isOk: ex.answers[i] === q.answer
      }));
      const shownItems = reviewFilter === 'all' ? objItems : objItems.filter(x => !x.isOk);

      return `
        <main class="container">
          <div class="card exam-hero" style="margin-bottom:18px">
            ${raccoonSVG(s.totalScore >= 42 ? 'win' : 'happy', 98, true)}
            <h1 style="font-size:25px;font-weight:900;margin-top:10px;color:${s.totalScore >= 40 ? 'var(--emerald-text)' : 'var(--amber-text)'}">نتيجتك النهائية: ${s.totalScore} / 50 (${s.pct}%)</h1>
            <p style="font-size:14.5px;color:var(--text-2);margin-top:4px;font-weight:700">${s.totalScore >= 45 ? 'ما شاء الله عليك! مستوى امتياز وتقفيل 50/50 بإذن الله!' : s.totalScore >= 38 ? 'أداء رائع ومطمئن جدًا! راجع الأخطاء القليلة تحت وهتقفّل الفاينل.' : 'محاولة شجاعة وممتازة! كل غلطة بتراجعها دلوقتي هي درجة مضمونة في الامتحان.'}</p>

            <div class="prog-track" style="max-width:420px;margin:14px auto 4px;height:12px">
              <div class="prog-fill" style="width:${Math.max(s.pct, 4)}%"></div>
            </div>

            <div class="grid-3" style="margin:16px 0 16px">
              <div class="card rac" style="padding:11px"><div style="font-size:11.5px;font-weight:800;color:var(--rac-text)">صح وخطأ</div><div style="font-size:20px;font-weight:900">${s.tfOk}/20</div></div>
              <div class="card steel" style="padding:11px"><div style="font-size:11.5px;font-weight:800;color:var(--steel-text)">اختياري</div><div style="font-size:20px;font-weight:900">${s.mcqOk}/20</div></div>
              <div class="card amber" style="padding:11px"><div style="font-size:11.5px;font-weight:800;color:var(--amber-text)">المقالي (سؤالان)</div><div style="font-size:20px;font-weight:900">${s.essayScore}/10</div></div>
            </div>

            <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
              ${s.wrongList.length ? `<button class="duo-btn amber" data-act="practiceExamMistakes">${IC.bolt} درّبني على أخطاء الامتحان (${s.wrongList.length})</button>` : ''}
              <button class="duo-btn rac" data-act="startExam">${IC.refresh} نموذج امتحان جديد (50 درجة)</button>
              <button class="duo-btn soft" data-act="go" data-v="path">${IC.path} العودة للمسار</button>
            </div>
          </div>

          <h3 style="font-size:16px;font-weight:900;color:var(--amber-text);margin-bottom:10px">تصحيح السؤالين المقاليين المختارين (قيّم كل سؤال من 0 إلى 5)</h3>
          <div style="display:grid;gap:12px;margin-bottom:18px">
            ${pickedObjs.map((ec, idx) => {
              const draft = String(ex.essayDrafts[ec.id] || '').trim();
              const grade = Number((ex.essayGrades && ex.essayGrades[ec.id]) || 0);
              return `
                <div class="card ${idx === 0 ? 'amber' : 'plum'}">
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:6px">
                    <span class="pill ${idx === 0 ? 'amber' : 'plum'}">المقالي المختار ${idx + 1} · ${ec.lecture}</span>
                    <span class="pill rac">درجتك: ${grade} / 5</span>
                  </div>
                  <div class="lec-term" style="margin-bottom:8px">${ec.question}</div>
                  <div style="font-size:12.5px;font-weight:800;color:var(--text-3);margin-bottom:4px">إجابتك المكتوبة (${wordCount(draft)} كلمة):</div>
                  <div class="card" style="padding:10px 13px;margin-bottom:10px;font-size:14.5px;white-space:pre-line">${draft ? escapeHtml(draft) : '<span style="color:var(--text-3)">لم تكتب إجابة</span>'}</div>
                  <div style="font-size:12.5px;font-weight:800;color:var(--emerald-text);margin-bottom:4px">الإجابة النموذجية المفصّلة (5 درجات):</div>
                  <div class="essay-ans" style="margin-bottom:10px"><ul class="lec-bullets">${ec.modelPoints.map(pt => `<li>${pt}</li>`).join('')}</ul></div>
                  <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">
                    <span style="font-size:12.5px;font-weight:800;color:var(--text-2)">قيّم إجابتك:</span>
                    ${[0, 1, 2, 3, 4, 5].map(v => `
                      <button class="duo-btn sm ${grade === v ? (idx === 0 ? 'amber' : 'plum') : 'soft'}" style="min-width:40px;padding:4px 10px" data-act="gradeEssay" data-eid="${ec.id}" data-v="${v}">${v}</button>
                    `).join('')}
                  </div>
                </div>
              `;
            }).join('')}
          </div>

          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:12px">
            <h3 style="font-size:16px;font-weight:900;color:${s.wrongList.length ? 'var(--red-text)' : 'var(--emerald-text)'}">
              مراجعة أسئلة الصح والخطأ والاختياري (${s.tfOk + s.mcqOk}/40)
            </h3>
            <div class="chip-row">
              <button class="chip ${reviewFilter === 'wrong' ? 'active' : ''}" data-act="setExamReview" data-val="wrong">الأخطاء فقط (${s.wrongList.length})</button>
              <button class="chip ${reviewFilter === 'all' ? 'active' : ''}" data-act="setExamReview" data-val="all">كل الأسئلة (40)</button>
            </div>
          </div>

          ${shownItems.length ? `
            <div style="display:grid;gap:11px">
              ${shownItems.map(w => `
                <div class="card ${w.isOk ? 'emerald' : 'red'}">
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:4px">
                    <span style="font-size:12px;font-weight:800;color:var(--text-3)">سؤال ${w.i + 1} · ${w.q.source}</span>
                    <span class="pill ${w.isOk ? 'emerald' : 'red'}">${w.isOk ? 'إجابة صحيحة ✓' : (w.userAns === undefined ? 'لم يُحل' : 'إجابة خاطئة ✕')}</span>
                  </div>
                  <div class="lec-term" style="margin-bottom:8px">${w.q.prompt}</div>
                  ${!w.isOk && w.userAns !== undefined ? `<div style="font-size:13.5px;color:var(--red-text);font-weight:700;margin-bottom:4px">اختيارك: ${w.q.options[w.userAns]}</div>` : ''}
                  <div style="font-size:14px;color:var(--emerald-text);font-weight:800;margin-bottom:4px">
                    الإجابة الصحيحة: ${w.q.options[w.q.answer]}
                  </div>
                  <div class="lec-body">${w.q.exp}</div>
                </div>
              `).join('')}
            </div>
          ` : `<div class="card emerald" style="text-align:center;font-weight:900;font-size:16px;color:var(--emerald-text)">بلا أي خطأ في الصح والخطأ والاختياري (40/40)! بطل!</div>`}
        </main>
      `;
    }

    const q = ex.questions[ex.idx];
    const tfAnswered = ex.questions.slice(0, 20).filter((_, i) => ex.answers[i] !== undefined).length;
    const mcqAnswered = ex.questions.slice(20, 40).filter((_, i) => ex.answers[20 + i] !== undefined).length;
    const objAnswered = tfAnswered + mcqAnswered;
    const pickedIds = (ex.pickedEssays || []).slice(0, 2);
    const essaysWritten = pickedIds.filter(id => String(ex.essayDrafts[id] || '').trim().length > 0).length;
    const totalDoneSteps = objAnswered + essaysWritten;
    const examPct = Math.round((totalDoneSteps / 42) * 100);
    const flaggedCount = Object.values(ex.flagged || {}).filter(Boolean).length;
    const isFlagged = !!(ex.flagged && ex.flagged[ex.idx]);
    const nextUnansweredIdx = ex.questions.findIndex((item, i) => {
      if (item.type === 'essayBlock') return essaysWritten < 2;
      return ex.answers[i] === undefined;
    });

    const compMood = totalDoneSteps === 42 ? 'win' : examPct >= 50 ? 'happy' : 'idle';
    const compMsg = totalDoneSteps === 42
      ? 'رائع! خلّصت الـ 40 سؤال موضوعي والسؤالين المقاليين — تقدر تراجع إجاباتك أو تضغط «تسليم وتصحيح» الآن!'
      : q.sec === 3
      ? 'السؤال الثالث (10 درجات): اختار أي سؤالين من الثلاثة واكتب في كل واحد بنقاط واضحة وأمثلة من المنهج!'
      : examPct >= 65
      ? `ماشي بثبات ممتاز (${totalDoneSteps}/42)! قرّبت تخلّص الورقة، اقرأ كل جملة مرتين بهدوء.`
      : examPct >= 30
      ? `عاش! أنجزت ${totalDoneSteps} من 42 خطوة — خليك مصحصح لفخاخ عكس الكلمة في الصح والخطأ.`
      : 'خد نفس عميق وابدأ بهدوء.. كل سؤال هنا متصمم يجهزك لتقفيل 50/50 في مدخل الصحافة!';

    const picked = ex.answers[ex.idx];
    const letters = ['أ', 'ب', 'ج', 'د'];

    let qBodyHtml = '';
    if (q.type === 'tf') {
      qBodyHtml = `
        <div class="tf-grid">
          ${[{ v: 0, l: 'صح ✓' }, { v: 1, l: 'خطأ ✕' }].map(o => `
            <button class="opt-card ${picked === o.v ? 'sel' : ''}" style="justify-content:center;font-size:16.5px;min-height:66px" data-act="examPick" data-val="${o.v}">${o.l}</button>
          `).join('')}
        </div>`;
    } else if (q.type === 'mcq') {
      qBodyHtml = `
        <div style="display:grid;gap:10px">
          ${q.options.map((opt, i) => `
            <button class="opt-card ${picked === i ? 'sel' : ''}" data-act="examPick" data-val="${i}">
              <span class="opt-key">${letters[i] || i + 1}</span>
              <span>${opt}</span>
            </button>
          `).join('')}
        </div>`;
    } else if (q.type === 'essayBlock') {
      qBodyHtml = `
        <div class="card amber" style="margin-bottom:12px;padding:12px 15px;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap">
          <div style="font-size:13.5px;font-weight:800;color:var(--amber-text)">السؤال الثالث (10 درجات): اختر سؤالين فقط من الثلاثة (5 درجات لكل سؤال)</div>
          <span class="pill rac">مختار حاليًا: ${pickedIds.length} / 2</span>
        </div>
        <div style="display:grid;gap:12px">
          ${q.choices.map((c, idx) => {
            const isPicked = pickedIds.includes(c.id);
            const draft = String(ex.essayDrafts[c.id] || '');
            const wc = wordCount(draft);
            const wcPct = Math.min(100, Math.round((wc / 50) * 100));
            const pillars = extractEssayPillars(c.modelPoints);
            const showP = !!(ex.showPillars && ex.showPillars[c.id]);
            return `
              <div class="essay-card ${isPicked ? 'picked' : 'skipped'}">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap">
                  <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                    <span class="pill ${isPicked ? 'amber' : 'slate'}">المقالي ${idx + 1} · ${c.lecture} (5 درجات)</span>
                    ${isPicked ? `<span class="pill ${wc >= 50 ? 'emerald' : 'slate'}" id="essayWc_${c.id}">${wc >= 50 ? `تفصيل ممتاز (${wc} كلمة) ✓` : `الكلمات: ${wc} / 50`}</span>` : ''}
                  </div>
                  <button class="duo-btn sm ${isPicked ? 'rac' : 'soft'}" data-act="togglePickEssay" data-eid="${c.id}">
                    ${isPicked ? `${IC.check} مختار للإجابة` : 'اختر هذا السؤال بدلًا من الآخر'}
                  </button>
                </div>
                ${isPicked ? `<div class="wc-meter"><div class="wc-meter-fill ${wc >= 50 ? 'good' : ''}" id="essayWcBar_${c.id}" style="width:${wcPct}%"></div></div>` : ''}
                <div class="lec-term">${c.question}</div>
                ${isPicked ? `
                  <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
                    <button class="hint-btn ${showP ? 'open' : ''}" data-act="toggleExamPillars" data-pid="${c.id}">
                      ${IC.bulb} ${showP ? 'إخفاء عناوين التذكير' : 'تذكير سريع بالعناوين (بدون حرق)'}
                    </button>
                  </div>
                  ${showP ? `<div class="pillar-chips">${pillars.map(p => `<span class="pillar-chip">${p}</span>`).join('')}</div>` : ''}
                  <textarea class="radio-textarea" data-essay-eid="${c.id}" placeholder="اكتب إجابتك الكاملة والمنظمة في نقاط واضحة مع أمثلة (تُحفظ تلقائيًا)...">${escapeHtml(draft)}</textarea>
                ` : `<div style="font-size:12.5px;color:var(--text-3);font-weight:700">متروك — اضغط الزر أعلاه لو حابب تجاوب عليه بدل أحد السؤالين المختارين.</div>`}
              </div>
            `;
          }).join('')}
        </div>
      `;
    }

    return `
      <main class="container">
        <div class="exam-companion">
          <div class="exam-comp-top">
            ${raccoonSVG(compMood, 50, totalDoneSteps === 42)}
            <div class="exam-comp-msg">${compMsg}</div>
          </div>
          <div class="prog-track" style="height:9px"><div class="prog-fill" style="width:${Math.max(examPct, 3)}%"></div></div>
          <div class="exam-comp-foot">
            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
              <span class="pill rac">المنجز: ${totalDoneSteps} / 42 (${examPct}%)</span>
              ${flaggedCount ? `<span class="pill amber">معلّم للمراجعة: ${flaggedCount}</span>` : ''}
            </div>
            ${nextUnansweredIdx !== -1 && nextUnansweredIdx !== ex.idx
              ? `<button class="hint-btn" style="margin:0" data-act="examJump" data-i="${nextUnansweredIdx}">${IC.bolt} أول سؤال غير محلول</button>`
              : ''}
          </div>
        </div>

        <div class="subtabs">
          <button class="subtab ${q.sec === 1 ? 'active' : ''}" data-act="examJump" data-i="0">س1: صح وخطأ (${tfAnswered}/20)</button>
          <button class="subtab ${q.sec === 2 ? 'active' : ''}" data-act="examJump" data-i="20">س2: اختياري (${mcqAnswered}/20)</button>
          <button class="subtab ${q.sec === 3 ? 'active' : ''}" data-act="examJump" data-i="40">س3: مقالي (${essaysWritten}/2)</button>
        </div>

        <div class="pal-wrap">
          <button class="pal-toggle" data-act="toggleExamPal">
            <span>خريطة الورقة (الموضوعي: ${objAnswered}/40 · المقالي: ${essaysWritten}/2)</span>
            <span>${ex.paletteOpen ? 'إخفاء ▲' : 'عرض الأسئلة ▼'}</span>
          </button>
          ${ex.paletteOpen ? `
            <div class="pal-grid">
              ${ex.questions.map((item, i) => {
                const isAns = item.type === 'essayBlock' ? essaysWritten >= 2 : ex.answers[i] !== undefined;
                const isFlg = !!(ex.flagged && ex.flagged[i]);
                const lbl = item.type === 'essayBlock' ? 'م' : i + 1;
                return `<button class="pal-dot ${i === ex.idx ? 'cur' : isFlg ? 'flag' : isAns ? 'ans' : ''}" data-act="examJump" data-i="${i}">${lbl}</button>`;
              }).join('')}
            </div>
          ` : ''}
        </div>

        ${(q.type === 'tf' || q.type === 'mcq') ? `
          <div class="card" style="margin-bottom:14px">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                <span class="pill ${q.sec === 1 ? 'rac' : 'steel'}">${q.sec === 1 ? 'صح أم خطأ' : 'اختيار من متعدد'} · س${ex.idx + 1}/40</span>
                ${q.hot ? `<span class="hot-badge">${IC.flame} مرجّح ${q.hot}</span>` : ''}
              </div>
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
                <span style="font-size:12px;color:var(--text-3);font-weight:700">${q.source}</span>
                <button class="flag-btn ${isFlagged ? 'on' : ''}" data-act="toggleExamFlag">
                  ${isFlagged ? '⚑ معلّم للمراجعة' : '⚐ راجعه لاحقًا'}
                </button>
              </div>
            </div>
            <div class="q-prompt">${q.prompt}</div>
          </div>
        ` : ''}

        ${qBodyHtml}

        <div class="exam-nav-bar">
          <button class="duo-btn soft sm" ${ex.idx === 0 ? 'disabled' : ''} data-act="examJump" data-i="${ex.idx - 1}">السابق</button>
          <div style="display:flex;gap:8px;flex-wrap:wrap;flex:1;justify-content:flex-end">
            ${ex.idx < ex.questions.length - 1
              ? `<button class="duo-btn rac sm" data-act="examJump" data-i="${ex.idx + 1}">السؤال التالي</button>`
              : ''}
            <button class="duo-btn emerald sm" data-act="submitExam">${IC.check} تسليم وتصحيح الامتحان</button>
          </div>
        </div>
      </main>
    `;
  }

  // ---- View 5: Clean Dedicated Settings Screen ----
  function renderSettings() {
    return `
      <main class="container">
        <div class="set-head">
          <div style="display:flex;align-items:center;gap:10px">
            ${raccoonSVG('idle', 48)}
            <div>
              <h1 style="font-size:19px;font-weight:900">الإعدادات</h1>
              <div class="set-note">تُحفظ تلقائيًا على جهازك</div>
            </div>
          </div>
          <button class="duo-btn sm soft" data-act="go" data-v="path">${IC.back} رجوع للمسار</button>
        </div>

        <div class="set-stack">
          <div class="set-card">
            <div class="set-label">المظهر والألوان</div>
            <div class="seg-row">
              <button class="seg-btn ${state.theme === 'dark' ? 'active' : ''}" data-act="setTheme" data-val="dark">${IC.moon} داكن مريح</button>
              <button class="seg-btn ${state.theme === 'light' ? 'active' : ''}" data-act="setTheme" data-val="light">${IC.sun} فاتح مريح</button>
            </div>
          </div>

          <div class="set-card">
            <div class="set-label">المؤثرات الصوتية</div>
            <div class="seg-row">
              <button class="seg-btn ${state.sound ? 'active' : ''}" data-act="setSound" data-val="1">${IC.vol} مفعّلة</button>
              <button class="seg-btn ${!state.sound ? 'active' : ''}" data-act="setSound" data-val="0">${IC.mute} صامت</button>
            </div>
          </div>

          <div class="set-card">
            <div class="set-label">حجم خط القراءة</div>
            <div class="seg-row">
              <button class="seg-btn ${!state.fontLg ? 'active' : ''}" data-act="setFont" data-val="0">عادي</button>
              <button class="seg-btn ${state.fontLg ? 'active' : ''}" data-act="setFont" data-val="1">كبير ومريح للعين</button>
            </div>
          </div>

          <div class="set-card danger">
            <div class="set-label" style="color:var(--red-text)">إعادة ضبط التقدم بالكامل</div>
            <div class="set-note">يحذف جميع الدروس المكتملة، النقاط، الأخطاء، ونتائج الامتحان لتبدأ من الصفر.</div>
            ${!state.resetStep
              ? `<button class="duo-btn sm red" style="justify-self:start" data-act="askReset">${IC.trash} تصفير التقدم بالكامل</button>`
              : `<div class="danger-box">
                  <div class="danger-warn">هل أنت متأكد تمامًا من مسح كل تقدمك؟ لا يمكن التراجع عن هذه الخطوة.</div>
                  <div style="display:flex;gap:8px;flex-wrap:wrap">
                    <button class="duo-btn sm red" data-act="confirmReset">نعم، امسح كل التقدم</button>
                    <button class="duo-btn sm soft" data-act="cancelReset">إلغاء</button>
                  </div>
                </div>`}
          </div>
        </div>
      </main>
    `;
  }

  // ---- Zero-Flicker Master Renderer ----
  function render() {
    applyThemeAndFont();
    renderHeader();
    renderMobileNav();

    const main = document.getElementById('appMain');
    const navKey = state.view === 'lesson'
      ? `lesson-${state.session?.lessonId}-${state.session?.idx}-${state.session?.done}`
      : state.view === 'labs'
      ? `labs-${state.labTab}-${state.guideUnit}-${state.compareIdx}`
      : state.view === 'exam'
      ? `exam-${state.exam ? `${state.exam.idx}-${state.exam.submitted}` : 'landing'}`
      : state.view;

    let html = '';
    if (state.view === 'path') html = renderPath();
    else if (state.view === 'lesson') html = renderLesson();
    else if (state.view === 'labs') html = renderLabs();
    else if (state.view === 'exam') html = renderExam();
    else if (state.view === 'settings') html = renderSettings();

    const animate = navKey !== lastNavKey;
    lastNavKey = navKey;
    main.innerHTML = animate ? `<div class="anim-view">${html}</div>` : html;
    renderDrawer();
  }

  // ---- Zero-Flicker Live Input Listener for Exam Textareas ----
  document.addEventListener('input', (e) => {
    const ta = e.target;
    if (!ta || !ta.dataset || !state.exam) return;
    if (ta.dataset.essayEid) {
      const eid = ta.dataset.essayEid;
      state.exam.essayDrafts[eid] = ta.value;
      const wc = wordCount(ta.value);
      const badge = document.getElementById(`essayWc_${eid}`);
      if (badge) {
        badge.textContent = wc >= 50 ? `تفصيل ممتاز (${wc} كلمة) ✓` : `الكلمات: ${wc} / 50`;
        badge.className = `pill ${wc >= 50 ? 'emerald' : 'slate'}`;
      }
      const bar = document.getElementById(`essayWcBar_${eid}`);
      if (bar) {
        bar.style.width = `${Math.min(100, Math.round((wc / 50) * 100))}%`;
        bar.className = `wc-meter-fill ${wc >= 50 ? 'good' : ''}`;
      }
      saveState();
    }
  });

  // ---- Central Click Delegation ----
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-act]');
    if (!btn || btn.disabled) return;
    const act = btn.dataset.act;

    if (act === 'go') {
      playTone('tap');
      state.view = btn.dataset.v;
      state.resetStep = false;
      saveState(); render();
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }

    if (act === 'startLesson') { startLesson(btn.dataset.id); return; }
    if (act === 'resumeLesson') { state.view = 'lesson'; saveState(); render(); return; }
    if (act === 'startMistakes') { startMistakesSession(); return; }

    if (act === 'openGuide') {
      playTone('tap');
      state.view = 'labs'; state.labTab = 'guide'; state.guideUnit = btn.dataset.unit || 'u1';
      saveState(); render(); window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }
    if (act === 'openLab') {
      playTone('tap');
      state.view = 'labs'; state.labTab = btn.dataset.tab;
      saveState(); render(); window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }
    if (act === 'pickGuide') {
      playTone('tap');
      state.guideUnit = btn.dataset.unit;
      saveState(); render();
      return;
    }

    // Interactive Learn Cards
    if (act === 'toggleSelfTest') {
      playTone('tap');
      state.selfTest = !state.selfTest;
      state.revealedCards = {};
      saveState(); render();
      return;
    }
    if (act === 'revealCard') {
      playTone('tap');
      state.revealedCards[btn.dataset.key] = true;
      saveState(); render();
      return;
    }
    if (act === 'toggleMaster') {
      playTone('tap');
      const k = btn.dataset.key;
      state.masteredCards[k] = !state.masteredCards[k];
      saveState(); render();
      return;
    }

    // Lesson Step Actions
    if (act === 'toggleHint' && state.session) {
      playTone('tap');
      state.session.showHint = !state.session.showHint;
      saveState(); render();
      return;
    }

    if (act === 'pickPair' && state.session) {
      const step = state.session.steps[state.session.idx];
      if (!step || step.type !== 'pairs') return;
      const side = btn.dataset.side;
      const id = Number(btn.dataset.id);
      step.badPair = null;
      if (side === 'L') step.selL = step.selL === id ? null : id;
      else step.selR = step.selR === id ? null : id;

      if (step.selL !== null && step.selR !== null) {
        if (step.selL === step.selR) {
          playTone('ok');
          step.matched.push(step.selL);
          step.selL = null; step.selR = null;
          if (step.matched.length === step.left.length) {
            state.session.answered = 'ok';
            state.session.xpEarned += 15;
            state.xp += 15;
            showXpToast('+15 XP');
          }
        } else {
          playTone('no');
          step.badPair = { l: step.selL, r: step.selR };
          step.selL = null; step.selR = null;
        }
      } else {
        playTone('tap');
      }
      saveState(); render();
      return;
    }

    if (act === 'answer' && state.session && !state.session.answered) {
      const s = state.session;
      const step = s.steps[s.idx];
      const val = Number(btn.dataset.val);
      const isOk = val === step.answer;
      s.picked = val;
      s.answered = isOk ? 'ok' : 'no';
      s.totalGraded++;
      if (isOk) {
        playTone('ok');
        s.correctCount++;
        s.combo++;
        if (s.combo > s.maxCombo) s.maxCombo = s.combo;
        const pts = s.combo >= 3 ? 15 : 10;
        s.xpEarned += pts; state.xp += pts;
        showXpToast(`+${pts} XP`);
        state.mistakes = state.mistakes.filter(m => m.id !== step.id);
      } else {
        playTone('no');
        s.combo = 0;
        if (!state.mistakes.some(m => m.id === step.id)) {
          state.mistakes.push({ id: step.id, type: step.type, prompt: step.prompt, options: step.options, answer: step.answer, hint: step.hint, exp: step.exp });
        }
      }
      saveState(); render();
      return;
    }

    if (act === 'nextStep' && state.session) {
      const s = state.session;
      playTone('tap');
      if (s.idx < s.steps.length - 1) {
        s.idx++;
        s.answered = null; s.picked = null; s.showHint = false;
        saveState(); render();
        window.scrollTo({ top: 0, behavior: 'instant' });
      } else {
        s.done = true;
        if (s.lessonId !== '__mistakes__' && !state.completedLessons.includes(s.lessonId)) {
          state.completedLessons.push(s.lessonId);
        }
        state.xp += 25; s.xpEarned += 25;
        playTone('win');
        saveState(); render();
        burstConfetti();
        window.scrollTo({ top: 0, behavior: 'instant' });
      }
      return;
    }

    // Essay Bank Actions
    if (act === 'toggleEssayReveal') {
      playTone('tap');
      state.revealedEssays[btn.dataset.id] = !state.revealedEssays[btn.dataset.id];
      saveState(); render();
      return;
    }
    if (act === 'toggleEssayMaster') {
      playTone('ok');
      state.masteredEssays[btn.dataset.id] = !state.masteredEssays[btn.dataset.id];
      saveState(); render();
      return;
    }

    // Compare Lab Actions
    if (act === 'pickCompareIdx') {
      playTone('tap');
      state.compareIdx = Number(btn.dataset.i);
      saveState(); render();
      return;
    }
    if (act === 'tryCompare') {
      const item = DATA.compareLab[state.compareIdx];
      if (!item) return;
      const i = Number(btn.dataset.i);
      if (i === item.answer) {
        playTone('ok');
        if (state.compareSolved[item.id] !== true) { state.xp += 10; showXpToast('+10 XP'); }
        state.compareSolved[item.id] = true;
      } else {
        playTone('no');
        state.compareSolved[item.id] = i;
      }
      saveState(); render();
      return;
    }

    // Official 50-Mark Exam Actions
    if (act === 'startExam') { startMockExam(); return; }
    if (act === 'practiceExamMistakes') { startExamMistakesSession(); return; }
    if (act === 'toggleExamPal' && state.exam) {
      state.exam.paletteOpen = !state.exam.paletteOpen;
      saveState(); render();
      return;
    }
    if (act === 'toggleExamFlag' && state.exam) {
      playTone('tap');
      if (!state.exam.flagged) state.exam.flagged = {};
      state.exam.flagged[state.exam.idx] = !state.exam.flagged[state.exam.idx];
      saveState(); render();
      return;
    }
    if (act === 'toggleExamPillars' && state.exam) {
      playTone('tap');
      if (!state.exam.showPillars) state.exam.showPillars = {};
      const pid = btn.dataset.pid;
      state.exam.showPillars[pid] = !state.exam.showPillars[pid];
      saveState(); render();
      return;
    }
    if (act === 'setExamReview' && state.exam) {
      playTone('tap');
      state.exam.reviewFilter = btn.dataset.val;
      saveState(); render();
      return;
    }
    if (act === 'examJump' && state.exam) {
      playTone('tap');
      state.exam.idx = Number(btn.dataset.i);
      saveState(); render();
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }
    if (act === 'examPick' && state.exam) {
      playTone('tap');
      state.exam.answers[state.exam.idx] = Number(btn.dataset.val);
      saveState(); render();
      return;
    }
    if (act === 'togglePickEssay' && state.exam && !state.exam.submitted) {
      playTone('tap');
      const eid = btn.dataset.eid;
      const cur = (state.exam.pickedEssays || []).slice();
      if (!cur.includes(eid)) {
        // Keep 2 picked essays smoothly: swap out the second slot (or whichever has fewer words written)
        if (cur.length >= 2) {
          const wc0 = wordCount(state.exam.essayDrafts[cur[0]] || '');
          const wc1 = wordCount(state.exam.essayDrafts[cur[1]] || '');
          if (wc0 < wc1) cur[0] = eid;
          else cur[1] = eid;
        } else {
          cur.push(eid);
        }
        state.exam.pickedEssays = cur;
      }
      saveState(); render();
      return;
    }
    if (act === 'gradeEssay' && state.exam && state.exam.submitted) {
      playTone('tap');
      if (!state.exam.essayGrades) state.exam.essayGrades = {};
      state.exam.essayGrades[btn.dataset.eid] = Number(btn.dataset.v);
      const s = calcExamSummary(state.exam);
      if (state.bestExamScore === null || s.totalScore > state.bestExamScore) state.bestExamScore = s.totalScore;
      saveState(); render();
      return;
    }
    if (act === 'submitExam' && state.exam) {
      state.exam.submitted = true;
      if (!state.exam.essayGrades) state.exam.essayGrades = {};
      (state.exam.pickedEssays || []).slice(0, 2).forEach(eid => {
        const ew = wordCount(state.exam.essayDrafts[eid] || '');
        state.exam.essayGrades[eid] = ew >= 50 ? 5 : ew >= 25 ? 4 : ew >= 12 ? 2 : 0;
      });
      const s = calcExamSummary(state.exam);
      if (state.bestExamScore === null || s.totalScore > state.bestExamScore) state.bestExamScore = s.totalScore;
      state.xp += Math.round(s.totalScore * 3);
      playTone('win');
      saveState(); render();
      burstConfetti();
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }

    // Settings Actions
    if (act === 'setTheme') { state.theme = btn.dataset.val; playTone('tap'); saveState(); render(); return; }
    if (act === 'setSound') { state.sound = btn.dataset.val === '1'; playTone('tap'); saveState(); render(); return; }
    if (act === 'setFont')  { state.fontLg = btn.dataset.val === '1'; playTone('tap'); saveState(); render(); return; }
    if (act === 'askReset') { state.resetStep = true; playTone('tap'); render(); return; }
    if (act === 'cancelReset') { state.resetStep = false; render(); return; }
    if (act === 'confirmReset') {
      const keepTheme = state.theme;
      const keepSound = state.sound;
      const keepFont = state.fontLg;
      localStorage.removeItem(STORAGE_KEY);
      state = { ...structuredClone(DEFAULT_STATE), theme: keepTheme, sound: keepSound, fontLg: keepFont };
      saveState(); render();
      showXpToast('تم تصفير التقدم بنجاح');
      return;
    }
  });

  // ---- Boot ----
  render();
})();
