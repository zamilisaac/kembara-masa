/* ===== AJAR DAHULU, BARU UJI =====
   S.kn[level|soalan]: tiada = belum diajar, .5 = perlu diajar semula, 1 = sudah ditunjuk, 2 = betul sendiri.
   AJ[i]() pulangkan [kunci soalan, jawapan, elemen giliran] bagi soalan semasa. TU[i]() pulangkan benda yang ditunjuk anak panah. */
const knK=q=>R.i+'|'+q,kn=q=>(S.kn=S.kn||{})[knK(q)]||0;
/* giliran: [nama tatasusunan, 1 jika diambil dari hujung] dan had ulangan */
const ulangSoal=el=>{const d=GL6[R.i];if(!d||el==null)return;const Q=R[d[0]];if(!Q||(R.ul=R.ul||0)>=(d[2]||99))return;R.ul++;const n=Q.length;Q.splice(d[1]?Math.max(0,n-2):Math.min(2,n),0,el);if((R.nx5=R.nx5||0)<(d[2]||4)&&!R.tgt){R.nx5++;R.n++;mUI()}};
const susunSoal=()=>{const d=GL6[R.i];if(!d||!d[3])return;const Q=R[d[0]];if(!Q)return;const w=el=>{const k=kn(d[3](el));return k==1?0:k==.5?0:k?2:1},s=Q.map((e,i)=>[w(e),i,e]).sort((a,b)=>a[0]-b[0]||(d[1]?b[1]-a[1]:a[1]-b[1])).map(x=>x[2]);R[d[0]]=d[1]?s.reverse():s};
const tahu=(q,ok)=>{const k=knK(q),v=kn(q);if(ok){const g=R.aj&&R.aj.k==q&&R.aj.g;S.kn[k]=g||!v?Math.max(1,v):2;if(g||!v){if(R.aj&&R.aj.k==q)ulangSoal(R.aj.el)}}else{R.fr5=R.fr5||{};if(v<1&&!R.fr5[k]){R.fr5[k]=1;R.gw=R.t}S.kn[k]=.5}};
/* salah pertama bagi fakta yang belum diajar tidak menghilangkan hati */
const percuma=()=>R.gw!=null&&R.t-R.gw<.06;
let ajT=0;
const ajKosong=()=>{const e=$('aj');if(!e.hidden){e.hidden=true;$('pan').hidden=true}};
function ajar(dt){
 const boss=R.ph=='boss';if(!(R.ph=='mini'&&!R.over||boss)){R.aj=null;ajKosong();return}
 let c=null;try{c=boss?(R.cur&&!R.lock&&R.pads.length?[R.cur[0],R.cur[1],null]:null):R.t>.4&&AJ[R.i]?AJ[R.i]():null}catch(e){}
 const k=c?c[0]:null,a=R.aj;
 if(!c){R.aj=null;ajKosong();return}
 if(!R.ss5&&!boss){R.ss5=1;susunSoal()}
 if(!a||a.k!=k||a.a!=c[1]){if(a&&a.x&&a.t>1&&kn(a.k)<1)S.kn[knK(a.k)]=1;const g=kn(k)<1;R.aj={k,a:c[1],el:c[2],x:c[3],g,t:0,v:kn(k)};ajT=0;if(g){$('aj').innerHTML=`<i>${/dahulu$/.test(c[1])&&R.pt6?'Petunjuk':kn(k)?'Ingat semula':'Fakta baharu'}</i><b>${esc(c[1])}</b>`;$('aj').classList.remove('hil')}$('aj').hidden=$('pan').hidden=!g;if(g&&ac&&vol)sfx('put')}
 const j=R.aj;if(!j.g&&kn(k)<1){R.aj=null;return}if(!j.g)return;j.t+=dt;
 const pd=PUDAR.includes(R.i)&&j.t>5;$('aj').classList.toggle('hil',pd);
 if((ajT-=dt)<=0){ajT=.3;const q=$('q').getBoundingClientRect();$('aj').style.top=Math.max(92,q.height?q.bottom+7:92)+'px'}
 let o=null;try{o=boss?R.pads.find(p=>p.t==j.a).g:TU[R.i]&&!pd?TU[R.i]():null}catch(e){}
 const p=$('pan');if(!o){p.hidden=true;return}const v=o.isVector3?o.clone():o.getWorldPosition(new V.Vector3());v.project(cam);if(v.z>1||Math.abs(v.x)>1.1||v.y<-1.1){p.hidden=true;return}
 const tb=$('aj').getBoundingClientRect().bottom+34;p.hidden=false;p.style.transform=`translate(${Math.max(24,Math.min(innerWidth-24,(v.x+1)/2*innerWidth))}px,${Math.max(tb,(1-v.y)/2*innerHeight-(TN5[R.i]||38)+Math.sin(R.t*7)*5)}px)`}
const diajar=()=>!!(R.aj&&R.aj.g);
/* ===== gambar kecil: model 3D dirakam sekali, atau ikon lukisan ===== */
const FT={};let ftS=null;
const foto=(id,mk,o={})=>{if(FT[id])return FT[id];const N=200;if(!ftS){const s=new V.Scene();s.environment=scene.environment;s.add(new V.HemisphereLight('#ffffff','#c8b090',.75));const d=new V.DirectionalLight('#fff6e0',1.5);d.position.set(-3,6,7);s.add(d);const t=new V.WebGLRenderTarget(N,N);t.texture.encoding=V.sRGBEncoding;ftS={s,t,c:new V.PerspectiveCamera(26,1,.1,200)}}
 const {s,t,c}=ftS;let m;try{m=mk()}catch(e){return FT[id]=''}m.traverse(q=>{if(q.isSprite)q.visible=false});const g=new V.Group();g.add(m);g.rotation.y=o.r==null?.35:o.r;s.add(g);g.updateMatrixWorld(true);const b=new V.Box3();g.traverse(q=>{if(q.isMesh&&q.visible)b.expandByObject(q)});const z=b.getSize(new V.Vector3()),e=b.getCenter(new V.Vector3());if(o.atas){e.y=b.max.y-z.y*.2;z.y*=.42;z.x*=.6;z.z*=.6}const R5=Math.max(z.x,z.y,z.z*.7)*.56+.02,D=R5/Math.tan(.2269);c.position.set(e.x,e.y+D*(o.atas?.05:.32),e.z+D);c.lookAt(e);
 const cc=new V.Color(),al=ren.getClearAlpha();ren.getClearColor(cc);const sm=ren.shadowMap.enabled;ren.shadowMap.enabled=false;ren.setClearColor('#000000',0);ren.setRenderTarget(t);ren.clear();ren.render(s,c);const px=new Uint8Array(N*N*4);ren.readRenderTargetPixels(t,0,0,N,N,px);ren.setRenderTarget(null);ren.setClearColor(cc,al);ren.shadowMap.enabled=sm;s.remove(g);
 const u=mk2(N,x=>{const I=x.createImageData(N,N);for(let y=0;y<N;y++)I.data.set(px.subarray((N-1-y)*N*4,(N-y)*N*4),y*N*4);x.putImageData(I,0,0)});return FT[id]=`<img alt="" src="${u.toDataURL()}">`};
const mk2=(n,f)=>{const c=document.createElement('canvas');c.width=c.height=n;f(c.getContext('2d'));return c};
const st5='stroke="#12292d" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"',sv5=b=>`<svg viewBox="0 0 100 100" aria-hidden="true">${b}</svg>`,tx5=(t,y,s,c='#12292d')=>`<text x="50" y="${y}" font-size="${s}" text-anchor="middle" fill="${c}" font-family="Titan One,Impact,sans-serif">${esc(t)}</text>`;
const pth=(d,f)=>`<path d="${d}" fill="${f}" ${st5}/>`,rc5=(x,y,w,h,f,r=5)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${st5}/>`,ci5=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${st5}/>`;
const org5=(x,c,k=1)=>ci5(x,36,11*k,'#d79a6c')+pth(`M${x-17*k} 78V62Q${x-17*k} 50 ${x} 50Q${x+17*k} 50 ${x+17*k} 62V78Z`,c);
const GB={
cal:t=>{const m=/(\d{4})/.exec(t),y=m?m[1]:t,d=t.replace(y,'').trim();return rc5(12,18,76,70,'#fff8e6',9)+pth('M12 40V27Q12 18 21 18H79Q88 18 88 27V40Z','#ff5d47')+rc5(28,9,8,18,'#fff',3)+rc5(64,9,8,18,'#fff',3)+(d?tx5(d.toUpperCase(),57,d.length>7?12:15,'#b4321f')+tx5(y,79,24):tx5(y,72,y.length>4?20:28))},
'#':t=>ci5(50,50,38,'#ffd23f')+tx5(t,64,t.length>2?30:42),
pin:()=>pth('M14 84L30 62H70L86 84Z','#6cbf55')+pth('M50 76Q22 46 22 32A28 26 0 0 1 78 32Q78 46 50 76Z','#ff5d47')+ci5(50,32,10,'#fff'),
doc:()=>pth('M22 8H64L80 24V92H22Z','#fff8e6')+pth('M64 8V24H80','#ffd23f')+`<path d="M33 38H68M33 50H68M33 62H56" ${st5} fill="none"/>`+ci5(66,76,10,'#e8233f'),
tangan:()=>org5(22,'#35b8ff')+org5(50,'#ffd23f')+org5(78,'#ff7db0')+`<path d="M34 68H38M62 68H66" ${st5}/>`,
ramai:()=>org5(26,'#3ddc84',.85)+org5(74,'#ff8b79',.85)+org5(50,'#35b8ff',1.1),
mahkota:()=>pth('M12 76L8 32L31 50L50 18L69 50L92 32L88 76Z','#ffd23f')+rc5(12,74,76,13,'#e2a63a',4)+ci5(50,58,6,'#e8233f'),
kapal:()=>pth('M10 62H90L76 84H24Z','#8a4f25')+pth('M47 56V12L16 52Z','#fff8e6')+pth('M53 56V20L82 52Z','#ff8b79')+`<path d="M6 92Q18 84 30 92T54 92T78 92T96 90" fill="none" stroke="#1f86b5" stroke-width="5"/>`,
buku:()=>pth('M50 24Q32 12 10 18V80Q32 74 50 86Z','#fff8e6')+pth('M50 24Q68 12 90 18V80Q68 74 50 86Z','#8ff5f5')+`<path d="M20 34L40 38M20 48L40 52M60 38L80 34M60 52L80 48" ${st5} style="stroke-width:3"/>`,
undang:()=>`<path d="M50 14V84M22 28H78" ${st5}/>`+pth('M8 54L22 28L36 54Q22 68 8 54Z','#ffd23f')+pth('M64 54L78 28L92 54Q78 68 64 54Z','#ffd23f')+rc5(30,82,40,9,'#8a4f25',4),
cakap:()=>pth('M10 14H90V64H52L34 84V64H10Z','#fff')+`<path d="M24 32H76M24 47H60" ${st5}/>`,
duit:()=>ci5(38,62,26,'#e2a63a')+ci5(60,42,28,'#ffd23f')+tx5('RM',52,0)+`<text x="60" y="52" font-size="25" text-anchor="middle" fill="#7a4a14" font-family="Titan One">RM</text>`,
tolak:()=>ci5(50,50,38,'#fff')+`<path d="M34 34L66 66M66 34L34 66" stroke="#e8233f" stroke-width="13" stroke-linecap="round"/>`,
hati:()=>pth('M50 86C14 60 8 44 12 30C18 12 40 12 50 30C60 12 82 12 88 30C92 44 86 60 50 86Z','#ff5d7a'),
perisai:()=>pth('M50 8L86 20V48Q84 76 50 92Q16 76 14 48V20Z','#35b8ff')+`<path d="M34 50L46 62L68 36" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`,
pedang:()=>pth('M24 10L70 60L60 70L10 24Z','#e6eef2')+pth('M76 10L30 60L40 70L90 24Z','#cfd8dd')+rc5(12,68,24,11,'#8a4f25',4)+rc5(64,68,24,11,'#8a4f25',4),
rumah:()=>rc5(20,44,60,44,'#ffe0a8')+pth('M8 48L50 12L92 48Z','#c8503a')+rc5(42,62,16,26,'#7a4a22',2),
kilang:()=>rc5(64,14,12,40,'#c4202a',2)+pth('M10 88V44L32 58V44L54 58V44L90 58V88Z','#8a97a5')+rc5(20,68,12,10,'#ffd23f',2)+rc5(44,68,12,10,'#ffd23f',2)+rc5(68,68,12,10,'#ffd23f',2),
pingat:()=>pth('M30 8H70L58 44H42Z','#e8233f')+ci5(50,62,27,'#ffd23f')+pth('M50 46L55 57L67 58L58 66L61 78L50 71L39 78L42 66L33 58L45 57Z','#fff8e6'),
bola:()=>ci5(50,50,38,'#fff')+pth('M50 34L65 45L59 63H41L35 45Z','#12292d')+`<path d="M50 34V12M65 45L86 38M59 63L72 81M41 63L28 81M35 45L14 38" ${st5}/>`,
lagu:()=>`<path d="M38 72V20L80 12V62" fill="none" ${st5} style="stroke-width:8"/>`+ci5(27,74,13,'#ff7db0')+ci5(69,64,13,'#ff7db0'),
bendera:()=>`<path d="M20 92V8" ${st5} style="stroke-width:6"/>`+pth('M22 12Q42 4 58 14T90 14V56Q74 64 58 56T22 54Z','#e8233f'),
masa:()=>ci5(50,50,38,'#fff8e6')+`<path d="M50 28V50L66 60" fill="none" ${st5} style="stroke-width:7"/>`,
bom:()=>pth('M50 6L60 30L84 18L74 42L96 52L72 60L80 86L54 72L38 94L34 68L8 72L26 52L6 34L34 34Z','#ff8a1f')+pth('M50 34L56 46L68 50L57 56L54 68L45 58L34 58L41 49L38 38Z','#ffd23f'),
dunia:()=>ci5(50,50,38,'#35b8ff')+pth('M30 26Q46 16 54 28Q56 42 42 46Q24 48 22 40Z','#6cbf55')+pth('M58 52Q78 46 80 58Q74 78 60 78Q50 66 58 52Z','#6cbf55'),
pokok:()=>rc5(43,56,14,34,'#8a5a30',3)+ci5(32,44,19,'#3fa85a')+ci5(68,44,19,'#3fa85a')+ci5(50,29,21,'#5cc46a'),
sekolah:()=>rc5(10,46,80,42,'#ffd9a0')+pth('M28 46L50 20L72 46Z','#c8503a')+rc5(42,62,16,26,'#2d5e72',2)+rc5(18,56,14,12,'#8fdcf5',2)+rc5(68,56,14,12,'#8fdcf5',2)+`<path d="M50 20V4" ${st5}/>`+pth('M50 4H68V13H50Z','#e8233f'),
api:()=>pth('M50 6Q84 38 78 64Q72 92 50 92Q28 92 22 64Q22 46 38 32Q40 46 48 46Q56 30 50 6Z','#ff7a2e')+pth('M50 50Q66 66 60 78Q50 90 40 78Q36 64 50 50Z','#ffd23f'),
bintang:()=>pth('M50 6L62 36L94 38L69 58L78 90L50 72L22 90L31 58L6 38L38 36Z','#ffd23f'),
alat:()=>`<path d="M26 90L66 22" ${st5} style="stroke:#8a5a30;stroke-width:10"/>`+pth('M40 12Q74 6 92 40Q74 26 56 32Z','#cfd8dd'),
padi:()=>`<path d="M50 92Q46 50 62 14M50 92Q40 60 24 30M50 92Q60 64 82 40" fill="none" stroke="#5f9a2a" stroke-width="5"/>`+[[62,16],[58,30],[68,26],[26,32],[34,44],[24,46],[80,42],[70,52],[80,56]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="6" ry="9" fill="#ffc52e" stroke="#12292d" stroke-width="3"/>`).join(''),
warna:t=>ci5(50,50,38,t),huruf:t=>rc5(12,14,76,72,'#fff8e6',12)+tx5(t,t.length>5?58:t.length>3?60:64,t.length>7?14:t.length>5?17:t.length>3?22:t.length>2?28:38),
mata:()=>pth('M6 50Q50 8 94 50Q50 92 6 50Z','#fff')+ci5(50,50,17,'#35b8ff')+ci5(50,50,7,'#12292d')};
const RP5={};const orang=(h,c,f)=>foto('p'+h+c+f,()=>rig({shirt:c||'#1d3a8a',leg:'#1c2333',hat:h||'songkok',skin:f||'#c98a5b',face:h=='tudung'||h=='bun'||h=='long'?'girl':'smile',long:1},.42),{atas:1,r:.25});
const gmb=s=>{if(typeof s=='function')return foto(s.id5||(s.id5='m'+Math.random()),s);const [k,...r]=(s||'').split(':'),t=r.join(':');if(k=='p')return orang(r[0],r[1],r[2]);if(k=='f')return FT[s]||(FT[s]=`<img class="bd" alt="" src="${GBF(t)}">`);if(k=='t'){const o=ST.find(o=>o.id==t);return o?foto(s,()=>{const m=o.mk();return m}):sv5(GB.bintang())}return sv5((GB[k]||GB.bintang)(t))};
/* ===== kad Nota Masa ===== */
const setN=i=>{const L=NOTA[i][1],n=Math.ceil(L.length/6),z=Math.ceil(L.length/n);return Array.from({length:n},(_,k)=>L.slice(k*z,k*z+z))};
function nota(i,o={}){const n0=NOTA[i];if(!n0)return;S.nt=S.nt||{};const SS=setN(i);let s=o.s||0;const K=()=>SS[s],id=()=>i+'.'+s;let bk=new Set(),gm=null;
 const L=LV[i],sudah=()=>SS.filter((_,k)=>S.nt[i+'.'+k]).length,semua=Object.keys(S.nt).length,jum=NOTA.reduce((a,_,k)=>a+setN(k).length,0);
 const lukis=()=>{bk=S.nt[id()]?new Set(K().map((_,k)=>k)):new Set();gm=null;
  pz(`<div class="con nm"><div class="nh"><button data-a="x" class="ar" aria-label="Tutup">${ic('left',24)}</button><div><b class="dq">${esc(L.place)}</b><small>${esc(L.goal)}</small></div><span class="al5" aria-label="Kad dikumpul">${semua}/${jum}</span></div>
  ${SS.length>1?`<div class="st5" role="tablist">${SS.map((_,k)=>`<button data-a="s${k}" class="${k==s?'on':''}">Kad ${k+1}${S.nt[i+'.'+k]?' ✓':''}</button>`).join('')}</div>`:''}
  <div class="gd">${K().map((k,j)=>`<button data-a="g${j}" class="kd ${bk.has(j)?'bk':''}" aria-label="${bk.has(j)?esc(k[1]):'Gambar '+(j+1)}"><span class="gb">${gmb(k[0])}</span><b>${bk.has(j)?esc(k[1]):'?'}</b></button>`).join('')}</div>
  <div class="kt"><span class="gu">${orang(S.hero?'tudung':'hair',S.hero?'#ff7db0':'#e8233f')}</span><div id="kt" aria-live="polite"></div></div>
  <div class="two"><button data-a="c" class="jump" id="kc"></button>${o.jel?`<button data-a="m">${ic('bolt',24)} Jelajah dalam 3D</button>`:''}</div></div>`,F,'pg');cer();btn()};
 const E=j=>$('pz').querySelector(`[data-a="g${j}"]`),kt=h=>$('kt').innerHTML=h;
 const cer=()=>kt(`<p>${esc(n0[0])}</p><p class="ar5">${bk.size<K().length?'Ketik setiap gambar.':'Ketik gambar untuk ulang baca.'}</p>`);
 const btn=()=>{const e=$('kc'),l=K().length-bk.size;e.disabled=l>0;e.innerHTML=`<span>${l>0?`Buka ${l} gambar lagi`:S.nt[id()]?'Uji ingatan sekali lagi':'Uji ingatan!'}</span>`};
 const buka=j=>{const k=K()[j],b=E(j);bk.add(j);b.classList.add('bk');b.querySelector('b').textContent=k[1];b.setAttribute('aria-label',k[1]);$('pz').querySelectorAll('.kd').forEach(z=>z.classList.toggle('kini',z==b));kt(`<h4>${esc(k[1])}</h4><p>${esc(k[2])}</p>`);say(k[1]+'. '+k[2]);btn()};
 const soal=()=>{const j=gm.q[gm.n];gm.m=0;$('pz').querySelectorAll('.kd').forEach(b=>b.classList.remove('ya','tak','tj','kini'));kt(`<h4>Yang mana? ${gm.n+1}/${gm.q.length}</h4><p>${esc(K()[j][3]||K()[j][2])}</p>`);say(K()[j][3]||K()[j][2])};
 const teka=j=>{if(gm.w)return;const r=gm.q[gm.n],b=E(j);if(j==r){if(!gm.m)gm.ok++;b.classList.add('ya');sfx('put');gm.w=1;setTimeout(()=>{if(!b.isConnected||!gm)return;gm.w=0;gm.n++;gm.n<gm.q.length?soal():tamat()},750)}else{gm.m++;sfx('no');b.classList.remove('tak');void b.offsetWidth;b.classList.add('tak');E(r).classList.toggle('tj',gm.m>0)}};
 const tamat=()=>{const n=gm.q.length,k=gm.ok,br=!S.nt[id()];gm=null;if(br){S.nt[id()]=1;S.coin+=5;coinUI()}save();sfx('win');const lg=SS.findIndex((_,q)=>!S.nt[i+'.'+q]);
  $('pz').querySelectorAll('.kd').forEach(b=>b.classList.remove('ya','tak','tj'));kt(`<h4>${k==n?'Ingatan hebat!':k>n/2?'Bagus!':'Dah kenal semuanya!'}</h4><p>${k} daripada ${n} betul kali pertama.${br?' Kad disimpan, +5 syiling.':''}</p>`);
  const e=$('kc');e.disabled=false;e.innerHTML=`<span>${lg>=0?'Kad seterusnya':'Selesai'}</span>`;F.c=()=>{F.c=mula;if(lg>=0){s=lg;lukis()}else F.x()};};
 const mula=()=>{gm={q:shuf(K().map((_,j)=>j)),n:0,ok:0};$('kc').disabled=true;$('kc').innerHTML='<span>Ketik gambar yang betul</span>';$('pz').scrollTop=0;soal()};
 const F={x(){unpz();o.tutup&&o.tutup()},c(){mula()},m(){unpz();jelajah(i,s)},...Object.fromEntries(SS.map((_,k)=>['s'+k,()=>{s=k;lukis()}])),...Object.fromEntries(Array.from({length:12},(_,j)=>['g'+j,()=>gm?teka(j):buka(j)]))};
 lukis()}
