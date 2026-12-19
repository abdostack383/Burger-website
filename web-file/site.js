/* Ember & Bun shared logic: menu data, cart, drawer, search, chat, page chrome */
const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const RAW=[['Classic Beef Burger','burgers','beef','Juicy beef patty, fresh lettuce, tomato, onion, cheese and special sauce.',165],['Double Cheese Burger','burgers','beef','Two beef patties, double cheese, lettuce, tomato, onion and special sauce.',215],['Grilled Marble Beef','burgers','beef','Marbled beef patty grilled over flame with fresh vegetables and sauce.',210],['Mushroom Burger','burgers','beef','Beef patty, grilled mushrooms, melted cheese, lettuce and special sauce.',185],['Crafted Beef Burger','burgers','signature','100% beef, crispy bacon, pickles, cheddar and house sauce on a glazed bun.',235],['Bacon Gold Burger','burgers','signature','Beef patty, melted cheddar, smoked bacon and caramelised onions on brioche.',240],['Black Mamba','burgers','signature','Marbled beef, bacon, cheese and cherry sauce in a black sesame bun.',250],['Stacked Special','burgers','signature','Our big one: beef, cheddar, lettuce, tomato, onion and signature sauce.',260],['Spicy Chicken Burger','burgers','chicken','Crispy chicken, lettuce, tomato, onion and spicy mayo.',150],['BBQ Chicken Burger','burgers','chicken','Crispy chicken, BBQ sauce, melted cheese, lettuce, tomato and onion.',165],['Zinger Burger','burgers','chicken','Extra crispy chicken, cheese, lettuce and spicy mayo.',160],['Chicken Slaw Burger','burgers','chicken','Grilled chicken, creamy slaw, lettuce, cheese and BBQ sauce.',170],['Chicken Cheese Burger','burgers','chicken','Chicken patty, cheese, tomato, lettuce and BBQ sauce.',155],['Crispy Chick Burger','burgers','chicken','Crispy fillet, Caesar sauce, lettuce and tomato.',150],['Chick Cheese Burger','burgers','chicken','Crispy fillet, cheese, Caesar sauce, lettuce, tomato and onion.',165],['Slider Trio','sides','shareable','Three mini burgers with cheese, served with a side of fries.',280],['Classic Fries','sides','crispy','Golden, crisp and lightly salted.',60]];
const TXT=[['Cola','drinks','cold','Chilled soft drink.',30],['Lemon-lime Soda','drinks','cold','Chilled soft drink.',30],['Orange Soda','drinks','cold','Chilled soft drink.',30],['Fresh Lemonade','drinks','fresh','Squeezed to order, with mint.',45],['Iced Tea','drinks','cold','Peach or lemon.',40],['Water Bottle','drinks','cold','Still mineral water.',15],['Cheese Sauce','extras','dip','House cheddar dip.',15],['Extra Patty','extras','add-on','Another smashed beef patty.',45],['Jalapeños','extras','add-on','Pickled green jalapeños.',10],['Crispy Bacon','extras','add-on','Two strips, smoked.',20]];
const MENU=[...RAW.map(r=>({id:slug(r[0]),n:r[0],c:r[1],t:r[2],d:r[3],p:r[4],ph:1})),...TXT.map(r=>({id:slug(r[0]),n:r[0],c:r[1],t:r[2],d:r[3],p:r[4],ph:0}))];
const ADDONS=[{n:'Extra cheese',p:15},{n:'Crispy bacon',p:20},{n:'Jalapeños',p:10},{n:'Extra patty',p:45}];
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const EGP=n=>'EGP '+n;
/* cart */
const store={get(){try{return JSON.parse(localStorage.getItem('eb_cart')||'[]')}catch(e){return[]}},set(a){try{localStorage.setItem('eb_cart',JSON.stringify(a))}catch(e){}badge()}};
function badge(){const n=store.get().reduce((a,x)=>a+x.q,0);$$('.cc').forEach(e=>e.textContent=n)}
function addCart(id,q=1,opts=[]){const it=MENU.find(m=>m.id===id),k=id+'|'+opts.map(o=>o.n).sort().join(','),c=store.get(),f=c.find(x=>x.k===k);
f?f.q+=q:c.push({k,id,n:it.n,p:it.p+opts.reduce((a,o)=>a+o.p,0),q,o:opts.map(o=>o.n)});store.set(c);toast(it.n+' added to your order')}
let tt;function toast(m){let t=$('#toast');if(!t){t=document.createElement('div');t.id='toast';t.setAttribute('role','status');document.body.append(t)}t.innerHTML=m+' <a href="order.html">View order</a>';t.className='on';clearTimeout(tt);tt=setTimeout(()=>t.className='',2600)}
/* shared UI */
const FL='<svg viewBox="0 0 12 16"><path d="M6 0c1 3 5 5 5 9.5A5 5 0 0 1 1 9.5C1 7 3 6 3 3.5 4.5 5 4.8 6 5 7 6 5 6.5 3 6 0z"/></svg>';
const NAV=`<nav id="nav"><button class="mb" aria-label="Open menu"><i></i><i></i><i></i></button><a class="sw" href="index.html">EMBER <span class="fl">&amp;${FL}</span> BUN</a><a class="logo" href="index.html" aria-label="Ember &amp; Bun home">EMB<span class="fl">E${FL}</span>R <span class="fl">&amp;${FL}</span> BUN</a><div class="lk"><a href="menu.html?c=burgers">BURGERS</a><a href="menu.html?c=sides">SIDES</a><a href="menu.html?c=drinks">DRINKS</a></div><a class="pill" href="order.html">ORDER NOW</a><button class="sr" aria-label="Search"><svg viewBox="0 0 26 26"><circle cx="10.5" cy="10.5" r="7"/><path d="M16 16l6 6"/></svg></button></nav><button id="chat" aria-label="Chat with us"><svg viewBox="0 0 24 24"><path d="M4 5.5h16v10.5H10l-4.5 3.5V16H4z"/></svg></button>`;
const FOOT=`<footer id="contact"><div><div class="logo2">EMBER &amp; BUN</div><p>Smash burgers, made to order.<br>Founded by <b>Abdul-Rahman Wael</b>.</p></div><div><h4>Explore</h4><a href="menu.html">Full menu</a><a href="order.html">Order now</a><a href="index.html#founder">Our founder</a><a href="index.html">Home</a></div><div><h4>Visit (sample details)</h4><p>Sample address, Cairo<br>Daily 12:00 – 00:00<br>Phone 000-000-0000</p></div><div><h4>Say hello</h4><form id="cf" novalidate><input id="cn" placeholder="Your name" aria-label="Name"><input id="ce" type="email" placeholder="Email" aria-label="Email"><textarea id="cm" rows="2" placeholder="Message" aria-label="Message"></textarea><button class="btn" type="submit">Send</button><p class="msg" id="cmsg"></p></form></div></footer>`;
if(document.body.classList.contains('sub'))document.body.insertAdjacentHTML('afterbegin',NAV);document.body.insertAdjacentHTML('beforeend',FOOT);
document.body.insertAdjacentHTML('beforeend',`<aside id="drw" aria-label="Menu"><button class="x" aria-label="Close">✕</button><a href="index.html">Home</a><a href="menu.html">Full menu</a><a href="menu.html?c=burgers">Burgers</a><a href="menu.html?c=sides">Sides</a><a href="menu.html?c=drinks">Drinks &amp; extras</a><a href="order.html">Your order (<span class="cc">0</span>)</a><a href="index.html#founder">Our founder</a><a href="#contact">Contact</a></aside>
<div id="srchp" role="dialog" aria-label="Search"><button class="x" aria-label="Close">✕</button><input id="sq" placeholder="Search burgers, sides, drinks…" autocomplete="off"><div id="sres"></div></div>
<div id="cht" role="dialog" aria-label="Chat"><div class="hd"><b>Ember &amp; Bun</b><button class="x" aria-label="Close">✕</button></div><div id="cm2"></div><div id="qr"></div><form id="cf2"><input id="ci" placeholder="Ask us anything…" aria-label="Message"><button>Send</button></form></div><div id="scrim"></div>`);
const cartLink=document.createElement('a');cartLink.className='cartl';cartLink.href='order.html';cartLink.innerHTML='CART (<span class="cc">0</span>)';const lk=$('.lk');lk&&lk.append(cartLink);
function sc(on){$('#scrim').className=on?'on':''}
const drw=$('#drw'),sp=$('#srchp'),ch=$('#cht');
function closeAll(){drw.classList.remove('on');sp.classList.remove('on');ch.classList.remove('on');sc(0)}
$$('.mb').forEach(b=>b.onclick=()=>{drw.classList.add('on');sc(1)});
$$('.sr').forEach(b=>b.onclick=()=>{sp.classList.add('on');sc(1);setTimeout(()=>$('#sq').focus(),50)});
$('#chat').onclick=()=>{ch.classList.toggle('on');sc(0);if(!$('#cm2').children.length)bot('Hi! I\'m the Ember & Bun kitchen helper. What can I do for you?')};
$$('.x').forEach(b=>b.onclick=closeAll);$('#scrim').onclick=closeAll;addEventListener('keydown',e=>{if(e.key==='Escape')closeAll()});
$$('#drw a').forEach(a=>a.addEventListener('click',closeAll));
$('#sq').oninput=e=>{const q=e.target.value.trim().toLowerCase(),r=$('#sres');r.innerHTML='';if(!q)return;const m=MENU.filter(x=>(x.n+x.d+x.t).toLowerCase().includes(q)).slice(0,7);
r.innerHTML=m.length?m.map(x=>`<a href="menu.html?q=${encodeURIComponent(x.n)}"><span>${x.n}</span><b>${EGP(x.p)}</b></a>`).join(''):'<p>No match yet. Try “chicken” or “fries”.</p>'};
$('#sq').onkeydown=e=>{if(e.key==='Enter'&&e.target.value.trim())location.href='menu.html?q='+encodeURIComponent(e.target.value.trim())};
/* chat */
function msg(t,me){const d=document.createElement('div');d.className=me?'me':'bt';d.innerHTML=t;$('#cm2').append(d);$('#cm2').scrollTop=1e5}
function bot(t){msg(t);qr()}
function qr(){$('#qr').innerHTML=['Opening hours','Delivery time','Pick for me','Promo code','Start an order'].map(x=>`<button>${x}</button>`).join('');$$('#qr button').forEach(b=>b.onclick=()=>ask(b.textContent))}
function ask(t){msg(t,1);const q=t.toLowerCase();setTimeout(()=>{
if(/hour|open|close/.test(q))return bot('We are open daily 12:00 – 00:00 (sample hours).');
if(/deliver|how long|time/.test(q))return bot('Delivery takes about 30–40 minutes. Free over EGP 400, otherwise EGP 25. Pickup is free.');
if(/pick|surprise|recommend|best/.test(q)){const b=MENU.filter(x=>x.c==='burgers'),x=b[Math.floor(Math.random()*b.length)];return bot(`Try the <b>${x.n}</b> (${EGP(x.p)}). <a href="menu.html?q=${encodeURIComponent(x.n)}">See it</a>`)}
if(/promo|code|discount|offer/.test(q))return bot('Use code <b>EMBER10</b> at checkout for 10% off.');
if(/founder|owner|who/.test(q))return bot('Ember &amp; Bun was founded by <b>Abdul-Rahman Wael</b>.');
if(/menu|price|burger/.test(q))return bot('Burgers start at EGP 150. <a href="menu.html">Open the full menu</a>');
if(/order|buy|hungry|start/.test(q)){bot('Great, taking you to the order page…');return setTimeout(()=>location.href='order.html',900)}
bot('I can help with hours, delivery, picks and promo codes. Or <a href="order.html">start an order</a>.')},350)}
$('#cf2').onsubmit=e=>{e.preventDefault();const v=$('#ci').value.trim();if(v){$('#ci').value='';ask(v)}};
/* contact form */
const cf=$('#cf');if(cf)cf.onsubmit=e=>{e.preventDefault();const n=$('#cn'),m=$('#ce'),t=$('#cm'),ok=[n.value.trim().length>1,/^\S+@\S+\.\S+$/.test(m.value),t.value.trim().length>4];[n,m,t].forEach((x,i)=>x.classList.toggle('bad',!ok[i]));
$('#cmsg').textContent=ok.every(Boolean)?'Thanks! This demo has no backend, so nothing was sent.':'Please fix the highlighted fields.'};
badge();
