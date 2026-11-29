/* Tupi Tour chat invite. Own static card. Botpress is NOT loaded until the visitor clicks the button.
   Closed with X: card not shown again in this browser (localStorage); a small Chat pill stays so the visitor can reopen. */
(function () {
  var INJECT = 'https://cdn.botpress.cloud/webchat/v5.0/inject.js';
  var CONFIG = 'https://files.bpcontent.cloud/2026/11/28/15/20261128155254-0LRGK51X.js';
  var KEY = 'tt_chat_invite_closed';
  var IMG = 'data:image/webp;base64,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';
  var closed = false; try { closed = !!localStorage.getItem(KEY); } catch (e) {}
  var l = (document.documentElement.lang || 'en').slice(0, 2).toLowerCase();
  var TX = {
    pt: ['Passeios guiados no Rio ou viagem pelo Brasil? Fale com nosso assistente.', 'Conversar', 'Assistente virtual (IA). Suas mensagens são processadas pela Botpress, em geral nos EUA. Não escreva dados sensíveis.', 'Política de Privacidade', '/#privacy', 'Fechar'],
    es: ['¿Tours guiados en Río o un viaje por Brasil? Habla con nuestro asistente.', 'Chatear', 'Asistente virtual (IA). Tus mensajes son procesados por Botpress, por lo general en EE. UU. No escribas datos sensibles.', 'Política de Privacidad', '/es/#privacy', 'Cerrar'],
    en: ['Guided tours in Rio or a trip across Brazil? Talk to our assistant.', 'Chat', 'Virtual assistant (AI). Your messages are processed by Botpress, generally in the US. Do not type sensitive data.', 'Privacy Policy', '/#privacy', 'Close']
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
    if (e && e.getBoundingClientRect().top < innerHeight) off = Math.max(off, innerHeight - e.getBoundingClientRect().top + 12);
    return off + 'px';
  }
  var wasOpen = false;
  function chatIsOpen() {
    var h = document.getElementById('fab-root'); var c = h && h.shadowRoot; if (!c) return false;
    return [].slice.call(c.querySelectorAll('*')).some(function (x) { var r = x.getBoundingClientRect(); return r.width > 250 && r.height > 300; });
  }
  function modalOpen() { var m = document.getElementById('privacyModal'); return !!(m && m.classList.contains('open')); }
  function place() { var mo = modalOpen(); if (card) card.style.display = mo ? 'none' : 'flex'; if (pill) pill.style.display = mo ? 'none' : 'flex'; var o = chatIsOpen(); if (o !== wasOpen) { wasOpen = o; chatOpenLayout(o); } if (card) card.style.bottom = offset(); if (pill) pill.style.bottom = offset(); }
  function load(src, cb, err) { var s = document.createElement('script'); s.src = src; s.charset = 'utf-8'; s.onload = cb; s.onerror = err; document.head.appendChild(s); }
  function chatOpenLayout(open) {
    var e = findBanner() || banner;
    if (open && e) { banner = e; e.setAttribute('data-tt-z', e.style.zIndex || ''); e.style.zIndex = '1'; }
    else if (!open && banner) { banner.style.zIndex = banner.getAttribute('data-tt-z') || ''; }
  }
  function start(btn) {
    if (started) { if (window.botpress && window.botpress.open) window.botpress.open(); return; }
    function fail() { if (btn) btn.disabled = false; }
    if (btn) btn.disabled = true;
    load(INJECT, function () {
      if (window.botpress && window.botpress.on) {
        window.botpress.on('webchat:initialized', function () { started = true; window.botpress.open(); if (card) card.remove(); if (pill) pill.remove(); card = pill = null; });
      }
      load(CONFIG, function () {}, fail);
    }, fail);
  }
  function showPill() {
    if (pill || started) return;
    pill = document.createElement('button'); pill.type = 'button';
    pill.setAttribute('aria-label', T[1]);
    pill.style.cssText = 'position:fixed;left:16px;bottom:16px;z-index:2147482000;display:flex;align-items:center;gap:8px;padding:4px 16px 4px 10px;border:1px solid #ddd;border-radius:999px;background:#fff;color:#222;font:600 14px ' + FONT + ';cursor:pointer;box-shadow:0 3px 12px rgba(0,0,0,.18)';
    pill.innerHTML = '<img src="' + IMG + '" alt="" style="height:44px;width:auto;display:block"><span>' + T[1] + '</span>';
    pill.addEventListener('click', function () { start(pill); });
    document.body.appendChild(pill); place();
  }
  function close() { try { localStorage.setItem(KEY, '1'); } catch (e) {} if (card) card.remove(); card = null; showPill(); }
  function showCard() {
    card = document.createElement('div');
    card.setAttribute('role', 'dialog'); card.setAttribute('aria-label', T[0]);
    card.style.cssText = 'position:fixed;left:16px;bottom:16px;z-index:2147482000;display:flex;align-items:flex-end;max-width:calc(100vw - 32px);font:14px/1.4 ' + FONT;
    var small = innerWidth < 520, FH = small ? 100 : 150, BW = small ? 228 : 250; card.innerHTML = '<img src="' + IMG + '" alt="" style="height:' + FH + 'px;width:auto;flex:none;display:block;margin-right:6px;pointer-events:none"><div style="position:relative;background:#fff;color:#222;border:1px solid #e3e0d8;border-radius:16px;box-shadow:0 3px 14px rgba(0,0,0,.12);padding:12px 12px 12px 14px;width:' + BW + 'px;box-sizing:border-box;margin-bottom:' + Math.round(FH * 0.28) + 'px"><span style="position:absolute;left:-7px;bottom:30px;width:12px;height:12px;background:#fff;border-left:1px solid #e3e0d8;border-bottom:1px solid #e3e0d8;transform:rotate(45deg)"></span><button type="button" data-x aria-label="' + T[5] + '" style="position:absolute;top:6px;right:8px;border:0;background:none;font-size:22px;line-height:1;cursor:pointer;color:#555">\u00d7</button>' +
      '<p style="margin:0 24px 8px 0;font-weight:600">' + T[0] + '</p>' +
      '<p style="margin:0 0 10px;font-size:12px;color:#555">' + T[2] + ' <a href="' + T[4] + '" target="_blank" rel="noopener" style="color:inherit;text-decoration:underline">' + T[3] + '</a></p>' +
      '<button type="button" data-go style="padding:9px 16px;border:1px solid #222;border-radius:8px;background:#222;color:#fff;font:inherit;font-weight:600;cursor:pointer">' + T[1] + '</button></div>';
    card.querySelector('a').addEventListener('click', function (e) { if (window.openPrivacy && document.getElementById('privacyModal')) { e.preventDefault(); window.openPrivacy(); place(); } });
    card.querySelector('[data-x]').addEventListener('click', close);
    card.querySelector('[data-go]').addEventListener('click', function () { start(this); });
    document.body.appendChild(card); place();
  }
  function add() { if (closed) showPill(); else showCard(); setInterval(place, 600); }
  if (document.body) add(); else document.addEventListener('DOMContentLoaded', add);
})();
