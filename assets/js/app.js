/* EMO Beauty — interactions
   Vanilla JS, no dependencies. */
(function () {
  'use strict';

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var root = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  var lang = root.lang === 'ar' ? 'ar' : 'en';
  var P = {}; EMO.products.forEach(function (p) { P[p.id] = p; });
  var K = {}; EMO.kits.forEach(function (k) { K[k.id] = k; });

  function L(o) { return o ? (o[lang] != null ? o[lang] : o.en) : ''; }
  function T(k) { return EMO.ui[lang][k] || EMO.ui.en[k] || k; }
  function isAr(s) { return /[؀-ۿ]/.test(s); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  /* ------------------------------------------------------------------
     Bottle renderer: crisp SVG packshots in EMO's pastel packaging style
     ------------------------------------------------------------------ */
  var uid = 0;
  function shade(hex, amt) {
    var n = parseInt(hex.slice(1), 16);
    var r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
    var f = function (c) { return Math.max(0, Math.min(255, Math.round(amt < 0 ? c * (1 + amt) : c + (255 - c) * amt))); };
    return '#' + ((1 << 24) + (f(r) << 16) + (f(g) << 8) + f(b)).toString(16).slice(1);
  }
  function bodyGrad(id, c) {
    return '<linearGradient id="' + id + '" x1="0" x2="1">' +
      '<stop offset="0" stop-color="' + shade(c, -0.16) + '"/>' +
      '<stop offset=".2" stop-color="' + c + '"/>' +
      '<stop offset=".42" stop-color="' + shade(c, 0.38) + '"/>' +
      '<stop offset=".72" stop-color="' + c + '"/>' +
      '<stop offset="1" stop-color="' + shade(c, -0.2) + '"/></linearGradient>';
  }
  function whiteGrad(id) {
    return '<linearGradient id="' + id + '" x1="0" x2="1"><stop offset="0" stop-color="#E4DEDC"/><stop offset=".38" stop-color="#FFFFFF"/><stop offset=".72" stop-color="#F5F1EF"/><stop offset="1" stop-color="#D3CBC8"/></linearGradient>';
  }
  function inkGrad(id) {
    return '<linearGradient id="' + id + '" x1="0" x2="1"><stop offset="0" stop-color="#0E0A0B"/><stop offset=".4" stop-color="#3B3134"/><stop offset=".7" stop-color="#1B1416"/><stop offset="1" stop-color="#050304"/></linearGradient>';
  }
  function nameText(lines, cx, y0, maxW, size, gap, fill) {
    var longest = lines.reduce(function (m, l) { return Math.max(m, l.length); }, 1);
    var fs = Math.min(size, maxW / (longest * 0.74));
    return lines.map(function (l, i) {
      return '<text x="' + cx + '" y="' + (y0 + i * (fs + gap)).toFixed(1) + '" text-anchor="middle" font-family="Fraunces, Georgia, serif" font-weight="500" font-size="' + fs.toFixed(1) + '" letter-spacing=".6" fill="' + fill + '">' + esc(l) + '</text>';
    }).join('');
  }
  function brandMark(cx, y, fill) {
    return '<text x="' + cx + '" y="' + y + '" text-anchor="middle" font-family="Manrope, Helvetica, sans-serif" font-weight="600" font-size="5.2" letter-spacing="1.8" fill="' + (fill || '#1B1416') + '" opacity=".72">E.M.O BEAUTY</text>';
  }
  function finePrint(cx, y, w, fill) {
    return '<rect x="' + (cx - w / 2) + '" y="' + y + '" width="' + w + '" height="1" fill="' + fill + '" opacity=".28"/>' +
      '<rect x="' + (cx - w / 2 + 5) + '" y="' + (y + 6) + '" width="' + (w - 10) + '" height="1" fill="' + fill + '" opacity=".18"/>';
  }

  function bottle(p) {
    var n = ++uid, c = p.color, ink = '#1B1416';
    var g = 'g' + n, w = 'w' + n, k = 'k' + n;
    var defs = '<defs>' + bodyGrad(g, c) + whiteGrad(w) + inkGrad(k) + '</defs>';
    var shadow = '<ellipse cx="70" cy="251" rx="42" ry="5" fill="rgba(60,20,30,.16)"/>';
    var s = '';
    switch (p.shape) {
      case 'bottle':
        var capFill = p.cap ? 'url(#' + k + ')' : 'url(#' + w + ')';
        s += '<rect x="48" y="14" width="44" height="46" rx="7" fill="' + capFill + '"/>';
        s += '<rect x="54" y="58" width="32" height="10" fill="' + shade(c, -0.12) + '"/>';
        s += '<rect x="30" y="66" width="80" height="180" rx="26" fill="url(#' + g + ')"/>';
        if (p.script) {
          s += '<rect x="39" y="116" width="62" height="92" rx="4" fill="#FFFDFB" opacity=".95"/>';
          s += brandMark(70, 130);
          s += '<text x="70" y="158" text-anchor="middle" font-family="Fraunces, Georgia, serif" font-style="italic" font-weight="400" font-size="17" fill="' + ink + '">' + esc(p.label[0]) + '</text>';
          s += '<text x="70" y="182" text-anchor="middle" font-family="Fraunces, Georgia, serif" font-style="italic" font-weight="400" font-size="14" fill="' + ink + '">' + esc(p.label[1] || '') + '</text>';
          s += finePrint(70, 194, 34, ink);
        } else {
          s += brandMark(70, 112);
          s += nameText(p.label, 70, 152, 62, 16, 4, ink);
          s += finePrint(70, 196, 36, ink);
        }
        s += '<rect x="40" y="80" width="7" height="150" rx="3.5" fill="#fff" opacity=".42"/>';
        break;
      case 'tube':
        s += '<rect x="36" y="14" width="68" height="13" rx="2" fill="' + shade(c, -0.1) + '"/>';
        for (var i = 0; i < 8; i++) s += '<rect x="' + (40 + i * 8) + '" y="16" width="1" height="9" fill="#000" opacity=".08"/>';
        s += '<path d="M36 27 H104 L110 194 Q110 204 100 204 H40 Q30 204 30 194 Z" fill="url(#' + g + ')"/>';
        s += '<rect x="44" y="202" width="52" height="44" rx="9" fill="url(#' + w + ')"/>';
        s += brandMark(70, 74);
        s += nameText(p.label, 70, 118, 64, 16, 4, ink);
        s += finePrint(70, 160, 36, ink);
        s += '<path d="M44 34 L48 190" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".38"/>';
        break;
      case 'jar':
        s += '<rect x="22" y="114" width="96" height="40" rx="10" fill="url(#' + w + ')"/>';
        for (var j = 0; j < 11; j++) s += '<rect x="' + (28 + j * 8.4) + '" y="120" width="1.2" height="28" fill="#000" opacity=".06"/>';
        s += '<rect x="26" y="150" width="88" height="96" rx="16" fill="url(#' + g + ')"/>';
        s += brandMark(70, 172);
        s += nameText(p.label, 70, 198, 76, 15, 3, ink);
        s += '<rect x="34" y="158" width="6" height="80" rx="3" fill="#fff" opacity=".38"/>';
        break;
      case 'vial':
        s += '<rect x="52" y="10" width="36" height="98" rx="9" fill="url(#' + k + ')"/>';
        for (var v = 0; v < 6; v++) s += '<rect x="' + (57 + v * 5) + '" y="16" width="1.2" height="84" fill="#fff" opacity=".07"/>';
        s += '<rect x="51" y="102" width="38" height="9" rx="2" fill="#D2AE6E"/>';
        s += '<rect x="50" y="110" width="40" height="136" rx="13" fill="#FFFFFF" opacity=".55" stroke="rgba(0,0,0,.08)"/>';
        s += '<rect x="54" y="122" width="32" height="118" rx="10" fill="url(#' + g + ')"/>';
        s += '<rect x="68.5" y="112" width="3" height="104" rx="1.5" fill="#000" opacity=".18"/>';
        s += '<text transform="rotate(-90 70 182)" x="70" y="186" text-anchor="middle" font-family="Fraunces, Georgia, serif" font-weight="500" font-size="11" letter-spacing="1.4" fill="#FFF8F5">' + esc(p.label[0]) + '</text>';
        s += '<rect x="57" y="126" width="4" height="108" rx="2" fill="#fff" opacity=".5"/>';
        break;
      default: /* pump */
        s += '<rect x="40" y="12" width="60" height="64" rx="12" fill="url(#' + w + ')"/>';
        s += '<rect x="40.5" y="12.5" width="59" height="63" rx="11.5" fill="none" stroke="rgba(0,0,0,.05)"/>';
        s += '<rect x="37" y="72" width="66" height="10" rx="3" fill="#ECE6E4"/>';
        s += '<rect x="35" y="80" width="70" height="166" rx="12" fill="url(#' + g + ')"/>';
        s += brandMark(70, 102);
        s += nameText(p.label, 70, p.label.length > 1 ? 146 : 158, 58, 16, 4, ink);
        s += finePrint(70, 196, 36, ink);
        s += '<rect x="44" y="86" width="6" height="150" rx="3" fill="#fff" opacity=".45"/>';
    }
    return '<svg viewBox="0 0 140 260" aria-hidden="true" focusable="false">' + defs + shadow + s + '</svg>';
  }

  /* ------------------------------------------------------------------
     Shop
     ------------------------------------------------------------------ */
  var currentFilter = 'all';
  var catLabel = { face: { en: 'Face', ar: 'الوجه' }, body: { en: 'Body', ar: 'الجسم' }, mama: { en: 'New Mama', ar: 'New Mama' }, lips: { en: 'Lips', ar: 'الشفايف' } };

  function nameHTML(name, tag, cls) {
    return '<' + tag + ' class="' + cls + (isAr(name) ? ' ar-name' : '') + '">' + esc(name) + '</' + tag + '>';
  }

  function renderProducts() {
    var grid = $('#productGrid');
    if (!grid) return;
    var list = EMO.products.filter(function (p) { return currentFilter === 'all' || p.cat.indexOf(currentFilter) > -1; });
    var featured = currentFilter === 'all' ? 'day-glow-fix' : null;
    if (featured) list = [P[featured]].concat(list.filter(function (p) { return p.id !== featured; }));
    grid.innerHTML = list.map(function (p, i) {
      var name = L(p.name);
      return '<article class="p-card' + (p.id === featured ? ' p-feature' : '') + '" style="--pc:' + p.color + ';--i:' + i + '">' +
        '<button class="p-media" type="button" data-details="' + p.id + '" aria-label="' + esc(T('details') + ': ' + name) + '">' +
          '<span class="p-arch"></span><span class="p-bottle">' + bottle(p) + '</span>' +
          (p.badge ? '<span class="p-badge">' + esc(L(p.badge)) + '</span>' : '') +
        '</button>' +
        '<div class="p-info">' +
          nameHTML(name, 'h3', 'p-name') +
          '<p class="p-tag">' + esc(L(p.tag)) + '</p>' +
          (p.id === featured ? '<p class="p-desc">' + esc(L(p.desc)) + '</p>' : '') +
          '<ul class="p-concerns">' + L(p.concerns).map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul>' +
          '<div class="p-actions">' +
            '<button class="add-btn" type="button" data-add="' + p.id + '"><span class="plus" aria-hidden="true">+</span>' + esc(T('add')) + '</button>' +
            '<button class="link-btn" type="button" data-details="' + p.id + '">' + esc(T('details')) + '</button>' +
          '</div>' +
        '</div>' +
      '</article>';
    }).join('');
    if (finePointer && !reduceMotion) bindTilt();
  }

  function renderKits() {
    var grid = $('#kitGrid');
    if (!grid) return;
    grid.innerHTML = EMO.kits.map(function (k) {
      var shown = k.items.slice(0, k.items.length > 4 ? 4 : k.items.length);
      var name = L(k.name);
      return '<article class="kit tone-' + k.tone + ' reveal">' +
        '<div class="kit-visual">' + shown.map(function (id) { return '<span class="kb">' + bottle(P[id]) + '</span>'; }).join('') +
          (k.img ? '<figure class="kit-photo"><img src="' + k.img + '" alt="" loading="lazy"></figure>' : '') +
        '</div>' +
        '<div class="kit-copy">' +
          '<p class="kit-kicker">' + esc(L(k.kicker)) + '</p>' +
          '<h3>' + esc(name) + '</h3>' +
          '<p class="kd">' + esc(L(k.desc)) + '</p>' +
          '<ul class="kit-items" aria-label="' + esc(T('includes')) + '">' + k.items.map(function (id) { return '<li>' + esc(P[id].name.en.replace(' Lip Oil', '')) + '</li>'; }).join('') + '</ul>' +
          '<div class="btn-row"><button class="btn btn-dark btn-shine" type="button" data-add-kit="' + k.id + '">' + esc(T('addKit')) + '</button></div>' +
        '</div>' +
      '</article>';
    }).join('');
    observeReveals();
  }

  function renderHabsa() {
    var ol = $('#habsaList');
    if (!ol) return;
    ol.innerHTML = EMO.habsa.map(function (h) {
      var p = P[h.id];
      return '<li><span class="hl-b">' + bottle(p) + '</span><div><strong>' + esc(p.name.en) + '</strong><span>' + esc(h[lang]) + '</span></div></li>';
    }).join('');
  }

  /* Day Glow Fix orbit */
  var ingIndex = 0, ingTimer = null;
  function renderOrbit() {
    var c = $('.orbit-center');
    if (c) c.innerHTML = bottle(P['day-glow-fix']);
    var ring = $('#orbitRing');
    if (!ring) return;
    var n = EMO.ingredients.length;
    ring.innerHTML = EMO.ingredients.map(function (ing, i) {
      var a = (360 / n) * i - 90;
      return '<li style="--a:' + a + 'deg"><button type="button" data-ing="' + i + '">' + esc(ing[lang]) + '</button></li>';
    }).join('');
    setIngredient(ingIndex, true);
  }
  function setIngredient(i, silent) {
    ingIndex = i;
    var ing = EMO.ingredients[i];
    $('#ingName').textContent = ing[lang];
    $('#ingText').textContent = lang === 'ar' ? ing.dar : ing.den;
    $$('#orbitRing button').forEach(function (b) { b.classList.toggle('on', +b.dataset.ing === i); });
    if (!silent) { var d = $('#ingDetail'); d.classList.remove('flash'); void d.offsetWidth; d.classList.add('flash'); }
  }
  function startIngCycle() {
    stopIngCycle();
    if (reduceMotion) return;
    ingTimer = setInterval(function () { setIngredient((ingIndex + 1) % EMO.ingredients.length); }, 3200);
  }
  function stopIngCycle() { if (ingTimer) clearInterval(ingTimer); ingTimer = null; }

  /* ------------------------------------------------------------------
     Ritual finder
     ------------------------------------------------------------------ */
  var selected = new Set();
  function renderChips() {
    var box = $('#concernChips');
    if (!box) return;
    box.innerHTML = EMO.concerns.map(function (c) {
      return '<button type="button" class="' + (c.kit ? 'bride' : '') + '" data-concern="' + c.id + '" aria-pressed="' + selected.has(c.id) + '">' + esc(c[lang]) + '</button>';
    }).join('');
  }
  function finderPicks() {
    var mama = $('#mamaToggle') && $('#mamaToggle').checked;
    var ids = [], missing = false, kit = null;
    EMO.concerns.forEach(function (c) {
      if (!selected.has(c.id)) return;
      if (c.kit) kit = c.kit;
      var arr = mama ? c.mama : c.pick;
      if (mama && !c.kit && arr.length === 0) missing = true;
      arr.forEach(function (id) { if (ids.indexOf(id) < 0) ids.push(id); });
    });
    return { ids: ids, mama: mama, missing: missing, kit: kit };
  }
  function renderFinder() {
    var box = $('#finderResult');
    if (!box) return;
    var r = finderPicks();
    if (!r.ids.length && !r.kit) {
      box.innerHTML = '<div class="fr-empty"><div class="ghost">' +
        ['glow', 'bright', 'glow-intense'].map(function (id) { return '<span>' + bottle(P[id]) + '</span>'; }).join('') +
        '</div><p>' + esc(T('finderEmpty')) + '</p></div>';
      return;
    }
    var html = '<h3>' + esc(T('finderTitle')) + '</h3>';
    if (r.mama) html += '<p class="fr-note">' + esc(T('finderMama')) + '</p>';
    if (r.missing) html += '<p class="fr-note">' + esc(T('finderNoMama')) + '</p>';
    html += '<ul class="fr-list">' + r.ids.map(function (id, i) {
      var p = P[id];
      return '<li class="fr-item" style="--i:' + i + '"><span class="fb">' + bottle(p) + '</span>' +
        '<div>' + nameHTML(L(p.name), 'strong', '') + '<span>' + esc(L(p.tag)) + '</span></div>' +
        '<button class="mini-add" type="button" data-add="' + id + '" aria-label="' + esc(T('add') + ': ' + L(p.name)) + '">+</button></li>';
    }).join('') + '</ul>';
    if (r.kit) {
      html += '<div class="fr-kit"><span>' + esc(T('bridalKit')) + '</span><button type="button" data-add-kit="' + r.kit + '">' + esc(T('add')) + '</button></div>';
    }
    if (r.ids.length) html += '<button class="btn btn-dark btn-block btn-shine" type="button" id="addRitual">' + esc(T('addAll')) + '</button>';
    box.innerHTML = html;
  }

  /* ------------------------------------------------------------------
     Bag (persisted) + WhatsApp checkout
     ------------------------------------------------------------------ */
  var bag = [];
  try { bag = JSON.parse(localStorage.getItem('emo-bag') || '[]').filter(function (l) { return (l.t === 'p' && P[l.id]) || (l.t === 'k' && K[l.id]); }); } catch (e) { bag = []; }
  function saveBag() { try { localStorage.setItem('emo-bag', JSON.stringify(bag)); } catch (e) {} }
  function bagCount() { return bag.reduce(function (s, l) { return s + l.q; }, 0); }
  function addToBag(t, id, q) {
    var line = bag.find(function (l) { return l.t === t && l.id === id; });
    if (line) line.q += q || 1; else bag.push({ t: t, id: id, q: q || 1 });
    saveBag(); renderBag(true);
  }
  function lineName(l) { return l.t === 'p' ? L(P[l.id].name) : L(K[l.id].name); }
  function renderBag(bump) {
    var count = bagCount();
    var badge = $('#bagCount');
    badge.textContent = count;
    badge.classList.toggle('has', count > 0);
    if (bump) { badge.classList.remove('bump'); void badge.offsetWidth; badge.classList.add('bump'); }
    var body = $('#bagBody'), foot = $('#bagFoot');
    if (!bag.length) {
      body.innerHTML = '<div class="bag-empty"><div class="ghost">' + ['glow-intense', 'glow', 'bright'].map(function (id) { return '<span>' + bottle(P[id]) + '</span>'; }).join('') +
        '</div><p><strong>' + esc(T('emptyBag')) + '</strong><br>' + esc(T('emptyHint')) + '</p><a class="btn btn-dark" href="#shop" data-close-bag>' + esc(T('shop')) + '</a></div>';
      foot.hidden = true;
      return;
    }
    foot.hidden = false;
    body.innerHTML = bag.map(function (l, i) {
      var vis = l.t === 'p' ? bottle(P[l.id]) : bottle(P[K[l.id].items[0]]);
      var sub = l.t === 'p' ? esc(L(P[l.id].tag)) : esc(K[l.id].items.map(function (id) { return P[id].name.en.replace(' Lip Oil', ''); }).join(' · '));
      var nm = lineName(l);
      return '<div class="bag-line"><span class="bl-b">' + vis + '</span><div>' +
        (l.t === 'k' ? '<span class="bl-kit">' + esc(T('kit')) + '</span>' : '') +
        nameHTML(nm, 'strong', '') + '<small>' + sub + '</small>' +
        '<button class="bl-remove" type="button" data-remove="' + i + '">' + esc(T('remove')) + '</button></div>' +
        '<div class="qty" role="group" aria-label="' + esc(T('qty')) + '">' +
          '<button type="button" data-dec="' + i + '" aria-label="' + esc(T('decrease')) + '">−</button>' +
          '<output aria-live="polite">' + l.q + '</output>' +
          '<button type="button" data-inc="' + i + '" aria-label="' + esc(T('increase')) + '">+</button>' +
        '</div></div>';
    }).join('');
  }
  function region() { var r = $('input[name="region"]:checked'); return r ? r.value : 'intl'; }
  function waLink(num, text) { return 'https://wa.me/' + num + '?text=' + encodeURIComponent(text); }
  function sendOrder() {
    if (!bag.length) return;
    var reg = region();
    var lines = [T('msgHello'), ''];
    bag.forEach(function (l) {
      lines.push('• ' + lineName(l) + (l.t === 'k' ? ' (' + T('kit') + ')' : '') + ' × ' + l.q);
    });
    lines.push('');
    var nm = $('#bagName').value.trim(), city = $('#bagCity').value.trim();
    if (nm) lines.push(T('msgName') + ': ' + nm);
    if (city) lines.push(T('msgCity') + ': ' + city);
    lines.push(T('msgRegion') + ': ' + (reg === 'cairo' ? T('msgCairo') : T('msgIntl')));
    lines.push('', T('msgThanks'));
    var num = EMO.contacts[reg === 'cairo' ? 'cairo' : 'intl'].wa;
    window.open(waLink(num, lines.join('\n')), '_blank', 'noopener');
  }
  function updateWaLinks() {
    var map = { bridal: 'msgBridal', 'consult-skin': 'msgSkin', 'consult-mind': 'msgMind', 'consult-both': 'msgBoth' };
    $$('[data-wa]').forEach(function (a) {
      var key = map[a.dataset.wa];
      if (key) a.href = waLink(EMO.contacts.intl.wa, T(key));
    });
  }

  /* ------------------------------------------------------------------
     Dialogs (bag drawer, product modal, mobile menu)
     ------------------------------------------------------------------ */
  var lastFocus = null, openLayer = null;
  function focusables(el) { return $$('a[href], button:not([disabled]), input, [tabindex]:not([tabindex="-1"])', el).filter(function (x) { return x.offsetParent !== null; }); }
  function openLayerEl(el, overlay) {
    lastFocus = document.activeElement;
    openLayer = el;
    el.hidden = false;
    if (overlay) overlay.hidden = false;
    document.body.classList.add('locked');
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        el.classList.add('open');
        if (overlay) overlay.classList.add('open');
        var f = focusables(el)[0];
        if (f) f.focus({ preventScroll: true });
      });
    });
  }
  function closeLayer(cb) {
    var el = openLayer;
    if (!el) return;
    var overlay = el.id === 'bag' ? $('#overlay') : null;
    el.classList.remove('open');
    if (overlay) overlay.classList.remove('open');
    openLayer = null;
    document.body.classList.remove('locked');
    setTimeout(function () {
      el.hidden = true;
      if (overlay) overlay.hidden = true;
      if (cb) cb();
      else if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
    }, reduceMotion ? 0 : 420);
  }
  function openBag() { if (openLayer) closeLayer(); renderBag(); openLayerEl($('#bag'), $('#overlay')); }

  function openModal(id) {
    var p = P[id];
    if (!p) return;
    var name = L(p.name);
    var cats = p.cat.map(function (c) { return L(catLabel[c]); }).join(' · ');
    $('#modalContent').innerHTML =
      '<div class="m-grid" style="--pc:' + p.color + '">' +
        '<div class="m-visual"><span class="mb">' + bottle(p) + '</span></div>' +
        '<div class="m-info">' +
          '<p class="m-cats">' + esc(cats) + '</p>' +
          '<h2 id="modalTitle" class="' + (isAr(name) ? 'ar-name' : '') + '">' + esc(name) + '</h2>' +
          '<p class="m-tag">' + esc(L(p.tag)) + '</p>' +
          '<p class="m-desc">' + esc(L(p.desc)) + '</p>' +
          '<h3>' + esc(T('benefits')) + '</h3>' +
          '<ul class="checks">' + L(p.benefits).map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('') + '</ul>' +
          (p.actives ? '<h3>' + esc(T('actives')) + '</h3><p class="m-actives">' + esc(L(p.actives)) + '</p>' : '') +
          '<h3>' + esc(T('bestFor')) + '</h3><p class="m-actives">' + esc(L(p.concerns).join(' · ')) + '</p>' +
          '<div class="btn-row">' +
            '<button class="btn btn-dark btn-shine" type="button" data-add="' + p.id + '">' + esc(T('add')) + '</button>' +
            '<a class="btn btn-line" target="_blank" rel="noopener" href="' + waLink(EMO.contacts.intl.wa, T('msgAsk') + ' ' + p.name.en + '.') + '">' + esc(T('ask')) + '</a>' +
          '</div>' +
        '</div>' +
      '</div>';
    if (openLayer) closeLayer(function () { openLayerEl($('#modal')); });
    else openLayerEl($('#modal'));
  }

  function toggleMenu(force) {
    var menu = $('#mobileMenu'), btn = $('#menuBtn');
    var open = force != null ? force : menu.hidden;
    btn.setAttribute('aria-expanded', open);
    btn.setAttribute('aria-label', open ? (lang === 'ar' ? 'إغلاق القائمة' : 'Close menu') : (lang === 'ar' ? 'افتحي القائمة' : 'Open menu'));
    if (open) {
      menu.hidden = false;
      document.body.classList.add('locked');
      requestAnimationFrame(function () { requestAnimationFrame(function () { menu.classList.add('open'); }); });
    } else {
      menu.classList.remove('open');
      document.body.classList.remove('locked');
      setTimeout(function () { menu.hidden = true; }, 400);
    }
  }

  var toastTimer;
  function toast(msg) {
    var t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 2200);
  }

  function flashButton(btn) {
    if (!btn || !btn.classList) return;
    btn.classList.add('done');
    setTimeout(function () { btn.classList.remove('done'); }, 1200);
  }

  /* ------------------------------------------------------------------
     Global click handling (event delegation, so re-rendered content works)
     ------------------------------------------------------------------ */
  document.addEventListener('click', function (e) {
    var el;
    if ((el = e.target.closest('[data-add]'))) {
      addToBag('p', el.dataset.add);
      flashButton(el);
      toast(T('added') + ' · ' + L(P[el.dataset.add].name));
      return;
    }
    if ((el = e.target.closest('[data-add-kit]'))) {
      addToBag('k', el.dataset.addKit);
      flashButton(el);
      toast(T('added') + ' · ' + L(K[el.dataset.addKit].name));
      return;
    }
    if ((el = e.target.closest('[data-details]'))) { openModal(el.dataset.details); return; }
    if ((el = e.target.closest('[data-concern]'))) {
      var id = el.dataset.concern;
      if (selected.has(id)) selected.delete(id); else selected.add(id);
      el.setAttribute('aria-pressed', selected.has(id));
      renderFinder();
      return;
    }
    if (e.target.closest('#addRitual')) {
      var r = finderPicks();
      r.ids.forEach(function (pid) { addToBag('p', pid); });
      toast(T('added') + ' · ' + r.ids.length + ' ' + T('items'));
      flashButton(e.target.closest('#addRitual'));
      return;
    }
    if ((el = e.target.closest('[data-ing]'))) { setIngredient(+el.dataset.ing); return; }
    if ((el = e.target.closest('[data-inc]'))) { bag[+el.dataset.inc].q++; saveBag(); renderBag(true); return; }
    if ((el = e.target.closest('[data-dec]'))) {
      var i = +el.dataset.dec;
      bag[i].q--; if (bag[i].q < 1) bag.splice(i, 1);
      saveBag(); renderBag(true); return;
    }
    if ((el = e.target.closest('[data-remove]'))) { bag.splice(+el.dataset.remove, 1); saveBag(); renderBag(true); return; }
    if (e.target.closest('[data-close-bag]')) { closeLayer(function () {}); return; }
    if (e.target.closest('[data-close]') || e.target.id === 'overlay' || e.target.id === 'modal') { closeLayer(); return; }
    if (e.target.closest('#bagOpen')) { openBag(); return; }
    if (e.target.closest('#bagSend')) { sendOrder(); return; }
    if (e.target.closest('#menuBtn')) { toggleMenu(); return; }
    if (e.target.closest('#mobileMenu a')) { toggleMenu(false); return; }
    if (e.target.closest('#langToggle')) { setLang(lang === 'ar' ? 'en' : 'ar'); return; }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (openLayer) closeLayer();
      else if (!$('#mobileMenu').hidden) toggleMenu(false);
    }
    if (e.key === 'Tab' && openLayer) {
      var f = focusables(openLayer);
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* Shop tabs (with arrow-key support) */
  var tabs = $('#shopTabs');
  if (tabs) {
    tabs.addEventListener('click', function (e) {
      var b = e.target.closest('[data-filter]');
      if (!b) return;
      selectTab(b);
    });
    tabs.addEventListener('keydown', function (e) {
      if (['ArrowLeft', 'ArrowRight'].indexOf(e.key) < 0) return;
      var all = $$('[role="tab"]', tabs);
      var i = all.indexOf(document.activeElement);
      var dir = (e.key === 'ArrowRight') !== (lang === 'ar') ? 1 : -1;
      var next = all[(i + dir + all.length) % all.length];
      next.focus(); selectTab(next);
    });
  }
  function selectTab(b) {
    $$('[role="tab"]', tabs).forEach(function (t) { t.setAttribute('aria-selected', t === b); t.tabIndex = t === b ? 0 : -1; });
    currentFilter = b.dataset.filter;
    renderProducts();
  }

  var mamaToggle = $('#mamaToggle');
  if (mamaToggle) mamaToggle.addEventListener('change', renderFinder);

  var orbit = $('#orbit');
  if (orbit) {
    orbit.addEventListener('mouseenter', stopIngCycle);
    orbit.addEventListener('mouseleave', startIngCycle);
    orbit.addEventListener('focusin', function (e) { stopIngCycle(); var b = e.target.closest('[data-ing]'); if (b) setIngredient(+b.dataset.ing); });
    orbit.addEventListener('mouseover', function (e) { var b = e.target.closest('[data-ing]'); if (b && +b.dataset.ing !== ingIndex) setIngredient(+b.dataset.ing); });
  }

  /* ------------------------------------------------------------------
     Language
     ------------------------------------------------------------------ */
  var enHTML = {}, enAttr = {};
  $$('[data-i18n]').forEach(function (el) { enHTML[el.dataset.i18n] = el.innerHTML; });
  $$('[data-i18n-attr]').forEach(function (el) {
    el.dataset.i18nAttr.split(';').forEach(function (pair) {
      var bits = pair.split(':');
      enAttr[bits[1]] = el.getAttribute(bits[0]);
    });
  });

  function loadArabicFonts() {
    if ($('#ar-fonts')) return;
    var f = document.createElement('link');
    f.rel = 'stylesheet'; f.id = 'ar-fonts';
    f.href = 'https://fonts.googleapis.com/css2?family=El+Messiri:wght@400..700&family=Readex+Pro:wght@300..600&display=swap';
    document.head.appendChild(f);
  }

  function applyLang() {
    var dict = lang === 'ar' ? EMO.ar : null;
    $$('[data-i18n]').forEach(function (el) {
      var k = el.dataset.i18n;
      var v = dict && dict[k] != null ? dict[k] : enHTML[k];
      if (v != null && el.innerHTML !== v) el.innerHTML = v;
    });
    $$('[data-i18n-attr]').forEach(function (el) {
      el.dataset.i18nAttr.split(';').forEach(function (pair) {
        var bits = pair.split(':');
        var v = dict && dict[bits[1]] != null ? dict[bits[1]] : enAttr[bits[1]];
        if (v != null) el.setAttribute(bits[0], v);
      });
    });
    document.title = EMO.meta[lang].title;
    var md = $('meta[name="description"]'); if (md) md.setAttribute('content', EMO.meta[lang].desc);
    var ol = $('meta[property="og:locale"]'); if (ol) ol.setAttribute('content', lang === 'ar' ? 'ar_AR' : 'en_US');
    $('#langToggle').setAttribute('aria-label', T('langLabel'));
    if (!$('#mobileMenu').hidden) toggleMenu(true);
    else $('#menuBtn').setAttribute('aria-label', lang === 'ar' ? 'افتحي القائمة' : 'Open menu');

    renderProducts(); renderKits(); renderHabsa(); renderOrbit(); renderChips(); renderFinder(); renderBag(); updateWaLinks();
    buildMarquees();
    $$('.reveal').forEach(function (el) { if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add('in'); });
  }

  function setLang(l) {
    if (l === lang) return;
    lang = l;
    root.lang = l;
    root.dir = l === 'ar' ? 'rtl' : 'ltr';
    if (l === 'ar') loadArabicFonts();
    try { localStorage.setItem('emo-lang', l); } catch (e) {}
    try {
      var u = new URL(location.href);
      u.searchParams.set('lang', l);
      history.replaceState(null, '', u.pathname + u.search + u.hash);
    } catch (e) {}
    applyLang();
  }

  /* ------------------------------------------------------------------
     Marquees: duplicate content so the loop is seamless at any width
     ------------------------------------------------------------------ */
  function buildMarquees() {
    [['.announce-track', '.announce-list'], ['.marquee', '.marquee-list']].forEach(function (pair) {
      var track = $(pair[0]);
      if (!track) return;
      var src = $(pair[1] + '[data-i18n]', track);
      $$(pair[1] + ':not([data-i18n])', track).forEach(function (c) { c.remove(); });
      var w = src.getBoundingClientRect().width || 1;
      var per = Math.max(1, Math.ceil(window.innerWidth / w));
      var copies = per * 2 - 1;
      for (var i = 0; i < copies; i++) {
        var c = src.cloneNode(true);
        c.removeAttribute('data-i18n');
        c.setAttribute('aria-hidden', 'true');
        track.appendChild(c);
      }
    });
  }

  /* ------------------------------------------------------------------
     Scroll effects
     ------------------------------------------------------------------ */
  var io;
  function observeReveals() {
    if (!('IntersectionObserver' in window)) { $$('.reveal').forEach(function (el) { el.classList.add('in'); }); return; }
    if (!io) {
      io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    }
    $$('.reveal:not(.in)').forEach(function (el) {
      var sib = Array.prototype.slice.call(el.parentNode.children).filter(function (c) { return c.classList.contains('reveal'); });
      el.style.setProperty('--rd', Math.min(sib.indexOf(el) * 0.08, 0.4) + 's');
      io.observe(el);
    });
  }

  function animateCount(el) {
    var target = parseFloat(el.dataset.count), dec = +(el.dataset.dec || 0), suf = el.dataset.suffix || '';
    if (reduceMotion) { el.textContent = target.toFixed(dec) + suf; return; }
    var t0 = null, dur = 1600;
    function step(ts) {
      if (!t0) t0 = ts;
      var k = Math.min(1, (ts - t0) / dur);
      var e = 1 - Math.pow(1 - k, 3);
      el.textContent = (target * e).toFixed(dec) + suf;
      if (k < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  if ('IntersectionObserver' in window) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { animateCount(en.target); cio.unobserve(en.target); } });
    }, { threshold: 0.6 });
    $$('[data-count]').forEach(function (el) { cio.observe(el); });

    var spot = $('#spotlight');
    if (spot) new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) startIngCycle(); else stopIngCycle(); });
    }, { threshold: 0.3 }).observe(spot);

    var navLinks = $$('.main-nav a');
    var sio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) navLinks.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + en.target.id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['top', 'shop', 'spotlight', 'bridal', 'results', 'why', 'finder', 'cairo', 'faq'].forEach(function (id) { var s = document.getElementById(id); if (s) sio.observe(s); });
  } else {
    $$('[data-count]').forEach(function (el) { el.textContent = el.dataset.count + (el.dataset.suffix || ''); });
  }

  var header = $('#siteHeader'), bar = $('#progressBar'), journey = $('#journey'), fill = $('#journeyFill');
  var steps = $$('.journey-steps li');
  var ticking = false;
  function onScroll() {
    var y = window.scrollY, h = document.documentElement.scrollHeight - window.innerHeight;
    header.classList.toggle('scrolled', y > 10);
    bar.style.transform = 'scaleX(' + (h > 0 ? y / h : 0) + ')';
    if (journey && fill) {
      var r = $('.journey-track').getBoundingClientRect();
      var vh = window.innerHeight;
      var p = Math.max(0, Math.min(1, (vh * 0.8 - r.top) / (r.height + vh * 0.3)));
      var vertical = window.innerWidth <= 640;
      fill.style.transform = vertical ? 'scaleY(' + p + ')' : 'scaleX(' + p + ')';
      steps.forEach(function (li, i) { li.classList.toggle('lit', p >= (i / steps.length) + 0.02); });
    }
    ticking = false;
  }
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });

  /* Hero parallax (desktop pointers only) */
  var hero = $('.hero'), heroVisual = $('#heroVisual');
  if (hero && heroVisual && finePointer && !reduceMotion) {
    var layers = $$('[data-depth]', heroVisual);
    hero.addEventListener('pointermove', function (e) {
      var r = hero.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      layers.forEach(function (l) {
        var d = parseFloat(l.dataset.depth) * 26;
        l.style.setProperty('--px', (x * d).toFixed(1) + 'px');
        l.style.setProperty('--py', (y * d).toFixed(1) + 'px');
      });
    });
    hero.addEventListener('pointerleave', function () { layers.forEach(function (l) { l.style.setProperty('--px', '0px'); l.style.setProperty('--py', '0px'); }); });
  }

  /* Product card tilt */
  function bindTilt() {
    $$('.p-media').forEach(function (m) {
      if (m.dataset.tilt) return;
      m.dataset.tilt = '1';
      var svg = function () { return $('.p-bottle svg', m); };
      m.addEventListener('pointermove', function (e) {
        var r = m.getBoundingClientRect(), s = svg();
        if (!s) return;
        var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        s.style.transform = 'perspective(700px) rotateY(' + (x * 18).toFixed(1) + 'deg) rotateX(' + (-y * 10).toFixed(1) + 'deg)';
      });
      m.addEventListener('pointerleave', function () { var s = svg(); if (s) s.style.transform = ''; });
    });
  }

  /* ------------------------------------------------------------------
     Init
     ------------------------------------------------------------------ */
  $$('.hb[data-bottle], .orbit-center[data-bottle]').forEach(function (el) { el.innerHTML = bottle(P[el.dataset.bottle]); });
  var yEl = $('#year'); if (yEl) yEl.textContent = new Date().getFullYear();
  $$('[role="tab"]', tabs).forEach(function (t) { t.tabIndex = t.getAttribute('aria-selected') === 'true' ? 0 : -1; });

  applyLang();
  observeReveals();
  onScroll();

  var resizeT;
  window.addEventListener('resize', function () { clearTimeout(resizeT); resizeT = setTimeout(function () { buildMarquees(); onScroll(); }, 200); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(buildMarquees);
})();
