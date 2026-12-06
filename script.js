/* Troks Detailing – galvenais skripts. Saturs: content.js, tulkojumi: i18n.js */
const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s),W=window.SITE,DICT=window.DICT||{},CAL=window.CAL||{};
const IMG=[{s:'foto/car1.jpg',t:'Toyota, pulēšana un keramika'}, {s:'foto/car2.jpg',t:'Mercedes-Benz CLE'}, {s:'foto/car3.jpg',t:'Audi A5'}, {s:'foto/car4.jpg',t:'Audi A4'}, {s:'foto/car5.jpg',t:'BMW X1 M'}, {s:'foto/car6.jpg',t:'Dodge Challenger'}, {s:'foto/car7.jpg',t:'BMW iX'}, {s:'foto/car8.jpg',t:'Mercedes-Benz V klase'}, {s:'foto/car9.jpg',t:'BMW 6 GT'}, {s:'foto/car10.jpg',t:'Mūsu apmierinātie klienti'}, {s:'foto/car11.jpg',t:'Porsche salona tīrīšana: pirms / pēc'}];
const im=(i,a)=>`<img src="${IMG[i].s}" alt="${a||IMG[i].t}" loading="lazy" referrerpolicy="no-referrer">`;
const SV={ig:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.3" cy="6.7" r="1.1" fill="currentColor" stroke="none"/></svg>',fb:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 21v-7.6h2.6l.4-3h-3V8.5c0-.9.3-1.5 1.6-1.5h1.6V4.3c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.9v3h2.6V21h3z"/></svg>',tt:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></svg>'};
const SO=W.social;
const soc=()=>SO.map(s=>`<a class="${s[2]}" href="${s[1]}" target="_blank" rel="noopener" aria-label="${s[0]}" title="${s[0]}">${SV[s[2]]}</a>`).join('');

/* ---------- valoda (LV / RU / EN) ---------- */
const LANGS=['lv','ru','en'],LOC={lv:'lv-LV',ru:'ru-RU',en:'en-GB'};
let LANG='lv';try{const s=localStorage.getItem('lang');if(LANGS.includes(s))LANG=s}catch(e){}
const tr=s=>(LANG!=='lv'&&DICT[s]&&DICT[s][LANG])||s;
const OT=new WeakMap(),AT=['placeholder','aria-label','title','alt'];
const trText=k=>{const v=DICT[k]&&DICT[k][LANG];if(v)return v;const m=k.match(/^no (\d.*)$/);return m?(LANG==='ru'?'от ':'from ')+m[1]:k};
function walk(n){
 if(n.nodeType===3){const p=n.parentNode;if(!p||/^(SCRIPT|STYLE|TEXTAREA|OPTION)$/.test(p.nodeName))return;
  const lv=OT.has(n)?OT.get(n):n.nodeValue,k=lv.trim();if(!k)return;const nv=LANG==='lv'?lv:lv.replace(k,()=>trText(k));
  if(nv!==n.nodeValue){if(!OT.has(n))OT.set(n,lv);n.nodeValue=nv}return}
 if(n.nodeType!==1||/^(SCRIPT|STYLE)$/.test(n.nodeName))return;
 AT.forEach(a=>{if(!n.hasAttribute(a))return;if(n['_'+a]===undefined)n['_'+a]=n.getAttribute(a);const o=n['_'+a],nv=LANG==='lv'?o:(DICT[o]&&DICT[o][LANG])||o;if(nv!==n.getAttribute(a))n.setAttribute(a,nv)});
 n.childNodes.forEach(walk)}
const T0=document.title,D0=(document.querySelector('meta[name=description]')||{}).content;
function setLang(l){LANG=l;try{localStorage.setItem('lang',l)}catch(e){}
 document.documentElement.lang=l;walk(document.body);
 document.title=l==='lv'?T0:(DICT[T0]&&DICT[T0][l])||T0;
 const md=document.querySelector('meta[name=description]');if(md&&D0)md.content=l==='lv'?D0:(DICT[D0]&&DICT[D0][l])||D0;
 $$('.lg button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===l));track('language_'+l)}
new MutationObserver(ms=>{if(LANG!=='lv')ms.forEach(m=>m.addedNodes.forEach(walk))}).observe(document.body,{childList:true,subtree:true});

/* ---------- klikšķu uzskaite (Google Analytics, ja ieslēgts content.js) ---------- */
function track(n,p={}){try{(window.dataLayer=window.dataLayer||[]).push({event:n,...p});if(window.gtag)gtag('event',n,p)}catch(e){}}
document.addEventListener('click',e=>{const a=e.target.closest('a,button');if(!a)return;const h=a.getAttribute('href')||'';
 const so=h.match(/instagram|facebook|tiktok/);
 const m=h.startsWith('tel:')?'call':h.startsWith('sms:')?'sms':h.includes('wa.me')?'whatsapp':h.startsWith('mailto:')?'email':so?'social_'+so[0]:/google\.com\/maps/.test(h)?'map':a.dataset.track;
 if(m)track('click_'+m,{href:h,page:location.pathname+location.hash})});
function loadGA(){if(!W.ga4||window.gtag)return;const s=document.createElement('script');s.async=1;s.src='https://www.googletagmanager.com/gtag/js?id='+W.ga4;document.head.append(s);window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config',W.ga4,{anonymize_ip:true})}
{let c;try{c=localStorage.getItem('cookieOK')}catch(e){}
 if(W.ga4){if(c==='1')loadGA();else if(c===null){document.body.insertAdjacentHTML('beforeend','<div class="cbn" id="ck" role="region" aria-label="Sīkdatnes"><p>Mēs izmantojam anonīmu statistiku, lai uzlabotu mājaslapu. Vai atļauj?</p><div><button type="button" class="btn" id="ckY">Atļaut</button><button type="button" class="btn o" id="ckN">Nē</button></div></div>');
  const z=v=>{try{localStorage.setItem('cookieOK',v)}catch(e){}$('#ck').remove();if(v==='1')loadGA()};$('#ckY').onclick=()=>z('1');$('#ckN').onclick=()=>z('0')}}}

/* ---------- galva, izvēlne, kāja ---------- */
const P=document.body.dataset.p,L=[['index','Sākums'],['par-mums','Par mums'],['cenas','Cenas un pieraksts'],['darbi','Paveiktie darbi'],['kontakti','Kontakti']];
const lgb=LANGS.map(l=>`<button type="button" data-l="${l}" aria-pressed="${l===LANG}" aria-label="${{lv:'Latviski',ru:'По-русски',en:'English'}[l]}">${l.toUpperCase()}</button>`).join('');
const TOP=`<div class="tbar"><div class="w"><span class="adr"><span>${W.addressShort}</span> · <span>${W.hours}</span></span><span class="tr"><span class="lg" role="group" aria-label="Valoda">${lgb}</span><span class="so"><em>Seko mums</em>${soc()}</span></span></div></div>`;
$('#h').innerHTML=`${TOP}<div class="w nav"><a class="logo" href="index.html" aria-label="Troks Detailing – sākums">troks<b>.</b>detailing</a><button id="bg" type="button" aria-label="Izvēlne" aria-expanded="false" aria-controls="nv">☰</button><nav id="nv" aria-label="Galvenā izvēlne">${L.map(l=>`<a class="${l[0]===P?'on':''}" href="${l[0]}.html">${l[1]}</a>`).join('')}<div class="cw"><button type="button" class="btn" id="cb" style="padding:10px 22px" aria-haspopup="true" aria-expanded="false">Sazināties</button><div class="cm" id="cm" hidden><a href="tel:${W.phone}"><b>Zvanīt</b><small>${W.phoneShow}</small></a><a href="sms:${W.phone}"><b>Rakstīt SMS</b><small>Īsziņa uz to pašu numuru</small></a><a href="https://wa.me/${W.whatsapp}" target="_blank" rel="noopener"><b>WhatsApp</b><small>Raksti čatā</small></a></div></div></nav></div>`;
$('#bg').onclick=()=>{const o=$('#nv').classList.toggle('o');$('#bg').setAttribute('aria-expanded',o)};
$$('.lg button').forEach(b=>b.onclick=()=>setLang(b.dataset.l));
{const cb=$('#cb'),cm=$('#cm'),tg=v=>{cm.hidden=!v;cb.setAttribute('aria-expanded',v)};
 cb.onclick=e=>{e.stopPropagation();tg(cm.hidden)};cm.onclick=e=>e.stopPropagation();
 document.addEventListener('click',()=>tg(false));addEventListener('keydown',e=>{if(e.key==='Escape'){tg(false);$('#nv').classList.remove('o');$('#bg').setAttribute('aria-expanded',false)}})}
$('#f').innerHTML=`<div class="w"><span>© ${new Date().getFullYear()} Troks Detailing · </span><span>${W.address}</span><span class="so">${soc()}</span></div>`;
document.body.insertAdjacentHTML('afterbegin','<a class="skip" href="#main" id="sk">Pāriet uz saturu</a>');
$('#sk').onclick=e=>{e.preventDefault();const m=[...$$('main')].find(x=>x.offsetParent);if(m){m.tabIndex=-1;m.focus()}};
document.body.insertAdjacentHTML('beforeend',`<nav class="mbar" aria-label="Ātrā saziņa"><a href="tel:${W.phone}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg><span>Zvanīt</span></a><a href="https://wa.me/${W.whatsapp}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21l1.7-4.8A8.5 8.5 0 1 1 8 19.4L3 21z"/><path d="M9 9.5c.5 2.200 2.300 4 4.500 4.500l1.200-1.200-1.800-.9-.9.7a4 4 0 0 1-1.600-1.600l.7-.9L10.200 8 9 9.500z"/></svg><span>WhatsApp</span></a><a href="cenas.html" class="pri"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="3.500" y="5" width="17" height="15" rx="3"/><path d="M3.500 10h17M8 3v4M16 3v4"/></svg><span>Pieteikties</span></a></nav>`);
$$('[data-rc]').forEach(e=>e.textContent=W.reviewCount);$$('[data-rating]').forEach(e=>e.textContent=W.rating);
$$('[data-im]').forEach(e=>e.innerHTML=im(+e.dataset.im));

/* ---------- galerija ---------- */
if($('#gal')){const g=$('#gal');g.innerHTML=IMG.map((p,i)=>`<figure data-i="${i}" tabindex="0" role="button" aria-label="${p.t}">${im(i)}<figcaption>${p.t}</figcaption></figure>`).join('');let c=0,lf;
 const lb=$('#lb'),cl=()=>{lb.classList.remove('s');lf&&lf.focus()},sh=i=>{c=(i+IMG.length)%IMG.length;$('#lbi').src=IMG[c].s;$('#lbi').alt=IMG[c].t;if(!lb.classList.contains('s')){lf=document.activeElement;lb.classList.add('s');$('#lx').focus()}};
 g.onclick=e=>{const f=e.target.closest('figure');if(f)sh(+f.dataset.i)};g.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){const f=e.target.closest('figure');if(f){e.preventDefault();sh(+f.dataset.i)}}};
 $('#lp').onclick=e=>{e.stopPropagation();sh(c-1)};$('#ln').onclick=e=>{e.stopPropagation();sh(c+1)};$('#lx').onclick=cl;lb.onclick=e=>{if(e.target===lb)cl()};
 addEventListener('keydown',e=>{if(!lb.classList.contains('s'))return;e.key==='Escape'?cl():e.key==='ArrowLeft'?sh(c-1):e.key==='ArrowRight'&&sh(c+1)})}

/* ---------- BUJ ---------- */
if($('#faq')){$('#faq').innerHTML=W.faq.map((f,i)=>`<div><button type="button" id="fq${i}" aria-expanded="false" aria-controls="fa${i}">${f[0]}<span aria-hidden="true">+</span></button><div class="a" id="fa${i}" role="region" aria-labelledby="fq${i}"><p>${f[1]}</p></div></div>`).join('');
 $('#faq').onclick=e=>{const b=e.target.closest('button');if(!b)return;const a=b.nextElementSibling,o=a.style.maxHeight;a.style.maxHeight=o?0:a.scrollHeight+'px';b.setAttribute('aria-expanded',!o);b.lastChild.textContent=o?'+':'−'}}

/* ---------- cenas un pieraksts ---------- */
if($('#menu')){
const SZ=W.sizes,G=W.groups,S=W.services,sel=new Set();let cat=new URLSearchParams(location.search).get('c')||'pul',sz=0,date='',time='',files=[],lastF;
const goFoto=cat==='foto';if(!G.some(g=>g[0]===cat))cat='pul';
const pr=s=>Array.isArray(s.p)?s.p[sz]:s.p,pt=s=>s.x?`${s.p}–${s.x} €`:pr(s)+' €',tot=a=>a.length?(a.some(s=>s.x)?'no ':'')+a.reduce((t,s)=>t+pr(s),0)+' €':'0 €';
$('#tabs').innerHTML=G.map(g=>`<button type="button" class="tb" data-c="${g[0]}">${g[1]}</button>`).join('');
$('#sizes').innerHTML=SZ.map((s,i)=>`<button type="button" class="sz" data-i="${i}">${s}</button>`).join('');
function R(){$$('.tb').forEach(t=>{const o=t.dataset.c===cat;t.classList.toggle('on',o);t.setAttribute('aria-pressed',o)});$$('.sz').forEach(t=>{const o=+t.dataset.i===sz;t.classList.toggle('on',o);t.setAttribute('aria-pressed',o)});
 $('#menu').innerHTML=S.filter(s=>s.g===cat).map(s=>`<button type="button" class="rs ${sel.has(s.id)?'on':''}" data-id="${s.id}" aria-pressed="${sel.has(s.id)}"><div><b>${s.n}</b><small>${s.d}</small></div><span class="pr">${pt(s)}</span><span class="ck" aria-hidden="true">${sel.has(s.id)?'✓':'+'}</span></button>`).join('');
 const a=S.filter(s=>sel.has(s.id));$('#sl').innerHTML=a.length?a.map(s=>`<li><span>${s.n}</span><span>${pt(s)}</span></li>`).join(''):'<li class="e">Pakalpojumi vēl nav izvēlēti.</li>';$('#tot').textContent=tot(a);return a}
$('#tabs').onclick=e=>{const t=e.target.closest('.tb');if(t){cat=t.dataset.c;R()}};$('#sizes').onclick=e=>{const t=e.target.closest('.sz');if(t){sz=+t.dataset.i;R()}};
$('#menu').onclick=e=>{const r=e.target.closest('.rs');if(r){sel.has(r.dataset.id)?sel.delete(r.dataset.id):sel.add(r.dataset.id);R();track('service_toggle',{id:r.dataset.id})}};
const scrollFoto=()=>$('#fu').scrollIntoView({behavior:'smooth',block:'center'});
window.setCat=c=>{if(c==='foto')return scrollFoto();if(G.some(g=>g[0]===c)){cat=c;R()}};
/* kalendārs */
const t0=new Date();t0.setMinutes(t0.getMinutes()-t0.getTimezoneOffset());const minISO=t0.toISOString().slice(0,10);
const hint=m=>$('#slots').innerHTML=`<p class="hint">${m}</p>`;hint('Izvēlies datumu, lai redzētu laikus.');
const wk=d=>[0,6].includes(new Date(d+'T12:00').getDay());
const pick=v=>{date=v;time='';if(!date)return hint('Izvēlies datumu, lai redzētu laikus.');if(wk(date))return hint('Sestdienās un svētdienās pēc vienošanās. Pieraksties, un meistars sazināsies.');
 $('#slots').innerHTML=W.slots.map(t=>`<button type="button" class="slot" data-t="${t}" aria-pressed="false">${t}</button>`).join('')};
const dt=$('#dt'),cal=$('#cal');let vy,vm;
const iso=(y,m,d)=>`${y}-${String(m+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`,cl=()=>CAL[LANG]||CAL.lv;
function draw(){const f=(new Date(vy,vm,1).getDay()+6)%7,n=new Date(vy,vm+1,0).getDate(),c=cl();
 let h=`<div class="ch"><button type="button" data-n="-1" aria-label="${c.prev}">‹</button><b>${c.m[vm]} ${vy}</b><button type="button" data-n="1" aria-label="${c.next}">›</button></div><div class="cgr">`+c.w.map(x=>`<i aria-hidden="true">${x}</i>`).join('')+'<span></span>'.repeat(f);
 for(let d=1;d<=n;d++){const v=iso(vy,vm,d);h+=`<button type="button" class="cd${v===date?' on':''}${v===minISO?' td':''}" data-v="${v}" aria-label="${new Date(v+'T12:00').toLocaleDateString(LOC[LANG],{weekday:'long',day:'numeric',month:'long'})}"${v<minISO?' disabled':''}>${d}</button>`}
 cal.innerHTML=h+'</div>'}
dt.onclick=()=>{if(cal.hidden){const b=date?new Date(date+'T12:00'):new Date();vy=b.getFullYear();vm=b.getMonth();draw();cal.hidden=false;dt.setAttribute('aria-expanded',true)}else{cal.hidden=true;dt.setAttribute('aria-expanded',false)}};
dt.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();dt.click()}if(e.key==='Escape')cal.hidden=true};
cal.onclick=e=>{e.stopPropagation();const n=e.target.closest('[data-n]'),d=e.target.closest('[data-v]');
 if(n){vm+=+n.dataset.n;if(vm<0){vm=11;vy--}if(vm>11){vm=0;vy++}draw()}
 if(d){const v=d.dataset.v;dt.value=v.split('-').reverse().join('.');pick(v);cal.hidden=true;dt.setAttribute('aria-expanded',false);dt.focus()}};
document.addEventListener('click',e=>{if(!e.target.closest('.dp'))cal.hidden=true});
$('#slots').onclick=e=>{const b=e.target.closest('.slot');if(!b)return;$$('.slot').forEach(x=>{x.classList.remove('on');x.setAttribute('aria-pressed',false)});b.classList.add('on');b.setAttribute('aria-pressed',true);time=b.dataset.t};
/* foto tāme */
const fi=$('#fi'),fth=$('#fth'),fe=$('#fe');
const drawF=()=>{fth.innerHTML=files.map((f,i)=>`<span class="th"><img src="${URL.createObjectURL(f)}" alt=""><button type="button" data-i="${i}" aria-label="Noņemt foto">×</button></span>`).join('')};
const addF=list=>{const all=[...list],ok=all.filter(f=>f.type.startsWith('image/')&&f.size<=12e6);fe.textContent=ok.length<all.length?'Daži faili netika pievienoti (tikai bildes līdz 12 MB).':files.length+ok.length>4?'Maksimums ir 4 foto.':'';files=[...files,...ok].slice(0,4);drawF();track('photo_added',{n:files.length})};
fi.onchange=()=>{addF(fi.files);fi.value=''};fth.onclick=e=>{const b=e.target.closest('button');if(b){files.splice(+b.dataset.i,1);drawF();fe.textContent=''}};
const fu=$('#fu');['dragover','dragenter'].forEach(v=>fu.addEventListener(v,e=>{e.preventDefault();fu.classList.add('dz')}));['dragleave','drop'].forEach(v=>fu.addEventListener(v,e=>{e.preventDefault();fu.classList.remove('dz')}));fu.addEventListener('drop',e=>addF(e.dataTransfer.files));
/* iesūtīšana */
const md=$('#md'),openM=()=>{lastF=document.activeElement;md.classList.add('s');$('#mc').focus()},closeM=()=>{md.classList.remove('s');lastF&&lastF.focus()};
$('#fm').onsubmit=e=>{e.preventDefault();const er=$('#err'),n=$('#nm').value.trim(),p=$('#ph').value.trim(),m=$('#em').value.trim();
 if(!sel.size&&!files.length)return er.textContent='Izvēlies vismaz vienu pakalpojumu vai pievieno foto.';
 if(!date)return er.textContent='Izvēlies datumu.';if(!wk(date)&&!time)return er.textContent='Izvēlies laiku.';
 if(!n||!p)return er.textContent='Ievadi vārdu un tālruni.';if(!/^\S+@\S+\.\S+$/.test(m))return er.textContent='Ievadi derīgu e-pastu.';if(!$('#cs').checked)return er.textContent='Apstiprini piekrišanu datu apstrādei.';
 er.textContent='';const a=R(),dts=new Date(date+'T12:00').toLocaleDateString(LOC[LANG],{weekday:'long',day:'numeric',month:'long'}),dlv=new Date(date+'T12:00').toLocaleDateString('lv-LV',{weekday:'long',day:'numeric',month:'long'});
 const msg=`Pieteikums no mājaslapas\nPakalpojumi: ${a.map(s=>s.n).join(', ')||'-'}\nAuto tips: ${SZ[sz]}\nDatums: ${dlv}${time?', '+time:''}\nKopā: ${tot(a)}\nVārds: ${n}\nTālrunis: ${p}\nE-pasts: ${m}\nAuto: ${$('#no').value}${files.length?`\nFoto: ${files.length} (pievienošu sarunā)`:''}`;
 $('#mn').textContent=n.split(' ')[0];
 $('#dd').innerHTML=`<div><span>Pakalpojumi</span><ul>${a.map(s=>`<li>${s.n}</li>`).join('')||'<li>-</li>'}</ul></div><div><span>Auto tips</span><b>${SZ[sz]}</b></div><div><span>Datums</span><b>${dts}${time?', '+time:''}</b></div><div><span>Kopā</span><b>${tot(a)}</b></div>${files.length?`<div><span>Foto</span><b>${files.length}</b></div>`:''}`;
 $('#wa').href='https://wa.me/'+W.whatsapp+'?text='+encodeURIComponent(msg);
 $('#ml').href='mailto:'+W.email+'?subject='+encodeURIComponent('Pieteikums: '+n)+'&body='+encodeURIComponent(msg);
 $('#cp').textContent='Kopēt pieteikumu';$('#cp').onclick=async()=>{try{await navigator.clipboard.writeText(msg)}catch(_){const t=document.createElement('textarea');t.value=msg;document.body.append(t);t.select();document.execCommand('copy');t.remove()}$('#cp').textContent='Nokopēts ✓'};
 const sh=$('#sh'),fn=$('#fn');sh.hidden=true;fn.hidden=true;
 if(files.length){if(navigator.canShare&&navigator.canShare({files})){sh.hidden=false;sh.onclick=async()=>{try{await navigator.share({files,text:msg,title:'Troks Detailing'});track('share_with_photos',{n:files.length})}catch(_){}}}else fn.hidden=false}
 track('booking_submit',{services:a.map(s=>s.id).join(','),photos:files.length});openM()};
$('#mc').onclick=closeM;md.onclick=e=>{if(e.target===md)closeM()};
addEventListener('keydown',e=>{if(!md.classList.contains('s'))return;if(e.key==='Escape')closeM();if(e.key==='Tab'){const f=[...md.querySelectorAll('a[href],button:not([hidden])')].filter(x=>x.offsetParent);if(!f.length)return;const a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}});
R();if(goFoto)setTimeout(scrollFoto,400)}

/* ---------- animācijas ---------- */
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
 $$('.card,.why div,.strip div,.gal figure,.cta,.ct>div,.faq>div,.steps>div,.qb,section h2,section>.w>.tag').forEach(el=>{if(el.closest('.hero'))return;el.classList.add('rvl');el.style.setProperty('--d',Array.from(el.parentNode.children).indexOf(el)%6*90+'ms');io.observe(el)});
 $$('.nums b').forEach(b=>{const n=+b.textContent;if(!n)return;const o=new IntersectionObserver(es=>{if(es[0].isIntersecting){o.disconnect();const s=performance.now(),f=t=>{const p=Math.min((t-s)/1500,1);b.textContent=Math.round(n*(1-Math.pow(1-p,3)));p<1&&requestAnimationFrame(f)};requestAnimationFrame(f)}});o.observe(b)});
 if(matchMedia('(pointer:fine)').matches)document.addEventListener('pointermove',e=>{const c=e.target.closest&&e.target.closest('.card,.gal figure,.why div');$$('.tilt').forEach(x=>{if(x!==c){x.style.transform='';x.classList.remove('tilt')}});
  if(c){const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.classList.add('tilt');c.style.transform=`perspective(800px) rotateX(${-y*7}deg) rotateY(${x*9}deg) translateY(-4px)`}});
 addEventListener('scroll',()=>$$('.hero .ph div').forEach((d,i)=>d.style.translate=`0 ${scrollY*(i?-.05:.04)}px`),{passive:true});
 const tt=$('#tot');if(tt)new MutationObserver(()=>{tt.classList.remove('bump');void tt.offsetWidth;tt.classList.add('bump')}).observe(tt,{childList:true})}

/* ---------- pirms / pēc ---------- */
$$('[data-ba]').forEach(el=>{const s=IMG[+el.dataset.ba].s;
 el.innerHTML=`<img src="${s}" alt="Pēc" style="left:-100%"><div class="bb"><img src="${s}" alt="Pirms" style="left:0"></div><span class="bl l">Pirms</span><span class="bl r">Pēc</span><div class="bh"></div><input type="range" min="0" max="100" value="50" aria-label="Salīdzināt pirms un pēc">`;
 const r=el.querySelector('input'),set=v=>el.style.setProperty('--p',v+'%');let demo=1;r.oninput=()=>{demo=0;set(r.value)};
 if(!matchMedia('(prefers-reduced-motion:reduce)').matches){const o=new IntersectionObserver(es=>{if(es[0].isIntersecting){o.disconnect();const t0=performance.now(),f=t=>{if(!demo)return;const p=(t-t0)/3200;if(p>=1)return set(50);const v=50+Math.sin(p*Math.PI*2)*32*(1-p*.3);r.value=v;set(v);requestAnimationFrame(f)};setTimeout(()=>requestAnimationFrame(f),500)}},{threshold:.5});o.observe(el)}});

/* ---------- atsauksmes, karte, sociālie ---------- */
const GM='https://www.google.com/maps/place/?q=place_id:'+W.placeId,GD='https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent(W.addressShort);
const rt=$('#rt');
if(rt){rt.setAttribute('tabindex','0');rt.setAttribute('role','region');rt.setAttribute('aria-label','Atsauksmes');
 rt.innerHTML=W.reviews.map(r=>`<article class="rc"><div class="rtop"><span class="av" aria-hidden="true">${r[0][0]}</span><div><b>${r[0]}</b><div class="stars" aria-label="5/5">★★★★★</div></div><span class="gg" aria-hidden="true">G</span></div><p>${r[1]}</p></article>`).join('');
 const step=()=>rt.firstElementChild.offsetWidth+16;let hov=0;
 $('#rp').onclick=()=>rt.scrollBy({left:-step(),behavior:'smooth'});$('#rn2').onclick=()=>rt.scrollBy({left:step(),behavior:'smooth'});
 rt.onkeydown=e=>{if(e.key==='ArrowRight')rt.scrollBy({left:step(),behavior:'smooth'});if(e.key==='ArrowLeft')rt.scrollBy({left:-step(),behavior:'smooth'})};
 rt.onpointerenter=()=>hov=1;rt.onpointerleave=()=>hov=0;rt.addEventListener('focusin',()=>hov=1);rt.addEventListener('focusout',()=>hov=0);rt.addEventListener('touchstart',()=>hov=1,{passive:true});rt.addEventListener('touchend',()=>setTimeout(()=>hov=0,6000));
 if(!matchMedia('(prefers-reduced-motion:reduce)').matches)setInterval(()=>{if(hov||document.hidden||!rt.offsetParent)return;rt.scrollLeft+rt.clientWidth>=rt.scrollWidth-8?rt.scrollTo({left:0,behavior:'smooth'}):rt.scrollBy({left:step(),behavior:'smooth'})},5500)}
$$('[data-map]').forEach(el=>{
 el.innerHTML=`<div class="mp"><div class="mpv"><svg viewBox="0 0 600 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="600" height="420" fill="#0b0d11"/><g stroke="#1b1f27" stroke-width="12" fill="none" stroke-linecap="round"><path d="M-10 90L620 130"/><path d="M-10 250L620 210"/><path d="M120 -10L170 430"/><path d="M420 -10L380 430"/><path d="M-10 340L620 380"/></g><g stroke="#14171d" stroke-width="5" fill="none"><path d="M270 -10L290 430"/><path d="M-10 170L620 170"/><path d="M520 -10L560 430"/><path d="M-10 30L620 40"/></g><path d="M-10 214C150 205 260 200 300 205S480 215 620 205" stroke="#c9a45c" stroke-opacity=".55" stroke-width="5" fill="none" stroke-dasharray="2 10" stroke-linecap="round"/><circle class="pulse" cx="300" cy="205" r="12" fill="#c9a45c"/><circle cx="300" cy="205" r="12" fill="#c9a45c" stroke="#0b0d11" stroke-width="4"/><circle cx="300" cy="205" r="4" fill="#0b0d11"/></svg><span class="mpl">Troks Detailing</span></div>
 <div class="mpi"><h3>Troks Detailing</h3><p><span>${W.address}</span><br><span style="color:var(--mut)">Zolitūde, netālu no lidostas</span></p><p style="color:var(--mut);font-size:14px"><span>${W.hours}</span><br><span>${W.hoursWeekend}</span></p><div class="mpb"><a class="btn" href="${GM}" target="_blank" rel="noopener">Atvērt Google Maps</a><a class="btn o" href="${GD}" target="_blank" rel="noopener">Maršruts</a></div><button type="button" class="ml">Rādīt interaktīvo karti šeit →</button></div></div>`;
 el.querySelector('.ml').onclick=e=>{el.querySelector('.mpv').innerHTML='<iframe title="Troks Detailing karte" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q='+encodeURIComponent(W.addressShort)+'&z=15&output=embed"></iframe>';e.target.remove()}});
$$('[data-socg]').forEach(el=>el.innerHTML=SO.map(s=>`<a class="sc ${s[2]}" href="${s[1]}" target="_blank" rel="noopener"><span class="si" aria-hidden="true">${SV[s[2]]}</span><span><b>${s[0]}</b><small>${s[3]}</small></span><i aria-hidden="true">→</i></a>`).join(''));
if(LANG!=='lv'){document.documentElement.lang=LANG;walk(document.body);document.title=(DICT[T0]&&DICT[T0][LANG])||T0}
