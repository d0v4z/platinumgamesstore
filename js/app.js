/* Platinum Games: catalogue, 19 category pages, search, budget picker, cart, WhatsApp order, language. Products come from data.js plus the changes made in /admin. */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var H = document.documentElement, R = H.dataset.r || '', RM = matchMedia('(prefers-reduced-motion: reduce)').matches, PG = window.PG;
  var ar = function () { return H.lang === 'ar'; }, tr = function (e, a) { return ar() ? a : e; }, tx = function (o) { return (o && (ar() ? o.ar || o.en : o.en || o.ar)) || ''; };
  var esc = function (v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var get = function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, put = function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} };
  var track = function (n, p) { if (window.va) window.va('event', { name: n, data: p }); }, usd = function (n) { return '\u2066$' + (+n).toLocaleString('en-US') + '\u2069'; };
  var wa = function (t) { return 'https://wa.me/' + String(PG.info.wa).replace(/\D/g, '') + '?text=' + encodeURIComponent(t); };
  var PN = { ps5: 'PS5', ps4: 'PS4', sw: 'Switch', sw2: 'Switch 2', xb: 'Xbox', '': '' }, PL = { ps5: 'PlayStation 5', ps4: 'PlayStation 4', sw: 'Nintendo Switch', sw2: 'Nintendo Switch 2', xb: 'Xbox', '': '' };
  var KN = PG.kinds = { game: ['Game', 'لعبة'], console: ['Console', 'جهاز'], controller: ['Controller', 'يد تحكّم'], headset: ['Headset', 'سمّاعة'], keyboard: ['Keyboard', 'كيبورد'], mouse: ['Mouse', 'ماوس'], pad: ['Mouse pad', 'ماوس باد'], chair: ['Chair or desk', 'كرسي أو طاولة'], screen: ['Screen', 'شاشة'], stream: ['Mic or camera', 'ميكروفون أو كاميرا'], acc: ['Accessory', 'أكسسوار'], wheel: ['Racing wheel', 'دركسيون'], ups: ['UPS or power bank', 'UPS أو باور بانك'], tv: ['TV box', 'TV Box'], router: ['Router', 'راوتر'], wear: ['Earbuds or watch', 'سمّاعة أو ساعة'], govee: ['Lighting', 'إضاءة'], elec: ['Electronics', 'إلكترونيات'], icon: ['Icon light', 'لمبة'], coll: ["Collector's edition", 'نسخة خاصة'], mem: ['Storage', 'ذاكرة'], spk: ['Speaker', 'سبيكر'] };
  var kn = function (k) { return KN[k] ? tr(KN[k][0], KN[k][1]) : ''; };
  /* which products belong to a page of the menu, and to its parts */
  var CT = PG.cats, SUB = PG.subs, inC = PG.inCat = function (c, o) { return c.p ? o.p === c.p && o.k !== 'coll' : c.k.indexOf(o.k) > -1 && (o.k !== 'acc' || !o.p); }, inS = function (u, o) { return u[3] ? u[3].test(o.n) && o.k !== 'game' : u[2].indexOf(o.k) > -1 && !(u[4] && u[4].test(o.n)); };

  /* catalogue */
  var slug = PG.slug = function (n, p) { return (p || 'pc') + '-' + n.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }, L = [], M = {};
  var AL = [[/^gta/, 'grand theft auto'], [/^cod$/, 'call of duty'], [/^(fifa|fc)$/, 'ea sports fc'], [/^nfs$/, 'need for speed'], [/^rdr/, 'red dead redemption'], [/^gow$/, 'god of war'], [/^bo(\d)$/, 'black ops $1'], [/^mk$/, 'mortal kombat'], [/^botw$/, 'breath of the wild'], [/^totk$/, 'tears of the kingdom'], [/^tlou$/, 'last of us'], [/^ac$/, 'assassin creed'], [/^re$/, 'resident evil'], [/^gt$/, 'gran turismo']];
  var nz = function (s) { return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/['’]/g, '').replace(/[^a-z0-9\u0600-\u06ff]+/g, ' ').trim(); };
  function build(d) {
    var E = (d && d.e) || {}, A = (d && d.a) || []; L = []; M = {};
    A.map(function (o) { return Object.assign({}, o, { nw: 1 }); }).concat(PG.items.map(function (r) { var i = slug(r[0], r[1]); return { id: i, n: r[0], p: r[1], k: r[2], price: r[3], img: r[4] ? PG.photos + i + '.webp?1' : '' }; })).forEach(function (o) {
      var c = E[o.id]; if (c) Object.assign(o, c); if (o.off || M[o.id]) return; M[o.id] = o; o.z = ' ' + nz(o.n + ' ' + PL[o.p] + ' ' + PN[o.p] + ' ' + (KN[o.k] || []).join(' ')) + ' '; L.push(o);
    });
    var T = PG.top.filter(function (i) { return M[i] && !M[i].so; }), S = L.filter(function (o) { return o.top && !o.so; }).map(function (o) { return o.id; }); PG.tp = S.concat(T.filter(function (i) { return S.indexOf(i) < 0; }));
  }
  function find(q, f) {
    var W = nz(q).split(' ').filter(Boolean).map(function (w) { for (var i = 0; i < AL.length; i++) if (AL[i][0].test(w)) { var m = w.match(/^gta(\w+)$/), r = w.match(/^rdr(\d)$/); return (m || r ? AL[i][1] + ' ' + (m ? ({ 5: 'v', 4: 'iv', 6: 'vi' }[m[1]] || m[1]) : r[1]) : w.replace(AL[i][0], AL[i][1])).split(' '); } return [w]; });
    W = [].concat.apply([], W); if (/^grand theft auto [456]\b/.test(W.join(' '))) W[3] = { 5: 'v', 4: 'iv', 6: 'vi' }[W[3]];
    return L.filter(function (o) { return (!f || f(o)) && W.every(function (w) { return o.z.indexOf(w.length < 3 ? ' ' + w + (/^\d+$|^[ivx]+$/.test(w) ? ' ' : '') : w) > -1 || w.length > 5 && o.z.replace(/ /g, '').indexOf(w) > -1; }); });
  }

  var bx = function (o) { return o.k === 'game' ? '' : ' bx'; }, bad = ' onerror="PG.bad(this)"';
  PG.bad = function (i) { var c = i.closest('.im'); if (c) c.classList.add('nop'); i.remove(); };
  var pr = function (o) { return o.so ? tr('Sold out', 'خلصت') : o.price ? usd(o.price) : tr('Ask', 'اسأل'); };
  function card(o, i, c, lazy) { return '<article class="gc' + (o.so ? ' so' : '') + (c || '') + '" data-id="' + esc(o.id) + '" style="--i:' + (i || 0) + '"><button type="button" class="im' + bx(o) + (o.img ? '' : ' nop') + '" data-o="' + esc(o.id) + '" aria-label="' + esc(o.n + ', ' + (PL[o.p] || kn(o.k))) + '">' + (o.img ? '<img src="' + esc(o.img) + '" alt=""' + (lazy ? ' loading="lazy"' : '') + bad + '>' : '') + (o.p ? '<span class="pf">' + PN[o.p] + '</span>' : '') + '</button><span class="tn">' + esc(o.n) + '</span>' + (o.so || !o.price ? '<a class="ad" target="_blank" rel="noopener" href="' + esc(ask(o)) + '"><span>' + (o.so ? tr('Sold out', 'خلصت') : '') + '</span><span>' + tr('Ask', 'اسأل') + '</span></a>' : '<button type="button" class="ad" data-add="' + esc(o.id) + '"><span>' + (o.was ? '<s>' + usd(o.was) + '</s> ' : '') + usd(o.price) + '</span><span>' + tr('Add', 'زيد') + '</span></button>') + '</article>'; }
  var ph = function (o) { return o.img ? '<img class="ph' + bx(o) + '" src="' + esc(o.img) + '" alt="" loading="lazy"' + bad + '>' : '<span class="ph"></span>'; };
  function row(o) { return '<div class="ro wp">' + ph(o) + '<button type="button" class="nm" data-o="' + esc(o.id) + '"><b dir="ltr">' + esc(o.n) + '</b><small>' + esc(PL[o.p] || kn(o.k)) + '</small></button><span class="pr">' + pr(o) + '</span>' + addb(o) + '</div>'; }
  var addb = function (o) { return o.so || !o.price ? '<a class="btn l" target="_blank" rel="noopener" href="' + esc(ask(o)) + '">' + tr('Ask', 'اسأل') + '</a>' : '<button type="button" class="btn" data-add="' + esc(o.id) + '">' + tr('Add', 'زيد') + '</button>'; };
  var ask = function (o) { return wa(tr('Hi Platinum Games! Do you have this one? ', 'مرحبا Platinum Games! عندكن هيدي؟ ') + o.n + (o.p ? ' (' + PL[o.p] + ')' : '')); };

  /* cart */
  var C = []; try { C = JSON.parse(get('pg-cart')) || []; } catch (e) {} if (!Array.isArray(C)) C = [];
  var live = function () { return C.filter(function (c) { return M[c.i] && !M[c.i].so && M[c.i].price; }); }, count = function () { return live().reduce(function (a, c) { return a + c.q; }, 0); };
  function saveC(b) { put('pg-cart', JSON.stringify(C)); var n = count(); $$('.cn').forEach(function (e) { e.textContent = n; e.hidden = !n; if (b) { e.classList.remove('bump'); e.offsetWidth; e.classList.add('bump'); } }); }
  function add(i) { var c = C.find(function (x) { return x.i === i; }); if (c) c.q = Math.min(20, c.q + 1); else C.push({ i: i, q: 1 }); saveC(1); $('#say').textContent = tr('Added to your cart', 'انزادت عالسلّة'); track('add_to_cart', { item: i, price: M[i].price }); }

  /* pulled off the shelf */
  var DG = $('#dg');
  function open(i, sil) {
    var o = M[i]; if (!o) return; var key = nz(o.n).replace(/ (deluxe|standard|complete|day one|ultimate) edition$/, ''), also = o.k === 'game' ? L.filter(function (x) { return x.k === 'game' && x.p !== o.p && nz(x.n).replace(/ (deluxe|standard|complete|day one|ultimate) edition$/, '') === key; }) : [];
    DG.innerHTML = '<button type="button" class="cx" aria-label="' + tr('Close', 'سكّر') + '">×</button><div class="dg">' + (o.img ? '<div class="dv' + bx(o) + '">' + (bx(o) ? '' : '<img class="bl" src="' + esc(o.img) + '" alt=""' + bad + '>') + '<img class="co" src="' + esc(o.img) + '" alt="' + esc(o.n) + '"' + bad + '></div>' : '') + '<div class="dt' + (o.img ? '' : ' al1') + '"><h2>' + esc(o.n) + '</h2><p class="q">' + esc([PL[o.p], kn(o.k)].filter(Boolean).join(tr(', ', '، '))) + '</p><p class="pr">' + (o.was && !o.so ? '<s style="font-size:.5em;font-weight:500;letter-spacing:0">' + usd(o.was) + '</s> ' : '') + (o.price || o.so ? pr(o) : tr('Ask us', 'اسألنا')) + '</p>' + (o.so || !o.price ? '' : '<button type="button" class="btn f" data-add="' + esc(o.id) + '" data-big="1">' + tr('Add to cart', 'زيد عالسلّة') + '</button>') + '<a class="btn l f" target="_blank" rel="noopener" href="' + esc(ask(o)) + '">' + tr('Ask about it on WhatsApp', 'اسأل عنها عالواتساب') + '</a>' + (also.length ? '<div class="al"><p>' + tr('Also on', 'موجودة كمان على') + '</p><div class="sg">' + also.map(function (x) { return '<button type="button" data-o="' + esc(x.id) + '">' + PN[x.p] + ', ' + pr(x) + '</button>'; }).join('') + '</div></div>' : '') + '</div></div>';
    if (!DG.open) DG.showModal(); DG.scrollTop = 0; if (!sil) track('view_item', { item: i });
  }
  DG.addEventListener('click', function (e) { if (e.target === DG || e.target.closest('.cx')) DG.close(); });
  document.addEventListener('click', function (e) {
    var o = e.target.closest('[data-o]'), a = e.target.closest('[data-add]');
    if (o) return open(o.dataset.o);
    if (a) { add(a.dataset.add); var t = a.dataset.big; a.classList.add('ok'); var h0 = a.innerHTML; if (a.classList.contains('ad')) a.lastChild.textContent = tr('Added', 'انزادت'); else a.textContent = tr('Added', 'انزادت'); setTimeout(function () { if (!a.isConnected) return; if (t) { a.outerHTML = '<a class="btn b f" href="' + R + 'cart/">' + tr('Go to your cart', 'روح عالسلّة') + '</a>'; } else { a.classList.remove('ok'); a.innerHTML = h0; } }, 1100); }
    [['[href*="wa.me"]', 'whatsapp_click'], ['[href^="tel:"]', 'call_click'], ['[data-map]', 'map_click']].forEach(function (x) { if (e.target.closest(x[0])) track(x[1]); });
  });

  /* home: covers answer as you type, and the one on show fills the top of the page */
  var hp = '', first = true, tq, AT = '', CP = {}; CT.forEach(function (c) { if (c.p) CP[c.p] = c.s; });
  function art(o) { var A = $('#art'), u = o && PG.art[o.id]; if (!A || !u || AT === o.id) return; AT = o.id; var i = new Image(); i.alt = ''; i.onload = function () { if (AT !== o.id) return; A.appendChild(i); i.offsetWidth; i.classList.add('on'); setTimeout(function () { while (A.children.length > 1) A.firstChild.remove(); }, 900); }; i.src = PG.photos + 'art-' + o.id + '.webp?1'; }
  function shelf(anim) {
    var S = $('#shf'); if (!S) return; var q = $('#q').value.trim(), T = PG.tp.map(function (i) { return M[i]; }), n, X = q ? find(q, function (o) { return !hp || o.p === hp; }) : hp ? T.filter(function (o) { return o.p === hp; }).concat(L.filter(function (o) { return o.p === hp && o.k === 'game' && T.indexOf(o) < 0 && !o.so; })) : T;
    n = X.length; X = X.slice(); if (q) X.sort(function (a, b) { return (a.k !== 'game') - (b.k !== 'game') || !a.img - !b.img; }); var V = X.slice(0, 24); S.innerHTML = V.map(function (o, i) { return card(o, Math.min(i, 10), '', i > 7); }).join(''); S.scrollLeft = 0; if (anim) { S.classList.remove('go'); S.offsetWidth; S.classList.add('go'); } else S.classList.remove('go'); S.hidden = !V.length; art(V.find(function (o) { return PG.art[o.id]; }));
    var a = $('#all'); $('#res').textContent = q ? n ? tr(n + (n === 1 ? ' match' : ' matches'), n + ' نتيجة') : tr('Not on the site. Ask us, we may have it in the shop.', 'مش عالموقع. اسألنا، يمكن تكون بالمحل.') : '';
    if (q && !n) { a.href = wa(tr('Hi Platinum Games! Do you have ', 'مرحبا Platinum Games! عندكن ') + q + tr('?', '؟')); a.target = '_blank'; a.textContent = tr('Ask on WhatsApp', 'اسأل عالواتساب'); } else { a.href = q ? 'search/?q=' + encodeURIComponent(q) : (CP[hp] || 'ps5') + '/'; a.removeAttribute('target'); a.textContent = q ? tr('See them all', 'شوفهن كلّن') : tr('See all ', 'شوف كل ') + PN[hp || 'ps5']; }
    $$('#hp button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.p === hp); });
  }
  if ($('#shf')) ['mouseover', 'focusin'].forEach(function (v) { $('#shf').addEventListener(v, function (e) { var c = e.target.closest('.gc'); if (c && matchMedia('(hover:hover)').matches) art(M[c.dataset.id]); }); });
  if ($('#q')) { $('#q').oninput = function () { shelf(); $('#hs .x').hidden = !this.value; clearTimeout(tq); var v = this.value; if (v.trim().length > 2) tq = setTimeout(function () { track('search', { q: v.trim() }); }, 900); }; $('#hs').onsubmit = function (e) { e.preventDefault(); $('#q').blur(); var v = $('#q').value.trim(); if (v) leave(function () { location.href = 'search/?q=' + encodeURIComponent(v); }); }; $('#hs .x').onclick = function () { $('#q').value = ''; this.hidden = true; shelf(); $('#q').focus(); }; $('#hp').onclick = function (e) { var b = e.target.closest('[data-p]'); if (!b) return; hp = hp === b.dataset.p ? '' : b.dataset.p; shelf(1); }; }

  /* budget */
  var bp = 'ps5', seed = 0, P3 = [];
  function budget(re) {
    var B = $('#bud'); if (!B) return; var v = +B.value; B.style.setProperty('--v', (v - B.min) / (B.max - B.min) * 100 + '%'); $('#bo').textContent = '$' + v; B.setAttribute('aria-valuetext', '$' + v); $$('#bp button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.p === bp); });
    var G = L.filter(function (o) { return o.p === bp && o.k === 'game' && o.price && !o.so && o.img; }), top = G.filter(function (o) { return PG.tp.indexOf(o.id) > -1; }), n = v >= 150 ? 3 : v >= 80 ? 2 : 1, X = [], left = v, rnd = function (a) { seed = (seed * 9301 + 49297) % 233280; return a[Math.floor(seed / 233280 * a.length)]; };
    /* fill the budget: dearest games that still leave room for the others */
    for (var k = 3; k > 0; k--) { var F = G.filter(function (o) { return o.price <= left - (k - 1) * 20 && X.indexOf(o) < 0; }); if (!F.length) continue; F.sort(function (a, b) { return b.price - a.price; }); var hi = F.filter(function (o) { return o.price >= F[0].price * .7; }), t = hi.filter(function (o) { return top.indexOf(o) > -1; }), o = t.length && !re ? rnd(t) : rnd(hi); X.push(o); left -= o.price; }
    P3 = X; var s = X.reduce(function (a, o) { return a + o.price; }, 0); $('#p3').innerHTML = X.map(function (o, i) { return card(o, i); }).join(''); $('#bt').textContent = X.length ? tr(X.length + (X.length === 1 ? ' game' : ' games') + ', ', X.length + ' ألعاب، ') + usd(s) : tr('Nothing at this price. Slide it up a little.', 'ما في شي بهالسعر. زيدو شوي.'); $('#badd').hidden = !X.length;
  }
  if ($('#bud')) { $('#bud').oninput = function () { budget(); }; $('#bud').onchange = function () { track('budget', { usd: +this.value, console: bp }); }; $('#bp').onclick = function (e) { var b = e.target.closest('[data-p]'); if (b) { bp = b.dataset.p; budget(); } }; $('#bmix').onclick = function () { budget(1); }; $('#badd').onclick = function () { P3.forEach(function (o) { add(o.id); }); var b = this; b.classList.add('ok'); b.textContent = tr('Added', 'انزادت'); setTimeout(function () { b.classList.remove('ok'); b.textContent = tr('Add them to my cart', 'زيدهن عالسلّة'); }, 1500); }; }

  var cname = function (c) { return tr(c.en, c.ar); }, ccount = function (c) { return L.filter(function (o) { return inC(c, o); }).length; };
  function menu() { $$('[data-cats]').forEach(function (e) { e.innerHTML = CT.map(function (c) { var n = ccount(c); return '<a href="' + R + c.s + '/"' + (H.dataset.c === c.s ? ' aria-current="page"' : '') + '><span>' + esc(cname(c)) + '</span><small>' + (n || '') + '</small></a>'; }).join(''); }); }
  function home() {
    if (!$('#ty')) return; var g = L.filter(function (o) { return o.k === 'game'; }).length; $$('[data-ng]').forEach(function (e) { e.textContent = (Math.floor(g / 50) * 50).toLocaleString('en-US'); });
    $('#ty').innerHTML = CT.map(function (c) { var n = ccount(c), o = M[c.pic] && M[c.pic].img ? M[c.pic] : L.find(function (o) { return inC(c, o) && o.img && o.k !== 'game'; }); return '<a class="ck" href="' + c.s + '/"><span class="ci">' + (o || !n ? '<img src="' + esc(o ? o.img : PG.photos + 'cat-' + c.s + '.webp?1') + '" alt="" loading="lazy"' + bad + '>' : '') + '</span><b>' + esc(cname(c)) + '</b><small>' + (n ? tr(n + ' items', n + ' غرض') : tr('Ask us', 'اسألنا')) + '</small></a>'; }).join('');
    $('#cl').innerHTML = L.filter(function (o) { return o.k === 'console'; }).sort(function (a, b) { return !!a.so - !!b.so || b.price - a.price; }).slice(0, 9).map(function (o) { return row(o); }).join('');
  }

  /* a page of the menu, and the search page */
  var W = $('#wall'), pg = H.dataset.c, CC = CT.find(function (c) { return c.s === pg; }), SB = CC ? (CC.p ? SUB.p : SUB[CC.s] || []) : [], st = { t: '', q: '', s: '', m: '' }, N = 0, XX = [];
  if (pg) { var U = new URLSearchParams(location.search); st.t = U.get('t') || ''; st.q = U.get('q') || ''; $('#gq').value = st.q; }
  function res(keep) {
    if (!pg) return; var u = SB.find(function (x) { return x[0] === st.t; }), BA = CC ? L.filter(function (o) { return inC(CC, o); }) : L;
    if (CC && !BA.length) { $('#fl').hidden = true; $('#more').hidden = true; W.className = 'wrap'; W.innerHTML = '<div class="no"><p>' + tr('We don’t list these on the site yet. Tell us what you need and we answer on WhatsApp.', 'بعد ما حطيناهن عالموقع. خبّرنا شو بدّك ومنردّ عليك عالواتساب.') + '</p><a class="btn" target="_blank" rel="noopener" href="' + esc(wa(tr('Hi Platinum Games! What do you have for ', 'مرحبا Platinum Games! شو عندكن لـ ') + CC.en + tr('?', '؟'))) + '">' + tr('Ask on WhatsApp', 'اسأل عالواتساب') + '</a></div>'; $('#cnt').textContent = ''; return; }
    XX = find(st.q, function (o) { return (!CC || inC(CC, o)) && (!u || inS(u, o)) && (!st.m || o.price && o.price <= +st.m); }); if (!CC && !st.q) XX = XX.filter(function (o) { return o.k === 'game'; });
    if (st.s === 'lo') XX.sort(function (a, b) { return (a.price || 1e6) - (b.price || 1e6); }); else if (st.s === 'hi') XX.sort(function (a, b) { return b.price - a.price; }); else if (st.s === 'az') XX.sort(function (a, b) { return a.n.localeCompare(b.n); }); else if (!st.q) { var ti = {}, KO = { game: 1, console: 2, controller: 3 }; PG.tp.forEach(function (i, n) { ti[i] = n + 1; }); XX.sort(function (a, b) { return !!b.nw - !!a.nw || (ti[a.id] || 999) - (ti[b.id] || 999) || (CC && CC.p ? (KO[a.k] || 4) - (KO[b.k] || 4) : 0); }); } XX.sort(function (a, b) { return !!a.so - !!b.so; });
    $('#cnt').textContent = tr(XX.length.toLocaleString('en-US') + (XX.length === 1 ? ' item' : ' items'), XX.length + ' غرض'); $$('#pl button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.t === st.t); }); $('#gx').hidden = !st.q; W.className = 'cg'; W.innerHTML = ''; var was = keep ? N : 0; N = 0; more(was);
    if (!XX.length) { W.className = 'wrap'; W.innerHTML = '<div class="no"><p>' + tr('Not on the site right now. Ask us, we may have it in the shop.', 'مش عالموقع هلّق. اسألنا، يمكن تكون بالمحل.') + '</p><a class="btn" target="_blank" rel="noopener" href="' + esc(wa(tr('Hi Platinum Games! Do you have ', 'مرحبا Platinum Games! عندكن ') + (st.q || '') + tr('?', '؟'))) + '">' + tr('Ask on WhatsApp', 'اسأل عالواتساب') + '</a></div>'; }
    var v = new URLSearchParams(); ['t', 'q'].forEach(function (k) { if (st[k]) v.set(k, st[k]); }); v = String(v); history.replaceState(null, '', location.pathname + (v ? '?' + v : ''));
  }
  function more(to) { var e = Math.max(N + 40, to || 0); W.insertAdjacentHTML('beforeend', XX.slice(N, e).map(function (o, i) { return card(o, i, N ? ' nw' : '', i > 5 || N); }).join('')); N = Math.min(e, XX.length); $('#more').hidden = N >= XX.length; }
  if (pg) {
    $('#gq').oninput = function () { st.q = this.value; res(); clearTimeout(tq); var v = this.value; if (v.trim().length > 2) tq = setTimeout(function () { track('search', { q: v.trim() }); }, 900); }; $('#gs').onsubmit = function (e) { e.preventDefault(); $('#gq').blur(); }; $('#gx').onclick = function () { $('#gq').value = st.q = ''; res(); $('#gq').focus(); };
    $('#pl').onclick = function (e) { var b = e.target.closest('button'); if (b) { st.t = b.dataset.t; res(); } }; $('#so').onchange = function () { st.s = this.value; res(); }; $('#mx').onchange = function () { st.m = this.value; res(); }; $('#mb').onclick = function () { more(); };
  }
  function pills() { if (!pg) return; var B = CC ? L.filter(function (o) { return inC(CC, o); }) : [], V = SB.filter(function (u) { return B.some(function (o) { return inS(u, o); }); }); $('#pl').hidden = V.length < 2; $('#pl').innerHTML = [['', tr('All', 'الكل')]].concat(V.map(function (u) { return [u[0], tr(u[1][0], u[1][1])]; })).map(function (x) { return '<button type="button" data-t="' + x[0] + '">' + x[1] + '</button>'; }).join(''); }
  /* the full menu */
  var MN = $('#mn'); $$('[data-menu]').forEach(function (b) { b.onclick = function () { MN.showModal(); track('menu'); }; }); MN.addEventListener('click', function (e) { if (e.target === MN || e.target.closest('.cx')) MN.close(); });

  /* order */
  var F = $('#of');
  var rv = function (n) { var r = $('[name=' + n + ']:checked', F); return r ? r.value : ''; }, way = function () { var d = rv('w') === 'd'; $('#ad').hidden = !d; $('#sb').hidden = d; };
  function cart() {
    if (!F) return; var X = live(); $('#em').hidden = !!X.length; $('#od').hidden = !X.length; if (!X.length) return;
    $('#ci').innerHTML = X.map(function (c) { var o = M[c.i]; return '<div class="ro wp">' + ph(o) + '<button type="button" class="nm" data-o="' + esc(o.id) + '"><b dir="ltr">' + esc(o.n) + '</b><small>' + esc(PL[o.p] || kn(o.k)) + '</small></button><div class="rt"><span class="pr">' + usd(o.price * c.q) + '</span><div class="qt" dir="ltr"><button type="button" data-q="-1" data-i="' + esc(c.i) + '" aria-label="' + tr('Less', 'أقل') + '">−</button><b>' + c.q + '</b><button type="button" data-q="1" data-i="' + esc(c.i) + '" aria-label="' + tr('More', 'أكتر') + '">+</button></div></div></div>'; }).join('');
    $('#tot').textContent = usd(X.reduce(function (a, c) { return a + M[c.i].price * c.q; }, 0));
    var hv = rv('sh'); $('#shs').innerHTML = PG.info.shops.map(function (s, i) { return '<label><input type="radio" name="sh" value="' + i + '"' + (String(i) === String(hv) ? ' checked' : '') + '><span>' + esc(tx(s).split(/[,،]/)[0]) + '</span></label>'; }).join(''); way();
  }
  if (F) {
    ['n', 'p', 'a'].forEach(function (k) { var v = get('pg-' + k); if (v) F[k].value = v; }); F.oninput = function () { $('#er').textContent = ''; way(); };
    $('#ci').onclick = function (e) { var b = e.target.closest('[data-q]'); if (!b) return; var c = C.find(function (x) { return x.i === b.dataset.i; }); c.q += +b.dataset.q; if (c.q < 1) C = C.filter(function (x) { return x !== c; }); if (c.q > 20) c.q = 20; saveC(1); cart(); };
    F.onsubmit = function (e) {
      e.preventDefault(); var v = function (k) { return F[k].value.trim(); }, no = function (m, k) { $('#er').textContent = m; if (k) F[k].focus(); }, d = rv('w') === 'd', X = live(); if (!X.length) return cart();
      if (v('n').length < 2) return no(tr('Write your name.', 'اكتب اسمك.'), 'n'); if (v('p').replace(/\D/g, '').length < 7) return no(tr('Write a phone number we can call.', 'اكتب رقم فينا ندقّلك عليه.'), 'p'); if (d && v('a').length < 5) return no(tr('Write your area and address.', 'اكتب المنطقة والعنوان.'), 'a'); if (!d && rv('sh') === '') return no(tr('Pick the shop you will come to.', 'نقّي أي محل بدّك تجي.'));
      ['n', 'p', 'a'].forEach(function (k) { put('pg-' + k, v(k)); }); var t = X.reduce(function (a, c) { return a + M[c.i].price * c.q; }, 0);
      var m = [tr('Hi Platinum Games! I want to order:', 'مرحبا Platinum Games! بدّي أطلب:'), ''].concat(X.map(function (c) { var o = M[c.i]; return c.q + 'x ' + o.n + (o.p ? ' (' + PN[o.p] + ')' : '') + ', $' + o.price * c.q; }), ['', tr('Total: $', 'المجموع: $') + t.toLocaleString('en-US'), tr('Name: ', 'الاسم: ') + v('n'), tr('Phone: ', 'الرقم: ') + v('p'), d ? tr('Delivery to: ', 'توصيل على: ') + v('a') : tr('Pick up from: ', 'بستلم من: ') + tx(PG.info.shops[rv('sh')])], v('o') ? [tr('Note: ', 'ملاحظة: ') + v('o')] : []).join('\n');
      track('send_order', { total: t, items: X.length }); var b = $('.btn span', F); b.textContent = tr('Opening WhatsApp...', 'عم يفتح الواتساب...'); setTimeout(words, 3000); window.open(wa(m), '_blank') || (location.href = wa(m));
    };
  }

  function info() {
    var I = PG.info; $$('[data-wa]').forEach(function (a) { a.href = wa(tr('Hi Platinum Games! ', 'مرحبا Platinum Games! ')); }); $$('[data-tel]').forEach(function (a) { a.href = 'tel:+' + String(I.wa).replace(/\D/g, ''); $('bdi', a).textContent = I.phone; }); $$('[data-ig]').forEach(function (a) { a.href = 'https://www.instagram.com/' + I.insta + '/'; }); $$('[data-tk]').forEach(function (a) { a.href = 'https://www.tiktok.com/@' + I.tiktok; });
    $('#nt').textContent = tx(I.note); $('#nt').hidden = !tx(I.note); if ($('#sps')) $('#sps').innerHTML = I.shops.map(function (s) { return '<a data-map target="_blank" rel="noopener" href="' + esc(s.map || 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Platinum Games ' + s.en)) + '"><b>' + esc(tx(s)) + '</b><span>' + tr('Directions', 'كيف بوصل') + '</span></a>'; }).join('');
  }
  function words() { $$('[data-en]').forEach(function (e) { e.textContent = ar() ? e.dataset.ar : e.dataset.en; }); $$('[data-pen]').forEach(function (e) { e.placeholder = ar() ? e.dataset.par : e.dataset.pen; }); }
  function paint(keep) { words(); info(); menu(); home(); shelf(first && !RM); budget(); pills(); res(keep); cart(); saveC(); first = false; $('#lang').textContent = ar() ? 'EN' : 'عربي'; $('#lang').setAttribute('aria-label', ar() ? 'English' : 'العربية'); }
  $('#lang').onclick = function () { var a = !ar(), f = function () { H.lang = a ? 'ar' : 'en'; H.dir = a ? 'rtl' : 'ltr'; put('pg-lang', H.lang); paint(1); }; if (document.startViewTransition && !RM) document.startViewTransition(f); else f(); track('language', { to: a ? 'ar' : 'en' }); };
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (E) { E.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }); }, { rootMargin: '0px 0px -8% 0px' }) : null; $$('.rv').forEach(function (x) { io ? io.observe(x) : x.classList.add('in'); });
  addEventListener('scroll', function () { $('.hd').classList.toggle('sm', scrollY > 40); }, { passive: true });
  function leave(go) { if (RM) return go(); H.classList.remove('open'); var S = $('#cv'); S.offsetWidth; S.classList.add('go'); try { sessionStorage.setItem('pg-cv', '1'); } catch (x) {} setTimeout(go, 480); }
  document.addEventListener('click', function (e) { var a = e.target.closest('a[href]'); if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || a.target || a.origin !== location.origin || a.pathname === location.pathname) return; e.preventDefault(); leave(function () { location.href = a.href; }); });
  addEventListener('pageshow', function (e) { if (e.persisted) { $('#cv').classList.remove('go'); try { sessionStorage.removeItem('pg-cv'); C = JSON.parse(get('pg-cart')) || []; } catch (x) {} saveC(); cart(); } });
  function use(d) { if (d && d.info) PG.info = Object.assign({}, PG.info, d.info); build(d && d.menu); }
  var c0 = null; try { c0 = JSON.parse(get('pg-live')); } catch (e) {} use(c0); paint();
  fetch('https://uzlgaitfdvprzfphberr.supabase.co/rest/v1/rpc/client_public', { method: 'POST', headers: { apikey: 'sb_publishable_BR8Z7UgQWWT9h4SrDeAiIw_vnrzltJC', 'Content-Type': 'application/json' }, body: '{"p_site":"platinumgames"}' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (d) { if (!d) return; var s = JSON.stringify(d); if (s === '{}' || s === get('pg-live')) return; put('pg-live', s); use(d); paint(1); }).catch(function () {});
})();
