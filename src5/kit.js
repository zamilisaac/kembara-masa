/* ===== alat bersama Tahun 5 ===== */
const wpos=(x,y,k=NZ)=>atP(x*innerWidth,y*innerHeight,k,0),P0=(k=NZ)=>joy&&joy.px!=null?atP(joy.px,joy.py,k,0):null;
const Q5=(q,tm)=>{$('q').innerHTML=esc(q)+(tm?'<div id="tm"><i></i></div>':'');say(q)};
const ok5=(q,x,y,z)=>{rt(q);won(null,x,y,z)},no5=(q,a,t)=>{wr(q,a);lost();toast(t||a,'#ff8b79',2600);say(a)};
const L5=(t,bg='#fff',h=.7,mx=12,w=0,fg='#12292d')=>{const l=tag(t,bg,fg,h,mx);return w?fit(l,w):l};
const kad=(t,w,h,c,o={})=>{const l=L5(t,o.bg||'#fff',o.h||.72,o.mx||10,w*.9);l.position.z=.45;return G(rb(w,h,.45,PM(c,{roughness:.4}),0,0,0,.16),l)};
const muka=(n,y=6,d=26)=>{tp.set(0,y,n?d:d*.9);tl.set(0,y,0)};
/* latar 2D: langit berwarna, bukit, tanah */
const latar=(a,b,o={})=>{const m=decal(mk(4,256,g=>{const l=g.createLinearGradient(0,0,0,256);l.addColorStop(0,a);l.addColorStop(1,b);g.fillStyle=l;g.fillRect(0,0,4,256)}),120,60,0,8,-16,{fog:false,polygonOffset:false});Mg.add(m);
 if(o.bukit)for(let i=0;i<9;i++)Mg.add(el(5+i%3*1.6,2.4+i%2*1.8,2,PM(['#5aa94a','#4c9a52','#76c063'][i%3],{roughness:.95}),-24+i*6,(o.y||0)-.6,-9-(i%2)*2));
 if(o.tanah){const g=mesh(new V.PlaneGeometry(140,40),PM(o.tanah,{roughness:1}),0,o.y||0,-4);g.rotation.x=-Math.PI/2;Mg.add(g)}
 if(o.palma)for(const x of o.palma){const p=PR.palm();p.position.set(x,o.y||0,-5);Mg.add(p)}return m};
const lantai=(c,t)=>{const g=mesh(new V.PlaneGeometry(160,160),t?new V.MeshStandardMaterial({map:tex(t,24),roughness:.95}):PM(c,{roughness:.9}),0,0,0);g.rotation.x=-Math.PI/2;Mg.add(g);return g};
/* wira kita berdiri di (x,y,z) */
const diri=(t,x,y,z,s=.42,r=0,mv=0)=>{H.scale.setScalar(s);H.position.set(x,y,z);H.rotation.set(0,r,0);walk(H,t,mv)};
/* seret benda: it={o,x,y,w,h}; paksi 'y' (papan tegak) atau 'z' (dari atas) */
const seret=(L,dt,drop,ax='y')=>{const k=ax=='y'?NZ:NY,p=P0(k);
 if(p){if(!R.dz){R.dz=1;const it=L.filter(i=>!i.off&&Math.abs(p.x-i.o.position.x)<i.w&&Math.abs(p[ax]-i.o.position[ax])<i.h)[0];if(it){R.dg=it;sfx('pick')}}if(R.dg){const q=R.dg.o.position;q.x=p.x;q[ax]=p[ax]+(ax=='y'?.9:-.9);if(ax=='y')q.z=1.6;else q.y=1.4}}
 else{R.dz=0;if(R.dg){const it=R.dg;R.dg=null;drop(it,it.o.position.x,it.o.position[ax])}}
 for(const i of L)if(i!=R.dg&&!i.off){const q=i.o.position,a=Math.min(1,dt*12);q.x+=(i.x-q.x)*a;q[ax]+=(i.y-q[ax])*a;if(ax=='y')q.z+=(0-q.z)*a;else q.y+=(.3-q.y)*a}};
const buang=(o,v=[0,9,3])=>{(R.fz5=R.fz5||[]).push({o,v:[...v],l:1.4})};
const jatuh=dt=>{if(R.fz5)R.fz5=R.fz5.filter(f=>{f.v[1]-=26*dt;f.o.position.x+=f.v[0]*dt;f.o.position.y+=f.v[1]*dt;f.o.position.z+=f.v[2]*dt;f.o.rotation.z+=dt*5;if((f.l-=dt)<0){Mg.remove(f.o);return false}return true})};
/* imej rasmi */
const RT={},rtx=n=>RT[n]=RT[n]||(()=>{const i=RI[n],t=new V.Texture(i);t.encoding=V.sRGBEncoding;t.anisotropy=8;t.needsUpdate=!!i;return t})();
const jataPlane=(n,w,h)=>{const m=new V.Mesh(new V.PlaneGeometry(w,h),new V.MeshBasicMaterial({map:rtx(n),transparent:true,side:2,toneMapped:false}));return m};
const bendera=(n,w=1.8,h=1.2)=>{const g=G(rb(w+.14,h+.14,.1,'#ffffff',0,0,0,.05));const f=jataPlane(n=='Malaysia'?'my':n,w,h);f.position.z=.09;g.add(f);return g};
const lamp5=()=>{const b=el(.3,.36,.3,PM('#5a6a70'),0,1.75,0),g=G(cyl(.05,.08,1.4,BD,0,.7,0,8),b,cyl(.2,.2,.08,GOLD,0,2.1,0,12));g.userData.b=b;return g};
/* ===== benda ===== */
const kapalO=c=>{const h=plate([[-1.4,.5],[1.5,.6],[1,-.35],[-.95,-.35]],.8,PM('#7a4622'),.08),s=plate([[0,0],[1.15,.35],[.95,1.75],[-.05,1.9]],.05,PM(c,{side:2}),.01),q=plate([[0,0],[-.8,.2],[-.65,1.3],[-.02,1.5]],.05,PM('#fff6e0',{side:2}),.01);s.position.set(.05,.75,0);q.position.set(-.1,.75,0);return G(h,s,q,cyl(.05,.06,2.5,'#5b3319',0,1.5,0,8),rb(2.6,.12,.9,GOLD,.05,.5,0,.04))};
const meriamO=()=>{const b=cyl(.24,.34,1.7,PM('#30363f',{metalness:.6,roughness:.35}),0,.55,.1,18);b.rotation.x=1.15;const g=G(b,rb(.8,.3,1.1,'#7a4622',0,.22,-.1,.06));for(const s of [-1,1]){const w=cyl(.36,.36,.14,'#5b3319',s*.46,.34,-.1,16);w.rotation.z=Math.PI/2;g.add(w)}return g};
const kubuO=(c='#8a5a30')=>{const g=G();for(let i=0;i<7;i++){const x=(i-3)*.42;g.add(cyl(.2,.22,1.7+(i%2)*.18,i%2?c:'#7a4c26',x,.85,.6,8),cone(.21,.3,i%2?c:'#7a4c26',x,1.85+(i%2)*.18,.6,8))}for(const s of [-1,1])g.add(rb(.9,2.3,.9,'#9c6a3a',s*1.35,1.15,-.1,.06),roof(1.3,.6,1.3,'#5b3a1c',s*1.35,2.3,-.1));g.add(rb(3,.14,.1,'#5b3319',0,1.15,.82,.03));return g};
const kotaO=()=>{const s='#b9a68a',g=G(rb(4,2,1.4,s,0,1,0,.06),arch(1,1.1,'#3a2a1c',0,.72));for(let i=0;i<6;i++)g.add(rb(.45,.45,1.4,s,-1.75+i*.7,2.2,0,.04));for(const x of [-2.1,2.1])g.add(cyl(.62,.7,2.9,'#a8957a',x,1.45,0,14),cone(.78,.8,'#b8452f',x,3.3,0,14));return g};
/* alat kebesaran (hlm. 98-101), bentuk ringkas */
const PRK=PM('#e4e9ee',{metalness:.7,roughness:.22}),KUN=PM('#ffd21f',{roughness:.6}),HTM=PM('#17171c',{roughness:.7});
const REGA={
Tengkolok(){const g=G(cyl(.78,.72,.62,HTM,0,0,0,24),cyl(.8,.8,.12,GOLD,0,-.24,0,24));const p=plate([[-.35,0],[.45,0],[.75,.95],[.2,.6],[-.1,.9]],.16,HTM,.03);p.position.set(.15,.25,.2);const q=plate(starP(.3,.5,11),.08,GOLD,.02);q.position.set(0,.02,.8);g.add(p,q,el(.1,.1,.06,'#ff3b4e',0,.02,.88));return g},
'Keris Panjang'(){const b=[];for(let i=0;i<=8;i++)b.push([.13-.012*i+Math.sin(i*1.6)*.045,-.1-i*.2]);for(let i=8;i>=0;i--)b.push([-.13+.012*i+Math.sin(i*1.6)*.045,-.1-i*.2]);const h=tube([[0,0,0],[0,.35,0],[.16,.58,0],[.38,.62,0]],.1,GOLD);return G(plate(b,.05,PRK,.01),rb(.62,.12,.16,GOLD,0,-.02,0,.04),h,el(.08,.08,.08,'#ff3b4e',.4,.62,0))},
Pending(){const g=G(plate([[-1.1,0],[-.75,.5],[.75,.5],[1.1,0],[.75,-.5],[-.75,-.5]],.12,GOLD,.05));for(let i=0;i<8;i++)g.add(el(.09,.09,.06,'#e0213a',Math.sin(i*.785)*.55,Math.cos(i*.785)*.28,.14));g.add(el(.2,.17,.1,'#e0213a',0,0,.16));return g},
'Cogan Alam'(){const g=G(cyl(.06,.06,2,PRK,0,-.5,0,12),el(.42,.42,.42,PRK,0,.75,0));for(let i=0;i<8;i++){const o=el(.1,.12,.06,GOLD,Math.sin(i*.785)*.4,.75,Math.cos(i*.785)*.4);g.add(o)}const m=mesh(new V.TorusGeometry(.2,.045,8,20,4.2),GOLD,0,1.32,0);m.rotation.z=2.6;g.add(m,cyl(.1,.1,.1,GOLD,0,-1.5,0,12));return g},
Cokmar(){const g=G(cyl(.055,.07,1.9,PRK,0,-.4,0,12),el(.4,.5,.4,PRK,0,.75,0));for(let i=0;i<8;i++){const o=rb(.05,.9,.12,PRK,Math.sin(i*.785)*.36,.75,Math.cos(i*.785)*.36,.02);o.rotation.y=i*.785;g.add(o)}g.add(el(.1,.1,.1,GOLD,0,1.28,0));return g},
'Payung Ubur-ubur'(){const g=G(cyl(.045,.045,2.4,'#6b3a18',0,-.4,0,8),cone(1.15,.55,KUN,0,.95,0,20),cyl(1.15,1.12,.32,KUN,0,.52,0,20));for(let i=0;i<16;i++)g.add(rb(.1,.16,.03,GOLD,Math.sin(i*.393)*1.13,.3,Math.cos(i*.393)*1.13,.01));const m=mesh(new V.TorusGeometry(.13,.03,8,18,4.4),GOLD,0,1.38,0);m.rotation.z=2.5;g.add(m);return g},
'Tombak Berambu'(){const g=G(cyl(.045,.045,2.4,'#5b2a14',0,-.4,0,8));for(const [x,h] of [[0,.75],[-.22,.5],[.22,.5]])g.add(plate([[x-.07,.8],[x+.07,.8],[x,.8+h]],.05,PRK,.01));g.add(rb(.62,.08,.1,PRK,0,.8,0,.03),cyl(.16,.24,.3,'#e0213a',0,.55,0,12));return g},
Gandik(){const t=mesh(new V.TorusGeometry(.8,.09,10,34,Math.PI),PRK,0,-.2,0),g=G(t);for(let i=0;i<7;i++){const a=.35+i*.41;g.add(el(.09,.15+(3-Math.abs(i-3))*.06,.07,PM('#c9f3ff',{metalness:.2,roughness:.05}),Math.cos(a)*.82,-.2+Math.sin(a)*.92,.05))}return g}};
/* dunia tambahan */
