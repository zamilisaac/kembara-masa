/* ===== dunia ===== */
const WC={};let W=null,H=null,hk='',Mg=null,guest=[],B=null;
function world(i){
 if(WC[i])return WC[i];const g=G();
 const gm=mesh(new V.PlaneGeometry(200,120),new V.MeshStandardMaterial({map:tex(GR[i](),200/9.6,120/9.6),roughness:.92}),0,0,i==1||i==2?56.5:20);gm.rotation.x=-Math.PI/2;g.add(gm);LM[WB[i]](g);
 if(i==1||i==2){const f=mesh(new V.PlaneGeometry(200,60),PM(i==1?'#5fa85a':'#6fae62',{roughness:1}),0,.05,i==1?-57:-50);f.rotation.x=-Math.PI/2;g.add(f)}
 const k=[['palm','palm','pot','crate'],['palm','palm','bush','crate'],['palm','palm','bush','bench'],['lamp','lamp','bush','bench'],['pot','pot','bush','bush'],['palm','palm','pot','pot'],['pot','pot','bush','bush'],['palm','palm','bench','pot']][i];
 (i==5?[[-13,-2.6],[14,-2.6],[-20.5,9],[20.5,9]]:[[-13,1],[13,3],[-13,8],[13,10]]).forEach((p,j)=>{const o=PR[k[j]]();o.position.set(p[0],0,p[1]);g.add(o)});return WC[i]=g}
const setWorld=i=>{const w=world(i);if(W==w)return;if(W)scene.remove(W);W=w;scene.add(w);const k=SKY[i],c=skc.getContext('2d'),g=c.createLinearGradient(0,0,0,256);g.addColorStop(0,k[0]);g.addColorStop(.5,k[1]);g.addColorStop(1,k[1]);c.fillStyle=g;c.fillRect(0,0,4,256);skt.needsUpdate=true;cm.color.set(k[2]);cm.emissive.set(k[2]);sun.color.set(k[3]);sun.intensity=k[4]*(i=='hub'?1:.8);hemi.intensity=i=='hub'?.5:.5;scene.fog=new V.Fog(k[1],50,150)};
const setHero=()=>{const n=S.hero+JSON.stringify(S.up);if(n==hk)return;if(H)scene.remove(H);H=hero(S.hero);scene.add(H);hk=n};
const clear=()=>{if(R.hr&&H)H.userData.aR.remove(R.hr);if(W)W.visible=true;if(Mg){scene.remove(Mg);lepas(Mg)}Mg=G();scene.add(Mg);guest.forEach(o=>scene.remove(o));guest=[];if(B)scene.remove(B);B=null};
/* teks 2 baris dalam dunia */
const tag=(t,bg='#fff',fg='#12292d',h=.85,mx=0)=>{const L=mx?t.split(' ').reduce((a,w)=>{const z=a.length-1;(a[z]+' '+w).trim().length<=mx?a[z]=(a[z]+' '+w).trim():a.push(w);return a},['']).filter(Boolean):t.length>12&&t.includes(' ')?(()=>{const w=t.split(' ');let a='',i=0;while(i<w.length-1&&(a+w[i]).length<t.length/2+1)a+=(a?' ':'')+w[i++];return[a||w[i++],w.slice(i).join(' ')]})():[t];
 const cw=Math.max(...L.map(x=>x.length))*31+50,ch=20+L.length*56,c=mk(cw,ch,g=>{g.fillStyle=bg;const r=20;g.beginPath();g.moveTo(r,0);g.arcTo(cw,0,cw,ch,r);g.arcTo(cw,ch,0,ch,r);g.arcTo(0,ch,0,0,r);g.arcTo(0,0,cw,0,r);g.fill();g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';L.forEach((x,i)=>{let s=50;do{g.font=s+'px "Titan One",Impact,sans-serif';s-=2}while(g.measureText(x).width>cw-24);g.fillText(x,cw/2,40+i*56)})});
 const s=new V.Sprite(new V.SpriteMaterial({map:tex(c),transparent:true,depthTest:false,toneMapped:false}));const k=h*(L.length>1?.45+L.length*.6:1);s.scale.set(k*cw/ch,k,1);s.renderOrder=9;return s};
const add=(o,x,y,z)=>{o.position.set(x,y,z);Mg.add(o);return o};
const fl=[];const pop=(t,x,z,c='#ffd23f')=>{if(R.ph=='mini'&&t.length>10)return toast(t,c);const s=tag(t,c,'#12292d',.9);scene.add(s);if(R.sc){s.scale.multiplyScalar(.62)}s.position.set(x,R.sc?2.6:3.6,z);fl.push({s,l:1.1})};
const ring=(r,c)=>{const o=new V.Mesh(new V.RingGeometry(r-.28,r,40),new V.MeshBasicMaterial({color:c,transparent:true,opacity:.9,toneMapped:false}));o.rotation.x=-Math.PI/2;return o};
const arrow=(()=>{const g=G(cyl(.01,.42,.9,PM('#ff5d47',{emissive:'#ff5d47',emissiveIntensity:.6}),0,0,1.75,4));g.children[0].rotation.x=Math.PI/2;g.children[0].castShadow=false;g.visible=false;scene.add(g);return g})();

/* ===== pemain ===== */
let X=0,Z=9,vx=0,vz=0,joy=null,keys={},inv=0,slow=0,snap=true,shake=0;
const KM={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1],a:[-1,0],d:[1,0],w:[0,-1],s:[0,1]};
addEventListener('keydown',e=>{if(KM[e.key]){keys[e.key]=1;if(R.ph!='title')e.preventDefault()}});addEventListener('keyup',e=>delete keys[e.key]);addEventListener('blur',()=>{keys={};joy=null;$('joy').hidden=true});
cv.onpointerdown=e=>{joy={x:e.clientX,y:e.clientY,px:e.clientX,py:e.clientY,a:0,b:0,id:e.pointerId};try{cv.setPointerCapture(e.pointerId)}catch(x){}if(R.ph!='title'&&R.ph!='end'){$('joy').hidden=false;$('joy').style.left=joy.x+'px';$('joy').style.top=joy.y+'px';$('joy').firstChild.style.transform=''}};
cv.onpointermove=e=>{if(!joy||e.pointerId!=joy.id)return;joy.px=e.clientX;joy.py=e.clientY;let a=e.clientX-joy.x,b=e.clientY-joy.y;const d=Math.hypot(a,b),m=Math.min(1,d/42);if(d<6){joy.a=joy.b=0;return}joy.a=a/d*m;joy.b=b/d*m;$('joy').firstChild.style.transform=`translate(${joy.a*34}px,${joy.b*34}px)`;if(R.hint){R.hint=0;bot('')}};
cv.onpointerup=cv.onpointercancel=()=>{joy=null;$('joy').hidden=true};
const near=(o,r)=>Math.hypot(o.position.x-X,o.position.z-Z)<r;

/* ===== aliran ===== */
const later=(t,f)=>{R.wait=t;R.next=f};
function title(){
 try{speechSynthesis.cancel()}catch(e){}
 if(!WC.hub)hub();R={ph:'title',t:0};clear();setWorld('hub');W.visible=true;setHero();setPet();[1].forEach(k=>{const o=hero((S.hero+k)%2);guest.push(o);scene.add(o)});litPips();
 $('ui').className='menu';$('goal').hidden=true;$('pw').hidden=true;coinUI();$('q').innerHTML='';big('');$('big').style.top='6px';$('big').innerHTML=LOGO;$('bH').hidden=true;$('bY').hidden=false;snap=true;
 if(!S.hp){if(HB.cur!=0)showIsle(0);const pick=h=>{S=fresh();S.hero=h;S.hp=1;save();sfx('up');title()};return bot(`<div class="con"><div class="era"><span>Maharaja Lupa pecahkan Jam Malaysia!</span><br>Kutip ${ST.length} serpihan masa yang hilang.</div><div class="dock" style="grid-template-columns:1fr 1fr"><button data-a="0" style="min-height:72px">${ic('kid',34)}<i style="font-size:19px">Lelaki</i></button><button data-a="1" style="min-height:72px">${ic('kid2',34)}<i style="font-size:19px">Perempuan</i></button></div></div>`,{0:()=>pick(0),1:()=>pick(1)})}
 if(U.i==null||S.clr[U.i]){const n=LV.findIndex((_,i)=>!S.clr[i]);if(n>=0&&!U.k){U.i=n;U.c=LV[n].ch}}menu();rehat();if(!PZ&&(Object.keys(S.clr).length||HD.n))hadiah(1)}
const today=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()},yest=()=>{const d=new Date();d.setDate(d.getDate()-1);return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
/* cabaran harian: 5 soalan, yang pernah salah didahulukan */
function daily(){const c=LV.map((_,i)=>i).filter(i=>LV[i].mini&&S.clr[i]),i=c.length?harianLemah():3;warp(i,()=>miniGo(i,1))}
function dailyWin(){const t=today(),nw=S.day.d!=t;if(nw){S.day={d:t,n:S.day.d==yest()?S.day.n+1:1};S.coin+=10}save();clear();R={ph:'shop',i:R.i,t:0};X=0;Z=7;coinUI();goal('Cabaran harian');$('big').style.top='14%';big(nw?S.day.n+' hari':'Bagus!',nw?(S.day.n>1?'berturut-turut! +10 syiling':'Mula hari ini! +10 syiling'):'Jumpa lagi esok');sfx('win');bot('<button data-a="m">Makmal masa</button>',{m:title})}
/* album pelekat 3D */
function album(i){const n=ST.length,s=ST[i],h=S.al[s.id];if(R.ph!='album'){clear();setWorld(6);R={ph:'album',t:0};$('bH').hidden=false;snap=true}clear();
 Mg.add(cyl(1.7,1.9,.5,'#0a4a52',0,.25,6,40),cyl(1.72,1.72,.1,GOLD,0,.52,6,40));const o=s.mk();o.scale.setScalar(s.s);if(!h)o.traverse(m=>{if(m.isMesh||m.isSprite){m.material=PM('#1d3b42',{roughness:1});m.castShadow=false}});const g=G(o);g.position.set(0,.57,6);Mg.add(g);R.item=g;
 $('ui').className='';$('goal').hidden=false;goal('Jam Malaysia',0,0);$('goal').innerHTML=ic('clk')+' '+Object.keys(S.al).length+'/'+n;coinUI();$('big').style.top='11%';big('');$('big').innerHTML=h?`<span style="font-size:${s.n.length>16?.44:.6}em">${s.n}</span><small>${s.f}</small>`:`<span style="font-size:.6em">?</span><small>${s.id[0]=='n'?'Pasang peta negeri':s.id[0]=='e'?'Susun garis masa':s.id[0]=='p'?'Bina tiang negara':LV[+s.id.slice(1)].place}</small>`;if(h&&R.seen!=i)say(s.n);R.seen=i;
 bot(`<button data-a="a" class="ar" aria-label="Sebelum">${ic('left',26)}</button><button data-a="m">Makmal</button><button data-a="z" class="ar" aria-label="Seterusnya">${ic('right',26)}</button>`,{a:()=>album((i+n-1)%n),z:()=>album((i+1)%n),m:title})}
$('bH').onclick=title;$('bY').onclick=()=>{save();location.href='../index.html'};
function level(i){U={c:LV[i].ch,i,k:1};warp(i,()=>LV[i].mini?miniGo(i):enter(i))}
function enter(i){
 S.lv=i;if(CH[LV[i].ch].l[0]==i)S.ok=S.ask=0;save();clear();setWorld(LV[i].w);setHero();$('bH').hidden=false;$('big').style.top='30%';bot('');setPet();
 U.k=0;$('ui').className=LV[i].ch==0||i==9?'old':'';$('pw').hidden=true;
 R={ph:'mission',pw:0,land:calm?0:.75,i,t:0,k:0,carry:[],n:LV[i].n,items:[],bombs:[],coins:[],roll:[],bt:3,trail:[],hint:i==0};X=0;Z=9.5;vx=vz=0;inv=1.5;slow=0;snap=true;
 for(let j=0;j<12;j++){const g=coinO();add(g,-9+(j%6)*3.6,.8,5+(j>5?5.3:0)+(j%2)*1.4);R.coins.push(g)}
 B=boss(LV[i].bm);scene.add(B);B.userData.s=B.scale.x;R.bx=8;R.bz=3;
 MS[i].start();charge(0);goal(LV[i].goal,0,R.n);coinUI();$('q').innerHTML='';big(LV[i].place,LV[i].when);beep(392,523,659);say(LV[i].place+'. '+LV[i].goal);R.bigT=1.7;
 if(R.hint)bot('<div class="w">Seret untuk berlari</div>')}
const step=()=>{R.k++;charge(.16);mood('joy',1.2);goal(LV[R.i].goal,R.k,R.n);sfx(R.i==3?'paper':'put');if(R.i==3)beep(784,1047);burst(X,2,Z);if(R.k>=R.n){MS[R.i].done&&MS[R.i].done();finish()}};
function finish(){const l=LV[R.i];R.ph='stamp';arrow.visible=false;$('q').innerHTML='';R.carry.forEach(o=>Mg.remove(o));R.carry=[];big(l.date,l.fact);sfx('win');say(l.say);shake=.5;burst(0,3,3);later(3.8,win)}
function hurt(kb=1){if(inv>0)return false;inv=2;shake=.35;sfx('hurt');mood('sad',1.2);const d=Math.hypot(X-R.bx,Z-R.bz)||1;vx=(X-R.bx)/d*9*kb;vz=(Z-R.bz)/d*9*kb;if(S.coin){S.coin--;coinUI()}burst(X,1.5,Z);MS[R.i].hit&&MS[R.i].hit();return true}

/* bawa barang atas kepala */
const take=(o,e)=>{e.held=1;R.carry.push(o);o.userData.e=e;sfx('pick')};
const drop=(home)=>{const o=R.carry.pop();if(!o)return;const e=o.userData.e;e.held=0;e.cd=1.2;o.position.set(home?e.x:Math.max(-9,Math.min(9,X)),e.y,home?e.z:Math.min(12,Z+.2))};
const REG={'Tanah Melayu':'#ff8a3c',Singapura:'#ff5d7a',Sarawak:'#ffd23f',Sabah:'#46b6ff',Brunei:'#7bd35c',Thailand:'#b98cff',Filipina:'#2fc7b8'};
const base=(w,d,x,z,t,c='#0a4a52')=>{add(rb(w,.3,d,c,0,.15,0,.1),x,.1,z);const s=tag(t,'#07363d','#ffd23f',.8);add(s,x,4.7,z-1)};
const who=(l,x,z,f=0)=>{const o=rig({face:'calm',...l});add(o,x,0,z);o.rotation.y=f;return o};
const LK=[{shirt:'#7a3fa0',leg:'#3a2350',hat:'tudung',hc:'#ffb02e',skin:'#c98a5b',skirt:1,long:1},{shirt:'#2f8f7f',leg:'#4a3a2a',hat:'straw',skin:'#a86b42'},{shirt:'#ff9f1c',leg:'#5b3a10',hat:'hair',skin:'#c98a5b'},{shirt:'#ef6fa0',leg:'#5b2546',hat:'bun',skin:'#edc199',skirt:1},{shirt:'#f3f3f3',leg:'#26344d',hat:'songkok',skin:'#b97a4c'},{shirt:'#2c6fbb',leg:'#1e2b45',hat:'cap',skin:'#a86b42'}];
const chase=(sp,dt)=>{sp*=TS();const d=Math.hypot(X-R.bx,Z-R.bz);R.rest=(R.rest||0)-dt;const a=R.rest>0?[Math.sin(R.t*.7)*8,3+Math.cos(R.t*.5)*3]:[X,Z],e=Math.hypot(a[0]-R.bx,a[1]-R.bz)||1;R.bx+=(a[0]-R.bx)/e*sp*dt;R.bz+=(a[1]-R.bz)/e*sp*dt;if(d<(R.map?1:1.5)&&R.rest<=0&&hurt())R.rest=4};
const bomb=(c,every,dt)=>{dt*=TS();R.bt-=dt;if(R.bt<0){R.bt=every;const x=X+vx*.5+(Math.random()-.5)*3,z=Math.max(1,Math.min(12,Z+vz*.5+(Math.random()-.5)*3)),r=ring(1.5,'#ff2d2d'),b=el(.7,.7,.7,PM(c,{roughness:.15}),0,0,0);add(r,x,.12,z);add(b,x,15,z);R.bombs.push({r,b,t:0});sfx('fall')}
 R.bombs=R.bombs.filter(b=>{b.t+=dt;const q=b.t/1.35;b.b.position.y=.5+14*(1-q*q);b.r.scale.setScalar(1.25-q*.25);if(q<1)return true;sfx('boom');burst(b.b.position.x,.6,b.b.position.z);if(near(b.b,1.6)&&hurt(.4))slow=1.2;Mg.remove(b.b,b.r);return false})};

const ledM=o1=>({/* pimpin orang keliru */
 start(){base(6.5,2.6,0,1.6,o1.sign);R.ring=ring(2.4,'#ffd23f');add(R.ring,0,.34,2.2);add(rb(3,1,1,'#8a5a34',0,0,0,.08),0,.8,.7);
  [[-9,5],[-5.5,10],[-1,12.3],[5,11],[9,7.5],[6,4.6]].forEach(([x,z],i)=>{const o=who(LK[i],x,z),q=tag(o1.no,'#ff8b79','#12292d',1);q.position.y=7.2;q.scale.multiplyScalar(2.1);o.add(q);R.items.push({o,q,x,z,s:0})})},
 tick(dt){R.trail.unshift([X,Z]);R.trail.length=Math.min(R.trail.length,400);if(!R.sp||Math.hypot(X-R.sp[0][0],Z-R.sp[0][1])>.35){R.sp=R.sp||[];R.sp.unshift([X,Z]);R.sp.length=Math.min(R.sp.length,60)}
  const F=R.items.filter(e=>e.s==1);
  for(const e of R.items){e.cd=(e.cd||0)-dt;let tx,tz,sp=6.6;if(!e.s){if(e.cd<0&&near(e.o,1.5)){e.s=1;sfx('pick')}tx=e.x+Math.sin(R.t*.6+e.x)*1.2;tz=e.z+Math.cos(R.t*.5+e.z)*.7;sp=1.6}
   else if(e.s==1){const q=R.sp[Math.min(R.sp.length-1,(F.indexOf(e)+1)*4)];tx=q[0];tz=q[1];sp=8}else{tx=e.hx;tz=e.hz;sp=4}
   const p=e.o.position,a=tx-p.x,b=tz-p.z,d=Math.hypot(a,b),m=d>.15;if(m){const k=Math.min(1,sp*dt/d);p.x+=a*k;p.z+=b*k;turn(e.o,Math.atan2(a,b),.2)}else if(e.s==2)turn(e.o,0,.1);walk(e.o,R.t+e.x,m)}
  if(Z<4.4&&Math.abs(X)<3.4&&F.length)F.forEach(e=>{e.s=2;e.hx=-4.6+R.k*1.85;e.hz=.2+(R.k%2)*.2;e.o.remove(e.q);const q=tag(o1.yes,'#7be08b','#12292d',.8);q.position.y=7;q.scale.multiplyScalar(1.7);e.o.add(q);step()});
  if(R.ph=='mission')chase(2.9,dt)},
 hit(){R.items.filter(e=>e.s==1).slice(-3).forEach(e=>{e.s=0;e.cd=1.5})},
 aim(){return R.items.filter(e=>e.s==1).length>=2||!R.items.some(e=>!e.s)?[0,2]:null}});
const seqM=o1=>({/* garis masa */
 start(){o1.E.forEach((e,i)=>{const x=o1.x0+i*3;add(rb(1.9,1,1.9,'#0a4a52',0,.5,0,.12),x,0,1.5);add(rb(2.1,.2,2.1,'#fff',0,0,0,.08),x,1.08,1.5);add(tag(e[0],'#ffd23f','#12292d',.62),x,.62,3)});
  const P=o1.P;
  o1.E.forEach((e,i)=>{const o=G(this.pic(i)),t=tag(e[1],'#fff','#12292d',.66,o1.mx||0);t.position.y=o1.th?o1.th+t.scale.y/2-.3:1.75;o.add(t);add(o,P[i][0],.2,P[i][1]);R.items.push({o,i,x:P[i][0],y:.2,z:P[i][1]})})},
 pic:o1.pic,done:o1.done,
 tick(dt){for(const e of R.items){e.cd=(e.cd||0)-dt;if(!e.held&&!e.put&&!R.carry.length&&e.cd<0&&near(e.o,1.5)){take(e.o,e);say(o1.E[e.i][1])}}
  if(R.carry[0]&&Z<3.5){const o=R.carry[0],e=o.userData.e,k=Math.round((X-o1.x0)/3);if(k>=0&&k<o1.E.length&&Math.abs(X-(o1.x0+k*3))<1.2){if(k==e.i){R.carry=[];e.put=1;o.position.set(o1.x0+k*3,1.2,1.5);award((o1.E==EVT?'e':'p')+e.i);step()}else if(!(e.bad>0)){e.bad=1.5;R.err=(R.err||0)+1;pop(e.i<k?'Lebih awal!':'Lebih lewat!',X,Z,'#ff8b79');sfx('no')}}e.bad=(e.bad||0)-dt}
  if(R.ph!='mission')return;
  const ed=dt*TS();R.bt-=ed;if(R.bt<0){R.bt=3.4;const l=Math.random()<.5,n=R.rn=!R.rn,o=G(el(1.05,1.05,1.05,PM(o1.rl[+n][1],{roughness:.9,flatShading:true}),0,1.05,0),tag(o1.rl[+n][0],'#12292d','#fff',.7));o.children[1].position.y=2.7;add(o,l?-15:15,0,Math.max(5,Math.min(12,Z)));R.roll.push({o,v:l?5.5:-5.5})}
  R.roll=R.roll.filter(r=>{r.o.position.x+=r.v*ed;r.o.children[0].rotation.z-=r.v*ed;if(near(r.o,1.5)){R.bx=r.o.position.x;R.bz=r.o.position.z;hurt()}if(Math.abs(r.o.position.x)>16){Mg.remove(r.o);return false}return true});
  R.bx=0;R.bz=-3.5},hit(){drop()},
 aim(){return null}});
/* ===== lima misi ===== */
const MS=[
{/* satukan wilayah */
 start(){base(9.6,2.6,0,1.6,'TUNKU ABDUL RAHMAN');add(cyl(.05,.07,1.6,'#222',0,0,0,8),0,1,.4);add(el(.18,.25,.18,'#c9d0d8',0,0,0),0,1.95,.4);R.slot=0;
  [['Sabah',-8.5,5],['Thailand',-5,8],['Sarawak',8.5,6],['Singapura',4.5,11],['Filipina',9,11],['Brunei',-9,11.5],['Tanah Melayu',5,6]].forEach(([n,x,z])=>{const m=PM(REG[n],{roughness:.45}),sh=G();RG[n].forEach(p=>{const q=new V.Shape();for(let i=0;i<p.length;i+=2)q[i?'lineTo':'moveTo'](p[i]/100,p[i+1]/100);q.closePath();sh.add(mesh(new V.ExtrudeGeometry(q,{depth:.24,bevelEnabled:true,bevelSize:.02,bevelThickness:.03,bevelSegments:1}),m,0,0,0))});sh.rotation.x=-1.05;sh.position.y=.5;const o=G(G(cyl(.95,1.05,.22,'#0b3b45',0,-.62,0,28),cyl(.98,.98,.06,GOLD,0,-.5,0,28),sh),tag(n,'#fff','#12292d',.72));o.children[1].position.y=1.75;add(o,x,.75,z);R.items.push({o,n,x,y:.75,z,ok:n!='Thailand'&&n!='Filipina'})})},
 tick(dt){for(const e of R.items){e.cd=(e.cd||0)-dt;if(!e.held&&!e.put&&!R.carry.length&&e.cd<0&&near(e.o,1.5)){take(e.o,e);say(e.n)}}
  if(R.carry[0]&&Z<3.6&&Math.abs(X)<5.4){const o=R.carry[0],e=o.userData.e;if(e.ok){R.carry=[];e.put=1;e.held=0;o.position.set(-3.7+R.slot++*1.85,1,1.7);o.children[1].position.y=1.5+(R.slot%2)*.75;step()}else{drop(true);pop('Bukan!',X,Z,'#ff8b79');sfx('no')}}
  chase(2.7,dt)},hit(){drop()},
 aim(){if(R.carry.length)return[0,2];return null}},
ledM({sign:'Pengerusi: DONALD STEPHENS',no:'?',yes:'Faham!'}),
{/* suara rakyat */
 start(){base(7,2.6,0,1.6,'SURUHANJAYA COBBOLD');add(rb(1.9,1.7,1.4,'#2c8fd1',0,0,0,.14),0,1.1,1.7);add(rb(1,.1,.25,'#07363d',0,0,0,.03),0,2,1.7);
  const s=tag('SABAH','#46b6ff','#12292d',1);add(s,-7,3.9,3.4);const s2=tag('SARAWAK','#ffd23f','#12292d',1);add(s2,7,3.9,3.4);
  [[-9.4,5.4],[-6,7.6],[-9.4,10],[-4.6,11.6],[9.4,5.4],[6,7.6],[9.4,10],[4.6,11.6]].forEach(([x,z],i)=>{const o=who(LK[(i*5+1)%6],x,z,x<0?.5:-.5),m=this.mail(x<0);m.position.set(x,3.5,z);Mg.add(m);R.items.push({o,m,x,z,y:3.5})})},
 mail(a){const g=G(rb(1.1,.75,.14,a?'#8fd4ff':'#ffe48a',0,0,0,.05));const t=decal(mk(110,75,c=>{c.strokeStyle='#12292d';c.lineWidth=6;c.strokeRect(3,3,104,69);c.beginPath();c.moveTo(4,6);c.lineTo(55,44);c.lineTo(106,6);c.stroke()}),1.05,.7,0,0,.08);g.add(t);return g},
 tick(dt){for(const e of R.items){e.cd=(e.cd||0)-dt;walk(e.o,R.t+e.x,false);if(e.put)continue;if(!e.held){e.m.rotation.y=calm?0:Math.sin(R.t*2+e.x)*.5;if(e.cd<0&&R.carry.length<3&&near(e.o,1.6))take(e.m,e)}}
  if(R.carry.length&&Z<4&&Math.abs(X)<3.8)while(R.carry.length&&R.ph=='mission'){const o=R.carry.pop();o.userData.e.put=1;Mg.remove(o);step()}
  if(R.ph=='mission')chase(3.1,dt)},
 hit(){while(R.carry.length)drop(true)},aim(){return R.carry.length>2||!R.items.some(e=>!e.put&&!e.held)?[0,2]:null}},
{/* tandatangan */
 start(){base(5,2.4,0,1.4,'PERJANJIAN MALAYSIA');add(rb(3.6,1,1.4,'#7a4a2a',0,0,0,.08),0,.8,1);this.paper=G(rb(1.5,1.9,.12,'#fffdf0',0,0,0,.05));this.paper.children[0].material=PM('#fffdf0',{emissive:'#fff2b0',emissiveIntensity:.3});this.paper.add(decal(text('MA63',128,64,'','#d9202e',.9),1.3,.65,0,.5,.08));Mg.add(this.paper);R.carry=[this.paper];
  [['Britain',-8.8,4.6],['Tanah Melayu',-7.6,10.5],['Sabah',-2.4,12.2],['Brunei',3.4,11.6],['Sarawak',8.8,9.4],['Singapura',8,4.4]].forEach(([n,x,z],i)=>{const o=who(LK[[5,4,2,4,0,3][i]],x,z,-x*.05),q=tag(n,REG[n]||'#ffffff','#12292d',.8);add(q,x,3.6,z);R.items.push({o,q,n,x,z})})},
 tick(dt){for(const e of R.items){if(e.go){e.o.position.x+=3*dt;e.q.position.x+=3*dt;turn(e.o,1.57,.2);walk(e.o,R.t,true);if(e.o.position.x>17)e.o.visible=e.q.visible=false;continue}walk(e.o,R.t+e.x,false);turn(e.o,Math.atan2(X-e.x,Z-e.z),.1);
   if(!e.ok&&near(e.o,1.7)){if(e.n=='Brunei'){e.go=1;pop('Tidak sertai!',e.x,e.z,'#ff8b79');sfx('no');say('Brunei tidak menyertai')}else{e.ok=1;const L=rb(.95,.1,.05,'#1b2f86',0,-.05-R.k*.17,.09,.02);this.paper.add(L);Mg.remove(e.q);e.q=tag(e.n+' ✓','#7be08b','#12292d',.8);add(e.q,e.x,3.6,e.z);say(e.n+' setuju');step()}}}
  if(R.ph=='mission'){R.bx=Math.sin(R.t*.5)*6;R.bz=-1.2;bomb('#14286b',1.5,dt)}},aim(){return null}},
seqM({E:EVT,x0:-7.5,P:[[4,8.5],[-8,6],[8.6,6],[-4,11.8],[9,11.6],[-1.2,6.4]],rl:[['KONFRONTASI','#7a5b8f'],['TUNTUTAN SABAH','#a8553f']],pic:function(i){if(i==0)return G(cyl(.4,.5,.2,'#222',0,.1,0),cyl(.06,.06,.8,'#888',0,.55,0,8),el(.32,.42,.32,PM('#d5dbe2',{metalness:.4}),0,1.1,0));
  if(i==1){const g=G();[-.5,.05,.6].forEach((x,j)=>{const r=rig({...LK[j],face:'smile'},.22);r.position.x=x;g.add(r)});return g}
  if(i==2)return G(rb(1.2,1,1,'#2c8fd1',0,.5,0,.1),rb(.7,.08,.16,'#07363d',0,1.02,0,.03),(()=>{const m=MS[2].mail(true);m.scale.setScalar(.8);m.position.y=1.25;return m})());
  if(i==3)return G(rb(1.1,1.35,.35,'#c9553d',0,.7,0,.06),rb(1,1.25,.3,'#fff',.08,.7,0,.03),rb(.75,.12,.05,'#ffd23f',0,1,.19,.02),rb(.75,.12,.05,'#ffd23f',0,.75,.19,.02));
  if(i==4)return G(rb(1.1,1.4,.12,'#fffdf0',0,.75,0,.05),decal(text('MA63',128,64,'','#d9202e',.9),1,.5,0,1.1,.08),rb(.7,.07,.05,'#1b2f86',0,.7,.08,.02),rb(.7,.07,.05,'#1b2f86',0,.5,.08,.02));
  const f=mesh(new V.PlaneGeometry(1.5,.75),new V.MeshStandardMaterial({map:tex(flagC()),side:2}),.75,1.15,0);return G(cyl(.05,.06,1.6,'#e8ecee',0,.8,0,8),f)}})];

/*LV2*/
/* ===== lawan bos: lari ke jawapan ===== */
function fight(dq){
 const er=R.err||0;
 const i=R.i,c=CH[LV[i].ch].l,last=c[c.length-1]==i,old=[];LV.forEach((l,j)=>{if(j!=i&&(c.includes(j)&&j<i||S.clr[j]))l.q.forEach(q=>old.push(q))});
 const own=[LV[i].q[0],...shuf(LV[i].q.slice(1))],o2=shuf(old).sort((a,b)=>(S.miss[b[0]]||0)-(S.miss[a[0]]||0)),q=last?[...own.slice(0,5),...o2.slice(0,3)]:[...own.slice(0,i>4?5:4),...o2.slice(0,1)];
 clear();B=boss(LV[i].bm);scene.add(B);B.userData.s=B.scale.x;const Q=dq?[...dq]:q;R={ph:'boss',i,t:0,q:Q,n:Q.length,dq,err:er,cb:0,pw:.34,k:0,h:3+S.up.heart,pads:[],coins:[],carry:[],bombs:[],roll:[],seen:{}};X=0;Z=11;vx=vz=0;inv=0;snap=true;bot('');big(LV[i].boss,TAUNT[LV[i].bm]);say(TAUNT[LV[i].bm]);$('ui').className=LV[i].ch==0||i==9?'old':'';charge(0);R.bigT=1.7;sfx('roar');coinUI();goal('',0,R.n);later(1.8,ask)}
function ask(){
 R.pads.forEach(p=>Mg.remove(p.g));R.pads=[];const q=R.q[0];R.cur=q;R.tm=14;R.lock=0;$('q').innerHTML=q[0]+'<div id="tm"><i></i></div>';say(q[0]);Z=Math.max(Z,10.2);
 shuf(q.slice(1,4)).forEach((t,j)=>{const c=['#46b6ff','#ffd23f','#ff8bc0'][j],b=rb(3,.35,2.6,PM(c),0,.2,0,.14),l=tag(t,'#fff','#12292d',.85,11),f=ring(1.2,'#ffffff');if(l.scale.x>3.3)l.scale.multiplyScalar(3.3/l.scale.x);l.position.set(0,.9+l.scale.y/2,-1.2);f.position.y=.42;f.scale.setScalar(.01);let L=l;if(q[4]){L=flagO(t);L.position.set(0,1.5,-1.2);L.scale.setScalar(1.2)}const g=G(b,L,f);add(g,(j-1)*3.5,0,7);R.pads.push({g,b,f,t,c:0})})}
function choose(p){
 const q=R.cur,ok=p&&p.t==q[1],id=q[0];ok?rt(id):wr(id,q[1]);R.lock=1;if(!R.seen[id]){R.seen[id]=1;S.ask++;if(ok)S.ok++}R.q.shift();if(ok&&R.aj&&R.aj.g&&(R.ul=(R.ul||0)+1)<4){R.q.splice(Math.min(2,R.q.length),0,q);R.n++}
 R.pads.forEach(x=>{const good=x.t==q[1];x.b.material=PM(good?'#4fd66b':'#8a949c',good?{emissive:'#4fd66b',emissiveIntensity:.5}:{});x.fall=!good});
 if(ok){R.k++;R.cb++;S.coin+=2+(R.cb>2?1:0);if(R.cb>1)pop(R.cb+' berturut!',X,Z-1,'#ffd23f');R.hitT=.7;mood('joy',1.4);charge(.34);sfx('zap');say('Betul! '+q[1]);if(S.miss[id])S.miss[id]--;const s=G(el(.4,.4,.4,PM('#ffd23f',{emissive:'#ffd23f',emissiveIntensity:1}),0,0,0));add(s,X,2,Z);R.star={s,t:0,x:X,z:Z}}
 else{if(!percuma())R.h--;R.cb=0;R.err=(R.err||0)+1;S.miss[id]=(S.miss[id]||0)+1;R.q.splice(1,0,q);inv=1.2;shake=.4;mood('sad',1.8);sfx('roar');sfx('rewind');say(q[1]);$('q').innerHTML=`<span style="color:#ffd23f">${q[1]}</span>`;R.atk=.7}
 save();coinUI();goal('',R.k,R.n);
 if(R.h<=0)later(2,()=>{sfx('lose');big('Undur masa!');sfx('rewind');{const d=R.dq,e=R.err;later(1.3,()=>{R.err=e;fight(d)})}});
 else if(R.k>=R.n)later(1.1,()=>{R.die=0;$('q').innerHTML='';R.pads.forEach(p=>Mg.remove(p.g));R.pads=[];sfx('win');later(1.4,win)});else later(ok?1.3:2.4,ask)}
function win(){if(LV[R.i].mini&&MINI[R.i].end)MINI[R.i].end();$('pw').hidden=true;$('ui').className='';
 if(R.dq)return dailyWin();const i=R.i,e=R.err||0;S.clr[i]=1;S.st[i]=Math.max(S.st[i]||0,e<2?3:e<5?2:1);save();const kg=kgCari(i),lj=()=>lanjut(i);return kg>=0?KG.mula(kg,lj):lj()}
function lanjut(i){const c=CH[LV[i].ch].l;if(c[c.length-1]==i){save();return end(LV[i].ch)}
 S.lv=NXT(i);save();clear();R={ph:'shop',i,t:0,star3:S.st[i]};X=0;Z=7;big('');coinUI();goal('Naik taraf');shop()}
function shop(){coinUI();const st=R.star3||1,l=LV[R.i];$('big').style.top='13%';big([1,2,3].map(k=>ic(st>=k?'st1':'st0',70)).join(''),st==3?'Sempurna!':st==2?'Bagus!':'Boleh lagi!');goal(l.place);const i=R.i,nx=NXT(i),n=LV[nx];
 bot(`<div class="con">${rvH()||majuH(i)}<button data-a="go" class="jump">${ic('bolt',30)}<span>${n.place}<small>${n.goal}</small></span></button><div class="dock" style="grid-template-columns:1fr 1fr"><button data-a="r">${ic('clk',26)}<i>Main semula</i></button><button data-a="h">${ic('home',26)}<i>Makmal masa</i></button></div></div>`,{...rvF(),go:()=>mulaLevel(nx),r:()=>mulaLevel(i),h:title});rehat()}
function store(){R.kd=1;const T={heart:['shield','Hati tambahan','+1 hati dalam setiap game'],pen:['slow','Jam pasir','Masa perlahan lebih lama'],laju:['bolt','Mata ganda','+25% mata setiap game']};bot(`<div class="con"><div class="era">Kedai <span>${ic('coin',22)} ${S.coin}</span></div>${Object.entries(T).map(([k,t])=>{const c=COST[S.up[k]];return `<button class="sh" data-a="${k}" ${c==null||c>S.coin?'disabled':''}>${ic(t[0],38)}<span>${t[1]} ${'●'.repeat(S.up[k])}<small>${t[2]}</small></span><b>${c==null?'Penuh':ic('coin',20)+' '+c}</b></button>`}).join('')}<button data-a="b" class="jump alt"><span>Kembali</span></button></div>`,{...Object.fromEntries(Object.keys(T).map(k=>[k,()=>{S.coin-=COST[S.up[k]];S.up[k]++;save();sfx('up');setHero();store()}])),b:menu})}
function end(ch){U.k=0;
 clear();setWorld(LV[CH[ch].l[CH[ch].l.length-1]].w);R={ph:'end',t:0};snap=true;[1].forEach(k=>{const o=hero((S.hero+k)%2);guest.push(o);scene.add(o)});$('q').innerHTML='';coinUI();const cl=CH[ch].l,r=cl.reduce((a,i)=>a+(S.st[i]||0),0)/cl.length,n=r>=2.6?3:r>=1.7?2:1;$('ui').className='';$('goal').hidden=false;goal('Misi selesai');sfx('win');const T6=ch?[]:EVT.map((e,i)=>{const o=G(MS[4].pic(i)),t=tag(e[1],'#ffd23f','#12292d',.62);t.position.y=1.9+(i%3)*.75;t.visible=false;o.add(t);o.scale.setScalar(.72);add(o,(i-2.5)*1.08,.05,6.9);return t});$('big').style.top='11%';big([1,2,3].map(k=>ic(n>=k?'st1':'st0',76)).join(''),['Selamat Hari Malaysia!','Kamu kenal Malaysia!','Bersatu kita teguh!','Berbeza tetapi bersama!','Malaysia Boleh!'][ch]);say(['Selamat Hari Malaysia!','Kamu kenal Malaysia!','Bersatu kita teguh!','Berbeza tetapi bersama!','Malaysia Boleh!'][ch]);
 const m=Object.keys(S.miss).filter(k=>S.miss[k]>0).slice(0,2);let open=0;const menu=()=>bot(`${RV.size?`<div class="con">${rvH()}</div>`:''}<div class="w">${open?[m.length?'Ulang kaji: '+m.join(' '):'Kamu ingat semuanya?',NG.map(s=>s[0]).join(', '),PR5.map((p,i)=>(i+1)+'. '+p).join('<br>'),'Melayu, Cina, India, Orang Asli, Iban, Kadazandusun dan banyak lagi',PMS.map((p,i)=>(i+1)+'. '+p[0]).join('<br>')][ch]:['Ceritakan 6 objek ini kepada seseorang!','Sebut 13 negeri tanpa melihat!','Sebut 5 prinsip ikut urutan!','Namakan kaum dan perayaan mereka!','Sebut Perdana Menteri ikut urutan!'][ch]}</div><button data-a="c">${open?'Sembunyi':'Semak'}</button><button data-a="n">Makmal masa</button>`,{c(){open=!open;T6.forEach(t=>t.visible=open);beep(660,880);menu()},n:title,...rvF()});menu();rehat()}

/* ===== gelung ===== */
const walk=(r,t,on)=>{const u=r.userData,k=on?Math.sin(t*13)*.85:0,b=calm?0:Math.sin(t*2)*.04;u.lL.rotation.x=k;u.lR.rotation.x=-k;u.aL.rotation.x=-k*.8;u.aR.rotation.x=k*.5;u.aR.rotation.z=.06+b;u.aL.rotation.z=-.06-b;u.t.position.y=3+(on?Math.abs(Math.sin(t*13))*.16:0)};
const turn=(o,a,k)=>{let d=(a-o.rotation.y)%(2*Math.PI);if(d>Math.PI)d-=2*Math.PI;if(d<-Math.PI)d+=2*Math.PI;o.rotation.y+=d*k};
const cp=new V.Vector3(),cl=new V.Vector3(),tp=new V.Vector3(),tl=new V.Vector3();
function tick(dt){
 R.t+=dt;const p=R.ph,t=R.t,play=p=='mission'||p=='boss'||p=='jl'&&!R.mj||p=='mini'&&!!MINI[R.i].walk&&!R.over;
 if(p=='warp')warpTick(dt,t);if(p=='title')hubTick(dt,t);if(R.slowT>0&&(R.slowT-=dt)<=0)$('ui').className=(LV[R.i].ch==0||R.i==9)&&p!='mini'?'old':'';if(H.userData.mt>0&&(H.userData.mt-=dt)<=0)mood('n',0);if(H.userData.pk)H.userData.pk.m.rotation.z=-t*3;
 if(R.bigT>0&&(R.bigT-=dt)<=0)big('');
 if(R.wait>0&&(R.wait-=dt)<=0){const f=R.next;R.next=null;f&&f()}
 if(R.ph!=p)return;music(p=='jl'?LAGR[R.mj||'jalan']:p=='mini'||p=='stamp'&&LV[R.i].mini?lagu(R.i):p=='title'?(R.kd?'kedai':'title'):p=='warp'?'title':p=='boss'?'boss':p=='end'?'end':p=='shop'?['kedai','kedai2'][R.i%2]:p=='album'?'kedai2':'m'+LV[R.i].w);
 inv-=dt;slow-=dt;shake=Math.max(0,shake-dt);
 let a=0,b=0;if(play){if(joy){a=joy.a;b=joy.b}for(const k in keys)if(KM[k]){a+=KM[k][0];b+=KM[k][1]}const d=Math.hypot(a,b);if(d>1){a/=d;b/=d}}
 const sp=(7+0)*(slow>0?.5:1),k=Math.min(1,dt*11);vx+=(a*sp-vx)*k;vz+=(b*sp-vz)*k;if(play){const mx=R.map?17:10.5;X=Math.max(-mx,Math.min(mx,X+vx*dt));if(p=='mini'){X=Math.max(-6.6,Math.min(6.6,X))}Z=p=='jl'?Z+vz*dt:Math.max(p=='boss'?5:R.map?2.2:2.7,Math.min(R.map?16:13,Z+vz*dt))}
 if(p=='mini'){if(R.q2){const q=R.q2;R.q2=[];q.forEach(e=>{(e.t-=dt)<=0?e.f():R.q2.push(e)})}if(!R.over)MINI[R.i].tick(dt)}
 ajar(dt);if(p=='jl'){JL.tick(dt,t);if(R.ph!='jl')return}
 if(p=='mission'){
  MS[R.i].tick(dt);
  if(R.ph=='mission'){const mg=2.4;R.coins=R.coins.filter(c=>{c.rotation.y=t*3;const d=Math.hypot(c.position.x-X,c.position.z-Z);if(d<mg&&d>.9){c.position.x+=(X-c.position.x)*dt*9;c.position.z+=(Z-c.position.z)*dt*9}if(d<1){S.coin++;charge(.13);coinUI();sfx('coin');Mg.remove(c);return false}return true});
   let g=MS[R.i].aim();if(!g){let m=99;for(const e of R.items)if(!e.held&&!e.put&&!e.ok&&!e.go&&!e.s&&!(R.i==0&&0)){const d=Math.hypot(e.o.position.x-X,e.o.position.z-Z);if(d<m){m=d;g=[e.o.position.x,e.o.position.z]}}if(R.carry[0]&&LV[R.i].seq)g=null}
   arrow.visible=!!g;if(g){arrow.position.set(X,R.map?.6:.25,Z);arrow.scale.setScalar(R.sc||1);arrow.rotation.y=Math.atan2(g[0]-X,g[1]-Z)}}
  R.carry.forEach((o,i)=>{const q=R.sc||1;o.scale.setScalar(q);o.position.set(X,(R.map?.4:0)+q*(3.1+i*.85+(R.i==3?.5:0)+(calm?0:Math.sin(t*6)*.05)),Z);o.rotation.y=0})}
 if(p=='boss'){
  arrow.visible=false;
  if(R.pads.length&&!R.lock){const bv=R.dq?R.k%3:R.i%3,e2=(14-R.tm);R.pads.forEach((q,j)=>{if(bv==1){const n=e2*.55+j*2.094;q.g.position.set(Math.sin(n)*3.4,0,7.6+Math.cos(n)*2.3)}else if(bv==2){q.g.position.set((j-1)*3.5+Math.sin(e2*1.1+j)*.0,0,4.2+Math.abs(Math.sin(e2*.42+j*1.05))*5.6)}});R.tm-=dt*TS();const e=$('tm');if(e)e.firstChild.style.width=Math.max(0,R.tm/14*100)+'%';let s=null;for(const q of R.pads){const on=Math.abs(q.g.position.x-X)<1.5&&Math.abs(q.g.position.z-Z)<1.4;q.c=on?q.c+dt:0;q.f.scale.setScalar(Math.max(.01,Math.min(1,q.c/.9)));q.b.position.y=on?.12:.2;if(q.c>.9)s=q}if(s)choose(s);else if(R.tm<=0)choose(null)}
  else R.pads.forEach(q=>{if(q.fall)q.g.position.y-=dt*4});
  if(R.star){const s=R.star;s.t+=dt*2;s.s.position.set(s.x*(1-s.t),2+Math.sin(s.t*3.1)*2.5,s.z*(1-s.t)+1.5*s.t);if(s.t>=1){sfx('boom');beep(784,1047);burst(0,3,1.5);shake=.25;Mg.remove(s.s);R.star=null}}}
 if(R.grow)R.grow.forEach(q=>{const v=q[0].scale.x+(q[1]-q[0].scale.x)*Math.min(1,dt*8);q[0].scale.setScalar(v);q[0].rotation.y=calm?0:Math.sin(t*.9+q[1]*9)*.5});if(R.item)R.item.rotation.y+=calm?0:dt*.8;
 if(PET){const pl=p=='mission'||p=='boss'||p=='stamp'||p=='jl',k=R.sc||1;PET.visible=p!='album'&&p!='mini'&&!(p=='jl'&&R.mj)&&!(p=='stamp'&&LV[R.i].mini)&&p!='warp'&&!(R.land>0);let a=pl?X-Math.sin(H.rotation.y)*1.5*k+.5*k:p=='shop'?1.9:(S.hero?3.3:-3.3),b=pl?Z-Math.cos(H.rotation.y)*1.5*k+.4*k:p=='shop'?7.6:6.4;const q=PET.position,da=a-q.x,db=b-q.z,dd=Math.hypot(da,db),mvp=pl&&dd>.25;if(!pl||dd>9){q.x=a;q.z=b}else{q.x+=da*Math.min(1,dt*5);q.z+=db*Math.min(1,dt*5)}q.y=(R.map?.42:0)+(calm?0:S.pet=='enggang'?(mvp?.9+Math.sin(t*9)*.12:Math.abs(Math.sin(t*2))*.08):mvp?Math.abs(Math.sin(t*14))*.22*k:0);PET.scale.setScalar(.8*k);if(mvp)turn(PET,Math.atan2(da,db),.2);else if(!pl)PET.rotation.y=S.hero?-.35:.35;if(S.pet=='enggang')PET.children.forEach(c=>{if(c.name=='w')c.rotation.z=(c.position.x>0?1:-1)*(mvp?.5+Math.sin(t*18)*.7:0)})}
 if(R.fly)R.fly.forEach(f=>f.position.y=Math.min(5,f.position.y+dt*3));
 /* wira */
 const mv=play&&Math.hypot(vx,vz)>.6;if(mv&&(R.ft=(R.ft||0)-dt)<0){R.ft=.24;sfx('step')}if(p=='boss'&&R.pads.length&&!R.lock&&R.tm<5&&Math.ceil(R.tm*2)!=R.tk){R.tk=Math.ceil(R.tm*2);sfx('tick')}setHeroPose(p,t,dt,mv);
 /* bos */
 if(B){let s=B.userData.s||B.scale.x,y=(B.userData.fl||0)*(calm?1:1+Math.sin(t*2)*.4),z=0,x=0;
  if(p=='title'){z=-2.5}
  else if(p=='mission'||p=='stamp'){s*=LV[R.i].bm==4&&R.i!=4?.5:R.i==4?.8:LV[R.i].seq?.9:.62;x=R.bx;z=R.bz;if(R.map){s*=.62;y+=.4}if(R.i!=3&&!LV[R.i].seq)turn(B,Math.atan2(X-x,Z-z),.15);if(p=='stamp')s*=Math.max(0,1-t%99*0-Math.min(1,(3.6-R.wait)*2))}
  else if(p=='boss'){s*=LV[R.i].bm==4?.8:1;z=1.4;if(R.hitT>0){R.hitT-=dt;if(R.hitT<.35){z-=R.hitT*4;B.rotation.z=Math.sin(R.hitT*30)*.15}}else B.rotation.z=0;if(R.atk>0){R.atk-=dt;const q=Math.sin(R.atk/.7*Math.PI);z+=q*4;y+=q*1.5}if(R.die!=null){R.die+=dt;const q=Math.max(0,1-R.die);s*=q;B.rotation.y+=dt*14;y+=(1-q)*3}}
  B.position.set(x,y,z);B.scale.setScalar(Math.max(.001,s));const u=B.userData;if(u.aL){u.aL.rotation.x=-.3+Math.sin(t*4)*.3;u.aR.rotation.x=-.5-Math.sin(t*4)*.3}}
 guest.forEach((o,i)=>{o.position.set(S.hero?-1.7:1.7,p=='end'&&!calm?Math.abs(Math.sin(t*5+i+1))*.6:0,5.4);o.rotation.y=S.hero?.15:-.15;walk(o,t+i,false)});
 for(let i=fl.length-1;i>=0;i--){const f=fl[i];f.l-=dt;f.s.position.y+=dt*1.5;if(f.l<0){scene.remove(f.s);fl.splice(i,1)}}
 ptc.forEach(q=>{if(q.visible){q.l-=dt;q.v[1]-=18*dt;q.position.x+=q.v[0]*dt;q.position.y+=q.v[1]*dt;q.position.z+=q.v[2]*dt;q.rotation.x+=dt*8;q.visible=q.l>0}});
 if(p=='end'&&!calm&&Math.random()<dt*1.5)burst((Math.random()-.5)*8,5,2);
 if(!calm){clouds.forEach(c=>c.visible=W!=WC.hub&&p!='warp');clouds.forEach(c=>c.position.x=((c.userData.x+performance.now()/1000*.8+110)%220+220)%220-110);W.children.forEach(o=>{if(o.userData.flag){const q=o.geometry.attributes.position;for(let i=0;i<q.count;i++)q.setZ(i,Math.sin(q.getX(i)*1.6-t*4)*.16*(q.getX(i)+2.2)/2);q.needsUpdate=true}if(o.userData.boat)o.rotation.z=Math.sin(t*1.4+o.position.x)*.04})}
 /* kamera: jarak ikut lebar skrin */
 const wd=(n,lo,hi)=>Math.max(lo,Math.min(hi,n/(.93*cam.aspect))),lim=v=>Math.max(-6.5,Math.min(6.5,v))*Math.min(1,.55+.35/cam.aspect);
 if(p=='mini'||p=='stamp'&&LV[R.i].mini)MINI[R.i].cam(cam.aspect<.9);
 else if(p=='jl')JL.cam();
 else if(p=='warp'){tp.set(Math.sin(t*2)*.3,.6,3.5-Math.min(1,t)*.8);tl.set(0,.1,-14)}
 else if(p=='title'){const n=cam.aspect<.9,wide=innerWidth>=800&&innerHeight<=760,d=wd(10.5,15,25),q=calm?0:Math.sin(t*.3)*.7;tp.set(q+(wide?2.6:0),n?3.4:3.6,(n?4.5:2)+d);tl.set(wide?2.6:0,n?-.6:wide?3.4:1.3,0)}
 else if(p=='end'){const d=wd(9.5,13,20);tp.set(calm?0:Math.sin(t*.35)*.9,2.9,4.6+d*.82);tl.set(0,cam.aspect<.8?2.4:3,1)}
 else if(p=='boss'){const d=wd(11.4,14.5,25);tp.set(X*.12,d*.52,6+d*.86);tl.set(X*.12,cam.aspect<.8?1.6:1.9,5)}
 else if(p=='album'){const n=cam.aspect<.8;tp.set(0,n?4.2:3.6,n?17:14.5);tl.set(0,n?1.6:2.15,6)}
 else if(p=='shop'){tp.set(0,3,15+(cam.aspect<.8?4:0));tl.set(0,cam.aspect<.8?.6:.9,6)}
 else if(R.map){const nr=cam.aspect<.9;if(R.pre>0&&R.t<11&&MS[R.i].hide){const d=nr?wd(13.5,16,30):Math.max(wd(34.5,18,42),19),cx=nr?(R.pre>4.6?-10.8:5.5):0,cz=nr?(R.pre>4.6?9:10):9;tp.set(cx,d*.86,cz+d*.5);tl.set(cx,0,cz)}else{const d=nr?wd(11.5,14,26):wd(21,12.5,22),cx=nr?Math.max(-12,Math.min(12,X)):Math.max(-9,Math.min(9,X)),cz=Math.max(6.5,Math.min(12,Z));tp.set(cx,d*.78,cz+d*.6);tl.set(cx,0,cz-.3)}}
 else if(MS[R.i].view){const d=wd(MS[R.i].view,18,38),q=cam.aspect<.9?.55:.35;tp.set(lim(X)*q,d*.72,6.6+d*.62);tl.set(lim(X)*q,0,6.6+(cam.aspect<.9?-1:.6))}
 else{const d=wd(12.5,16.5,24);tp.set(lim(X),d*.6,Z*.72+1+d*.76);tl.set(lim(X),1,Z*.72+(cam.aspect<.8?-1.6:0))}
 $('joy').style.visibility=p=='mini'&&!MINI[R.i].walk&&![MBAD,MFLY,MCANNON,MMAZE].includes(MINI[R.i])?'hidden':'';const ck=snap?1:Math.min(1,dt*6);snap=false;cp.lerp(tp,ck);cl.lerp(tl,ck);cam.position.copy(cp);if(shake>0&&!calm){cam.position.x+=(Math.random()-.5)*shake;cam.position.y+=(Math.random()-.5)*shake}cam.lookAt(cl);dome.position.copy(cp);sun.position.set(cl.x-13,22,20);sun.target.position.set(cl.x,0,4);sun.target.updateMatrixWorld()}
function setHeroPose(p,t,dt,mv){
 if(p=='jl'&&R.mj){if(MJ[R.mj].pose)MJ[R.mj].pose(dt,t);else H.visible=false;return}
 if(p=='mini'||p=='stamp'&&LV[R.i].mini){H.scale.setScalar(.45);H.rotation.x=0;H.rotation.z=0;if(p=='mini'||!MINI[R.i].walk)MINI[R.i].pose(dt,t,mv);return}
 H.scale.setScalar(.45*(R.sc||1));if(p=='album'){H.visible=false;return}
 H.visible=!(inv>0&&(p=='mission'||p=='boss')&&Math.sin(inv*30)>.55&&R.t>1.5);
 if(p=='warp'){H.scale.setScalar(.42);H.position.set(Math.sin(t*2.2)*.5,-1.5+Math.sin(t*3)*.2,-4.2-Math.max(0,t-1.6)*22);H.rotation.set(-1.15,Math.PI,Math.sin(t*2.4)*.3);walk(H,t,false);H.userData.aL.rotation.x=H.userData.aR.rotation.x=-2.9;H.userData.lL.rotation.x=Math.sin(t*9)*.25;H.userData.lR.rotation.x=-Math.sin(t*9)*.25;return}H.rotation.x=H.rotation.z=0;
 if(p=='title'||p=='end'){H.position.set(S.hero?1.7:-1.7,p=='end'&&!calm?Math.abs(Math.sin(t*5))*.6:0,5.4);H.rotation.y=S.hero?-.15:.15;walk(H,t,false);return}
 if(p=='shop'){H.position.set(0,0,7);H.rotation.y=calm?0:t*.9;walk(H,t,false);return}
 H.position.set(X,(R.map?.42:0)+(p=='stamp'&&!calm?Math.abs(Math.sin(t*6))*.8:0),Z);if(R.land>0){R.land-=dt;const q=Math.max(0,R.land/.75);H.position.y+=q*q*11;H.rotation.y+=dt*16;if(R.land<=0){sfx('boom');burst(X,.6,Z);shake=.4;inv=1}}walk(H,t,mv);if(p=='stamp')turn(H,0,.15);else if(mv)turn(H,Math.atan2(vx,vz),Math.min(1,dt*14));
 if(R.carry&&R.carry.length){H.userData.aL.rotation.x=-2.9;H.userData.aR.rotation.x=-2.9}}
const size=()=>{const b=$('st').getBoundingClientRect();ren.setSize(b.width,b.height,false);cam.aspect=b.width/Math.max(1,b.height);cam.updateProjectionMatrix();snap=true};const ro=new ResizeObserver(size);ro.observe($('st'));size();
let last=0;const loop=ms=>{const rd=(ms-last)/1000,dt=Math.min(.07,rd);last=ms;clockT(rd);if(!PZ)tick(dt);$('bL').hidden=!qz();$('bY').hidden=R.ph!='title';ren.render(scene,cam);requestAnimationFrame(loop)};
/*TEST*/
title();requestAnimationFrame(loop);
}
function start(d){
 let o=d&&d.st;if(!o)try{o=JSON.parse(localStorage.getItem('kembara1963'))}catch(e){}
 if(o&&o.hero>1)o.hero=1;if(o&&o.v==3){S={...fresh(),...o};if(S.hs[2]>2300)S.hs[2]=0;if(!o.clr){for(let j=0;j<(o.done?5:o.max||0);j++)S.clr[j]=1;S.hp=o.max||o.done||o.coin?1:0}}else if(o&&o.v==2&&o.sc!=null)S={...fresh(),hero:o.hero||0,hp:1,clr:Object.fromEntries(Array.from({length:o.sc},(_,j)=>[j,1])),coin:Math.round((o.coin||0)/5)};
 const go=()=>{try{init3()}catch(e){console.error(e);$('goal').textContent='Peranti ini tidak dapat memaparkan 3D.'}};
 try{speechSynthesis.getVoices()}catch(e){}
 Promise.race([rasmi(),new Promise(r=>setTimeout(r,2500))]).then(()=>document.fonts?document.fonts.load('40px "Titan One"'):0).catch(()=>0).then(go)}
const hot=window.claude?.hot;hot?.snapshot?.(()=>({st:S}));
hot?.ready?hot.ready(start):start(hot?.data??{});
}
</script>
</body>
</html>
