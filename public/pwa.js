/* PWA Installer, Service Worker Registrar & Non-Blocking UX — Introduction to Journalism */
(() => {
  'use strict';
  const APP_NAME = "Introduction to Journalism";
  const SHORT_NAME = "Journalism";
  const ACCENT = "#647cd6";
  const ACCENT_DARK = "#475eb5";
  const ACCENT_FG = "#ffffff";
  const DISMISS_KEY = "raccoon_pwa_dismiss_v2";

  // 1. Register Service Worker cleanly
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js', { scope: '/' }).catch(() => {});
    });
  }

  // 2. Environment detection
  const isStandalone = () =>
    window.matchMedia('(display-mode: standalone)').matches ||
    window.navigator.standalone === true;

  const isMobileViewport = () => window.matchMedia('(max-width: 760px)').matches;

  const ua = navigator.userAgent || '';
  const isIOS = /iPad|iPhone|iPod/.test(ua) && !window.MSStream;
  const isSafari = /Safari/.test(ua) && !/CriOS|FxiOS|EdgiOS|OPiOS/.test(ua);
  const isIOSSafari = isIOS && isSafari;

  let deferredPrompt = null;
  let installed = isStandalone();
  let iosGuideOpen = false;

  function wasRecentlyDismissed() {
    try {
      const ts = Number(localStorage.getItem(DISMISS_KEY) || 0);
      return ts && (Date.now() - ts) < 7 * 24 * 60 * 60 * 1000;
    } catch { return false; }
  }

  function markDismissed() {
    try { localStorage.setItem(DISMISS_KEY, String(Date.now())); } catch {}
  }

  // 3. Clean, Zero-Overlay Mobile + Subtle Desktop Corner Styles
  const style = document.createElement('style');
  style.id = 'pwaStyles';
  style.textContent = `
    /* Inline slim card inside normal mobile flow — NEVER covers any content! */
    .pwa-inline {
      background: var(--surface, #24262c);
      border: 1px solid var(--border-strong, rgba(255,255,255,0.14));
      border-radius: 16px;
      padding: 11px 13px;
      margin-bottom: 14px;
      display: flex;
      flex-direction: column;
      gap: 9px;
      font-family: var(--font-ar, 'Cairo', sans-serif);
      direction: rtl;
    }
    .pwa-inline-row {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    /* Desktop-only neat floating card tucked cleanly in the outer left margin */
    .pwa-desk {
      position: fixed;
      bottom: 18px;
      left: 18px;
      z-index: 55;
      width: 286px;
      background: color-mix(in srgb, var(--surface, #24262c) 96%, transparent);
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
      color: var(--text, #f5f5f7);
      border: 1px solid var(--border-strong, rgba(255,255,255,0.15));
      border-radius: 16px;
      padding: 11px 13px;
      box-shadow: 0 12px 28px -10px rgba(0, 0, 0, 0.45);
      display: flex;
      flex-direction: column;
      gap: 9px;
      font-family: var(--font-ar, 'Cairo', sans-serif);
      direction: rtl;
    }
    @media (max-width: 1180px) {
      .pwa-desk { display: none !important; }
    }
    .pwa-ic {
      width: 34px;
      height: 34px;
      border-radius: 9px;
      flex-shrink: 0;
      border: 1px solid var(--border, rgba(255,255,255,0.1));
    }
    .pwa-title {
      font-size: 13px;
      font-weight: 900;
      line-height: 1.3;
      color: var(--text, #f5f5f7);
    }
    .pwa-en {
      direction: ltr;
      unicode-bidi: isolate;
      display: inline-block;
    }
    .pwa-sub {
      font-size: 11.5px;
      font-weight: 700;
      color: var(--text-3, #9ca3af);
      line-height: 1.4;
    }
    .pwa-install-btn {
      min-height: 34px;
      padding: 6px 13px;
      border-radius: 10px;
      background: ${ACCENT};
      color: ${ACCENT_FG};
      border: 1.5px solid ${ACCENT_DARK};
      border-bottom-width: 3px;
      font-weight: 900;
      font-size: 12px;
      white-space: nowrap;
      cursor: pointer;
    }
    .pwa-install-btn:active { transform: translateY(1px); border-bottom-width: 2px; }
    .pwa-close-btn {
      width: 30px;
      height: 30px;
      border-radius: 9px;
      background: var(--surface-2, rgba(255,255,255,0.08));
      color: var(--text-3, #9ca3af);
      border: 1px solid var(--border, rgba(255,255,255,0.1));
      font-weight: 900;
      font-size: 13px;
      cursor: pointer;
      display: grid;
      place-items: center;
      flex-shrink: 0;
    }
    .pwa-ios-tip {
      font-size: 12px;
      font-weight: 700;
      line-height: 1.7;
      padding: 8px 10px;
      border-radius: 10px;
      background: var(--surface-2, rgba(255,255,255,0.06));
      color: var(--text-2, #d1d5db);
    }
    /* Non-blocking 2-second toast that fades out automatically */
    @keyframes pwaToastFade {
      0%   { opacity: 0; transform: translate(-50%, -8px); }
      12%  { opacity: 1; transform: translate(-50%, 0); }
      82%  { opacity: 1; transform: translate(-50%, 0); }
      100% { opacity: 0; transform: translate(-50%, -8px); }
    }
    .pwa-net-toast {
      position: fixed;
      top: 62px;
      left: 50%;
      z-index: 95;
      padding: 6px 14px;
      border-radius: 999px;
      background: var(--surface, #24262c);
      color: var(--text, #f5f5f7);
      border: 1px solid ${ACCENT};
      font-family: var(--font-ar, 'Cairo', sans-serif);
      font-size: 12px;
      font-weight: 800;
      box-shadow: 0 8px 20px rgba(0,0,0,0.35);
      white-space: nowrap;
      pointer-events: none;
      animation: pwaToastFade 2200ms ease forwards;
    }
    .pwa-set-btn {
      justify-self: start;
      min-height: 40px;
      padding: 8px 16px;
      border-radius: 12px;
      background: ${ACCENT};
      color: ${ACCENT_FG};
      border: 1.5px solid ${ACCENT_DARK};
      border-bottom-width: 3px;
      font-weight: 900;
      font-size: 13px;
      cursor: pointer;
    }
    .pwa-set-btn:active { transform: translateY(1px); border-bottom-width: 2px; }
  `;
  document.head.appendChild(style);

  async function triggerInstall() {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      try {
        const res = await deferredPrompt.userChoice;
        if (res && res.outcome === 'accepted') {
          installed = true;
          clearAllPrompts();
        }
      } catch {}
      deferredPrompt = null;
      syncUI();
      return;
    }
    if (isIOSSafari) {
      iosGuideOpen = !iosGuideOpen;
      syncUI();
    }
  }

  function clearAllPrompts() {
    const d = document.getElementById('pwaDeskCard');
    if (d) d.remove();
    const m = document.getElementById('pwaInlineCard');
    if (m) m.remove();
  }

  // 4A. Desktop wide-screen neat outer-margin card (only on wide PC >= 1181px so it NEVER overlaps the 780px column!)
  function syncDesktopPrompt() {
    const old = document.getElementById('pwaDeskCard');
    if (installed || wasRecentlyDismissed() || !deferredPrompt || window.innerWidth <= 1180) {
      if (old) old.remove();
      return;
    }
    if (old) return;
    const card = document.createElement('div');
    card.id = 'pwaDeskCard';
    card.className = 'pwa-desk';
    card.innerHTML = `
      <div class="pwa-inline-row">
        <img class="pwa-ic" src="/icon-192.png" alt="" />
        <div style="min-width:0;flex:1">
          <div class="pwa-title">تثبيت <span class="pwa-en">${SHORT_NAME}</span></div>
          <div class="pwa-sub">يعمل كتطبيق بدون إنترنت ✓</div>
        </div>
        <button class="pwa-close-btn" id="pwaDeskClose" aria-label="إغلاق">✕</button>
      </div>
      <button class="pwa-install-btn" style="width:100%" id="pwaDeskGo">تثبيت على الجهاز</button>
    `;
    document.body.appendChild(card);
    card.querySelector('#pwaDeskClose').addEventListener('click', () => {
      markDismissed();
      clearAllPrompts();
    });
    card.querySelector('#pwaDeskGo').addEventListener('click', triggerInstall);
  }

  // 4B. Mobile & compact screens: sleek INLINE card right under .hero-card (ZERO overlay, ZERO blocking!)
  function syncInlinePrompt() {
    const hero = document.querySelector('#appMain .hero-card');
    const existing = document.getElementById('pwaInlineCard');
    const shouldShow = !installed && !wasRecentlyDismissed() && (deferredPrompt || isIOSSafari) && window.innerWidth <= 1180;

    if (!hero || !shouldShow) {
      if (existing) existing.remove();
      return;
    }

    const html = `
      <div class="pwa-inline-row">
        <img class="pwa-ic" src="/icon-192.png" alt="" />
        <div style="min-width:0;flex:1">
          <div class="pwa-title">ثبّت <span class="pwa-en">${SHORT_NAME}</span> كتطبيق</div>
          <div class="pwa-sub">يفتح بسرعة ويعمل بدون إنترنت ✓</div>
        </div>
        <button class="pwa-install-btn" id="pwaInlineGo">${isIOSSafari ? (iosGuideOpen ? 'إخفاء' : 'تثبيت') : 'تثبيت'}</button>
        <button class="pwa-close-btn" id="pwaInlineClose" aria-label="إغلاق">✕</button>
      </div>
      ${iosGuideOpen ? '<div class="pwa-ios-tip">في Safari: اضغط زر المشاركة <b>⬆️</b> بالأسفل ثم اختر <b>«إضافة إلى الشاشة الرئيسية»</b>.</div>' : ''}
    `;

    let card = existing;
    if (!card) {
      card = document.createElement('div');
      card.id = 'pwaInlineCard';
      card.className = 'pwa-inline';
      hero.insertAdjacentElement('afterend', card);
    }
    card.innerHTML = html;
    card.querySelector('#pwaInlineClose').addEventListener('click', () => {
      markDismissed();
      clearAllPrompts();
    });
    card.querySelector('#pwaInlineGo').addEventListener('click', triggerInstall);
  }

  // 5. Settings Screen PWA Card (always clean & accessible)
  function syncSettingsCard() {
    const stack = document.querySelector('.set-stack');
    if (!stack) return;
    let card = document.getElementById('pwaSettingsCard');
    if (!card) {
      card = document.createElement('div');
      card.id = 'pwaSettingsCard';
      card.className = 'set-card';
      const danger = stack.querySelector('.set-card.danger');
      if (danger) stack.insertBefore(card, danger);
      else stack.appendChild(card);
    }

    if (installed) {
      card.innerHTML = `
        <div class="set-label">تطبيق <span class="pwa-en">${APP_NAME}</span></div>
        <div class="set-note">التطبيق مثبّت بالفعل على جهازك ويعمل <b style="color:${ACCENT}">بدون إنترنت ✓</b> مع حفظ تلقائي لكل تقدمك.</div>
      `;
    } else if (deferredPrompt) {
      card.innerHTML = `
        <div class="set-label">تثبيت <span class="pwa-en">${APP_NAME}</span> كتطبيق</div>
        <div class="set-note">ثبّت المنصة على الشاشة الرئيسية لتفتح فورًا وتعمل <b>بدون إنترنت</b> حتى في الطريق للجنة الامتحان.</div>
        <button class="pwa-set-btn" id="pwaSetInstallBtn">تثبيت التطبيق الآن (يعمل أوفلاين)</button>
      `;
      card.querySelector('#pwaSetInstallBtn').addEventListener('click', triggerInstall);
    } else if (isIOSSafari) {
      card.innerHTML = `
        <div class="set-label">تثبيت <span class="pwa-en">${APP_NAME}</span> على iPhone / iPad</div>
        <div class="set-note">اضغط زر المشاركة <b>⬆️</b> أسفل Safari ثم اختر <b>«إضافة إلى الشاشة الرئيسية»</b> ليعمل التطبيق بدون إنترنت.</div>
      `;
    } else {
      card.innerHTML = `
        <div class="set-label">العمل بدون إنترنت وتثبيت التطبيق (PWA)</div>
        <div class="set-note">المنصة تدعم العمل <b>أوفلاين</b> تلقائيًا بعد أول زيارة. لتثبيتها افتح قائمة المتصفح واختر <b>«تثبيت التطبيق / Install App»</b>.</div>
      `;
    }
  }

  function syncUI() {
    syncDesktopPrompt();
    syncInlinePrompt();
    syncSettingsCard();
  }

  const appMain = document.getElementById('appMain');
  if (appMain) {
    let raf = 0;
    new MutationObserver(() => {
      if (raf) return;
      raf = requestAnimationFrame(() => { raf = 0; syncUI(); });
    }).observe(appMain, { childList: true });
  }
  window.addEventListener('resize', syncUI);
  syncUI();

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    syncUI();
  });

  window.addEventListener('appinstalled', () => {
    installed = true;
    deferredPrompt = null;
    clearAllPrompts();
    syncSettingsCard();
  });

  // 6. Brief 2-Second Non-Blocking Toast (auto-vanishes — NEVER sticky!)
  let netTimer = null;
  function showNetToast(msg) {
    const old = document.getElementById('pwaNetToast');
    if (old) old.remove();
    const el = document.createElement('div');
    el.id = 'pwaNetToast';
    el.className = 'pwa-net-toast';
    el.textContent = msg;
    document.body.appendChild(el);
    if (netTimer) clearTimeout(netTimer);
    netTimer = setTimeout(() => {
      const cur = document.getElementById('pwaNetToast');
      if (cur) cur.remove();
    }, 2250);
  }

  window.addEventListener('offline', () => showNetToast('وضع بدون إنترنت · المنصة شغالة أوفلاين ✓'));
  window.addEventListener('online', () => showNetToast('عاد الاتصال بالإنترنت ✓'));
  if (!navigator.onLine) showNetToast('وضع بدون إنترنت · المنصة شغالة أوفلاين ✓');
})();
