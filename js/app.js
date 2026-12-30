/* Platinum Games: catalogue, search, shelf, budget picker, cart, WhatsApp order, language. Products come from data.js plus the changes made in /admin. */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var H = document.documentElement, R = H.dataset.r || '', RM = matchMedia('(prefers-reduced-motion: reduce)').matches, PG = window.PG;
  var ar = function () { return H.lang === 'ar'; }, tr = function (e, a) { return ar() ? a : e; }, tx = function (o) { return (o && (ar() ? o.ar || o.en : o.en || o.ar)) || ''; };
  var esc = function (v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var get = function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, put = function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} };
  var track = function (n, p) { if (window.va) window.va('event', { name: n, data: p }); }, usd = function (n) { return '\u2066$' + (+n).toLocaleString('en-US') + '\u2069'; };
  var wa = function (t) { return 'https://wa.me/' + String(PG.info.wa).replace(/\D/g, '') + '?text=' + encodeURIComponent(t); };
  var PN = { ps5: 'PS5', ps4: 'PS4', sw: 'Switch', sw2: 'Switch 2', xb: 'Xbox', '': '' }, PL = { ps5: 'PlayStation 5', ps4: 'PlayStation 4', sw: 'Nintendo Switch', sw2: 'Nintendo Switch 2', xb: 'Xbox', '': '' };
  var KN = PG.kinds = { console: ['Consoles', 'أجهزة'], controller: ['Controllers', 'يدات تحكّم'], headset: ['Headsets', 'سمّاعات'], keyboard: ['Keyboards', 'كيبوردات'], mouse: ['Mice', 'ماوسات'], pad: ['Mouse pads', 'ماوس باد'], chair: ['Chairs and desks', 'كراسي وطاولات'], screen: ['Monitors', 'شاشات'], stream: ['Mics and cameras', 'ميكروفونات وكاميرات'], acc: ['More accessories', 'أكسسوارات تانية'] };
  var kn = function (k) { return k === 'game' ? tr('Game', 'لعبة') : KN[k] ? tr(KN[k][0], KN[k][1]) : ''; };

  /* catalogue */
  var slug = PG.slug = function (n, p) { return (p || 'pc') + '-' + n.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }, L = [], M = {};
  var AL = [[/^gta/, 'grand theft auto'], [/^cod$/, 'call of duty'], [/^(fifa|fc)$/, 'ea sports fc'], [/^nfs$/, 'need for speed'], [/^rdr/, 'red dead redemption'], [/^gow$/, 'god of war'], [/^bo(\d)$/, 'black ops $1'], [/^mk$/, 'mortal kombat'], [/^botw$/, 'breath of the wild'], [/^totk$/, 'tears of the kingdom'], [/^tlou$/, 'last of us'], [/^ac$/, 'assassin creed'], [/^re$/, 'resident evil'], [/^gt$/, 'gran turismo']];
  var nz = function (s) { return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/['’]/g, '').replace(/[^a-z0-9\u0600-\u06ff]+/g, ' ').trim(); };
  function build(d) {
    var E = (d && d.e) || {}, A = (d && d.a) || []; L = []; M = {};
    A.map(function (o) { return Object.assign({}, o, { nw: 1 }); }).concat(PG.items.map(function (r) { return { id: slug(r[0], r[1]), n: r[0], p: r[1], k: r[2], price: r[3] }; })).forEach(function (o) {
      var c = E[o.id]; if (c) Object.assign(o, c); if (o.off || M[o.id]) return; M[o.id] = o; o.z = ' ' + nz(o.n + ' ' + PL[o.p] + ' ' + PN[o.p] + ' ' + (KN[o.k] ? KN[o.k].join(' ') : 'game')) + ' '; L.push(o);
    });
    var T = PG.top.filter(function (i) { return M[i] && !M[i].so; }), S = L.filter(function (o) { return o.top && !o.so; }).map(function (o) { return o.id; }); PG.tp = S.concat(T.filter(function (i) { return S.indexOf(i) < 0; }));
  }
  function find(q, f) {
    var W = nz(q).split(' ').filter(Boolean).map(function (w) { for (var i = 0; i < AL.length; i++) if (AL[i][0].test(w)) { var m = w.match(/^gta(\w+)$/), r = w.match(/^rdr(\d)$/); return (m || r ? AL[i][1] + ' ' + (m ? ({ 5: 'v', 4: 'iv', 6: 'vi' }[m[1]] || m[1]) : r[1]) : w.replace(AL[i][0], AL[i][1])).split(' '); } return [w]; });
    W = [].concat.apply([], W); if (/^grand theft auto [456]\b/.test(W.join(' '))) W[3] = { 5: 'v', 4: 'iv', 6: 'vi' }[W[3]];
    return L.filter(function (o) { return (!f || f(o)) && W.every(function (w) { return o.z.indexOf(w.length < 3 ? ' ' + w + (/^\d+$|^[ivx]+$/.test(w) ? ' ' : '') : w) > -1; }); });
  }

  /* cases */
  var CO = [['#10182f', 0], ['#c2202c', 0], ['#0d56bd', 0], ['#e9ecf2', 1], ['#2a2f3a', 0], ['#f0bd15', 1], ['#17705a', 0], ['#dd5f26', 0], ['#651f43', 0], ['#0f7f8c', 0], ['#9fc0dc', 1], ['#1b1d24', 0], ['#8c5a34', 0], ['#33457c', 0]];
  var co = function (o) { var h = 7, s = o.n; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return CO[h % CO.length]; }, cv = function (o) { var c = co(o); return '--c:' + c[0] + ';--k:' + (c[1] ? '#0a1230' : '#fff'); };
  var pr = function (o) { return o.so ? tr('Sold out', 'خلصت') : o.price ? usd(o.price) : tr('Ask', 'اسأل'); };
  function spine(o, i, c) { var n = o.n.length, z = n < 13 ? [23, 92] : n < 20 ? [20, 78] : n < 27 ? [18, 66] : n < 44 ? [16, 66] : n < 60 ? [14, 60] : [12, 58]; return '<button type="button" class="cs' + (o.so ? ' so' : '') + (c || '') + '" data-o="' + esc(o.id) + '" data-p="' + o.p + '"' + (o.k !== 'game' ? ' data-k="x"' : '') + ' aria-label="' + esc(o.n + ', ' + (PL[o.p] || kn(o.k)) + ', ' + pr(o)) + '" style="' + cv(o) + ';--i:' + i + ';--z:' + z[0] + 'px;--q:' + z[1] + '%"><span class="p">' + (PN[o.p] || 'PC').toUpperCase() + '</span><b>' + esc(o.n) + '</b><i>' + (o.so ? tr('Sold', 'خلصت') : o.price ? '$' + o.price : '?') + '</i></button>'; }
  function front(o, tag, i, k) { var w = Math.max.apply(0, o.n.split(/\s+/).map(function (x) { return x.length; })), n = o.n.length, z = Math.min(n < 14 ? 30 : n < 26 ? 25 : n < 45 ? 20 : 16, 150 / w * 1.25) * (k || 1); return '<' + tag + ' class="fr" data-p="' + o.p + '" style="' + cv(o) + ';--i:' + (i || 0) + ';--z:' + z.toFixed(1) + 'px;--q:' + (w > 10 ? 72 : 88) + '%"' + (tag === 'button' ? ' type="button" data-o="' + esc(o.id) + '"' : '') + '><span class="p">' + (PN[o.p] || kn(o.k)) + '</span><b>' + esc(o.n) + '</b><i>' + pr(o) + '</i>' + (o.img ? '<img src="' + esc(o.img) + '" alt="" loading="lazy">' : '') + '</' + tag + '>'; }
  function row(o, c) { return '<div class="ro' + (c || '') + '" style="' + cv(o) + '">' + (o.img ? '<img class="ph" src="' + esc(o.img) + '" alt="" loading="lazy">' : '<span class="sw"></span>') + '<button type="button" class="nm" data-o="' + esc(o.id) + '"><b dir="ltr">' + esc(o.n) + '</b><small>' + esc([PL[o.p], o.k !== 'game' && kn(o.k)].filter(Boolean).join(tr(', ', '، '))) + '</small></button><span class="pr">' + (o.was && !o.so ? '<s>' + usd(o.was) + '</s>' : '') + pr(o) + '</span>' + addb(o) + '</div>'; }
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
    DG.innerHTML = '<button type="button" class="cx" aria-label="' + tr('Close', 'سكّر') + '">×</button><div class="dg"><div class="dv"><div class="bx" style="' + cv(o) + '">' + front(o, 'div', 0, matchMedia('(max-width:820px)').matches ? 1.05 : 1.6) + '</div></div><div class="dt"><h2>' + esc(o.n) + '</h2><p class="q">' + esc([PL[o.p], kn(o.k)].filter(Boolean).join(tr(', ', '، '))) + '</p><p class="pr">' + (o.was && !o.so ? '<s style="font-size:.5em;font-weight:500;letter-spacing:0">' + usd(o.was) + '</s> ' : '') + (o.price || o.so ? pr(o) : tr('Ask us', 'اسألنا')) + '</p>' + (o.so || !o.price ? '' : '<button type="button" class="btn f" data-add="' + esc(o.id) + '" data-big="1">' + tr('Add to cart', 'زيد عالسلّة') + '</button>') + '<a class="btn l f" target="_blank" rel="noopener" href="' + esc(ask(o)) + '">' + tr('Ask about it on WhatsApp', 'اسأل عنها عالواتساب') + '</a>' + (also.length ? '<div class="al"><p>' + tr('Also on', 'موجودة كمان على') + '</p><div class="sg">' + also.map(function (x) { return '<button type="button" data-o="' + esc(x.id) + '">' + PN[x.p] + ', ' + pr(x) + '</button>'; }).join('') + '</div></div>' : '') + '</div></div>';
    if (!DG.open) DG.showModal(); DG.scrollTop = 0; if (!sil) track('view_item', { item: i });
  }
  DG.addEventListener('click', function (e) { if (e.target === DG || e.target.closest('.cx')) DG.close(); });
  document.addEventListener('click', function (e) {
    var o = e.target.closest('[data-o]'), a = e.target.closest('[data-add]');
    if (o) return open(o.dataset.o);
    if (a) { add(a.dataset.add); var t = a.dataset.big; a.classList.add('ok'); a.textContent = tr('Added', 'انزادت'); setTimeout(function () { if (!a.isConnected) return; if (t) { a.outerHTML = '<a class="btn b f" href="' + R + 'cart/">' + tr('Go to your cart', 'روح عالسلّة') + '</a>'; } else { a.classList.remove('ok'); a.textContent = tr('Add', 'زيد'); } }, 1100); }
    [['[href*="wa.me"]', 'whatsapp_click'], ['[href^="tel:"]', 'call_click'], ['[data-map]', 'map_click']].forEach(function (x) { if (e.target.closest(x[0])) track(x[1]); });
  });

  /* home shelf: it answers as you type */
  var hp = '', first = true, tq;
  function shelf(anim) {
    var S = $('#shf'); if (!S) return; var q = $('#q').value, X = q.trim() ? find(q, function (o) { return !hp || o.p === hp; }) : hp ? PG.tp.map(function (i) { return M[i]; }).filter(function (o) { return o.p === hp; }).concat(L.filter(function (o) { return o.p === hp && o.k === 'game' && PG.tp.indexOf(o.id) < 0 && !o.so; })) : PG.tp.map(function (i) { return M[i]; });
    if (q.trim()) X.sort(function (a, b) { return (a.k !== 'game') - (b.k !== 'game'); }); var n = X.length; S.innerHTML = X.slice(0, 40).map(function (o, i) { return spine(o, Math.min(i, 24)); }).join(''); S.scrollLeft = 0; if (anim) { S.classList.remove('go'); S.offsetWidth; S.classList.add('go'); } else S.classList.remove('go');
    var u = 'games/?' + (hp ? 'p=' + hp + '&' : '') + (q.trim() ? 'q=' + encodeURIComponent(q.trim()) : ''), a = $('#all'); $('#res').textContent = q.trim() ? n ? tr(n + (n === 1 ? ' match' : ' matches') + ' on the shelf', n + ' عالرف') : tr('Not on the site. Ask us, we may have it in the shop.', 'مش عالموقع. اسألنا، يمكن تكون بالمحل.') : tr('Tap a game to pull it out.', 'كبوس على لعبة لتسحبها.');
    if (q.trim() && !n) { a.href = wa(tr('Hi Platinum Games! Do you have ', 'مرحبا Platinum Games! عندكن ') + q.trim() + tr('?', '؟')); a.target = '_blank'; a.textContent = tr('Ask on WhatsApp', 'اسأل عالواتساب'); } else { a.href = u.replace(/[?&]$/, ''); a.removeAttribute('target'); a.textContent = tr('See all the games', 'شوف كل الألعاب'); }
    $$('#hp button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.p === hp); });
  }
  if ($('#q')) { $('#q').oninput = function () { shelf(); $('#hs .x').hidden = !this.value; clearTimeout(tq); var v = this.value; if (v.trim().length > 2) tq = setTimeout(function () { track('search', { q: v.trim() }); }, 900); }; $('#hs').onsubmit = function (e) { e.preventDefault(); $('#q').blur(); if ($('#q').value.trim()) leave(function () { location.href = 'games/?' + (hp ? 'p=' + hp + '&' : '') + 'q=' + encodeURIComponent($('#q').value.trim()); }); }; $('#hs .x').onclick = function () { $('#q').value = ''; this.hidden = true; shelf(); $('#q').focus(); }; $('#hp').onclick = function (e) { var b = e.target.closest('[data-p]'); if (!b) return; hp = hp === b.dataset.p ? '' : b.dataset.p; shelf(1); }; }

  /* budget */
  var bp = 'ps5', seed = 0, P3 = [];
  function budget(re) {
    var B = $('#bud'); if (!B) return; var v = +B.value; B.style.setProperty('--v', (v - B.min) / (B.max - B.min) * 100 + '%'); $('#bo').textContent = '$' + v; B.setAttribute('aria-valuetext', '$' + v); $$('#bp button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.p === bp); });
    var G = L.filter(function (o) { return o.p === bp && o.k === 'game' && o.price && !o.so; }), top = G.filter(function (o) { return PG.tp.indexOf(o.id) > -1; }), n = v >= 150 ? 3 : v >= 80 ? 2 : 1, X = [], left = v, rnd = function (a) { seed = (seed * 9301 + 49297) % 233280; return a[Math.floor(seed / 233280 * a.length)]; };
    /* fill the budget: dearest games that still leave room for the others */
    for (var k = 3; k > 0; k--) { var F = G.filter(function (o) { return o.price <= left - (k - 1) * 20 && X.indexOf(o) < 0; }); if (!F.length) continue; F.sort(function (a, b) { return b.price - a.price; }); var hi = F.filter(function (o) { return o.price >= F[0].price * .7; }), t = hi.filter(function (o) { return top.indexOf(o) > -1; }), o = t.length && !re ? rnd(t) : rnd(hi); X.push(o); left -= o.price; }
    P3 = X; var s = X.reduce(function (a, o) { return a + o.price; }, 0); $('#p3').innerHTML = X.map(function (o, i) { return front(o, 'button', i, innerWidth < 821 ? .78 : 1); }).join(''); $('#bt').textContent = X.length ? tr(X.length + (X.length === 1 ? ' game' : ' games') + ', ', X.length + ' ألعاب، ') + usd(s) : tr('Nothing at this price. Slide it up a little.', 'ما في شي بهالسعر. زيدو شوي.'); $('#badd').hidden = !X.length;
  }
  if ($('#bud')) { $('#bud').oninput = function () { budget(); }; $('#bud').onchange = function () { track('budget', { usd: +this.value, console: bp }); }; $('#bp').onclick = function (e) { var b = e.target.closest('[data-p]'); if (b) { bp = b.dataset.p; budget(); } }; $('#bmix').onclick = function () { budget(1); }; $('#badd').onclick = function () { P3.forEach(function (o) { add(o.id); }); var b = this; b.classList.add('ok'); b.textContent = tr('Added', 'انزادت'); setTimeout(function () { b.classList.remove('ok'); b.textContent = tr('Add them to my cart', 'زيدهن عالسلّة'); }, 1500); }; }

  function home() {
    if (!$('#ty')) return; var g = L.filter(function (o) { return o.k === 'game'; }).length; $$('[data-ng]').forEach(function (e) { e.textContent = (Math.floor(g / 50) * 50).toLocaleString('en-US'); });
    $('#ty').innerHTML = Object.keys(KN).filter(function (k) { return k !== 'console'; }).map(function (k) { var X = L.filter(function (o) { return o.k === k && o.price && !o.so; }); return X.length ? '<a href="gear/?k=' + k + '"><b>' + kn(k) + '</b><span>' + tr('from ', 'من ') + usd(Math.min.apply(0, X.map(function (o) { return o.price; }))) + '</span></a>' : ''; }).join('');
    $('#cl').innerHTML = L.filter(function (o) { return o.k === 'console' && !/^xbox$/i.test(o.n); }).sort(function (a, b) { return !!a.so - !!b.so || b.price - a.price; }).slice(0, 8).map(function (o) { return row(o); }).join('');
  }

  /* games and gear pages */
  var W = $('#wall'), pg = H.dataset.g, st = { p: '', k: '', q: '', s: '', m: '', v: '' }, N = 0, XX = [];
  if (pg) { var U = new URLSearchParams(location.search); st.p = U.get('p') || ''; st.k = U.get('k') || ''; st.q = U.get('q') || ''; if (pg === 'games') st.v = get('pg-view') || 'shelf'; else st.v = 'list'; $('#gq').value = st.q; }
  function res(keep) {
    if (!pg) return; var game = pg === 'games'; XX = find(st.q, function (o) { return (game ? o.k === 'game' : o.k !== 'game' && (!st.k || o.k === st.k)) && (!st.p || o.p === st.p) && (!st.m || o.price && (st.m === '+' ? o.price > 60 : o.price <= +st.m)); });
    if (st.s === 'lo') XX.sort(function (a, b) { return (a.price || 1e6) - (b.price || 1e6); }); else if (st.s === 'hi') XX.sort(function (a, b) { return b.price - a.price; }); else if (st.s === 'az') XX.sort(function (a, b) { return a.n.localeCompare(b.n); }); else if (!st.q) { var ti = {}; PG.tp.forEach(function (i, n) { ti[i] = n + 1; }); XX.sort(function (a, b) { return !!b.nw - !!a.nw || (ti[a.id] || 999) - (ti[b.id] || 999); }); } XX.sort(function (a, b) { return !!a.so - !!b.so; });
    $('#cnt').textContent = game ? tr(XX.length.toLocaleString('en-US') + (XX.length === 1 ? ' game' : ' games'), XX.length + ' لعبة') : tr(XX.length + (XX.length === 1 ? ' item' : ' items'), XX.length + ' قطعة'); $$('#pl button').forEach(function (b) { b.setAttribute('aria-pressed', (b.dataset.p != null ? b.dataset.p === st.p : b.dataset.k === st.k)); });
    if ($('#vw')) $('#vw').textContent = st.v === 'shelf' ? tr('List', 'لائحة') : tr('Shelf', 'رف'); $('#gx').hidden = !st.q; W.className = st.v === 'shelf' ? 'wall' : 'wrap li'; W.innerHTML = ''; var was = keep ? N : 0; N = 0; more(was);
    if (!XX.length) { W.className = 'wrap'; W.innerHTML = '<div class="no"><p>' + tr('Not on the site right now. Ask us, we may have it in the shop.', 'مش عالموقع هلّق. اسألنا، يمكن تكون بالمحل.') + '</p><a class="btn" target="_blank" rel="noopener" href="' + esc(wa(tr('Hi Platinum Games! Do you have ', 'مرحبا Platinum Games! عندكن ') + (st.q || '') + tr('?', '؟'))) + '">' + tr('Ask on WhatsApp', 'اسأل عالواتساب') + '</a></div>'; }
    var u = new URLSearchParams(); ['p', 'k', 'q'].forEach(function (k) { if (st[k]) u.set(k, st[k]); }); var s = String(u); history.replaceState(null, '', location.pathname + (s ? '?' + s : '') + location.hash);
  }
  function more(to) { var step = st.v === 'shelf' ? (innerWidth < 821 ? 70 : 120) : 40, e = Math.max(N + step, to || 0); W.insertAdjacentHTML('beforeend', XX.slice(N, e).map(function (o, i) { return st.v === 'shelf' ? spine(o, i, N ? ' nw' : '') : row(o, N ? ' nw' : ''); }).join('')); N = Math.min(e, XX.length); $('#more').hidden = N >= XX.length; }
  if (pg) {
    $('#gq').oninput = function () { st.q = this.value; res(); clearTimeout(tq); var v = this.value; if (v.trim().length > 2) tq = setTimeout(function () { track('search', { q: v.trim() }); }, 900); }; $('#gs').onsubmit = function (e) { e.preventDefault(); $('#gq').blur(); }; $('#gx').onclick = function () { $('#gq').value = st.q = ''; res(); $('#gq').focus(); };
    $('#pl').onclick = function (e) { var b = e.target.closest('button'); if (!b) return; if (b.dataset.p != null) st.p = b.dataset.p; else st.k = b.dataset.k; res(); }; $('#so').onchange = function () { st.s = this.value; res(); }; $('#mx').onchange = function () { st.m = this.value; res(); }; $('#mb').onclick = function () { more(); }; if ($('#vw')) $('#vw').onclick = function () { st.v = st.v === 'shelf' ? 'list' : 'shelf'; put('pg-view', st.v); res(); };
  }
  function pills() { if (!pg) return; $('#pl').innerHTML = (pg === 'games' ? [['', tr('All', 'الكل')], ['ps5', 'PS5'], ['ps4', 'PS4'], ['sw', 'Switch'], ['sw2', 'Switch 2']].map(function (x) { return '<button type="button" data-p="' + x[0] + '">' + x[1] + '</button>'; }) : [['', tr('All', 'الكل')]].concat(Object.keys(KN).map(function (k) { return [k, kn(k)]; })).map(function (x) { return '<button type="button" data-k="' + x[0] + '">' + x[1] + '</button>'; })).join(''); }

  /* order */
  var F = $('#of');
  function cart() {
    if (!F) return; var X = live(); $('#em').hidden = !!X.length; $('#od').hidden = !X.length; if (!X.length) return;
    $('#ci').innerHTML = X.map(function (c) { var o = M[c.i]; return '<div class="ro" style="' + cv(o) + '">' + (o.img ? '<img class="ph" src="' + esc(o.img) + '" alt="">' : '<span class="sw"></span>') + '<button type="button" class="nm" data-o="' + esc(o.id) + '"><b dir="ltr">' + esc(o.n) + '</b><small>' + esc(PL[o.p] || kn(o.k)) + '</small></button><div class="rt"><span class="pr">' + usd(o.price * c.q) + '</span><div class="qt" dir="ltr"><button type="button" data-q="-1" data-i="' + esc(c.i) + '" aria-label="' + tr('Less', 'أقل') + '">−</button><b>' + c.q + '</b><button type="button" data-q="1" data-i="' + esc(c.i) + '" aria-label="' + tr('More', 'أكتر') + '">+</button></div></div></div>'; }).join('');
    $('#tot').textContent = usd(X.reduce(function (a, c) { return a + M[c.i].price * c.q; }, 0));
    var hv = (F.sh.value || (F.sh.length ? [].slice.call(F.sh).filter(function (r) { return r.checked; }).map(function (r) { return r.value; })[0] : '')) || ''; $('#shs').innerHTML = PG.info.shops.map(function (s, i) { return '<label><input type="radio" name="sh" value="' + i + '"' + (String(i) === String(hv) ? ' checked' : '') + '><span>' + esc(tx(s).split(/[,،]/)[0]) + '</span></label>'; }).join(''); way();
  }
  var rv = function (n) { var r = $('[name=' + n + ']:checked', F); return r ? r.value : ''; }, way = function () { var d = rv('w') === 'd'; $('#ad').hidden = !d; $('#sb').hidden = d; };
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
  function paint(keep) { words(); info(); home(); shelf(first && !RM); budget(); pills(); res(keep); cart(); saveC(); first = false; $('#lang').textContent = ar() ? 'EN' : 'عربي'; $('#lang').setAttribute('aria-label', ar() ? 'English' : 'العربية'); }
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
