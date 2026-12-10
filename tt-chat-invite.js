/* Tupi Tour chat invite. Own static card.
   - The invite card appears on its own on every visit (sessionStorage: closing with X hides it only for the rest of that browsing session).
   - The avatar pulses gently to draw attention (respects prefers-reduced-motion).
   - Botpress preloads in the background right after the page loads, so the first tap opens the chat instantly;
     Botpress's own launcher stays hidden until the visitor opens the chat once.
   - If the chat cannot load, a note offers WhatsApp instead. */
(function () {
  var INJECT = 'https://cdn.botpress.cloud/webchat/v5.0/inject.js';
  var CONFIG = 'https://files.bpcontent.cloud/2026/11/28/15/20261128155254-0LRGK51X.js';
  var KEY = 'tt_chat_invite_closed';
  var IMG = 'data:image/webp;base64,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';
  var WIDE = false;
  var closed = false; try { closed = !!sessionStorage.getItem(KEY); } catch (e) {}
  var l = (document.documentElement.lang || 'en').slice(0, 2).toLowerCase();
  var TX = {
    pt: ['Vamos planejar a sua viagem?', 'Conversar', 'Assistente virtual (IA). Suas mensagens são processadas pela Botpress, em geral nos EUA. Não escreva dados sensíveis.', 'Política de Privacidade', '/#privacy', 'Fechar', 'Como posso te ajudar?', 'Assistente de IA. Mensagens processadas pela Botpress (EUA). Não envie dados sensíveis.'],
    es: ['¡Vamos a planear tu viaje!', 'Chatear', 'Asistente virtual (IA). Tus mensajes son procesados por Botpress, por lo general en EE. UU. No escribas datos sensibles.', 'Política de Privacidad', '/es/#privacy', 'Cerrar', '¿En qué puedo ayudarte?', 'Asistente de IA. Mensajes procesados por Botpress (EE. UU.). No escribas datos sensibles.'],
    en: ['Let\'s plan your trip!', 'Chat', 'Virtual assistant (AI). Your messages are processed by Botpress, generally in the US. Do not type sensitive data.', 'Privacy Policy', '/#privacy', 'Close', 'How can I help you?', 'AI assistant. Messages processed by Botpress (US). Do not type sensitive data.']
  };
  var T = TX[l] || TX.en;
  var FONT = 'system-ui,-apple-system,Segoe UI,Roboto,sans-serif';
  var started = false, card = null, pill = null, banner = null;
  function findBanner() {
    var out = null;
    [].slice.call(document.querySelectorAll('button')).forEach(function (b) {
      if (!/^(decline|rechazar|recusar)/i.test((b.textContent || '').trim())) return;
      var e = b; while (e && getComputedStyle(e).position !== 'fixed') e = e.parentElement;
      if (e && e.offsetHeight) out = e;
    });
    return out;
  }
  function offset() {
    var off = 16, e = findBanner();
    var nv = document.querySelector('nav a[data-cta]'); nv = nv && nv.parentElement; if (nv && getComputedStyle(nv).position === 'fixed' && nv.offsetHeight) off = Math.max(off, nv.offsetHeight + 12);
    if (e && e.getBoundingClientRect().top < innerHeight) off = Math.max(off, innerHeight - e.getBoundingClientRect().top + 12);
    return off + 'px';
  }
  var wasOpen = false;
  function chatIsOpen() {
    var h = document.getElementById('fab-root'); var c = h && h.shadowRoot; if (!c) return false;
    return [].slice.call(c.querySelectorAll('*')).some(function (x) { var r = x.getBoundingClientRect(); return r.width > 250 && r.height > 300; });
  }
  function modalOpen() { var m = document.getElementById('privacyModal'); return !!(m && m.classList.contains('open')); }
  /* Botpress own launcher (after the chat was opened once) sits bottom-right and used to cover the cart, WhatsApp and bottom contact bar: lift it above them and above the cookie banner; leave it alone while the chat is open. */
  function lift() {
    var h = document.getElementById('fab-root'), sr = h && h.shadowRoot, w = sr && sr.querySelector('.bpFabWrapper'); if (!w) return;
    if (chatIsOpen()) { w.style.removeProperty('bottom'); ['right','transform','transform-origin'].forEach(function (k) { w.style.removeProperty(k); }); return; }
    if (innerWidth <= 1279) return;
    ['right', 'transform', 'transform-origin'].forEach(function (k) { w.style.removeProperty(k); });
    var top = innerHeight;
    [].slice.call(document.querySelectorAll('.wa-float,.cart-icon,.qbar')).forEach(function (e) { if (!e.offsetWidth) return; var r = e.getBoundingClientRect(); if (r.right > innerWidth - 120 && r.bottom > innerHeight - 260) top = Math.min(top, r.top); });
    var b = findBanner(); if (b && b.offsetHeight) top = Math.min(top, b.getBoundingClientRect().top);
    if (top < innerHeight) w.style.setProperty('bottom', Math.max(24, innerHeight - top + 12) + 'px', 'important'); else w.style.removeProperty('bottom');
  }
  /* Floating controls (chat launcher, WhatsApp, cart): never stack over the page or sit under the cookie notice. Narrow screens: one reserved bottom bar (page gets matching bottom padding). Wider screens: the stack moves up above the cookie notice. */
  (function () { if (document.getElementById('tt-foot')) return; var st = document.createElement('style'); st.id = 'tt-foot'; st.textContent = '@media (min-width:1280px){footer{padding-right:max(5vw,112px)!important}}'; document.head.appendChild(st); })();
  (function () { if (document.getElementById('tt-pulse')) return; var st = document.createElement('style'); st.id = 'tt-pulse'; st.textContent = '@media (prefers-reduced-motion: no-preference){@keyframes ttPulse{0%{box-shadow:0 3px 12px rgba(0,0,0,.2),0 0 0 0 rgba(31,143,78,.55)}70%{box-shadow:0 3px 12px rgba(0,0,0,.2),0 0 0 16px rgba(31,143,78,0)}100%{box-shadow:0 3px 12px rgba(0,0,0,.2),0 0 0 0 rgba(31,143,78,0)}}#tt-fab [data-av]{animation:ttPulse 2.2s ease-out infinite}}'; document.head.appendChild(st); })();
  function dock() {
    var h = document.getElementById('fab-root'), sr = h && h.shadowRoot, w = sr && sr.querySelector('.bpFabWrapper');
    var wa = document.querySelector('.wa-float'), ct = document.querySelector('.cart-icon'), dk = document.getElementById('tt-dock');
    var own = [].slice.call(document.querySelectorAll('.qbar')).filter(function (q) { return q.id !== 'tt-dock' && getComputedStyle(q).position === 'fixed' && q.offsetHeight; })[0];
    var mobile = innerWidth <= 1279, open = chatIsOpen(), P = 'important';
    function clr(e, props) { if (e) props.forEach(function (k) { e.style.removeProperty(k); }); }
    var ALL = ['position', 'bottom', 'right', 'left', 'transform', 'transform-origin'];
    if (!mobile || open) {
      if (dk) { dk.remove(); dk = null; document.body.style.removeProperty('padding-bottom'); window.dispatchEvent(new Event('resize')); }
      if (own) own.style.removeProperty('padding-right');
      clr(wa, ALL); clr(ct, ALL);
      if (!mobile && !open) {
        var b = findBanner(), bh = b && b.offsetHeight ? Math.max(0, innerHeight - b.getBoundingClientRect().top) : 0;
        [wa, ct].forEach(function (e) { if (!e || !e.offsetWidth) return; var b0 = parseFloat(getComputedStyle(e).bottom) || 0; if (bh) e.style.setProperty('bottom', (b0 + bh) + 'px', P); });
      }
      return;
    }
    /* mobile, chat closed */
    var BW = 64;
    if (own) {
      own.style.setProperty('padding-right', '64px');
      if (w) { w.style.setProperty('right', '8px', P); w.style.setProperty('bottom', Math.max(4, (own.offsetHeight - 48) / 2) + 'px', P); w.style.setProperty('transform', 'scale(.75)', P); w.style.setProperty('transform-origin', 'bottom right', P); }
      return;
    }
    if (!wa && !ct && !w) return;
    if (!dk) {
      dk = document.createElement('div'); dk.id = 'tt-dock'; dk.className = 'qbar';
      dk.style.cssText = 'position:fixed;left:0;right:0;bottom:0;height:' + BW + 'px;z-index:399;background:#fff;border-top:1px solid #ddd;box-shadow:0 -4px 14px rgba(0,0,0,.08)';
      document.body.appendChild(dk); document.body.style.setProperty('padding-bottom', BW + 'px'); window.dispatchEvent(new Event('resize'));
    }
    var x = 12;
    [ct, wa].forEach(function (e) { if (!e) return; e.style.setProperty('position', 'fixed', P); e.style.setProperty('bottom', Math.round((BW - e.offsetHeight) / 2) + 'px', P); e.style.setProperty('right', x + 'px', P); e.style.removeProperty('left'); x += e.offsetWidth + 10; });
    if (w) { w.style.setProperty('right', x + 'px', P); w.style.setProperty('bottom', '8px', P); w.style.setProperty('transform', 'scale(.75)', P); w.style.setProperty('transform-origin', 'bottom right', P); }
  }
  function load(src, cb, err) { var s = document.createElement('script'); s.src = src; s.charset = 'utf-8'; s.onload = cb; s.onerror = err; document.head.appendChild(s); }
  function chatOpenLayout(open) {
    var e = findBanner() || banner;
    if (open && e) { banner = e; e.setAttribute('data-tt-z', e.style.zIndex || ''); e.style.zIndex = '1'; }
    else if (!open && banner) { banner.style.zIndex = banner.getAttribute('data-tt-z') || ''; }
  }
  var NT = {
    pt: ['Abrindo o chat...', 'O chat está demorando. Fale conosco pelo WhatsApp:', 'Abrir WhatsApp'],
    es: ['Abriendo el chat...', 'El chat está tardando. Escríbenos por WhatsApp:', 'Abrir WhatsApp'],
    en: ['Opening the chat...', 'The chat is taking a while. Message us on WhatsApp:', 'Open WhatsApp']
  };
  var N = NT[l] || NT.en, note = null, noteTimer = null;
  function noteRemove() { if (noteTimer) { clearTimeout(noteTimer); noteTimer = null; } if (note) { note.remove(); note = null; } }
  function noteShow(slow) {
    if (!fab) return;
    if (!note) { note = document.createElement('div'); note.id = 'tt-note'; note.setAttribute('role', 'status'); document.body.appendChild(note); }
    var r = fab.getBoundingClientRect(), bot = Math.max(8, innerHeight - r.top + 8);
    note.style.cssText = 'position:fixed;z-index:2147482001;right:12px;bottom:' + bot + 'px;max-width:min(280px,calc(100vw - 24px));background:#fff;color:#222;border:1px solid #e3e0d8;border-radius:12px;box-shadow:0 3px 14px rgba(0,0,0,.18);padding:10px 12px;font:14px/1.4 ' + FONT;
    note.innerHTML = slow
      ? '<span style="display:block;font-size:13px;margin-bottom:6px">' + N[1] + '</span><a href="https://wa.me/5521988042225" target="_blank" rel="noopener" style="display:inline-block;padding:7px 14px;border-radius:8px;background:#1f8f4e;color:#fff;font-weight:600;text-decoration:none">' + N[2] + '</a>'
      : '<strong>' + N[0] + '</strong>';
  }
  var loadState = 0; /* 0 not asked, 1 loading, 2 ready */
  var wantOpen = false, openedOnce = false, pendingBtn = null;
  function bpHost() { return document.getElementById('fab-root'); }
  function hideBpLauncher() { var h = bpHost(); if (h && !openedOnce) h.style.setProperty('display', 'none', 'important'); }
  function showBpLauncher() { var h = bpHost(); if (h) h.style.removeProperty('display'); }
  function fail() {
    loadState = 0;
    if (wantOpen) { noteShow(true); if (pendingBtn) { pendingBtn.disabled = false; pendingBtn = null; } }
  }
  function openChat() {
    wantOpen = true; openedOnce = true; noteRemove(); showBpLauncher();
    if (window.botpress && window.botpress.open) window.botpress.open();
    if (fab) { fab.remove(); fab = null; }
  }
  function onReady() { loadState = 2; started = true; if (wantOpen) openChat(); else { noteRemove(); hideBpLauncher(); } }
  function beginLoad() {
    if (loadState) return;
    loadState = 1;
    load(INJECT, function () {
      if (window.botpress && window.botpress.on) {
        window.botpress.on('webchat:initialized', onReady);
      }
      load(CONFIG, function () {}, fail);
    }, fail);
  }
  /* Preload Botpress soon after the page loads so the first tap opens instantly; the launcher stays hidden until the visitor opens the chat once. */
  function preload() { beginLoad(); }
  if (document.readyState === 'complete') setTimeout(preload, 1200);
  else window.addEventListener('load', function () { setTimeout(preload, 1200); });
  function start(btn) {
    wantOpen = true;
    if (loadState === 2) { openChat(); return; }
    if (btn) { btn.disabled = true; pendingBtn = btn; }
    noteShow(false);
    if (noteTimer) clearTimeout(noteTimer);
    noteTimer = setTimeout(function () { noteTimer = null; if (loadState !== 2) { noteShow(true); if (pendingBtn) { pendingBtn.disabled = false; pendingBtn = null; } } }, 10000);
    beginLoad();
  }
  var fab = null;
  function stackTop(mobile) {
    var top = innerHeight;
    [].slice.call(document.querySelectorAll('.qbar,.wa-float,.cart-icon')).forEach(function (e) {
      if (!e.offsetWidth || getComputedStyle(e).position !== 'fixed') return;
      var r = e.getBoundingClientRect(); if (r.bottom < innerHeight - 300) return; if (!mobile && r.right < innerWidth - 140) return;
      top = Math.min(top, r.top);
    });
    var b = findBanner(); if (b && b.offsetHeight) top = Math.min(top, b.getBoundingClientRect().top);
    return top;
  }
  function place() {
    dock(); lift(); hideBpLauncher(); var o = chatIsOpen(); if (o !== wasOpen) { wasOpen = o; chatOpenLayout(o); }
    if (!fab) return;
    var mobile = innerWidth <= 1279, mo = modalOpen(), S = mobile ? 48 : 52, expanded = !closed;
    var dk = document.getElementById('tt-dock');
    var own = [].slice.call(document.querySelectorAll('.qbar')).filter(function (q) { return q.id !== 'tt-dock' && getComputedStyle(q).position === 'fixed' && q.offsetHeight; })[0];
    var top = stackTop(mobile), above = top < innerHeight ? innerHeight - top + (mobile ? 10 : 12) : 16, side = 'right', left = '', right = '', bottom = above;
    if (mobile) {
      if (expanded) { side = 'left'; left = '12px'; }
      else if (dk) { side = 'left'; left = '10px'; bottom = Math.round((64 - S) / 2); }
      else if (own) { right = '8px'; bottom = Math.max(4, Math.round((own.offsetHeight - S) / 2)); }
      else right = '12px';
    } else {
      var wa = document.querySelector('.wa-float') || document.querySelector('.cart-icon'), r = wa && wa.offsetWidth ? wa.getBoundingClientRect() : null;
      right = (r ? Math.max(8, Math.round(innerWidth - r.right + (r.width - S) / 2)) : 20) + 'px';
    }
    fab.style.cssText = 'position:fixed;z-index:2147482000;display:' + (mo || o ? 'none' : 'flex') + ';align-items:flex-end;gap:8px;font:14px/1.4 ' + FONT + ';flex-direction:' + (side === 'left' ? 'row-reverse' : 'row') + ';' + (left ? 'left:' + left + ';' : '') + (right ? 'right:' + right + ';' : '') + 'bottom:' + bottom + 'px;max-width:calc(100vw - 20px)';
    var av = fab.querySelector('[data-av]'); if (av) { av.style.height = av.style.width = S + 'px'; av.firstChild.style.height = (S - 8) + 'px'; }
    var bu = fab.querySelector('[data-bubble]'); if (bu) bu.style.width = mobile ? 'min(240px, calc(100vw - ' + (S + 40) + 'px))' : '250px';
  }
  function render() {
    var mobile = innerWidth <= 1279;
    fab.innerHTML = '';
    if (!closed) {
      var bu = document.createElement('div'); bu.setAttribute('data-bubble', ''); bu.setAttribute('role', 'dialog'); bu.setAttribute('aria-label', T[0]);
      var cmp = innerWidth < 768;
      bu.style.cssText = 'position:relative;background:#fff;color:#222;border:1px solid #e3e0d8;border-radius:14px;box-shadow:0 3px 14px rgba(0,0,0,.16);padding:' + (cmp ? '8px 10px 8px 12px' : '12px 12px 10px 14px') + ';box-sizing:border-box;margin-bottom:' + (mobile ? 0 : 4) + 'px';
      bu.innerHTML = '<button type="button" data-x aria-label="' + T[5] + '" style="position:absolute;top:2px;right:4px;border:0;background:none;font-size:22px;line-height:1;cursor:pointer;color:#555;padding:2px 6px">\u00d7</button>' +
        '<p style="margin:0 24px ' + (cmp ? '6' : '2') + 'px 0;font-weight:700;font-size:' + (cmp ? '14' : '15') + 'px">' + T[0] + '</p>' +
        (cmp ? '' : '<p style="margin:0 0 8px;font-size:13px;color:#444">' + T[6] + '</p>') +
        '<button type="button" data-go style="padding:' + (cmp ? '6px 14px' : '8px 16px') + ';border:1px solid #222;border-radius:8px;background:#222;color:#fff;font:inherit;font-weight:600;cursor:pointer">' + T[1] + '</button>' +
        '<p style="margin:' + (cmp ? '5' : '8') + 'px 0 0;font-size:10.5px;line-height:1.3;color:#666">' + (cmp ? T[7] : T[2]) + ' <a href="' + T[4] + '" target="_blank" rel="noopener" style="color:inherit;text-decoration:underline">' + T[3] + '</a></p>';
      bu.querySelector('a').addEventListener('click', function (e) { if (window.openPrivacy && document.getElementById('privacyModal')) { e.preventDefault(); window.openPrivacy(); place(); } });
      bu.querySelector('[data-x]').addEventListener('click', function () { closed = true; try { sessionStorage.setItem(KEY, '1'); } catch (e) {} render(); place(); });
      bu.querySelector('[data-go]').addEventListener('click', function () { start(this); });
      fab.appendChild(bu);
    }
    var av = document.createElement('button'); av.type = 'button'; av.setAttribute('data-av', ''); av.setAttribute('aria-label', T[1] + ': ' + T[0]);
    av.style.cssText = 'flex:none;display:flex;align-items:center;justify-content:center;padding:0;border:1px solid #ddd;border-radius:999px;background:#fff;cursor:pointer;box-shadow:0 3px 12px rgba(0,0,0,.2)';
    av.innerHTML = '<img src="' + IMG + '" alt="" style="width:auto;display:block;pointer-events:none">';
    av.addEventListener('click', function () { start(av); });
    fab.appendChild(av);
  }
  function build() { if (fab) return; fab = document.createElement('div'); fab.id = 'tt-fab'; document.body.appendChild(fab); render(); }
  function add() { build(); place(); setInterval(place, 600); }
  if (document.body) add(); else document.addEventListener('DOMContentLoaded', add);
})();
