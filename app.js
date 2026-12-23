const BUD={lt2:['Di bawah Rp 2 jt',0,2000,'di bawah Rp 2 juta'],'2-5':['Rp 2 sampai 5 jt',2000,5000,'Rp 2 sampai 5 juta'],'5-10':['Rp 5 sampai 10 jt',5000,10000,'Rp 5 sampai 10 juta'],gt10:['Di atas Rp 10 jt',10000,1e9,'di atas Rp 10 juta']};
const SUBS=['Senar Gitar dan Bass','Pemetik Gitar','Penyetem Nada','Kabel Instrumen','Tas Gitar dan Bass'];
const SHORT={[SUBS[0]]:'Senar',[SUBS[1]]:'Pemetik',[SUBS[2]]:'Penyetem',[SUBS[3]]:'Kabel',[SUBS[4]]:'Tas'};
const D=[
{n:'Akustik',t:'a',b:{'Yamaha':[['F310',1670],['F370',2110],['FG800',3610]],'Cort':[['AD810 OP',1450],['AD810 BKS',1450],['Earth60',2250]],'Fender':[['CD-60S Natural',4140],['CD-60S Black',4140],['CD-60S All-Mahogany',4715]]}},
{n:'Akustik Elektrik',t:'a',b:{'Yamaha':[['APX600 NT',3579],['APX600 BL',3579],['FGX800C',4935]],'Cort':[['AD810E OP',2190],['AD810E BKS',2190],['Earth60CE',3150]],'Fender':[['CD-60SCE Natural',6200],['CD-60SCE Black',6200],['CD-60SCE All-Mahogany',6905]]}},
{n:'Klasik',t:'c',b:{'Yamaha':[['C40II',1750],['C40BLII',1990],['C70',1660]],'Córdoba':[['C5',5850],['C5-CE',8600],['C5-CE SP',8800]]}},
{n:'Elektrik',t:'e',b:{'Yamaha':[['PAC012',2415],['PAC112V',4400],['PAC112VM',4400]],'Cort':[['G110',2549],['G250SE',4345],['G250 Spectrum',4730]],'Fender':[['Player Stratocaster',16885],['Player II Stratocaster',21100],['Player II Telecaster',21100]]}},
{n:'Bass',t:'b',b:{'Yamaha':[['TRBX174',4110],['TRBX174EW',4700],['TRBX304',7430]],'Cort':[['Action PJ OPB',2346],['Action PJ OPW',2346],['Action Bass Plus',3245]],'Squier':[['Affinity Jazz Bass Black',5750],['Affinity Jazz Bass 3-Color Sunburst',5750],['Affinity Jazz Bass V',8400]]}}
,{n:'Aksesoris',t:'x',b:{"D'Addario":[['EJ16',198,SUBS[0],'Akustik · Phosphor Bronze Light'],['Pro-Arte EJ45',249,SUBS[0],'Klasik · Normal Tension'],['EXL170',484,SUBS[0],'Bass · Nickel Wound Regular Light'],['EXL170-5',588,SUBS[0],'Bass 5 senar · Nickel Wound Regular Light'],['Eclipse PW-CT-17',300,SUBS[2],'Clip-on kromatik'],['PW-CGT-10',264,SUBS[3],'Classic Series · 10 ft']],'Elixir':[['Nanoweb 16052',400,SUBS[0],'Akustik · Phosphor Bronze Light']],'Ernie Ball':[['Super Slinky 2223',120,SUBS[0],'Elektrik · Nickel Wound'],['P06046',475,SUBS[3],'Braided · 10 ft · jack lurus ke siku']],'Jim Dunlop':[['Tortex 0.73mm',114,SUBS[1],'Tortex Standard'],['Tortex 0.88mm',114,SUBS[1],'Tortex Standard'],['Tortex 1.0mm',114,SUBS[1],'Tortex Standard'],['Jazz III',114,SUBS[1],'Nylon']],'Fender':[['351 Classic',120,SUBS[1],'Celluloid Medium'],['Flash 2.0',450,SUBS[2],'Clip-on isi ulang'],['Original Series',405,SUBS[3],'Kabel · 10 ft'],['FA610',1100,SUBS[4],'Gig bag gitar akustik Dreadnought'],['FE610',1100,SUBS[4],'Gig bag gitar elektrik'],['FB610',1210,SUBS[4],'Gig bag bass']],'Joyo':[['JT-01',75,SUBS[2],'Clip-on kromatik']],'Korg':[['Pitchclip 2 PC-2',350,SUBS[2],'Clip-on']],'Aroma':[['AT-101',65,SUBS[2],'Clip-on kromatik mini']],'Canare':[['GS-6',309,SUBS[3],'Kabel · 3 meter']],'Vox':[['VGS30',280,SUBS[3],'Rock Standard · 3 meter']],'Yamaha':[['AG-SC',350,SUBS[4],'Soft case gitar akustik'],['CG-SC',350,SUBS[4],'Soft case gitar klasik']]}}
];
const cols=['#7a3b22','#a0522d','#5a2b2b','#8a6a3a','#3d2b1f','#9c3d34','#b8863b','#4b3326','#6b4a2e'];
const fmt=k=>'Rp '+(k*1000).toLocaleString('id-ID');
function gtr(t,c,s=1){
 const body={a:'M50 96c-16 0-26 10-26 24 0 8 4 12 4 18 0 8-8 12-8 26 0 16 14 28 30 28s30-12 30-28c0-14-8-18-8-26 0-6 4-10 4-18 0-14-10-24-26-24z',
 c:'M50 100c-14 0-24 8-24 22 0 8 4 12 4 18 0 8-8 12-8 24 0 16 12 26 28 26s28-10 28-26c0-12-8-16-8-24 0-6 4-10 4-18 0-14-10-22-24-22z',
 e:'M50 104c-10-6-26-4-30 8-2 8 6 12 4 20-2 10-14 14-10 30 4 14 20 18 36 18 18 0 32-4 36-18 4-16-8-20-10-30-2-8 6-12 4-20-4-12-20-14-30-8z',
 b:'M50 104c-10-6-24-4-28 8-2 8 6 12 4 20-2 10-12 14-8 30 4 14 18 18 32 18s28-4 32-18c4-16-6-20-8-30-2-8 6-12 4-20-4-12-18-14-28-8z',
 u:'M50 120c-14 0-22 8-22 20 0 8 6 10 6 16 0 10-8 14-8 22 0 12 12 20 24 20s24-8 24-20c0-8-8-12-8-22 0-6 6-8 6-16 0-12-8-20-22-20z',
 s:'M50 98c-14-4-28 2-30 14-2 8 6 12 4 20-2 10-12 14-8 30 4 16 20 20 34 20s30-4 34-20c4-16-6-20-8-30-2-8 6-12 4-20-2-12-16-18-30-14z'}[t];
 const top=t==='u'?120:100, nw=t==='u'?3:4;
 let d=`<svg viewBox="0 0 100 ${t==='u'?200:210}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">`;
 d+=`<rect x="${50-nw}" y="${t==='u'?30:18}" width="${nw*2}" height="${top-(t==='u'?30:18)+8}" fill="#3a2a1c"/>`;
 d+=`<rect x="${50-nw-3}" y="${t==='u'?8:2}" width="${nw*2+6}" height="${t==='u'?26:28}" rx="3" fill="#241810"/>`;
 d+=`<path d="${body}" fill="${c}"/><path d="${body}" fill="none" stroke="#e2c88a" stroke-opacity=".45" stroke-width="1.2"/>`;
 if(t==='a'||t==='c'||t==='u') d+=`<circle cx="50" cy="${t==='u'?150:140}" r="${t==='u'?6:8}" fill="#0f0a07"/>`;
 else{d+=`<rect x="40" y="${t==='b'?146:140}" width="20" height="5" rx="2" fill="#0f0a07"/><rect x="40" y="${t==='b'?160:156}" width="20" height="5" rx="2" fill="#0f0a07"/>`;
  if(t==='s')d+=`<path d="M36 148q-4 3 0 6M64 148q4 3 0 6" stroke="#0f0a07" fill="none" stroke-width="2"/>`;}
 d+=`<rect x="38" y="${t==='u'?188:196}" width="24" height="3" rx="1.5" fill="#e2c88a"/>`;
 for(let i=0;i<(t==='u'?4:t==='b'?4:6);i++){const n=t==='u'?4:t==='b'?4:6,x=50-nw+1+i*(nw*2-2)/(n-1);d+=`<line x1="${x}" y1="18" x2="${x}" y2="${t==='u'?192:200}" stroke="#d8c9a6" stroke-opacity=".6" stroke-width=".5"/>`;}
 return d+'</svg>';}

const slug=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const rp=n=>'Rp '+n.toLocaleString('id-ID');
const HEART='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-8-4.9-8-11A4.5 4.5 0 0 1 12 6.7a4.5 4.5 0 0 1 8 2.8c0 6.100-8 11-8 11z"/></svg>';
function acc(s,c){const k='#e2c88a',d='#0f0a07';let g='';
 if(s===SUBS[0])g=`<rect x="26" y="14" width="68" height="92" rx="9" fill="${c}" stroke="${k}" stroke-opacity=".5" stroke-width="1.5"/><rect x="36" y="26" width="48" height="16" rx="3" fill="none" stroke="${k}" stroke-opacity=".7"/><circle cx="60" cy="72" r="22" fill="none" stroke="${k}" stroke-width="2"/><circle cx="60" cy="72" r="16" fill="none" stroke="${k}" stroke-width="2"/><circle cx="60" cy="72" r="10" fill="none" stroke="${k}" stroke-width="2"/><circle cx="60" cy="72" r="3.5" fill="${k}"/>`;
 else if(s===SUBS[1])g=`<path d="M60 12c26 0 42 11 42 30 0 30-27 66-42 66S18 72 18 42c0-19 16-30 42-30z" fill="${c}" stroke="${k}" stroke-opacity=".6" stroke-width="2"/><path d="M38 34c6-8 16-11 26-10" fill="none" stroke="${k}" stroke-opacity=".5" stroke-width="3" stroke-linecap="round"/>`;
 else if(s===SUBS[2])g=`<rect x="50" y="10" width="20" height="30" rx="5" fill="${d}" stroke="${k}" stroke-opacity=".6"/><rect x="18" y="36" width="84" height="56" rx="12" fill="${c}" stroke="${k}" stroke-opacity=".6" stroke-width="2"/><rect x="28" y="46" width="64" height="30" rx="6" fill="${d}"/><path d="M60 72V52" stroke="${k}" stroke-width="2.5" stroke-linecap="round"/><path d="M36 66h12M72 66h12" stroke="${k}" stroke-opacity=".5" stroke-width="2" stroke-linecap="round"/><rect x="44" y="82" width="32" height="5" rx="2.5" fill="${k}" fill-opacity=".6"/>`;
 else if(s===SUBS[3])g=`<circle cx="56" cy="56" r="38" fill="none" stroke="${c}" stroke-width="9"/><circle cx="56" cy="56" r="26" fill="none" stroke="${c}" stroke-width="9"/><circle cx="56" cy="56" r="14" fill="none" stroke="${c}" stroke-width="9"/><path d="M88 84l14 16" stroke="${c}" stroke-width="9" stroke-linecap="round"/><rect x="96" y="98" width="14" height="20" rx="3" transform="rotate(-42 103 108)" fill="${k}"/>`;
 else g=`<path d="M46 22v-6a14 14 0 0 1 28 0v6" fill="none" stroke="${k}" stroke-opacity=".7" stroke-width="4"/><rect x="28" y="22" width="64" height="88" rx="16" fill="${c}" stroke="${k}" stroke-opacity=".6" stroke-width="2"/><path d="M60 22v88" stroke="${d}" stroke-opacity=".5" stroke-width="2" stroke-dasharray="4 4"/><rect x="40" y="70" width="40" height="26" rx="7" fill="none" stroke="${k}" stroke-opacity=".6" stroke-width="2"/>`;
 return `<svg class="acc" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${g}</svg>`}
const art=(t,c,s)=>t==='x'?acc(s,c):gtr(t,c);
const prods=()=>D.flatMap((c,ci)=>Object.entries(c.b).flatMap(([b,ps])=>ps.map(([n,p,s,k])=>({c:c.n,t:c.t,b,n,p,s,k,ci,si:SUBS.indexOf(s),id:slug(c.n+' '+b+' '+n),col:cols[(n.length+b.length)%cols.length]})))).sort((a,b)=>a.ci-b.ci||a.si-b.si);
const CARD_FIT={'akustik-yamaha-f310':[1.01,0.1,0.2],'akustik-yamaha-f370':[1.01,0.1,0.1],'akustik-yamaha-fg800':[1.04,0.2,-0.3],'akustik-cort-ad810-op':[1.01,0.1,0.1],'akustik-cort-ad810-bks':[1.01,0.1,0.1],'akustik-cort-earth60':[1.02,0.1,0.1],'akustik-fender-cd-60s-natural':[1.01,0,0],'akustik-fender-cd-60s-black':[1.01,0.1,0],'akustik-fender-cd-60s-all-mahogany':[1.01,0.1,0],'akustik-elektrik-yamaha-apx600-nt':[1.01,0.1,0.1],'akustik-elektrik-yamaha-apx600-bl':[1.02,-0.1,-0.1],'akustik-elektrik-yamaha-fgx800c':[1.01,0.2,0,3],'akustik-elektrik-cort-ad810e-op':[1.01,0.1,0.1],'akustik-elektrik-cort-ad810e-bks':[1.01,0,0],'akustik-elektrik-cort-earth60ce':[1.02,0.1,0],'akustik-elektrik-fender-cd-60sce-natural':[1.01,0,0],'akustik-elektrik-fender-cd-60sce-black':[1.01,0,0],'akustik-elektrik-fender-cd-60sce-all-mahogany':[1.01,0.1,0],'klasik-yamaha-c40ii':[1.02,0,0.1],'klasik-yamaha-c40blii':[1.02,0.1,-0.2],'klasik-yamaha-c70':[1.02,0.1,0.2],'klasik-cordoba-c5':[1.01,0,0.1],'klasik-cordoba-c5-ce':[1.02,0,-0.1],'klasik-cordoba-c5-ce-sp':[1.01,0.1,0.1],'elektrik-yamaha-pac012':[1.01,-0.1,0.1],'elektrik-yamaha-pac112v':[1.01,-0.1,0.1],'elektrik-yamaha-pac112vm':[1.01,0.1,0.1],'elektrik-cort-g110':[1.01,0,0.1],'elektrik-cort-g250se':[1.01,0.1,0],'elektrik-cort-g250-spectrum':[1.02,0.1,-0.1],'elektrik-fender-player-stratocaster':[1.01,0.1,0.1],'elektrik-fender-player-ii-stratocaster':[1.01,0,0.1],'elektrik-fender-player-ii-telecaster':[1.01,0.1,0.1],'bass-yamaha-trbx174':[1.01,0.1,0.1],'bass-yamaha-trbx174ew':[1.01,0.2,0.1],'bass-yamaha-trbx304':[1.02,0.2,-0.1],'bass-cort-action-pj-opb':[1.01,0,0],'bass-cort-action-pj-opw':[1.01,0.1,0.1],'bass-cort-action-bass-plus':[1.02,0,0.1],'bass-squier-affinity-jazz-bass-black':[1.01,0.1,0],'bass-squier-affinity-jazz-bass-3-color-sunburst':[1.01,0.1,0],'bass-squier-affinity-jazz-bass-v':[1.02,0.2,0.1],'aksesoris-d-addario-ej16':[0.94,0.1,0.1],'aksesoris-d-addario-pro-arte-ej45':[0.94,0.1,0.1],'aksesoris-d-addario-exl170':[0.94,0.1,0.1],'aksesoris-d-addario-exl170-5':[0.95,-1.1,0.3],'aksesoris-elixir-nanoweb-16052':[0.94,0,0],'aksesoris-ernie-ball-super-slinky-2223':[0.96,0.2,0.4],'aksesoris-jim-dunlop-tortex-0-73mm':[0.94,0.2,0.1],'aksesoris-jim-dunlop-tortex-0-88mm':[0.94,0.1,0.2],'aksesoris-jim-dunlop-tortex-1-0mm':[0.94,0.1,0.1],'aksesoris-jim-dunlop-jazz-iii':[0.95,0.1,0.1],'aksesoris-fender-351-classic':[0.95,0,0],'aksesoris-d-addario-eclipse-pw-ct-17':[0.94,0.3,0.2],'aksesoris-fender-flash-2-0':[0.94,0.1,0],'aksesoris-joyo-jt-01':[0.95,-0.3,0.1],'aksesoris-korg-pitchclip-2-pc-2':[0.94,0,0],'aksesoris-aroma-at-101':[0.94,0.1,0.1],'aksesoris-d-addario-pw-cgt-10':[0.94,0.1,0.2],'aksesoris-ernie-ball-p06046':[0.96,-0.4,0],'aksesoris-fender-original-series':[0.94,0,0],'aksesoris-fender-fa610':[1,0.1,0.1],'aksesoris-fender-fe610':[1,0.2,0],'aksesoris-fender-fb610':[1,0.1,0.1,3],'aksesoris-canare-gs-6':[0.95,0.2,0.2],'aksesoris-vox-vgs30':[0.94,0,0.1],'aksesoris-yamaha-ag-sc':[1,0,0.1],'aksesoris-yamaha-cg-sc':[1,0,0.1]};
const thImg=x=>{const ph=typeof SHOP!=='undefined'&&SHOP.foto&&SHOP.foto[x.id];if(!ph||!ph.length)return `${thImg(x)}`;const p=ph[(CARD_FIT[x.id]||[])[3]||0]||ph[0];return `<div class="th ph"><img src="${esc(p[0].replace('foto/','foto/t/'))}" alt="${esc(p[1])}" width="120" height="120" loading="lazy" decoding="async"></div>`};
const cardImg=x=>{const ph=typeof SHOP!=='undefined'&&SHOP.foto&&SHOP.foto[x.id];if(!ph||!ph.length)return art(x.t,x.col,x.s);const f=CARD_FIT[x.id]||[.88,0,0],p=ph[f[3]||0]||ph[0];return `<img src="${esc(p[0].replace('foto/','foto/t/'))}" alt="${esc(p[1])}" width="600" height="600" style="--s:${f[0]};--tx:${f[1]}%;--ty:${f[2]}%" loading="lazy" decoding="async">`};
const card=x=>`<article class="card" data-id="${x.id}" data-c="${slug(x.c)}" data-b="${x.b}" data-p="${x.p}"${x.s?` data-s="${x.s}"`:''}><div class="pic"><button type="button" class="fav" aria-pressed="false" aria-label="Simpan ${x.b} ${x.n} ke favorit" data-id="${x.id}">${HEART}</button>${cardImg(x)}<span class="peek" aria-hidden="true">Lihat detail</span></div><div class="info"><span class="brand">${x.b} · ${x.s?SHORT[x.s]:x.c}</span><h3><a class="open" href="koleksi.html?produk=${x.id}" data-id="${x.id}">${x.n}</a></h3>${x.k?`<p class="k">${x.k}</p>`:''}<div class="row"><span class="price">${fmt(x.p)}</span><button type="button" class="add" data-id="${x.id}">Tambah</button></div></div></article>`;

const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const store={get(k,d){try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const PM=Object.fromEntries(prods().map(x=>[x.id,x]));
let CART=store.get('sn_cart',[]).filter(i=>PM[i.id]),WISH=store.get('sn_wish',[]).filter(id=>PM[id]);
const nm=x=>x.b+' '+x.n,sub=()=>CART.reduce((s,i)=>s+PM[i.id].p*1000*i.q,0);
let curP=null,pushed=false,pdQty=1,curPh=[],gi=0;const T0=document.title,PL=Object.values(PM);
const P={cart:$('#cartp'),wish:$('#wishp'),co:$('#co'),pd:$('#pd'),lg:$('#lg')};
function show(k){if(k!=='pd'&&curP){pdReset();if(pushed){pushed=false;history.back()}else history.replaceState(null,'',location.pathname+location.hash)}for(const [n,e] of Object.entries(P)){const on=n===k;e.classList.toggle('on',on);e.setAttribute('aria-hidden',String(!on))}$('#scrim').classList.toggle('on',!!k);$('#scrim').classList.toggle('clear',k==='lg');document.body.classList.toggle('lock',!!k&&k!=='lg');const ba=$('#bacc');if(ba&&AUTH)ba.setAttribute('aria-expanded',String(k==='lg'));if(k==='lg')placeMenu();if(k){const f=P[k].querySelector(k==='lg'?'#lgout':'[data-focus]');f&&f.focus({preventScroll:true})}}
/* menu akun: menempel tepat di bawah ikon orang */
function placeMenu(){const a=$('#bacc'),m=P.lg;if(!a||!m)return;const r=a.getBoundingClientRect();m.style.top=r.bottom+8+'px';m.style.right=Math.max(10,document.documentElement.clientWidth-r.right)+'px'}
addEventListener('resize',()=>{if(P.lg&&P.lg.classList.contains('on'))placeMenu()});
let tmr;function toast(msg,label,fn){const t=$('#toast');t.textContent=msg+' ';if(label){const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=()=>{fn();t.classList.remove('on')};t.appendChild(b)}t.classList.add('on');clearTimeout(tmr);tmr=setTimeout(()=>t.classList.remove('on'),3400)}
const empty=(a,b)=>`<div class="empty"><b>${a}</b><p>${b}</p><a class="btn" href="koleksi.html">Lihat koleksi</a></div>`;
function drawCart(){const n=CART.reduce((s,i)=>s+i.q,0),c=$('#ccount');c.textContent=n;c.hidden=!n;
 $('#cbody').innerHTML=CART.length?CART.map(i=>{const x=PM[i.id];return `<div class="ci">${thImg(x)}<div class="nm"><strong><a class="open" href="koleksi.html?produk=${x.id}" data-id="${x.id}">${esc(nm(x))}</a></strong><span>${fmt(x.p)}</span><div class="q"><button type="button" data-q="-1" data-id="${x.id}" aria-label="Kurangi">−</button><b>${i.q}</b><button type="button" data-q="1" data-id="${x.id}" aria-label="Tambah">+</button></div></div><div class="end"><b>${rp(x.p*1000*i.q)}</b><button type="button" class="lnk" data-rm="${x.id}">Hapus</button></div></div>`}).join(''):empty('Keranjang masih kosong','Pilih gitar yang Anda suka, lalu tekan Tambah.');
 $('#ctot').textContent=rp(sub());$('#cgo').disabled=!CART.length}
function drawWish(){const c=$('#wcount');c.textContent=WISH.length;c.hidden=!WISH.length;
 $('#wbody').innerHTML=WISH.length?WISH.map(id=>{const x=PM[id];return `<div class="ci">${thImg(x)}<div class="nm"><strong><a class="open" href="koleksi.html?produk=${x.id}" data-id="${x.id}">${esc(nm(x))}</a></strong><span>${fmt(x.p)}</span><button type="button" class="btn sm" data-addid="${x.id}">Tambah ke keranjang</button></div><div class="end"><button type="button" class="lnk" data-unfav="${x.id}">Hapus</button></div></div>`}).join(''):empty('Belum ada favorit','Tekan ikon hati pada produk untuk menyimpannya di sini.')}
const syncFav=()=>$$('.fav').forEach(b=>{const on=WISH.includes(b.dataset.id);b.setAttribute('aria-pressed',on);b.setAttribute('aria-label',(on?'Hapus ':'Simpan ')+nm(PM[b.dataset.id])+(on?' dari favorit':' ke favorit'))});
const saveC=()=>{store.set('sn_cart',CART);drawCart()},saveW=()=>{store.set('sn_wish',WISH);drawWish();syncFav()};
const bump=el=>{el.classList.remove('bump');void el.offsetWidth;el.classList.add('bump')};
function addItem(id,btn,n=1,quiet){const x=CART.find(i=>i.id===id);x?x.q=Math.min(9,x.q+n):CART.push({id,q:Math.min(9,n)});saveC();bump($('#bcart'));fly(btn);if(!quiet)toast(nm(PM[id])+' masuk keranjang.','Lihat keranjang',()=>show('cart'))}
function toggleFav(id){const i=WISH.indexOf(id);i<0?WISH.push(id):WISH.splice(i,1);saveW();bump($('#bwish'));if(i<0)toast('Disimpan ke favorit.','Lihat favorit',()=>show('wish'))}
async function send(subject,fields){if(!SHOP.endpoint)return false;const body=Object.assign({subject},fields);if(SHOP.key)body.access_key=SHOP.key;const r=await fetch(SHOP.endpoint,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(body)});if(!r.ok)throw new Error('gagal');return true}

/* ---------- Checkout ---------- */
const SH=id=>SHOP.ship.find(s=>s.id===id)||SHOP.ship[0];
let D1={},code=0;
function openCO(){if(!CART.length)return;if(!AUTH)return goLogin(true);D1={ship:SHOP.ship[0].id,pay:'transfer'};code=101+Math.floor(Math.random()*899);coStep(1);show('co')}
function stepper(n){$('#csteps').innerHTML=['Data','Pembayaran','Selesai'].map((s,i)=>`<li class="${i+1<n?'done':i+1===n?'now':''}"><span>${i+1<n?'✓':i+1}</span>${s}</li>`).join('')}
function total(n){return sub()+SH(D1.ship).fee+(n===2&&D1.pay==='transfer'?code:0)}
function sumHTML(n){const s=SH(D1.ship);return `<p class="fh">Ringkasan pesanan</p>${CART.map(i=>{const x=PM[i.id];return `<div class="sl"><span>${esc(nm(x))} <small>× ${i.q}</small></span><b>${rp(x.p*1000*i.q)}</b></div>`}).join('')}<div class="sl"><span>Subtotal</span><b>${rp(sub())}</b></div><div class="sl"><span>Pengiriman (${s.n})</span><b>${s.fee?rp(s.fee):'Gratis'}</b></div>${n===2&&D1.pay==='transfer'?`<div class="sl"><span>Kode unik</span><b>${rp(code)}</b></div>`:''}<div class="sl tt"><span>Total</span><b>${rp(total(n))}</b></div>`}
const val=(k)=>esc(D1[k]||'');
function coStep(n,o){stepper(n);const b=$('#cobody');b.scrollTop=0;
 if(n===1){b.innerHTML=`<form id="f1"><div class="cogrid"><div class="fields"><h2>Data pengiriman</h2><div class="g2"><label>Nama lengkap<input name="n" required autocomplete="off" value="${val('n')}"></label><label>Nomor HP<input name="w" type="tel" required inputmode="tel" autocomplete="off" value="${val('w')}"></label></div><label>Email<input name="e" type="email" required autocomplete="off" value="${val('e')}"></label><label>Alamat lengkap<textarea name="a" rows="2" required autocomplete="off">${val('a')}</textarea></label><label>Kota dan kode pos<input name="k" required autocomplete="off" value="${val('k')}"></label><fieldset><legend>Pengiriman</legend><div class="opts">${SHOP.ship.map(s=>`<label class="opt"><input type="radio" name="ship" value="${s.id}"${s.id===D1.ship?' checked':''}><span>${s.n}<small>${s.d} · ${s.fee?rp(s.fee):'Gratis'}</small></span></label>`).join('')}</div></fieldset><button class="btn" type="submit">Lanjut ke pembayaran</button></div><aside class="sum" id="sumw">${sumHTML(1)}</aside></div></form>`;
  const f=$('#f1');f.onchange=e=>{if(e.target.name==='ship'){D1.ship=e.target.value;$('#sumw').innerHTML=sumHTML(1)}};
  f.onsubmit=e=>{e.preventDefault();const d=new FormData(f);['n','w','e','a','k'].forEach(k=>D1[k]=d.get(k).trim());D1.ship=d.get('ship');coStep(2)};$('#f1 input').focus()}
 if(n===2){const amb=D1.ship==='amb';b.innerHTML=`<form id="f2"><div class="cogrid"><div class="fields"><h2>Pembayaran</h2><div class="opts one"><label class="opt"><input type="radio" name="pay" value="transfer"${D1.pay==='transfer'?' checked':''}><span>Transfer bank<small>${SHOP.bank.map(x=>x.n).join(' atau ')}. Rekening tampil setelah pesanan dibuat.</small></span></label><label class="opt"><input type="radio" name="pay" value="cod"${D1.pay==='cod'?' checked':''}><span>${amb?'Bayar di toko':'Bayar di tempat (COD)'}<small>${amb?'Bayar saat mengambil gitar':'Bayar tunai saat gitar tiba. Khusus area Malang.'}</small></span></label></div><label>Catatan untuk toko (opsional)<input name="cat" value="${val('cat')}" placeholder="Contoh: tolong ganti senar baru"></label><p class="err" id="err" role="alert" hidden></p><div class="acts"><button class="btn ghost" type="button" id="back">Kembali</button><button class="btn" type="submit" id="mk">Buat pesanan</button></div></div><aside class="sum" id="sumw">${sumHTML(2)}</aside></div></form>`;
  const f=$('#f2');f.onchange=e=>{if(e.target.name==='pay'){D1.pay=e.target.value;$('#sumw').innerHTML=sumHTML(2)}};$('#back').onclick=()=>{D1.cat=f.elements.cat.value;coStep(1)};
  f.onsubmit=async e=>{e.preventDefault();if(!AUTH)return goLogin(true);D1.cat=f.elements.cat.value.trim();const s=SH(D1.ship),tr=D1.pay==='transfer',d=new Date(),p=x=>String(x).padStart(2,'0');
   const o={akun:AUTH.email,id:'SN'+String(d.getFullYear()).slice(2)+p(d.getMonth()+1)+p(d.getDate())+'-'+Math.random().toString(36).slice(2,6).toUpperCase(),t:Date.now(),items:CART.map(i=>({id:i.id,n:nm(PM[i.id]),q:i.q,p:PM[i.id].p*1000})),sub:sub(),ship:s,code:tr?code:0,total:total(2),pay:D1.pay,c:Object.assign({},D1),demo:!SHOP.endpoint};
   const mk=$('#mk'),er=$('#err');mk.disabled=true;mk.textContent='Memproses...';er.hidden=true;
   try{await send('Pesanan baru '+o.id,{event:'order',order_id:o.id,akun:AUTH.email,nama:o.c.n,email:o.c.e,telepon:o.c.w,alamat:o.c.a+', '+o.c.k,pengiriman:s.n+' ('+rp(s.fee)+')',pembayaran:tr?'Transfer bank':'COD',total:rp(o.total),pesanan:o.items.map((i,k)=>(k+1)+'. '+i.n+' x'+i.q+' = '+rp(i.p*i.q)).join('\n'),catatan:o.c.cat||'-'});
    {let n=0;store.set('sn_orders',[o,...store.get('sn_orders',[])].filter(x=>owner(x)!==owner(o)||++n<=20))}CART=[];saveC();drawHistory();coStep(3,o)}
   catch(x){er.textContent='Pesanan belum terkirim. Periksa koneksi internet Anda lalu coba lagi.';er.hidden=false;mk.disabled=false;mk.textContent='Buat pesanan'}}}
 if(n===3){const tr=o.pay==='transfer',amb=o.ship.id==='amb';
  b.innerHTML=`<div class="done"><div class="tick"><svg viewBox="0 0 24 24"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg></div><h2>Pesanan berhasil dibuat</h2><p class="lead">Nomor pesanan <b>${o.id}</b> <button type="button" class="lnk" data-copy="${o.id}">Salin</button></p>
  <div class="box">${tr?`<p class="mini">Transfer tepat sesuai nominal berikut dalam 24 jam</p><p class="big">${rp(o.total)} <button type="button" class="lnk" data-copy="${o.total}">Salin</button></p><p class="mini">Sudah termasuk kode unik ${rp(o.code)} agar pembayaran Anda mudah kami kenali.</p>${SHOP.bank.map(x=>`<div class="sl"><span><b>${x.n} ${x.no}</b><br><small>a.n. ${x.an}</small></span><button type="button" class="lnk" data-copy="${x.no}">Salin</button></div>`).join('')}`:`<p class="mini">Siapkan pembayaran</p><p class="big">${rp(o.total)}</p><p class="mini">${amb?'Bayar saat Anda mengambil gitar di toko.':'Bayar tunai saat gitar tiba. Kami akan menghubungi Anda untuk memastikan alamat.'}</p>`}</div>
  <div class="rcp"><p class="rch">Struk pemesanan</p><div class="rcbox" id="rcbox"><p class="mini">Menyiapkan struk...</p></div><div class="rcact" id="rcact" hidden><button class="btn" type="button" id="rcpdf">Unduh PDF</button><button class="btn ghost" type="button" id="rcv">Lihat struk</button></div></div>
  <div class="rcact"><a class="btn ghost" href="riwayat.html">Lihat riwayat</a><button class="btn ghost" type="button" data-close>Tutup</button></div>
  <p class="mini">Konfirmasi pesanan dikirim ke ${esc(o.c.e)}.</p></div>`;
  showReceipt(o)}}
/* ---------- Akun: daftar dan masuk (disimpan di browser ini) ---------- */
let AUTH=store.get('sn_user',null);
if(AUTH&&(!AUTH.email||!(AUTH.exp>Date.now())))AUTH=null;
const ACC_ICON=$('#bacc')?$('#bacc').innerHTML:'';
const b64=u=>btoa(String.fromCharCode(...u)),unb64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
async function hashPw(pw,salt){if(!(window.crypto&&crypto.subtle))throw new Error('Browser ini tidak mendukung pembuatan akun yang aman. Buka website lewat https.');const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(pw),'PBKDF2',false,['deriveBits']);return b64(new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',salt,iterations:150000,hash:'SHA-256'},k,256)))}
function startSession(u){AUTH={sub:u.email,name:u.name,email:u.email,exp:Date.now()+30*864e5};store.set('sn_user',AUTH);drawAuth()}
async function register(n,e,pw){e=e.trim().toLowerCase();const U=store.get('sn_users',{});if(U[e])throw new Error('Email ini sudah terdaftar. Silakan masuk.');const salt=crypto.getRandomValues(new Uint8Array(16));U[e]={name:n.trim(),email:e,salt:b64(salt),hash:await hashPw(pw,salt),at:Date.now()};store.set('sn_users',U);startSession(U[e])}
async function login(e,pw){e=e.trim().toLowerCase();const u=store.get('sn_users',{})[e];if(!u||await hashPw(pw,unb64(u.salt))!==u.hash)throw new Error('Email atau kata sandi salah.');startSession(u)}
function avatar(u,s){return `<span class="av ini" style="width:${s}px;height:${s}px">${esc(u.name.charAt(0).toUpperCase())}</span>`}
function drawAuth(){const b=$('#bacc'),m=$('#lgbody');
 if(b){b.innerHTML=AUTH?avatar(AUTH,30):ACC_ICON;b.setAttribute('aria-label',AUTH?'Akun: '+AUTH.name:'Masuk atau daftar')}
 if(m)m.innerHTML=AUTH?`<div class="lgu"><b>${esc(AUTH.name)}</b><small>${esc(AUTH.email)}</small></div><a class="lgbtn" href="riwayat.html"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3zM9 8h6M9 12h6"/></svg>Riwayat pemesanan</a><button type="button" class="lgbtn" id="lgout"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 4H5v16h5M15 8l4 4-4 4M19 12H9"/></svg>Keluar</button>`:''}
function goLogin(co){try{sessionStorage.setItem('sn_next',JSON.stringify({u:location.pathname.split('/').pop()||'index.html',co:!!co}))}catch(x){}location.href='masuk.html'}
function afterAuth(){let n=null;try{n=JSON.parse(sessionStorage.getItem('sn_next'));sessionStorage.removeItem('sn_next')}catch(x){}location.href=(n&&n.u&&n.u!=='masuk.html'?n.u:'index.html')+(n&&n.co?'#checkout':'')}
function logout(){AUTH=null;store.set('sn_user',null);drawAuth();show('');toast('Anda sudah keluar.');drawHistory();if($('#acard'))drawAcard()}
function drawAcard(){const c=$('#acard');if(!c)return;if(AUTH){setHead('akun');c.innerHTML=`<div class="lgu">${avatar(AUTH,64)}<b>${esc(AUTH.name)}</b><small>${esc(AUTH.email)}</small></div><p class="mini" style="text-align:center">Anda sudah masuk.</p><div class="acts" style="justify-content:center"><a class="btn" href="riwayat.html">Riwayat pemesanan</a><a class="btn ghost" href="koleksi.html">Lihat koleksi</a><button type="button" class="btn ghost" id="lgout">Keluar</button></div>`;return}
 setHead('masuk');c.innerHTML=ACARD0;wireAuthForms()}
document.addEventListener('click',e=>{const b=e.target.closest('.eye');if(!b)return;const i=b.parentNode.querySelector('input'),s=i.type==='password';i.type=s?'text':'password';b.setAttribute('aria-pressed',s);b.setAttribute('aria-label',s?'Sembunyikan kata sandi':'Tampilkan kata sandi');b.classList.toggle('on',s)});
const ACARD0=$('#acard')?$('#acard').innerHTML:'';
const AHEAD={masuk:['Masuk','Lanjutkan belanja dan pantau pesanan Anda dengan akun Senaraya.'],daftar:['Daftar','Buat akun gratis untuk memesan gitar impian Anda dengan lebih mudah.'],akun:['Akun Anda','Anda sudah masuk dan siap berbelanja.']};
function setHead(k){const t=$('#atitle');if(t){t.textContent=AHEAD[k][0];$('#adesc').textContent=AHEAD[k][1]}}
function setTab(t){const d=t==='daftar';setHead(t);$('#fmasuk').hidden=d;$('#fdaftar').hidden=!d;$('#tmasuk').setAttribute('aria-selected',!d);$('#tdaftar').setAttribute('aria-selected',d);document.querySelectorAll('.aerr').forEach(e=>e.hidden=true)}
function wireAuthForms(){
 document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>setTab(b.dataset.tab));
 const run=(f,fn)=>f.onsubmit=async ev=>{ev.preventDefault();const er=f.querySelector('.aerr'),bt=f.querySelector('.btn');er.hidden=true;bt.disabled=true;try{await fn(new FormData(f));toast('Selamat datang, '+AUTH.name.split(' ')[0]+'.');afterAuth()}catch(x){er.textContent=x.message||'Terjadi kesalahan. Coba lagi.';er.hidden=false;bt.disabled=false}};
 run($('#fmasuk'),d=>{if(!d.get('e').trim()||!d.get('p'))throw new Error('Isi email dan kata sandi.');return login(d.get('e'),d.get('p'))});
 run($('#fdaftar'),d=>{const n=d.get('n').trim(),e=d.get('e').trim(),p=d.get('p');if(n.length<2)throw new Error('Isi nama lengkap Anda.');if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e))throw new Error('Format email belum benar.');if(p.length<8)throw new Error('Kata sandi minimal 8 karakter.');if(p!==d.get('p2'))throw new Error('Pengulangan kata sandi tidak sama.');return register(n,e,p)});
 if(location.hash==='#daftar')setTab('daftar')}
drawAuth();drawAcard();
if(location.hash==='#checkout'){history.replaceState(null,'',location.pathname+location.search);setTimeout(()=>{if(AUTH&&CART.length)openCO()},300)}

/* ---------- Events ---------- */
document.addEventListener('click',e=>{const t=e.target;let b;
 if(b=t.closest('.add'))return addItem(b.dataset.id,b);
 if(b=t.closest('.fav'))return toggleFav(b.dataset.id);
 if(b=t.closest('[data-addid]'))return addItem(b.dataset.addid,b);
 if(b=t.closest('[data-unfav]'))return toggleFav(b.dataset.unfav);
 if(b=t.closest('[data-q]')){const i=CART.find(x=>x.id===b.dataset.id);i.q=Math.min(9,i.q+ +b.dataset.q);if(i.q<1)CART=CART.filter(x=>x!==i);return saveC()}
 if(b=t.closest('[data-rm]')){CART=CART.filter(x=>x.id!==b.dataset.rm);return saveC()}
 if(b=t.closest('[data-copy]')){try{navigator.clipboard.writeText(b.dataset.copy);toast('Disalin.')}catch(x){}return}
 if(b=t.closest('a.open')){e.preventDefault();return openPD(b.dataset.id)}
 if(b=t.closest('[data-open]'))return openPD(b.dataset.open);
 if(b=t.closest('[data-pq]')){pdQty=Math.max(1,Math.min(9,pdQty+ +b.dataset.pq));$('#pdq').textContent=pdQty;return}
 if(b=t.closest('#pdadd'))return addItem(curP,b,pdQty);
 if(t.closest('#pdnow')){addItem(curP,null,pdQty,true);return openCO()}
 if((b=t.closest('.card'))&&!t.closest('button,a'))return openPD(b.dataset.id);
 if(t.closest('#cgo'))return openCO();
 if(t.closest('#bcart'))return show('cart');
 if(t.closest('#bwish'))return show('wish');
 if(t.closest('#bacc')){if(AUTH){e.preventDefault();drawAuth();return show('lg')}if(!$('#acard')){e.preventDefault();return goLogin(false)}return}
 if(t.closest('#lgout'))return logout();
 if(t.closest('[data-close]')||t.id==='scrim')return show('')});
addEventListener('keydown',e=>{if(e.key==='Escape')show('')});
drawCart();drawWish();syncFav();

/* ---------- Koleksi: filter ---------- */
const grid=$('#grid');
if(grid){const ORD=$$('.card',grid);let so='rel',cat='semua',brand='',sub='',bud='',q='';
 const sync=()=>history.replaceState(null,'',location.pathname+(bud?'?harga='+bud:'')+(cat==='semua'?'':'#'+cat));
 const read=()=>{const h=decodeURIComponent(location.hash.slice(1));cat=D.some(c=>slug(c.n)===h)?h:'semua';brand='';sub='';const p=new URLSearchParams(location.search).get('harga');bud=BUD[p]?p:''};
 function run(){const key={rel:c=>ORD.indexOf(c),lo:c=>+c.dataset.p,hi:c=>-c.dataset.p,az:c=>c.querySelector('h3').textContent.toLowerCase()}[so];[...ORD].sort((a,b)=>{const x=key(a),y=key(b);return x<y?-1:x>y?1:0}).forEach(c=>grid.appendChild(c));let n=0;$$('.card',grid).forEach(c=>{const ok=(cat==='semua'||c.dataset.c===cat)&&(!brand||c.dataset.b===brand)&&(!sub||c.dataset.s===sub)&&(!bud||(+c.dataset.p>=BUD[bud][1]&&+c.dataset.p<BUD[bud][2]))&&(!q||c.textContent.toLowerCase().includes(q));c.hidden=!ok;if(ok){c.style.animationDelay=Math.min(n,11)*40+'ms';c.classList.remove('in');void c.offsetWidth;c.classList.add('in');n++}});
  $('#cnt').textContent=n+' produk';$('#none').hidden=n>0;$$('.tab').forEach(t=>t.setAttribute('aria-pressed',t.dataset.c===cat));$$('#bch .chip').forEach(b=>b.setAttribute('aria-pressed',b.dataset.h===bud));
  const cc=D.find(c=>slug(c.n)===cat),ac=cc&&cc.t==='x';
  $('#chips').innerHTML=!cc?'':ac?`<select id="chipsel" aria-label="Jenis aksesoris"><option value=""${sub?'':' selected'}>Semua aksesoris</option>${SUBS.map(v=>`<option value="${v}"${sub===v?' selected':''}>${v}</option>`).join('')}</select>`:[{v:'',l:'Semua brand'},...Object.keys(cc.b).map(v=>({v,l:v}))].map(x=>`<button type="button" class="chip" aria-pressed="${brand===x.v}" data-v="${x.v}">${x.l}</button>`).join('');
  const cl=$('#clbl');if(cl)cl.textContent=ac?'Jenis aksesoris':'Brand'}
 $('.tabs').onclick=e=>{const t=e.target.closest('.tab');if(!t)return;cat=t.dataset.c;brand='';sub='';sync();run()};
 $('#chips').onclick=e=>{const c=e.target.closest('.chip');if(!c)return;brand=c.dataset.v;run()};
 $('#chips').onchange=e=>{const s=e.target.closest('#chipsel');if(!s)return;sub=s.value;run()};
 $('#bch').onclick=e=>{const b=e.target.closest('.chip');if(!b)return;bud=b.dataset.h;sync();run()};
 $('#q').oninput=e=>{q=e.target.value.trim().toLowerCase();run()};
 $('#sort').onchange=e=>{so=e.target.value;run()};
 $('#reset').onclick=()=>{cat='semua';brand='';sub='';bud='';q='';so='rel';$('#q').value='';$('#sort').value='rel';sync();run()};
 q=(new URLSearchParams(location.search).get('q')||'').trim().toLowerCase();$('#q').value=q;if(innerWidth<900)$('#fside').open=false;
 addEventListener('hashchange',()=>{read();run()});read();run()}

/* ---------- Kontak ---------- */
const cf=$('#cf');
if(cf)cf.onsubmit=async e=>{e.preventDefault();const d=new FormData(cf),m=$('#cmsg'),b=$('button',cf);
 const f={event:'contact',nama:d.get('n'),email:d.get('e'),pesan:d.get('m')};b.disabled=true;
 try{if(await send('Pesan dari '+f.nama,f)){cf.reset();m.textContent='Terima kasih. Pesan Anda sudah terkirim, kami balas lewat email.'}else{location.href='mailto:'+SHOP.email+'?subject='+encodeURIComponent('Pesan dari '+f.nama)+'&body='+encodeURIComponent(f.pesan+'\n\n'+f.nama+' ('+f.email+')');m.textContent='Aplikasi email Anda akan terbuka untuk mengirim pesan.'}}
 catch(x){m.textContent='Pesan belum terkirim. Coba lagi atau kirim email ke '+SHOP.email+'.'}b.disabled=false;m.hidden=false};

/* ---------- Animasi ---------- */
function fly(a){if(!a||!a.getBoundingClientRect||matchMedia('(prefers-reduced-motion:reduce)').matches)return;const r=a.getBoundingClientRect(),t=$('#bcart').getBoundingClientRect(),i=document.createElement('i');if(!i.animate)return;i.className='fly';i.style.left=r.left+r.width/2-9+'px';i.style.top=r.top+r.height/2-9+'px';document.body.appendChild(i);
 i.animate([{transform:'translate(0,0) scale(1)',opacity:1},{transform:`translate(${t.left+t.width/2-r.left-r.width/2}px,${t.top+t.height/2-r.top-r.height/2}px) scale(.3)`,opacity:.3}],{duration:680,easing:'cubic-bezier(.5,0,.8,.4)'}).onfinish=()=>i.remove()}


/* ---------- Efek tambahan ---------- */
const pg=$('#prog');let tk=0;const upd=()=>{tk=0;const h=document.documentElement.scrollHeight-innerHeight;pg.style.transform='scaleX('+(h>0?Math.min(1,scrollY/h):0)+')';$('header').classList.toggle('sc',scrollY>8)};
addEventListener('scroll',()=>{if(!tk)tk=requestAnimationFrame(upd)},{passive:true});upd();
const hh=()=>document.documentElement.style.setProperty('--hh',$('header').offsetHeight+'px');hh();addEventListener('resize',hh);
document.addEventListener('pointermove',e=>{const c=e.target.closest&&e.target.closest('.cat,.bud');if(!c)return;const r=c.getBoundingClientRect();c.style.setProperty('--mx',e.clientX-r.left+'px');c.style.setProperty('--my',e.clientY-r.top+'px')});

/* ---------- Detail produk ---------- */
function descOf(x){const dt=(SHOP.detail&&SHOP.detail[x.id])||{};if(dt.desc)return dt.desc;const n=nm(x);
 const m={'Akustik':n+' adalah gitar akustik bersuara hangat dan alami, cocok untuk mengiringi nyanyian, latihan harian, dan bermain santai tanpa amplifier.','Akustik Elektrik':n+' adalah gitar akustik elektrik. Suara akustiknya tetap alami, dan gitar ini bisa disambung ke amplifier atau sound system untuk tampil di panggung.','Klasik':n+' adalah gitar klasik bersenar nilon yang lembut di jari, nyaman untuk belajar dan memainkan musik klasik.','Elektrik':n+' adalah gitar elektrik yang dimainkan lewat amplifier, dengan karakter suara yang bisa dibentuk untuk berbagai genre, dari blues sampai rock.','Bass':n+' adalah gitar bass yang memegang fondasi nada rendah dan ritme dalam band.'};
 const a={[SUBS[0]]:n+' adalah senar yang menjaga suara gitar atau bass tetap jernih. Ganti secara berkala agar nada tetap segar dan mudah disetel.',[SUBS[1]]:n+' adalah pick untuk memetik dan strumming. Ketebalan dan bahan pick memengaruhi nada dan kontrol permainan.',[SUBS[2]]:n+' adalah penyetem (tuner) yang membantu menjaga nada gitar tetap akurat saat latihan maupun tampil.',[SUBS[3]]:n+' adalah kabel instrumen untuk menghubungkan gitar atau bass ke amplifier atau efek.',[SUBS[4]]:n+' adalah tas pelindung untuk membawa gitar atau bass dengan aman.'};
 return (x.s?a[x.s]:m[x.c])+(x.t==='x'?' Produk asli dari distributor resmi.':' Gitar ini dicek dan disetel oleh teknisi kami sebelum dikirim.')}
function renderPD(x){const dt=(SHOP.detail&&SHOP.detail[x.id])||{},g=x.t!=='x',d=descOf(x);
 const specs=[['Brand',x.b],['Model',x.n],['Kategori',x.c],...(x.s?[['Jenis',x.s]]:[]),...(x.k?[['Keterangan',x.k]]:[]),['Kondisi','Baru'],['Garansi','Resmi, sesuai ketentuan brand'],...(dt.specs||[])];
 const rel=PL.filter(y=>y.id!==x.id&&y.c===x.c).sort((a,b)=>(b.b===x.b)-(a.b===x.b)).slice(0,4);
 curPh=(SHOP.foto&&SHOP.foto[x.id])||[];gi=0;const bd=`<ul class="pdb">${(g?['Disetel teknisi','Garansi resmi','Produk baru']:['Produk asli','Garansi resmi']).map(t=>`<li>${t}</li>`).join('')}</ul>`,fv=`<button type="button" class="fav pdfav" data-id="${x.id}" aria-pressed="false" aria-label="Simpan ke favorit">${HEART}</button>`;
 const left=curPh.length?`<div class="pdv foto">${fv}<div class="gal" id="gal"><img id="gmain" src="${esc(curPh[0][0])}" alt="${esc(curPh[0][1])}">${curPh.length>1?`<button type="button" class="gnav prev" data-g="-1" aria-label="Foto sebelumnya">‹</button><button type="button" class="gnav next" data-g="1" aria-label="Foto berikutnya">›</button><span class="gcount" id="gcnt">1 / ${curPh.length}</span>`:''}</div>${curPh.length>1?`<div class="gthumbs">${curPh.map((p,i)=>`<button type="button" class="gt" data-gi="${i}" aria-label="Lihat foto ${i+1}" aria-current="${i===0}"><img src="${esc(p[0])}" alt="" loading="lazy"></button>`).join('')}</div>`:''}${bd}</div>`:`<div class="pdv">${fv}<div class="pdart">${art(x.t,x.col,x.s)}</div>${bd}</div>`;
 $('#pdbody').innerHTML=`<div class="pdg">${left}
 <div class="pdi"><p class="crumb">Koleksi › ${esc(x.c)} › ${esc(x.b)}</p><p class="brand">${esc(x.b)}</p><h2 id="pdt">${esc(x.n)}</h2>${x.k?`<p class="k">${esc(x.k)}</p>`:''}<p class="pdp">${rp(x.p*1000)}</p><p class="pdd">${esc(d)}</p>
 <div class="pdbuy"><div class="q lg"><button type="button" data-pq="-1" aria-label="Kurangi jumlah">−</button><b id="pdq">1</b><button type="button" data-pq="1" aria-label="Tambah jumlah">+</button></div><button type="button" class="btn" id="pdadd">Tambah ke keranjang</button></div>
 <dl class="specs">${specs.map(([a,b])=>`<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>
 <details><summary>Pengiriman</summary><dl class="specs sm">${SHOP.ship.map(s=>`<div><dt>${esc(s.n)}</dt><dd>${s.fee?rp(s.fee):'Gratis'} · ${esc(s.d)}</dd></div>`).join('')}</dl></details>
 <details><summary>Pembayaran dan garansi</summary><p class="mini" style="font-size:15px;margin:10px 0 0">Transfer ${SHOP.bank.map(b=>b.n).join(' atau ')} atau COD. Pengiriman khusus untuk area Malang. Klaim kerusakan maksimal 2 hari setelah barang tiba, sertakan video unboxing.</p></details></div></div>
 ${rel.length?`<div class="rel"><h3>Produk terkait</h3><div class="relg">${rel.map(y=>`<button type="button" class="rc" data-open="${y.id}">${thImg(y).replace(/^<div/,"<span").replace(/<\/div>$/,"</span>")}<span><b>${esc(nm(y))}</b><small>${fmt(y.p)}</small></span></button>`).join('')}</div></div>`:''}`;
 let s=$('#pdld');if(!s){s=document.createElement('script');s.id='pdld';s.type='application/ld+json';document.head.appendChild(s)}
 s.textContent=JSON.stringify({"@context":"https://schema.org","@type":"Product",name:nm(x),brand:{"@type":"Brand",name:x.b},category:x.c,description:d,sku:x.id,...(curPh.length?{image:curPh.map(p=>new URL(p[0],location.href).href)}:{}),offers:{"@type":"Offer",price:x.p*1000,priceCurrency:"IDR",availability:"https://schema.org/InStock",itemCondition:"https://schema.org/NewCondition"}});
 syncFav();$('#pd .mb').scrollTop=0}
function pdReset(){curP=null;document.title=T0;const s=$('#pdld');if(s)s.remove()}
function openPD(id,push=true){const x=PM[id];if(!x)return;const was=curP;curP=id;pdQty=1;renderPD(x);
 if(push){const u=location.pathname+'?produk='+id;if(!pushed&&!was){history.pushState({p:id},'',u);pushed=true}else history.replaceState(history.state,'',u)}
 document.title=nm(x)+' | Senaraya';show('pd')}
addEventListener('popstate',()=>{const p=new URLSearchParams(location.search).get('produk');if(p&&PM[p]){if(p!==curP){pushed=true;openPD(p,false)}}else if(curP){pdReset();pushed=false;show('')}});
{const p0=new URLSearchParams(location.search).get('produk');if(p0&&PM[p0])openPD(p0,false)}

/* ---------- Galeri foto ---------- */
function setG(i){if(!curPh.length)return;gi=(i+curPh.length)%curPh.length;const im=$('#gmain');if(!im)return;im.src=curPh[gi][0];im.alt=curPh[gi][1];im.classList.remove('fi');void im.offsetWidth;im.classList.add('fi');const c=$('#gcnt');if(c)c.textContent=(gi+1)+' / '+curPh.length;$$('.gt').forEach((b,k)=>b.setAttribute('aria-current',k===gi))}
document.addEventListener('click',e=>{const b=e.target.closest('[data-gi],[data-g]');if(!b||!curP)return;setG(b.dataset.gi!==undefined?+b.dataset.gi:gi+ +b.dataset.g)});
addEventListener('keydown',e=>{if(!curP||curPh.length<2)return;if(e.key==='ArrowRight')setG(gi+1);if(e.key==='ArrowLeft')setG(gi-1)});
{let sx=0;const m=$('#pd');m.addEventListener('touchstart',e=>{sx=e.touches[0].clientX},{passive:true});m.addEventListener('touchend',e=>{if(!e.target.closest('#gal'))return;const dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>40)setG(gi+(dx<0?1:-1))},{passive:true})}

/* ===== Struk pesanan: digambar di canvas, bisa dilihat, diunduh PDF atau gambar ===== */
const C39={'0':'000110100','1':'100100001','2':'001100001','3':'101100000','4':'000110001','5':'100110000','6':'001110000','7':'000100101','8':'100100100','9':'001100100',A:'100001001',B:'001001001',C:'101001000',D:'000011001',E:'100011000',F:'001011000',G:'000001101',H:'100001100',I:'001001100',J:'000011100',K:'100000011',L:'001000011',M:'101000010',N:'000010011',O:'100010010',P:'001010010',Q:'000000111',R:'100000110',S:'001000110',T:'000010110',U:'110000001',V:'011000001',W:'111000000',X:'010010001',Y:'110010000',Z:'011010000','-':'010000101','.':'110000100',' ':'011000100','*':'010010100'};
async function mkReceipt(o){
 try{await Promise.all(['700 30px Fraunces','600 20px Fraunces','400 16px "Hanken Grotesk"','600 16px "Hanken Grotesk"'].map(f=>document.fonts.load(f)))}catch(x){}
 const W=800,S=2,P=56,TH=7,F1='Fraunces,Georgia,serif',F2='"Hanken Grotesk",system-ui,sans-serif';
 const INK='#1f1610',MUTE='#6b5b4b',LINE='#d8c8aa',WINE='#7b2d26',BRASS='#b8903f',BRASS2='#e2c88a',PAPER='#fbf7ef',CREAM='#f3ead9',SAND='#eadfc9',DARK='#17100b';
 const tr=o.pay==='transfer',amb=o.ship.id==='amb',cw=W-2*P;
 const paint=(g,H)=>{
  const ls=v=>{if('letterSpacing' in g)g.letterSpacing=v};
  const T=(s,x,y,f,c,a='left',sp='0px')=>{g.font=f;g.fillStyle=c;g.textAlign=a;g.textBaseline='alphabetic';ls(sp);g.fillText(s,x,y);ls('0px')};
  const wrap=(s,mw,f)=>{g.font=f;ls('0px');const out=[];let l='';for(const w of String(s).split(/\s+/)){const t=l?l+' '+w:w;if(g.measureText(t).width>mw&&l){out.push(l);l=w}else l=t}if(l)out.push(l);return out};
  const rr=(x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
  const dash=y=>{g.save();g.setLineDash([6,6]);g.strokeStyle=LINE;g.lineWidth=1.5;g.beginPath();g.moveTo(P,y);g.lineTo(W-P,y);g.stroke();g.restore()};
  const lab=(s,x,y,a='left')=>T(s.toUpperCase(),x,y,'600 11.5px '+F2,MUTE,a,'1.8px');
  g.clearRect(0,0,W,H);
  /* kertas bergerigi */
  g.save();g.beginPath();g.moveTo(0,TH);for(let x=0;x<W;x+=10){g.lineTo(x+5,0);g.lineTo(x+10,TH)}g.lineTo(W,H-TH);for(let x=W;x>0;x-=10){g.lineTo(x-5,H);g.lineTo(x-10,H-TH)}g.closePath();g.fillStyle=PAPER;g.fill();g.clip();
  /* kepala */
  g.fillStyle=DARK;g.fillRect(0,TH,W,150);
  const gr=g.createLinearGradient(0,TH,W,TH+150);gr.addColorStop(0,'rgba(184,144,63,0)');gr.addColorStop(1,'rgba(184,144,63,.22)');g.fillStyle=gr;g.fillRect(0,TH,W,150);
  g.fillStyle=BRASS;g.fillRect(0,TH+150,W,3);
  g.font='700 38px '+F1;ls('7px');const w1=g.measureText('SENAR').width;ls('0px');
  T('SENAR',P,TH+74,'700 38px '+F1,CREAM,'left','7px');T('AYA',P+w1,TH+74,'700 38px '+F1,BRASS2,'left','7px');
  T('GITAR  ·  BASS  ·  AKSESORIS',P,TH+104,'600 11.5px '+F2,'#b8a78f','left','3px');
  T('STRUK PEMESANAN',W-P,TH+62,'600 11.5px '+F2,BRASS2,'right','3px');
  T(o.id,W-P,TH+94,'600 23px '+F1,CREAM,'right');
  let y=TH+150+3+52;
  /* judul dan status */
  T('Pesanan diterima',W/2,y,'600 30px '+F1,INK,'center');y+=30;
  const st=tr?['PEMBAYARAN LUNAS','#dcefd9','#1e6b34','#3f8f55']:[amb?'BAYAR DI TOKO':'BAYAR DI TEMPAT (COD)','#efdedb',WINE,WINE];
  g.font='600 12.5px '+F2;ls('2px');const pw=g.measureText(st[0]).width+40;ls('0px');
  rr(W/2-pw/2,y,pw,32,16);g.fillStyle=st[1];g.fill();g.strokeStyle=st[3];g.lineWidth=1;g.stroke();
  T(st[0],W/2,y+21,'600 12.5px '+F2,st[2],'center','2px');y+=32+34;
  dash(y);y+=34;
  /* meta */
  const dt=new Date(o.t),tgl=dt.toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'})+', '+dt.toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'}).replace(':','.');
  const meta=[['No. Pesanan',o.id,'Tanggal',tgl],['Metode pembayaran',tr?'Transfer bank':(amb?'Bayar di toko':'Bayar tunai (COD)'),'Pengiriman',o.ship.n+' · '+o.ship.d]];
  const cx2=W/2+10;
  meta.forEach(r=>{lab(r[0],P,y);lab(r[2],cx2,y);T(r[1],P,y+24,'600 16px '+F2,INK);
   const l2=wrap(r[3],W-P-cx2,'600 16px '+F2);l2.forEach((t,i)=>T(t,cx2,y+24+i*21,'600 16px '+F2,INK));y+=24+Math.max(1,l2.length)*21+16});
  y+=2;
  /* pemesan */
  lab(amb?'Pemesan':'Pemesan dan alamat pengiriman',P,y);y+=14;
  const al=wrap(o.c.a+', '+o.c.k,cw-48,'400 15.5px '+F2),bh=24+26+22+al.length*22+22;
  rr(P,y,cw,bh,14);g.fillStyle=CREAM;g.fill();g.strokeStyle=LINE;g.lineWidth=1;g.stroke();
  let by=y+38;T(o.c.n,P+24,by,'600 18px '+F1,INK);by+=26;T(o.c.w+'  ·  '+o.c.e,P+24,by,'400 14.5px '+F2,MUTE);by+=26;
  al.forEach(t=>{T(t,P+24,by,'400 15.5px '+F2,INK);by+=22});y+=bh+34;
  /* tabel item */
  const cJ=W-P-18,cH=cJ-128,cQ=cH-122,mw=cQ-44-(P+18);
  rr(P,y,cw,38,10);g.fillStyle=DARK;g.fill();
  T('PRODUK',P+18,y+24,'600 11.5px '+F2,BRASS2,'left','1.8px');T('QTY',cQ,y+24,'600 11.5px '+F2,BRASS2,'center','1.8px');T('HARGA',cH,y+24,'600 11.5px '+F2,BRASS2,'right','1.8px');T('JUMLAH',cJ,y+24,'600 11.5px '+F2,BRASS2,'right','1.8px');y+=38;
  o.items.forEach((it,i)=>{const nl=wrap(it.n,mw,'600 15.5px '+F2),h=Math.max(1,nl.length)*21+26;
   if(i%2===1){g.fillStyle='rgba(234,223,201,.45)';g.fillRect(P,y,cw,h)}
   nl.forEach((t,k)=>T(t,P+18,y+26+k*21,'600 15.5px '+F2,INK));
   T(String(it.q),cQ,y+26,'500 15.5px '+F2,INK,'center');T(rp(it.p),cH,y+26,'400 15px '+F2,MUTE,'right');T(rp(it.p*it.q),cJ,y+26,'600 15.5px '+F2,INK,'right');
   y+=h;g.strokeStyle=LINE;g.lineWidth=1;g.beginPath();g.moveTo(P,y+.5);g.lineTo(W-P,y+.5);g.stroke()});
  y+=30;
  /* rincian */
  const row=(a,b)=>{T(a,W/2+30,y,'400 15.5px '+F2,MUTE);T(b,W-P-18,y,'600 15.5px '+F2,INK,'right');y+=28};
  row('Subtotal',rp(o.sub));row('Pengiriman ('+o.ship.n+')',o.ship.fee?rp(o.ship.fee):'Gratis');if(o.code)row('Kode unik',rp(o.code));
  y+=4;rr(P,y,cw,78,14);g.fillStyle=WINE;g.fill();
  T('TOTAL '+(tr?'TRANSFER':'BAYAR'),P+24,y+44,'600 12.5px '+F2,BRASS2,'left','2.4px');T(rp(o.total),W-P-24,y+50,'700 36px '+F1,'#fbf7ef','right');y+=78+36;
  /* pembayaran */
  lab('Informasi pembayaran',P,y);y+=14;
  if(tr){const t=wrap('Pembayaran lunas melalui transfer bank. Total sudah termasuk kode unik '+rp(o.code)+'.',cw,'400 14.5px '+F2);t.forEach(s=>{y+=21;T(s,P,y,'400 14.5px '+F2,MUTE)});y+=16;
   SHOP.bank.forEach(b=>{rr(P,y,cw,62,12);g.fillStyle='#fff';g.globalAlpha=.55;g.fill();g.globalAlpha=1;g.strokeStyle=LINE;g.lineWidth=1;g.stroke();
    T(b.n,P+22,y+27,'600 16px '+F2,INK);T('a.n. '+b.an,P+22,y+48,'400 13.5px '+F2,MUTE);T(b.no,W-P-22,y+39,'600 22px '+F1,WINE,'right','1px');y+=62+10})}
  else{const t=wrap(amb?'Pembayaran dilakukan saat Anda mengambil gitar di toko. Kami akan menghubungi Anda saat pesanan siap diambil.':'Pembayaran tunai dilakukan saat gitar tiba. Kami akan menghubungi Anda untuk memastikan alamat pengiriman.',cw,'400 14.5px '+F2);t.forEach(s=>{y+=21;T(s,P,y,'400 14.5px '+F2,MUTE)});y+=10}
  y+=28;
  if(o.c.cat){lab('Catatan',P,y);y+=14;wrap(o.c.cat,cw,'italic 400 14.5px '+F2).forEach(s=>{y+=21;T(s,P,y,'italic 400 14.5px '+F2,INK)});y+=28}
  dash(y);y+=40;
  /* barcode */
  const code='*'+o.id.toUpperCase()+'*',nw=1.7;let bw=0;for(const ch of code){if(C39[ch])bw+=(6*nw+3*nw*2.5)+nw}bw-=nw;
  let bx=(W-bw)/2;g.fillStyle=INK;for(const ch of code){const p=C39[ch];if(!p)continue;for(let i=0;i<9;i++){const w=p[i]==='1'?nw*2.5:nw;if(i%2===0)g.fillRect(bx,y,w,54);bx+=w}bx+=nw}
  y+=54+22;T(o.id,W/2,y,'500 12.5px '+F2,MUTE,'center','4px');y+=44;
  /* penutup */
  T('Terima kasih telah berbelanja di Senaraya',W/2,y,'600 21px '+F1,INK,'center');y+=28;
  T('Gitar dan perlengkapan musik pilihan, disetel sebelum dikirim.',W/2,y,'400 13.5px '+F2,MUTE,'center');y+=30;
  T(SHOP.address,W/2,y,'500 13.5px '+F2,INK,'center');y+=21;
  T(SHOP.phone+'  ·  '+SHOP.email,W/2,y,'500 13.5px '+F2,INK,'center');y+=21;
  T(SHOP.hours,W/2,y,'400 13px '+F2,MUTE,'center');y+=34;
  wrap('Struk ini dibuat otomatis dan berlaku sebagai bukti pemesanan.'+(tr?'':' Pesanan diproses setelah dikonfirmasi oleh toko.'),cw-60,'400 11.5px '+F2).forEach(s=>{T(s,W/2,y,'400 11.5px '+F2,'#8b7b68','center');y+=17});
  y+=TH+26;g.restore();return y};
 const sc=document.createElement('canvas');sc.width=W;sc.height=4000;const H=Math.ceil(paint(sc.getContext('2d'),4000));
 const c=document.createElement('canvas');c.width=W*S;c.height=H*S;const g=c.getContext('2d');g.scale(S,S);paint(g,H);return c}
function mkPDF(c){
 const j=document.createElement('canvas');j.width=c.width;j.height=c.height;const x=j.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,j.width,j.height);x.drawImage(c,0,0);
 const bin=atob(j.toDataURL('image/jpeg',.93).split(',')[1]),img=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)img[i]=bin.charCodeAt(i);
 const enc=s=>Uint8Array.from(s,ch=>ch.charCodeAt(0)&255),PW=595.28,PH=841.89,M=36;let iw=PW-2*M,ih=iw*j.height/j.width;if(ih>PH-2*M){ih=PH-2*M;iw=ih*j.width/j.height}
 const px=(PW-iw)/2,py=PH-M-ih,parts=[],off=[];let len=0;const add=d=>{const u=typeof d==='string'?enc(d):d;parts.push(u);len+=u.length};
 const obj=(n,b,s)=>{off[n]=len;add(n+' 0 obj\n'+b);if(s){add('\nstream\n');add(s);add('\nendstream')}add('\nendobj\n')};
 add('%PDF-1.4\n');obj(1,'<</Type/Catalog/Pages 2 0 R>>');obj(2,'<</Type/Pages/Kids[3 0 R]/Count 1>>');
 obj(3,'<</Type/Page/Parent 2 0 R/MediaBox[0 0 '+PW+' '+PH+']/Resources<</XObject<</Im0 4 0 R>>>>/Contents 5 0 R>>');
 obj(4,'<</Type/XObject/Subtype/Image/Width '+j.width+'/Height '+j.height+'/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length '+img.length+'>>',img);
 const cs='q '+iw.toFixed(2)+' 0 0 '+ih.toFixed(2)+' '+px.toFixed(2)+' '+py.toFixed(2)+' cm /Im0 Do Q';obj(5,'<</Length '+cs.length+'>>',cs);
 const xr=len;let t='xref\n0 6\n0000000000 65535 f \n';for(let i=1;i<=5;i++)t+=String(off[i]).padStart(10,'0')+' 00000 n \n';
 add(t+'trailer\n<</Size 6/Root 1 0 R>>\nstartxref\n'+xr+'\n%%EOF');return new Blob(parts,{type:'application/pdf'})}
function dl(blob,name){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
function zoomImg(src,alt){
 const L=document.createElement('div');L.className='lbx';L.setAttribute('role','dialog');L.setAttribute('aria-modal','true');L.setAttribute('aria-label',alt);
 L.innerHTML='<button type="button" class="lbx-x" aria-label="Tutup">✕</button><div class="lbx-s"><img alt=""></div>';L.querySelector('img').src=src;L.querySelector('img').alt=alt;
 const off=()=>{L.classList.remove('on');removeEventListener('keydown',kd,true);setTimeout(()=>L.remove(),250)};
 const kd=e=>{if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();off()}};
 L.onclick=e=>{if(e.target.tagName!=='IMG')off()};addEventListener('keydown',kd,true);
 document.body.appendChild(L);requestAnimationFrame(()=>L.classList.add('on'));L.querySelector('.lbx-x').focus()}
async function showReceipt(o){
 const box=$('#rcbox'),act=$('#rcact');if(!box)return;
 try{const c=await mkReceipt(o),pdf=mkPDF(c),png=await new Promise(r=>c.toBlob(r,'image/png')),src=URL.createObjectURL(png);
  if(!$('#rcbox'))return;box.innerHTML='';const im=new Image();im.alt='Struk pesanan '+o.id;im.src=src;im.title='Klik untuk memperbesar';im.onclick=()=>zoomImg(src,im.alt);box.appendChild(im);act.hidden=false;
  $('#rcv').onclick=()=>zoomImg(src,im.alt);$('#rcpdf').onclick=()=>dl(pdf,'Struk-'+o.id+'.pdf')}
 catch(x){box.innerHTML='<p class="mini warn">Struk belum bisa ditampilkan di perangkat ini.</p>'}}

/* ===== Riwayat pemesanan ===== */
/* pemilik pesanan: akun pembuatnya (pesanan lama tanpa akun dicocokkan lewat email pemesan) */
const owner=o=>String(o.akun||(o.c&&o.c.e)||'').toLowerCase();
const myOrders=()=>AUTH?store.get('sn_orders',[]).filter(o=>owner(o)===AUTH.email):[];
function drawHistory(){const box=$('#hist');if(!box)return;
 const msg=(t,d,btn)=>`<div class="hempty"><b>${t}</b><p>${d}</p>${btn}</div>`;
 if(!AUTH){box.innerHTML=msg('Masuk dulu, ya','Masuk ke akun Anda untuk melihat riwayat pemesanan.','<button type="button" class="btn" id="hlogin">Masuk atau daftar</button>');$('#hlogin').onclick=()=>goLogin(false);return}
 const L=myOrders();
 if(!L.length){box.innerHTML=msg('Belum ada pesanan','Pesanan yang Anda buat akan tampil di halaman ini.','<a class="btn" href="koleksi.html">Lihat koleksi</a>');return}
 box.innerHTML=`<p class="hcount">${L.length} pesanan</p>`+L.map(o=>{const d=new Date(o.t),tr=o.pay==='transfer',amb=o.ship.id==='amb';
  return `<article class="ord"><div class="ord-h"><div><b>${esc(o.id)}</b><small>${d.toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'})}, ${d.toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'})}</small></div><span class="st ${tr?'ok':'cod'}">${tr?'Pembayaran lunas':amb?'Bayar di toko':'Bayar di tempat (COD)'}</span></div>
  <ul class="ord-i">${o.items.map(i=>{const x=PM[i.id]||PL.find(p=>nm(p)===i.n);return `<li>${x?thImg(x):'<div class="th"></div>'}<div><strong>${x?`<a class="open" href="koleksi.html?produk=${x.id}" data-id="${x.id}">${esc(i.n)}</a>`:esc(i.n)}</strong><small>${i.q} × ${rp(i.p)}</small></div><b>${rp(i.p*i.q)}</b></li>`}).join('')}</ul>
  <dl class="ord-d"><div><dt>Pengiriman</dt><dd>${esc(o.ship.n)} · ${o.ship.fee?rp(o.ship.fee):'Gratis'}</dd></div><div><dt>${amb?'Pemesan':'Alamat'}</dt><dd>${esc(amb?o.c.n:o.c.n+', '+o.c.a+', '+o.c.k)}</dd></div></dl>
  <div class="ord-f"><div class="ord-t"><small>Total</small><b>${rp(o.total)}</b></div><div class="ord-a"><button type="button" class="btn ghost" data-rc="view" data-o="${esc(o.id)}">Lihat struk</button><button type="button" class="btn" data-rc="pdf" data-o="${esc(o.id)}">Unduh PDF</button></div></div></article>`}).join('')}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-rc]');if(!b)return;const o=myOrders().find(x=>x.id===b.dataset.o);if(!o)return;b.disabled=true;
 try{const c=await mkReceipt(o);if(b.dataset.rc==='pdf')dl(mkPDF(c),'Struk-'+o.id+'.pdf');else zoomImg(c.toDataURL('image/png'),'Struk pesanan '+o.id)}
 catch(x){toast('Struk belum bisa dibuat di perangkat ini.')}b.disabled=false});
drawHistory();
