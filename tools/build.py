"""Builds the pages. Run after editing: python3 tools/build.py. Raise V when css or js change."""
import os,html
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
V=2; SITE='https://platinumgamesstore.vercel.app/'
e=lambda s:html.escape(s,quote=True)
def T(tag,en,ar,x=''): return f'<{tag}{" "+x if x else ""} data-en="{e(en)}" data-ar="{e(ar)}">{html.escape(en)}</{tag}>'
S=lambda en,ar:T('span',en,ar)
P=lambda d:f'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{d}</svg>'
I=dict(menu=P('<path d="M4 7h16M4 12h16M4 17h10"/>'),search=P('<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>'),cart=P('<path d="M3 4h2.500l2.200 11h10l2-8H6.500"/><circle cx="9" cy="19.500" r="1.300"/><circle cx="17" cy="19.500" r="1.300"/>'),games=P('<path d="M5 4h3v16H5zM10.500 4h3v16h-3z"/><path d="m16 5.500 3-.8 3.300 14.500-3 .8z"/>'),gear=P('<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="4.500" height="6" rx="1.500"/><rect x="16.500" y="14" width="4.500" height="6" rx="1.500"/>'),pin=P('<path d="M12 21s7-6.200 7-11a7 7 0 1 0-14 0c0 4.800 7 11 7 11z"/><circle cx="12" cy="10" r="2.300"/>'),
wa='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.600 15.100L2 22l5-1.300A10 10 0 1 0 12 2zm0 18.200a8.200 8.200 0 0 1-4.200-1.200l-.3-.2-3 .8.8-2.900-.2-.3A8.200 8.200 0 1 1 12 20.200zm4.500-6.100c-.2-.1-1.500-.7-1.700-.8s-.4-.1-.6.1-.6.800-.8 1-.3.200-.5.100a6.700 6.700 0 0 1-3.300-2.900c-.3-.4.300-.4.700-1.300a.5.500 0 0 0 0-.4l-.8-1.800c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.300 2.900 2.900 0 0 0-.9 2.200 5 5 0 0 0 1.100 2.700 11.600 11.600 0 0 0 4.400 3.900c1.600.7 2.300.8 3.100.6a2.600 2.600 0 0 0 1.700-1.200 2.100 2.100 0 0 0 .1-1.200c0-.1-.2-.2-.5-.3z"/></svg>')
def page(path,title,desc,body,cur='',g='',noindex=False):
    R='../' if '/' in path else ''
    if path=='404.html': R='/'
    c=lambda k:' aria-current="page"' if k==cur else ''
    vis='#shops' if path=='index.html' else R+'#shops'
    out=f'''<!DOCTYPE html>
<html lang="en" dir="ltr" data-r="{R}"{f' data-c="{g}"' if g else ''}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{e(title)}</title>
<meta name="description" content="{e(desc)}">
{'<meta name="robots" content="noindex">' if noindex else f'<link rel="canonical" href="{SITE}{path.replace("index.html","")}">'}
<meta name="theme-color" content="#0b0e14">
<meta property="og:title" content="{e(title)}"><meta property="og:description" content="{e(desc)}"><meta property="og:image" content="{SITE}img/og.jpg?v={V}"><meta property="og:type" content="website"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="{R}img/icon.png">
<link rel="preload" as="font" type="font/woff2" href="{R}fonts/onest.woff2" crossorigin>
<link rel="stylesheet" href="{R}css/site.css?v={V}">
<script>(function(h){{h.classList.add('js');try{{if(localStorage.getItem('pg-lang')==='ar'){{h.lang='ar';h.dir='rtl'}}if(sessionStorage.getItem('pg-cv')){{h.classList.add('open');sessionStorage.removeItem('pg-cv')}}}}catch(e){{}}}})(document.documentElement);window.va=window.va||function(){{(window.vaq=window.vaq||[]).push(arguments)}}</script>
</head>
<body>
<a class="skip" href="#main">{S('Skip to the page','روح عالصفحة')}</a>
<p class="nt" id="nt" hidden></p>
<header class="hd"><a class="lg" href="{R or './'}" aria-label="Platinum Games"><img src="{R}img/logo.webp" width="480" height="484" alt="Platinum Games"></a>
<nav class="nv" aria-label="Main"><button type="button" class="mb" data-menu>{I['menu']}{S('All categories','كل الأقسام')}</button><a href="{R}ps5/"{c('ps5')}>PlayStation 5</a><a href="{R}switch-2/"{c('switch-2')}>Switch 2</a><a href="{R}xbox/"{c('xbox')}>Xbox</a><a href="{R}gaming/"{c('gaming')}>{S('Gaming gear','عدّة غيمنغ')}</a><a href="{vis}">{S('Our shops','محلاتنا')}</a></nav>
<button type="button" class="lang" id="lang" aria-label="العربية">عربي</button>
<a class="ct" href="{R}cart/">{I['cart']}{S('Cart','السلّة')}<span class="cn" hidden>0</span></a></header>
<main id="main">{body}</main>
<footer class="ft"><div class="fc" data-cats></div><img src="{R}img/logo.webp" width="480" height="484" alt="" loading="lazy"><nav aria-label="Footer"><a data-ig target="_blank" rel="noopener" href="https://www.instagram.com/platinum.gstore/">Instagram</a><a data-tk target="_blank" rel="noopener" href="https://www.tiktok.com/@platinum.lb">TikTok</a><a data-wa target="_blank" rel="noopener" href="https://wa.me/96171994444">WhatsApp</a><a data-tel href="tel:+96171994444"><bdi>71 994 444</bdi></a></nav>
<p>{S('Platinum Games, Beirut.','Platinum Games، بيروت.')} <a href="https://yalawebsite.com" target="_blank" rel="noopener">{S('Website by Yalla Website','الموقع من يلا ويبسايت')}</a></p></footer>
<nav class="dk" aria-label="Shortcuts"><button type="button" data-menu>{I['menu']}{S('Categories','الأقسام')}</button><a href="{R}search/"{c('search')}>{I['search']}{S('Search','بحث')}</a><a href="{vis}">{I['pin']}{S('Shops','المحلات')}</a><a data-wa target="_blank" rel="noopener" href="https://wa.me/96171994444">{I['wa']}WhatsApp</a><a href="{R}cart/"{c('cart')}>{I['cart']}{S('Cart','السلّة')}<span class="cn" hidden>0</span></a></nav>
<dialog id="mn" class="mn" aria-label="Categories"><button type="button" class="cx" aria-label="Close">×</button><div class="mi">{T('h2','All categories','كل الأقسام')}<div class="ml" data-cats></div></div></dialog>
<dialog id="dg" aria-label="Product"></dialog>
<div class="cv" id="cv" aria-hidden="true"><i></i><i></i><b></b></div>
<p class="vh" id="say" aria-live="polite"></p>
<script src="{R}js/data.js?v={V}"></script>
<script src="{R}js/app.js?v={V}"></script>
<script defer src="/_vercel/insights/script.js"></script>
</body>
</html>
'''
    os.makedirs(os.path.dirname(path) or '.',exist_ok=True); open(path,'w').write(out)
def search(f,i,x): return f'<form class="fs" id="{f}" role="search"><label class="vh" for="{i}">{S("Search for a game","فتّش على لعبة")}</label>{I["search"]}<input id="{i}" type="search" autocomplete="off" enterkeyhint="search" data-pen="{x[0]}" data-par="{x[1]}"><button type="button" class="x" {"id=gx " if i=="gq" else ""}aria-label="Clear" hidden>×</button></form>'
PF=(('ps5','PS5'),('ps4','PS4'),('sw','Switch'),('sw2','Switch 2')); pb=lambda i,sel='':f'<div class="sg" id="{i}">'+''.join(f'<button type="button" data-p="{a}" aria-pressed="{"true" if a==sel else "false"}">{b}</button>' for a,b in PF)+'</div>'
home=f'''<section class="hero"><div class="art" id="art" aria-hidden="true"></div><div class="in">{T('h1','What are we playing tonight?','شو منلعب الليلة؟')}<p>{S('Over','أكتر من')} <span data-ng>1,250</span> {S('games for PlayStation and Nintendo, plus consoles and gaming gear. Two shops in Beirut, delivery across Lebanon.','لعبة لبلايستيشن ونينتندو، وأجهزة وكل عدّة الغيمنغ. محلّين ببيروت وتوصيل لكل لبنان.')}</p>{search('hs','q',('Try GTA, FIFA, headset...','جرّب GTA أو FIFA أو headset'))}{pb('hp')}</div>
<div class="rl" id="shf"></div></section><div class="fd"><p id="res" aria-live="polite"></p><a class="tx" id="all" href="ps5/"></a></div>
<section class="gr"><div class="wrap"><div class="top rv">{T('h2','Everything we sell','كل شي منبيعو')}</div><div class="ty rv" id="ty"></div></div></section>

<section class="bg"><div class="wrap"><div class="rv">{T('h2','Give us your budget.','قلّنا قدّيش ميزانيتك.')}{pb('bp','ps5')}<output id="bo" for="bud">$100</output><label class="vh" for="bud">{S('Budget in dollars','الميزانية بالدولار')}</label><input type="range" id="bud" min="25" max="200" step="5" value="100"></div>
<div class="rv"><div class="p3" id="p3"></div><div class="rw"><p id="bt" aria-live="polite"></p><button type="button" class="btn l" id="bmix">{S('Show me others','فرجيني غيرهن')}</button><button type="button" class="btn" id="badd">{S('Add them to my cart','زيدهن عالسلّة')}</button></div></div></div></section>

<section class="cl"><div class="wrap"><div class="rv">{T('h2','Consoles','الأجهزة')}</div><div class="li" id="cl"></div></div></section>
<section id="shops"><div class="wrap sh"><div class="rv">{T('h2','Two shops in Beirut.','محلّين ببيروت.')}<p>{S('Order on WhatsApp and we deliver, or pick it up yourself. Not sure we have it? Ask us first.','اطلب عالواتساب ومنوصّلك، أو تعا استلمها بنفسك. مش متأكّد إذا موجودة؟ اسألنا قبل.')}</p><p><a class="btn" data-wa target="_blank" rel="noopener" href="https://wa.me/96171994444">{I['wa']}{S('Message us on WhatsApp','راسلنا عالواتساب')}</a></p></div><div class="sp rv" id="sps"></div></div></section>'''
page('index.html','Platinum Games, PS5, PS4 and Nintendo games in Beirut, Lebanon','Over 1,250 games for PS5, PS4, Nintendo Switch and Switch 2, plus consoles, controllers and gaming gear. Shops in Salim Slam and Ain el Remmaneh, delivery across Lebanon.',home)
def lst(h,ar,x): return f'''<section class="pg"><div class="wrap"><div class="hdg">{T('h1',h,ar)}<p id="cnt" aria-live="polite"></p></div><div class="fl2" id="fl">{search('gs','gq',x)}<div class="op"><label class="vh" for="mx">Price</label><select id="mx"><option value="" data-en="Any price" data-ar="كل الأسعار">Any price</option>{''.join(f'<option value="{n}" data-en="Up to ${n}" data-ar="لحد ${n}">Up to ${n}</option>' for n in (25,40,60,100,200))}</select><label class="vh" for="so">Sort</label><select id="so"><option value="" data-en="Our order" data-ar="ترتيبنا">Our order</option><option value="lo" data-en="Lowest price first" data-ar="الأرخص أول">Lowest price first</option><option value="hi" data-en="Highest price first" data-ar="الأغلى أول">Highest price first</option><option value="az" data-en="A to Z" data-ar="حسب الاسم">A to Z</option></select></div><div class="sg pl" id="pl"></div></div></div>
<div id="wall"></div><div class="mr" id="more"><button type="button" class="btn" id="mb"><span data-en="Show more" data-ar="شوف أكتر">Show more</span></button></div></section>'''
import json
CATS=json.load(open('tools/cats.json'))
for c in CATS: page(c['s']+'/index.html',c['title'],c['desc'],lst(c['en'],c['ar'],('Search in '+c['en'],'فتّش بـ '+c['ar'])),cur=c['s'],g=c['s'])
page('search/index.html','Search every game and product, Platinum Games Beirut','Search all the games, consoles and gaming gear at Platinum Games in Beirut.',lst('Search','بحث',('Try GTA, FIFA, headset...','جرّب GTA أو FIFA أو headset')),cur='search',g='search')
fi=lambda en,ar,n,x='':f'<label class="fi">{S(en,ar)}<input name="{n}" {x}></label>'
cart=f'''<div class="wrap"><div class="em" id="em" hidden>{T('h1','Your cart is empty.','سلّتك فاضية.')}<p>{S('Pick something first.','نقّي شي أول.')}</p><a class="btn" href="../ps5/">{S('See the games','شوف الألعاب')}</a></div>
<div class="od" id="od" hidden><div>{T('h1','Your cart','سلّتك')}<div class="li" id="ci"></div></div>
<form class="of" id="of" novalidate>{T('h2','Send your order','ابعت طلبك')}
<fieldset><legend class="vh">{S('How do you want it?','كيف بدّك ياها؟')}</legend><div class="sg"><label><input type="radio" name="w" value="d" checked>{S('Deliver it','توصيل')}</label><label><input type="radio" name="w" value="s">{S('I will pick it up','بستلمها أنا')}</label></div></fieldset>
{fi('Name','الاسم','n','autocomplete="name" maxlength="60"')}{fi('Phone','الرقم','p','type="tel" inputmode="tel" autocomplete="tel" dir="ltr" maxlength="20"')}
<div id="ad">{fi('Area and address','المنطقة والعنوان','a','autocomplete="street-address" maxlength="160"')}</div>
<fieldset id="sb" hidden><legend>{S('From which shop?','من أي محل؟')}</legend><div class="sg" id="shs"></div></fieldset>
{fi('Note (optional)','ملاحظة (إذا بدّك)','o','maxlength="200"')}
<div class="tt">{S('Total','المجموع')}<b id="tot"></b></div><p class="sm2">{S('We confirm that everything is in stock and the delivery fee on WhatsApp before you pay.','منأكّدلك عالواتساب إنو كل شي موجود وقدّيش التوصيل قبل ما تدفع.')}</p>
<p class="er" id="er" role="alert"></p><button class="btn f">{I['wa']}{S('Send it on WhatsApp','ابعتو عالواتساب')}</button></form></div></div>'''
page('cart/index.html','Your cart, Platinum Games','Check your cart and send the order on WhatsApp.',cart,cur='cart',noindex=True)
page('404.html','Page not found, Platinum Games','This page does not exist.',f'''<div class="wrap em">{T('h1','Game over for this page.','هالصفحة خلصت.')}<p>{S('The games are still here.','بس الألعاب بعدها هون.')}</p><a class="btn" href="/ps5/">{S('See the games','شوف الألعاب')}</a></div>''',noindex=True)
open('sitemap.xml','w').write('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+''.join(f'<url><loc>{SITE}{u}</loc></url>' for u in ['']+[c['s']+'/' for c in CATS])+'</urlset>')
open('robots.txt','w').write('User-agent: *\nDisallow: /admin/\nSitemap: '+SITE+'sitemap.xml\n'); open('vercel.json','w').write('{"trailingSlash":true}\n'); print('built v',V)
