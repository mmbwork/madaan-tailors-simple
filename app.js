{
const S=window.SITE,D=document,$=(q,r=D)=>r.querySelector(q),$$=(q,r=D)=>[...r.querySelectorAll(q)],E=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt()};`);
const wa=t=>`https://wa.me/${S.whatsapp}?text=${encodeURIComponent(t)}`,ext=(a,h)=>{a.href=h;a.target='_blank';a.rel='noopener'};
/* the page as it arrived, so the phone preview can load a clean copy */
const R=D.documentElement,framed='framed' in R.dataset,copy=D.body.cloneNode(true);$$('script',copy).forEach(x=>x.replaceWith());
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const img=(n,alt='',x='')=>`<img src="img/${E(n)}.webp" alt="${E(alt)}" ${x}>`,L=id=>S.looks.find(l=>l.id===id),C=id=>S.categories.find(c=>c.id===id),lz='loading="lazy"';
const waB=(t,m,c='')=>`<a class="btn ${c}" data-wa="${E(m)}"><svg><use href="#wa"/></svg>${E(t)}</a>`;
const bag='<svg viewBox="0 0 24 24"><path d="M5 8h14l1 12.500H4zM8.500 10V7a3.500 3.500 0 0 1 7 0v3"/></svg>',arr=(d,l)=>`<button class="ar" data-go="${d}" aria-label="${l}"><svg viewBox="0 0 24 24"><path d="${d<0?'m14.500 5-7 7 7 7':'m9.500 5 7 7-7 7'}"/></svg></button>`;

/* the enquiry list. there are no online prices, so people collect pieces and send them in one message */
let saved=[];try{saved=(JSON.parse(localStorage.getItem('madaan-list'))||[]).filter(x=>L(x.id))}catch{}
const keep=()=>{try{localStorage.setItem('madaan-list',JSON.stringify(saved))}catch{}list()};
const has=id=>saved.some(x=>x.id===id);
const list=()=>{$$('[data-n]').forEach(n=>{n.hidden=!saved.length;n.textContent=saved.length});$$('[data-add]').forEach(b=>{b.classList.toggle('on',has(b.dataset.add));b.setAttribute('aria-label',(has(b.dataset.add)?'Remove from':'Add to')+' enquiry list')});
$('#li').innerHTML=saved.length?`<div class="ls">${saved.map((x,i)=>{const l=L(x.id);return `<div class="lx"><a href="#/look/${l.id}">${img(l.img)}</a><div><a href="#/look/${l.id}">${E(l.name)}</a><p>${E(x.size)}</p><button class="u" data-rm="${i}">Remove</button></div></div>`}).join('')}</div><div class="lb"><p>Prices depend on cloth and handwork. Send us the list and we'll reply with a quote.</p>${waB('Send list on WhatsApp',`Hello Madaan Tailors, I'd like prices for:\n${saved.map(x=>`${L(x.id).name} (${x.size})`).join('\n')}`)}</div>`:`<div class="em"><p>Nothing here yet. Add the pieces you like and send them to us in one message.</p><a class="btn" href="#/shop">Shop all</a></div>`;wire($('#li'))};

const card=l=>`<article class="card"><a href="#/look/${l.id}"><div class="f">${img(l.img,l.name,lz)}${img(l.more[0],'',lz+' class="b"')}${l.isNew?'<span class="tag">New</span>':''}</div><h3>${E(l.name)}</h3></a><p>Price on request</p><button class="sv" data-add="${l.id}">${bag}</button></article>`;
const grid=ls=>`<div class="grid">${ls.map(card).join('')}</div>`;
const head=(t,h,l)=>`<div class="hd"><h2>${E(t)}</h2>${h?`<a class="u" href="#/${h}">${E(l)}</a>`:''}</div>`;
const tiles=(xs,b,c)=>`<div class="tiles ${c}">${xs.map(x=>`<a href="#/${b}/${x.id}"><div class="f">${img(x.img,'',lz)}</div><h3>${E(x.name)}</h3></a>`).join('')}</div>`;
const reels=()=>`<div class="reels">${S.reels.map(r=>`<a href="${E(r.url)}" target="_blank" rel="noopener"><div class="f" data-v>${img('r-'+r.v,'',lz)}<video muted loop playsinline preload="none" src="v/${E(r.v)}.mp4"></video></div><h3>${E(r.name)}</h3></a>`).join('')}</div>`;
const visit=()=>`<section class="sp"><div class="f">${img('rail','Inside the shop, in front of a rail of sherwanis',lz+' style="object-position:50% 14%"')}</div><div class="tx"><h2>Visit us in Rani Bagh</h2><p data-addr></p><p class="now" data-now></p><div class="row"><a class="btn" href="#/visit">Book a visit</a><a class="u" data-map>Get directions</a></div></div></section>`;
/* one sherwani shown in every cloth colour. the cloth, the wall and the big name change together */
const dye=()=>`<section class="dy" style="--w:${S.cloths[0].wall};--k:${S.cloths[0].ink}" aria-label="Choose your colour"><div class="wl"></div><div class="nm" aria-hidden="true">${S.cloths.map((c,i)=>`<b class="${i?'':'on'}">${[...c.name].map((x,k)=>`<i style="--i:${k}">${E(x)}</i>`).join('')}</b>`).join('')}</div>
<div class="fgr"><img class="sh" src="img/y-shadow.webp" alt="" ${lz}>${S.cloths.map((c,i)=>`<img class="ck ${i?'':'on'}" ${i?`data-src="img/y-${c.id}.webp"`:`src="img/y-${c.id}.webp" ${lz}`} alt="${i?'':'The diamond motif sherwani in the chosen colour'}">`).join('')}</div>
<div class="d1"><h2>One sherwani, any colour</h2><p>Pick a cloth and see it change. We can make it in a shade that isn't here too.</p></div>
<div class="d2"><p class="cn2" aria-live="polite"></p><div class="sws" role="group" aria-label="Cloth colour">${S.cloths.map((c,i)=>`<button data-k="${i}" style="--c:${c.hex}" aria-label="${E(c.name)}" aria-pressed="${!i}"></button>`).join('')}</div><a class="btn" id="dyw"></a></div></section>`;
const dyes=m=>{const r=$('.dy',m);if(!r)return;const im=$$('.ck',r),nm=$$('.nm b',r),bt=$$('.sws button',r),lb=$('.cn2',r),bn=$('#dyw',r);let i=0,z=1,t=0,own=false,vis=false,n=0;
const load=e=>{if(e.dataset.src){e.src=e.dataset.src;delete e.dataset.src}return e.decode?e.decode().catch(()=>{}):Promise.resolve()};
const say=()=>{const c=S.cloths[i];lb.textContent=c.name;ext(bn,wa(`Hello Madaan Tailors, I'd like the diamond motif sherwani in ${c.name.toLowerCase()}. What would it cost?`));bn.innerHTML=`<svg><use href="#wa"/></svg>Ask for it in ${E(c.name.toLowerCase())}`};
const to=async k=>{if(k===i)return;const my=++n;await load(im[k]);if(my!==n||!r.isConnected)return;const o=i;i=k;im.forEach((e,x)=>{e.classList.toggle('was',x===o);e.classList.remove('on')});im[k].style.zIndex=++z;void im[k].offsetWidth;im[k].classList.add('on');nm.forEach((e,x)=>{e.classList.toggle('on',x===k);e.classList.toggle('off',x===o)});bt.forEach((b,x)=>b.setAttribute('aria-pressed',x===k));r.style.setProperty('--w',S.cloths[k].wall);r.style.setProperty('--k',S.cloths[k].ink);say()};
const next=()=>{clearTimeout(t);if(calm||own||!vis)return;t=setTimeout(async()=>{if(!r.isConnected)return;if(!D.hidden)await to((i+1)%im.length);next()},5500)};
$('.sws',r).onclick=e=>{const b=e.target.closest('button');if(b){own=true;clearTimeout(t);to(+b.dataset.k)}};
$('.sws',r).addEventListener('focusin',e=>{if(e.target.matches(':focus-visible'))own=true});
new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis){r.classList.add('seen');im.forEach(load)}next()},{threshold:.35}).observe(r);
say()};
const title=(t,p='')=>`<section class="pt"><h1>${E(t)}</h1>${p?`<p>${E(p)}</p>`:''}</section>`;
const steps=()=>`<ol class="steps">${S.steps.map(s=>`<li><h3>${E(s[0])}</h3><p>${E(s[1])}</p></li>`).join('')}</ol>`;
const faq=q=>q.map(x=>`<details><summary>${E(x[0])}</summary><p>${E(x[1])}</p></details>`).join('');
const nice=d=>new Date(d+'T12:00').toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'long'});
const form=(f,m)=>{f.onsubmit=e=>{e.preventDefault();const a=D.createElement('a');ext(a,wa(m(Object.fromEntries(new FormData(f)))));D.body.append(a);a.click();a.remove()}};
const opts=xs=>xs.map(x=>`<option>${E(x)}</option>`).join('');

/* one listing page, used for shop all, categories, occasions and new arrivals */
const shop=(t,p,base,cat,occ)=>({t,h:title(t,p)+`<section class="ps"><div class="flt"><div class="ch" role="group" aria-label="Category"><button data-c="" aria-pressed="false">All</button>${S.categories.map(c=>`<button data-c="${c.id}" aria-pressed="false">${E(c.name)}</button>`).join('')}</div><div class="sel"><label>Occasion <select id="oc"><option value="">Any</option>${S.occasions.map(o=>`<option ${o.name===occ?'selected':''}>${E(o.name)}</option>`).join('')}</select></label><label>Sort <select id="so"><option value="n">Newest</option><option value="a">Name</option></select></label></div></div><p class="cnt" id="cnt" aria-live="polite"></p><div id="out"></div></section>`,
go(m){let c=cat||'';const oc=$('#oc',m),so=$('#so',m),draw=()=>{const ls=base.filter(l=>(!c||l.cat===c)&&(!oc.value||l.wear.includes(oc.value)));ls.sort((a,b)=>so.value==='a'?a.name.localeCompare(b.name):(b.isNew||0)-(a.isNew||0));$('#cnt',m).textContent=ls.length+(ls.length===1?' piece':' pieces');$('#out',m).innerHTML=ls.length?grid(ls):`<div class="em"><p>Nothing here yet for this mix. Tell us what you have in mind and we'll make it.</p>${waB('Ask on WhatsApp',"Hello Madaan Tailors, I'm looking for something I couldn't find on the website.")}</div>`;wire($('#out',m));$$('[data-c]',m).forEach(b=>b.setAttribute('aria-pressed',b.dataset.c===c));list();ask()};
$('.ch',m).onclick=e=>{const b=e.target.closest('button');if(b){c=b.dataset.c;draw()}};oc.onchange=so.onchange=draw;draw()}});

const P={
''(){return {h:`<section class="hero" aria-label="Featured">${S.hero.map((s,i)=>`<div class="sl ${s.tone} ${i?'':'on'}"><picture><source media="(max-width:700px)" srcset="img/${s.img}m.webp">${img(s.img,'',i?lz:'')}</picture><div class="tx">${i?'<h2>':'<h1>'}${E(s.title)}${i?'</h2>':'</h1>'}<p>${E(s.text)}</p><a class="btn" href="#/${s.link}">${E(s.cta)}</a></div></div>`).join('')}<div class="hc">${arr(-1,'Previous')}<div class="dots">${S.hero.map((s,i)=>`<button data-i="${i}" aria-label="Slide ${i+1}"><i></i></button>`).join('')}</div>${arr(1,'Next')}</div></section>
<section>${head('New arrivals','new','Shop new arrivals')}${grid(S.looks.filter(l=>l.isNew))}</section>
<section class="tint">${head('Shop by category','shop','Shop all')}${tiles(S.categories,'shop','c4')}</section>
${dye()}<section class="sp"><div class="f">${img('cut','Scissors cutting dark suiting beside a tape measure',lz)}</div><div class="tx"><h2>Made to your measurements</h2><p>Every piece here is a starting point. Choose your own cloth, colour and handwork, and we'll cut it for you.</p><a class="btn" href="#/made-to-measure">See how it works</a></div></section>
<section>${head('Shop by occasion','','')}${tiles(S.occasions,'occasion','c5')}</section>
<section>${head('More from the shop','shop','Shop all')}${grid(S.looks.filter(l=>!l.isNew).slice(0,4))}</section>
<section>${head('Watch the reels','reels','See all reels')}${reels()}</section>`,go(m){hero(m);dyes(m)}}},
new(){return shop('New arrivals','The latest pieces from the shop.',S.looks.filter(l=>l.isNew))},
shop(c){const x=c&&C(c);if(c&&!x)return P.none();return shop(x?x.name:'Shop all',x?x.text:'Every piece can be made in your size, cloth and colour.',S.looks,c)},
occasion(o){const x=S.occasions.find(v=>v.id===o);return x?shop(x.name,x.text,S.looks,'',x.name):P.none()},
look(id){const l=L(id);if(!l)return P.none();const c=C(l.cat),o=S.looks.filter(x=>x!==l).sort((a,b)=>(b.cat===l.cat)-(a.cat===l.cat)).slice(0,4),im=[l.img,...l.more];
return {t:l.name,h:`<section class="lp"><div class="ga ph${im.length}">${im.map((x,i)=>`<div class="f">${img(x,i?`${l.name}, another view`:l.name)}</div>`).join('')}</div><div class="bx"><p class="bc"><a href="#/shop">Shop</a> / <a href="#/shop/${c.id}">${E(c.name)}</a></p><h1>${E(l.name)}</h1><p class="pr">Price on request</p><p>${E(l.line)}</p>
<fieldset><legend>Size</legend>${S.sizes.map((s,i)=>`<label class="${i?'':'w'}"><input type="radio" name="size" value="${E(s)}" ${i?'':'checked'}><span>${E(s)}</span></label>`).join('')}</fieldset>
<div class="by"><a class="btn" id="askp"><svg><use href="#wa"/></svg>Ask price on WhatsApp</a><button class="btn o" id="addp"></button></div>
<div class="ac">${faq([['What can be changed',l.change+' Cloth, colour and handwork are all up to you.'],['Good for',l.wear.join(', ')],['Fit and measuring',S.steps[1][1]],['Delivery','We send outfits all over India. Tell us your date and we will confirm the time it needs.']])}</div></div></section><section>${head('You may also like','shop','Shop all')}${grid(o)}</section>`,
go(m){const z=()=>$('[name=size]:checked',m).value,u=()=>{ext($('#askp',m),wa(`Hello Madaan Tailors, I'd like to know the price of the "${l.name}". Size: ${z()}.`));$('#addp',m).textContent=has(l.id)?'In your list. View it':'Add to enquiry list'};
$('fieldset',m).onchange=()=>{const x=saved.find(x=>x.id===l.id);if(x){x.size=z();keep()}u()};const x=saved.find(x=>x.id===l.id);if(x)$$('[name=size]',m).forEach(r=>r.checked=r.value===x.size);$('#addp',m).onclick=()=>{if(!has(l.id)){saved.push({id:l.id,size:z()});keep()}u();draw('list')};u();redo=u}}},
'made-to-measure'(){return {t:'Made to measure',h:title('Made to measure','Bring an idea, a photo or only a date.')+`<section class="ps">${steps()}</section><section class="sp"><div class="f">${img('shelves','Rolls of cloth on the shelves in the shop',lz+' style="object-position:20% 50%"')}</div><div class="tx"><h2>Tell us what you need</h2><form class="fd" id="mt"><label>Outfit<select name="g">${opts(S.garments)}</select></label><label>Date you need it<input type="date" name="d"></label><label>Colour or cloth<input name="c" placeholder="For example, ivory silk"></label><label>Your city<input name="p" autocomplete="address-level2"></label><button class="btn"><svg><use href="#wa"/></svg>Send on WhatsApp</button></form></div></section><section class="nr"><h2>Before you ask</h2>${faq(S.faq)}</section>`,
go(m){form($('#mt',m),f=>`Hello Madaan Tailors, I'd like something made to measure. Outfit: ${f.g}.${f.d?` Needed by ${nice(f.d)}.`:''}${f.c?` Colour or cloth: ${f.c}.`:''}${f.p?` I'm in ${f.p}.`:''} What would it cost?`)}}},
reels(){return {t:'Reels',h:title('Reels','See how the handwork moves and catches light.')+`<section class="ps">${reels()}<div class="cn"><a class="btn o" data-ig>Follow on Instagram</a></div></section>`}},
about(){return {t:'Our story',h:title('Our story')+`<section class="sp ps"><div class="f">${img('shelves','At the counter in front of shelves of cloth','style="object-position:40% 50%"')}</div><div class="tx"><h2>Kapil and Kunal</h2>${S.about.map(p=>`<p>${E(p)}</p>`).join('')}<a class="u" data-map data-rating></a></div></section><section>${steps()}</section><section class="sp fl2"><div class="f">${img('stitch','A needle and thread going through cloth',lz)}</div><div class="tx"><h2>Bring us an idea</h2><p>A photo, a colour or only a date is enough to start.</p><div class="row">${waB('Message us','Hello Madaan Tailors, I have an outfit in mind.')}<a class="u" href="#/visit">Visit the shop</a></div></div></section>`}},
visit(){return {t:'Visit us',h:title('Visit us','Message first, so there is time for you.')+`<section class="ps two"><div><div class="f">${img('rail','Inside the shop','style="object-position:50% 14%"')}</div></div><div><h2>Madaan Tailors &amp; Drapers</h2><p data-addr2></p><p data-phones></p><p class="now" data-now></p><div data-hours></div><a class="u" data-map>Open in Google Maps</a><form class="fd" id="bk"><h2>Book a time</h2><label>Your name<input name="n" autocomplete="name" required></label><label>Day<input type="date" name="d" required></label><label>What do you need?<select name="g">${opts(S.garments)}</select></label><button class="btn"><svg><use href="#wa"/></svg>Send on WhatsApp</button><p class="nt">This opens WhatsApp with your message ready. We'll reply to confirm.</p></form></div></section>`,
go(m){form($('#bk',m),f=>`Hello Madaan Tailors, I'm ${f.n}. I'd like to visit on ${nice(f.d)} about: ${f.g}. What time works?`)}}},
none(){return {t:'Not found',h:title("We couldn't find that page",'It may have moved.')+`<div class="cn"><a class="btn" href="#/shop">Shop all</a></div>`}}};

/* front page slides. arrows, dots or a swipe change them, and they stop moving while a pointer or the keyboard is on them */
let redo=null,tm=0;
const hero=m=>{const h=$('.hero',m),s=$$('.sl',h),d=$$('.dots button',h);let i=0,hold=false,x0=null;
const to=n=>{i=(n+s.length)%s.length;s.forEach((e,k)=>{const w=e.classList.contains('on');if(k===i&&!w){e.classList.remove('was');e.classList.add('on','wipe')}else if(k!==i){e.classList.toggle('was',w);e.classList.remove('on','wipe')}e.inert=k!==i});d.forEach((e,k)=>{e.classList.toggle('on',k===i);e.setAttribute('aria-current',k===i)});h.dataset.tone=H.dataset.tone=S.hero[i].tone;clearTimeout(tm);if(!calm&&!hold)tm=setTimeout(()=>h.isConnected&&(D.hidden||!D.body.classList.contains('ready')||D.body.classList.contains('open')?to(i):to(i+1)),6500)};
h.addEventListener('click',e=>{const g=e.target.closest('[data-go]'),k=e.target.closest('[data-i]');if(g)to(i+ +g.dataset.go);else if(k)to(+k.dataset.i)});
const hd=v=>{if(hold===v)return;hold=v;h.classList.toggle('hold',v);to(i)};h.addEventListener('pointerenter',e=>e.pointerType==='mouse'&&hd(true));h.addEventListener('pointerleave',()=>hd(false));h.addEventListener('focusin',e=>e.target.matches(':focus-visible')&&hd(true));h.addEventListener('focusout',()=>hd(false));
h.addEventListener('touchstart',e=>x0=e.touches[0].clientX,{passive:true});h.addEventListener('touchend',e=>{const v=e.changedTouches[0].clientX-x0;if(Math.abs(v)>45)to(i-Math.sign(v))},{passive:true});to(0)};

/* headings rise word by word */
const split=h=>{if(h.dataset.s||h.children.length)return;h.dataset.s=1;h.innerHTML=h.textContent.trim().split(/\s+/).map((w,i)=>`<span class="wo"><i style="--i:${i}">${E(w)}</i></span>`).join(' ')};
const dress=r=>{if(calm)return;$$('.sl h1,.sl h2',r).forEach(split);$$('.hd,.card,.tiles a,.reels a,.sp>.f,.sp>.tx,.pt,.steps li',r).forEach(e=>e.classList.add('rv'))};
const wire=r=>{dress(r);$$('[data-wa]',r).forEach(a=>ext(a,wa(a.dataset.wa)));$$('[data-ig]',r).forEach(a=>ext(a,S.instagram));$$('[data-map]',r).forEach(a=>ext(a,S.map));const ad=S.address.map(E).join('<br>');$$('[data-addr]',r).forEach(a=>a.innerHTML='Madaan Tailors &amp; Drapers<br>'+ad);$$('[data-addr2]',r).forEach(a=>a.innerHTML=ad);$$('[data-phones]',r).forEach(a=>a.innerHTML=S.phones.map(p=>`<a href="tel:${E(p[1])}">${E(p[0])}</a>`).join('<br>'));const [nw,rows]=hours();$$('[data-now]',r).forEach(a=>a.textContent=nw);$$('[data-hours]',r).forEach(a=>a.innerHTML=`<dl>${rows.map(x=>`<div><dt>${x[0]}</dt><dd>${x[1]}</dd></div>`).join('')}</dl>`);$$('[data-rating]',r).forEach(a=>a.textContent=`${S.rating.score} on Google, from ${+S.rating.count} reviews`);
$$('[data-cats]',r).forEach(a=>a.innerHTML=S.categories.map(c=>`<a href="#/shop/${c.id}">${E(c.name)}</a>`).join(''));$$('[data-occ]',r).forEach(a=>a.innerHTML=S.occasions.map(c=>`<a href="#/occasion/${c.id}">${E(c.name)}</a>`).join(''));
if(io)$$('.reels [data-v]',r).forEach(v=>io.observe(v))};
const io=calm?null:new IntersectionObserver(es=>es.forEach(e=>{const v=$('video',e.target);if(e.isIntersecting)v.play().then(()=>e.target.classList.add('pl'),()=>{});else v.pause()}),{threshold:.35});
/* opening hours, always worked out on Delhi time */
const hours=()=>{const N=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],H=S.hours,f=h=>`${(h|0)%12||12}${h%1?':'+String(Math.round(h%1*60)).padStart(2,'0'):''} ${h<12?'am':'pm'}`,t=new Date(Date.now()+198e5),d=t.getUTCDay(),h=t.getUTCHours()+t.getUTCMinutes()/60,o=H[d];let now='';
if(o&&h>=o[0]&&h<o[1])now=`Open now, until ${f(o[1])}`;else for(let i=o&&h<o[0]?0:1;i<8;i++){const n=H[(d+i)%7];if(n){now=`Closed now. Opens ${i===0?'today':i===1?'tomorrow':'on '+N[(d+i)%7]} at ${f(n[0])}`;break}}
const g=[];[1,2,3,4,5,6,0].forEach(i=>{const v=H[i]?`${f(H[i][0])} to ${f(H[i][1])}`:'Closed',l=g[g.length-1];if(l&&l[1]===v)l[2]=i;else g.push([i,v,i])});return [now,g.map(x=>[x[0]===x[2]?N[x[0]]:`${N[x[0]]} to ${N[x[2]]}`,x[1]])]};


const M=$('#main'),H=$('header'),Q=$('#wa1');let q=0,last=0;
const tick=()=>{q=0;const y=scrollY,vh=innerHeight;H.classList.toggle('dn',y>60);H.classList.toggle('ov',now===''&&y<60);H.classList.toggle('hide',y>last+2&&y>500&&!H.matches(':focus-within,:has(.dd:hover)'));if(y<last-2||y<500)H.classList.remove('hide');last=y;const dv=$('.dy',M),db=dv&&dv.getBoundingClientRect(),fb=$('.fb').getBoundingClientRect();Q.classList.toggle('off',!!(db&&innerWidth<1001&&db.top<vh*.6&&db.bottom>vh*.75)||fb.top<vh*.8);let n=0;$$('.rv:not(.in)',M).forEach(e=>{const b=e.getBoundingClientRect();if(b.top<vh*.94){e.style.setProperty('--dl',b.bottom<0?'0s':Math.min(n++,4)*.05+'s');e.classList.add('in')}});};
const ask=()=>{q||(q=requestAnimationFrame(tick))};addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);

/* side panels: menu, enquiry list, search */
let was=null,shutAt=-9e3;const draw=n=>{const ids=['menu','list','find'];if(n&&!D.body.classList.contains('open'))was=D.activeElement;ids.forEach(i=>{const e=$('#'+i);e.classList.toggle('on',i===n);e.inert=i!==n});D.body.classList.toggle('open',!!n);D.body.classList.toggle('lock',!!n);$('#mb').setAttribute('aria-expanded',n==='menu');if(n)$('#'+n+(n==='find'?' input':' [data-x]')).focus({preventScroll:true});else if(was){was.focus({preventScroll:true});was=null}};
const find=()=>{const v=$('#q').value.trim().toLowerCase().split(/\s+/).filter(Boolean),r=v.length?S.looks.filter(l=>{const t=[l.name,l.line,C(l.cat).name,...l.wear].join(' ').toLowerCase();return v.every(w=>t.includes(w.replace(/s$/,'')))}):S.looks.filter(l=>l.isNew);$('#fr').innerHTML=r.length?r.slice(0,6).map(l=>`<a href="#/look/${l.id}">${img(l.img)}<span>${E(l.name)}</span></a>`).join(''):'<p>Nothing matches that. Try a colour, an outfit or a function.</p>'};$('#q').oninput=find;
D.addEventListener('click',e=>{const t=e.target,a=t.closest('[data-add]'),r=t.closest('[data-rm]');if(t.closest('[data-x]'))draw();else if(t.closest('[data-search]')){find();draw('find')}else if(t.closest('[data-list]'))draw('list');else if(t.closest('#mb'))draw('menu');else if(r){saved.splice(+r.dataset.rm,1);keep();redo&&redo();$('#list [data-x]').focus()}else if(a){const id=a.dataset.add;if(has(id))saved=saved.filter(x=>x.id!==id);else saved.push({id,size:S.sizes[0]});keep();redo&&redo()}
const k=t.closest('a[href^="#/"]');if(k){if(D.body.classList.contains('open')){was=null;draw()}if(k.closest('.dd'))k.blur(),shutAt=e.timeStamp,$('.dd').classList.add('shut');if(k.getAttribute('href')==='#/'+now){scrollTo({top:0,behavior:calm?'auto':'smooth'})}}});
$('.dd').onpointermove=e=>{if(e.timeStamp-shutAt>900)$('.dd').classList.remove('shut')};
addEventListener('keydown',e=>{if(e.key==='Escape')draw()});

let from=null,mem=R.dataset.start||'';const path=()=>{const h=mem||location.hash;return h.startsWith('#/')?h.slice(2).replace(/\/$/,''):''};let now=null;
const paint=()=>{const p=path();if(p===now)return;const [k,a]=p.split('/'),f=Object.hasOwn(P,k)?P[k]:P.none,first=now===null;now=p;R.dataset.now=p;const v=f(a);clearTimeout(tm);redo=null;
const run=()=>{M.innerHTML=v.h;M.className='pg-'+(k||'home');wire(M);v.go&&v.go(M);list();D.title=v.t?v.t+', Madaan Tailors':'Madaan Tailors simple demo';$$('nav a').forEach(x=>x.getAttribute('href')==='#/'+p?x.setAttribute('aria-current','page'):x.removeAttribute('aria-current'));scrollTo(0,0);last=0;H.classList.remove('hide');if(!first)M.focus({preventScroll:true});ask();M.classList.remove('out')};
if(!first&&!calm&&D.startViewTransition&&!D.hidden){const c=from&&k==='look'&&from.isConnected?from:null;from=null;if(c)c.style.viewTransitionName='piece';const vt=D.startViewTransition(()=>{run();const g=k==='look'&&$('.ga .f',M);if(c&&g)g.style.viewTransitionName='piece'});vt.ready.catch(()=>{});vt.finished.catch(()=>{}).then(()=>$$('.ga .f',M).forEach(e=>e.style.viewTransitionName=''));return}
if(first||calm)run();else{M.classList.add('out');setTimeout(run,220)}};
/* some previews can't change the address, so links are followed here and remembered */
D.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a||e.ctrlKey||e.metaKey||e.button)return;const h=a.getAttribute('href');e.preventDefault();from=a.closest('.card')?$('.f',a.closest('.card')):null;if(h==='#main'){M.focus();return}mem='';try{if(location.hash!==h)location.hash=h}catch{}if(location.hash!==h)mem=h;paint()});
addEventListener('hashchange',()=>{mem='';paint()});addEventListener('popstate',()=>{if(!mem)paint()});
{const b=$('[data-bar]');let i=0;b.textContent=S.notices[0];if(!calm)setInterval(()=>{if(D.hidden)return;b.classList.add('sw');setTimeout(()=>{i=(i+1)%S.notices.length;b.textContent=S.notices[i];b.classList.remove('sw')},350)},5000)}
/* the opening: shears cut the cloth from the hem to the top */
const opening=force=>{if(calm&&force!==1){D.body.classList.add('ready');return}D.body.classList.add('lock','wait');D.body.classList.remove('ready');scrollTo(0,0);
if(CURTAIN(over=>{D.body.classList.remove('wait');D.body.classList.add('ready');if(over)D.body.classList.remove('lock')}))return;
const c=D.createElement('div');c.id='cut';const face='<div class="p"><div class="c"><div class="ch"></div><svg class="lg"><use href="#m"/></svg><b>MADAAN</b></div></div>';
c.innerHTML=face+face+'<svg class="ed" aria-hidden="true"><path fill="none" stroke="#b79c74" stroke-width="2.500"/><path fill="none" stroke="#fffaf0" stroke-width="2.500"/></svg><svg class="sh" aria-hidden="true"><g><g class="l"><use href="#half"/></g><g class="r"><use href="#half" transform="scale(-1 1)"/></g><circle r="10" cy="8" fill="url(#gold)"/><path d="M-6 8h12" stroke="#5d431f" stroke-width="2.200"/></g></svg><button>Skip</button>';D.body.append(c);
const ps=$$('.p',c),cs=$$('.c',c),ed=$$('.ed path',c),sh=$('.sh>g',c),l=$('.l',c),r=$('.r',c);let t0=0,done=0;const wt=250,ct=1800,ot=1076;
const end=()=>{if(done)return;done=1;c.remove();D.body.classList.remove('lock','wait');D.body.classList.add('ready')};$('button',c).onclick=end;
const f=t=>{if(done)return;if(!t0)t0=t;t-=t0;const w=innerWidth,h=innerHeight,m=w/2,k=clamp(h/900,.62,1.15);
/* four snips: each one moves forward while the blades close */
const n=4,u=clamp((t-wt)/ct)*n,i=Math.min(n-1,Math.floor(u)),fr=clamp(u-i),adv=(i+ease(clamp(fr/.72)))/n,o=clamp((t-wt-ct*.93)/ot),oe=ease(o);
const y=h+40-adv*(h+110),a=t<wt+ct?(fr<.72?17-15*ease(fr/.72):2+15*ease((fr-.72)/.28)):4;
const gap=v=>v<=y?0:Math.min(w*.07,.055*Math.pow(v-y,1.12)),L1=[],R1=[];for(let v=Math.max(0,y);v<=h+50;v+=22){const g=gap(v),j=Math.sin(v*.9)*.9;L1.push([m-g+j,v]);R1.push([m+g+j,v])}
const pl=a=>a.map(p=>`${p[0].toFixed(1)}px ${p[1].toFixed(1)}px`).join(','),top=y>0?`,${m}px 0px,${m}px ${Math.min(y,h+60)}px`:'';
cs[0].style.clipPath=`polygon(-30px 0px${top}${L1.length?','+pl(L1):''},-30px ${h+50}px)`;cs[1].style.clipPath=`polygon(${w+30}px 0px${top}${R1.length?','+pl(R1):''},${w+30}px ${h+50}px)`;
ps.forEach((p,s)=>{const d=s?1:-1;p.style.transformOrigin=s?'100% 0':'0 0';p.style.transform=`translate(${d*oe*(w*.58)}px,${-Math.sin(oe*.0698)*m}px) rotate(${-d*oe*4}deg)`});
ed.forEach((e,s)=>{const q=s?R1:L1;e.setAttribute('d',q.length?'M'+q.map(p=>p.map(v=>v.toFixed(1)).join(' ')).join('L'):'');e.style.opacity=1-clamp(o*6)});
sh.setAttribute('transform',`translate(${m} ${y+150*k-oe*h*.6}) scale(${k})`);l.setAttribute('transform',`rotate(${-a})`);r.setAttribute('transform',`rotate(${a})`);
if(o>.28&&D.body.classList.contains('wait')){D.body.classList.remove('wait');D.body.classList.add('ready')}
if(o>=1)end();else requestAnimationFrame(f)};
const im=new Image;let go=0;const st=()=>{if(!go){go=1;requestAnimationFrame(f)}};im.onload=st;im.onerror=st;im.src='img/twill.webp';setTimeout(st,1500)};
const fold=()=>{const n=matchMedia('(max-width:700px)').matches;$$('.fg details').forEach(d=>d.open=!n)};fold();matchMedia('(max-width:700px)').addEventListener('change',fold);$$('.fg summary').forEach(x=>x.onclick=e=>{if(innerWidth>700)e.preventDefault()});
wire(D);paint();$('#top').onclick=()=>{scrollTo({top:0,behavior:calm?'auto':'smooth'});M.focus({preventScroll:true})};
/* computer and phone views. The size that matches the window is shown directly; the other opens in a scaled frame */
const V=$('#view');if(framed)V.hidden=true;else{let box=null,mode='';const natural=()=>innerWidth>900?'computer':innerWidth<=520?'phone':'';
const inner=()=>{try{return $('iframe',box).contentDocument.documentElement.dataset.now}catch{}},
still=on=>{D.body.classList.toggle('lock',on);[$('#bar'),H,M,$('footer'),Q].forEach(e=>e.inert=on)},
mark=()=>$$('button',V).forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===(mode||natural()||'phone'))),
fit=()=>{if(!box)return;const d=box.firstChild;if(mode==='phone')d.style.transform=`scale(${Math.min(1,(innerHeight-36)/872,(innerWidth-24)/418)})`;else{const k=innerWidth/1280;d.style.height=innerHeight/k+'px';d.style.transform=`scale(${k})`}},
close=()=>{if(!box)return;const p=inner();box.replaceWith();box=null;mode='';still(false);if(p!==undefined&&p!==now){mem='';try{location.hash='#/'+p}catch{}if(path()!==p){mem='#/'+p;paint()}}},
open=v=>{const at=box&&inner()!==undefined?inner():now;if(v===mode||(!mode&&v===natural()))return;if(v===natural()){close();mark();return}
if(box)box.replaceWith();else{draw();still(true)}mode=v;box=D.createElement('div');box.id='frame';box.className=v;const d=D.createElement('div'),f=D.createElement('iframe');f.title=v==='phone'?'Phone view of the site':'Computer view of the site';
const css=$$('link[rel=stylesheet]').map(l=>`<link rel="stylesheet" href="${E(l.getAttribute('href'))}">`).join('');
f.srcdoc=`<!DOCTYPE html><html lang="en" data-framed ${v==='phone'?'data-phone':''} data-start="#/${E(at)}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">${css}</head><body>${copy.innerHTML}<script src="data.js"><\/script><script src="curtain.js"><\/script><script src="app.js"><\/script></body></html>`;
d.append(f);box.append(d);D.body.append(box);fit();mark()};
V.onclick=e=>{const b=e.target.closest('button');if(b)open(b.dataset.v)};addEventListener('resize',()=>{if(mode&&mode===natural())close();fit();mark()});mark()}
$('#again').onclick=()=>{if(path()!==''){location.hash='#/';setTimeout(()=>opening(1),500)}else opening(1)};
/* the opening plays every time the site loads. the scaled preview plays it on the front page only */
if(!framed||now==='')opening();else D.body.classList.add('ready');
}
