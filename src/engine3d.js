const cv=$('cv'),T=2.4,V=THREE;
const ren=new V.WebGLRenderer({canvas:cv,antialias:true});ren.setPixelRatio(Math.min(devicePixelRatio,1.75));
ren.shadowMap.enabled=true;ren.shadowMap.type=V.PCFSoftShadowMap;ren.toneMapping=V.ACESFilmicToneMapping;ren.toneMappingExposure=1.02;ren.outputEncoding=V.sRGBEncoding;
const scene=new V.Scene(),cam=new V.PerspectiveCamera(50,1.2,.1,500);
const mk=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c};
const tex=(c,r=1,ry=r)=>{const t=new V.CanvasTexture(c);t.encoding=V.sRGBEncoding;t.wrapS=t.wrapT=V.RepeatWrapping;t.repeat.set(r,ry);t.anisotropy=8;return t};
const noise=(g,w,h,n,a)=>{for(let i=0;i<n;i++){const v=Math.random()*255|0;g.fillStyle=`rgba(${v},${v},${v},${a})`;g.fillRect(Math.random()*w,Math.random()*h,2,2)}};
const MC={},PM=(c,o)=>{const k=c+JSON.stringify(o||0);if(!MC[k]){const m=MC[k]=new V.MeshStandardMaterial({color:c,roughness:.48,...o});m.color.convertSRGBToLinear();m.emissive.convertSRGBToLinear()}return MC[k]};
const GC={},rg=(w,h,d,r)=>{const k=[w,h,d,r]+'';if(GC[k])return GC[k];const s=new V.Shape(),a=w/2-r,b=h/2-r;s.moveTo(-a,-b);s.lineTo(a,-b);s.lineTo(a,b);s.lineTo(-a,b);s.closePath();const g=new V.ExtrudeGeometry(s,{depth:Math.max(.01,d-2*r),bevelEnabled:true,bevelSize:r,bevelThickness:r,bevelSegments:3});g.center();return GC[k]=g};
const mesh=(g,m,x,y,z)=>{const o=new V.Mesh(g,typeof m=='string'?PM(m):m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;return o};
const rb=(w,h,d,m,x=0,y=0,z=0,r=.14)=>mesh(rg(w,h,d,r),m,x,y,z);
const BXG=new V.BoxGeometry(1,1,1),SPG=new V.SphereGeometry(1,18,12);
const bx=(w,h,d,m,x,y,z)=>{const o=mesh(BXG,m,x,y+h/2,z);o.scale.set(w,h,d);return o};
const el=(a,b,c,m,x,y,z,ax=0,az=0)=>{const o=mesh(SPG,m,x,y,z);o.scale.set(a,b,c);o.rotation.set(ax,0,az);return o};
const cyl=(a,b,h,m,x,y,z,n=20)=>mesh(new V.CylinderGeometry(a,b,h,n),m,x,y,z);
const G=(...k)=>{const g=new V.Group();k.length&&g.add(...k);return g};
const decal=(c,w,h,x,y,z,o={})=>{const m=new V.Mesh(new V.PlaneGeometry(w,h),new V.MeshBasicMaterial({map:tex(c),transparent:true,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-2,...o}));m.position.set(x,y,z);return m};
const text=(t,w,h,bg,fg,fs=.62)=>mk(w,h,g=>{if(bg){g.fillStyle=bg;g.beginPath();g.moveTo(h*.25,0);g.arcTo(w,0,w,h,h*.25);g.arcTo(w,h,0,h,h*.25);g.arcTo(0,h,0,0,h*.25);g.arcTo(0,0,w,0,h*.25);g.fill()}g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';let s=h*fs;do{g.font=s+'px "Titan One",Impact,sans-serif';s-=2}while(g.measureText(t).width>w*.9);g.fillText(t,w/2,h*.54)});
const label=(t,bg='#ffffff',fg='#12292d')=>{const w=Math.max(80,t.length*30+40),s=new V.Sprite(new V.SpriteMaterial({map:tex(text(t,w,64,bg,fg)),depthTest:false,transparent:true,toneMapped:false}));s.scale.set(w/64*.8,.8,1);s.renderOrder=9;return s};

/* wajah */
const FC={},face=k=>FC[k]=FC[k]||mk(256,256,g=>{
 const L=(w,c,...p)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.beginPath();for(let i=0;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.stroke()},E=(x,y,a,b,c)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,0,0,7);g.fill()};
 if(['smile','girl','calm','sad','joy'].includes(k)){for(const x of [72,184]){E(x,92,13,23,'#0b0f1f');E(x+4,82,5,6,'#fff')}L(8,'#2a1a14',50,52,94,46);L(8,'#2a1a14',162,46,206,52);
  if(k=='girl'){L(6,'#0b0f1f',58,78,46,68);L(6,'#0b0f1f',198,78,210,68);E(44,140,17,10,'#ff7f7f66');E(212,140,17,10,'#ff7f7f66')}
  if(k=='sad'){L(9,'#5a1a1a',90,176,128,154,166,176)}else if(k=='calm'){L(8,'#5a1a1a',96,160,128,172,160,160)}else{g.save();g.beginPath();g.moveTo(76,138);g.quadraticCurveTo(128,236,180,138);g.closePath();g.clip();g.fillStyle='#7a1428';g.fillRect(0,0,256,256);g.fillStyle='#fff';g.fillRect(0,130,256,24);E(128,198,28,15,'#f0707c');g.restore()}}
 else{const c={odd:['#fff','#3b1200'],mask:['#fff','#0d2b12'],ink:['#7ff6ff','#7ff6ff'],king:['#ffe14d','#c80000']}[k];
  if(k=='mask'){g.fillStyle='#101014';g.fillRect(0,56,256,74)}
  E(72,94,k=='odd'?34:25,k=='odd'?34:22,c[0]);E(184,94,25,22,c[0]);E(76,96,10,13,c[1]);E(180,96,10,13,c[1]);
  if(k!='mask'){L(15,'#160a14',36,48,100,k=='odd'?40:72);L(15,'#160a14',220,48,156,72)}
  g.fillStyle='#22060c';g.beginPath();g.moveTo(58,180);g.quadraticCurveTo(128,140,198,180);g.quadraticCurveTo(128,232,58,180);g.fill();g.fillStyle='#fff';for(let i=0;i<5;i++){g.beginPath();g.moveTo(76+i*21,170);g.lineTo(96+i*21,170);g.lineTo(86+i*21,190);g.fill()}}});

/* rig tokoh */
function rig(l,s=.45){
 const root=G(),t=G(),head=G(),sk=PM(l.skin,{emissive:'#8a4a2a',emissiveIntensity:.07}),hr=PM('#1a1420',{roughness:.38});
 t.position.y=3;head.position.y=1.75;t.add(rb(2,2,1,l.shirt),cyl(.32,.38,.35,sk,0,1.05,0),head);
 head.add(rb(1.3,1.2,1.2,sk,0,0,0,.26),decal(face(l.face||'smile'),1.05,1.05,0,-.05,.607));
 const limb=(x,y,m,sl)=>{const g=G(rb(1,2,1,m,0,-1,0));if(sl)g.add(rb(1.08,sl,1.08,l.shirt,0,-sl/2+.02,0,.12));g.position.set(x,y,0);t.add(g);return g};
 const u=root.userData={t,head,aL:limb(-1.5,.95,sk,l.long?1.7:1),aR:limb(1.5,.95,sk,l.long?1.7:1),lL:limb(-.5,-1,l.leg),lR:limb(.5,-1,l.leg)};
 for(const q of [u.lL,u.lR])q.add(rb(1.06,.45,1.25,l.shoe||'#1c1c22',0,-1.82,.1,.12));
 if(l.skirt)t.add(rb(2.16,1.55,1.2,l.leg,0,-1.6,0,.16));
 if(l.kurung)t.add(rb(2.12,1.1,1.12,l.shirt,0,-1.2,0,.16));
 const H=l.hat,hb=(...a)=>head.add(el(a[3],a[4],a[5],hr,a[0],a[1],a[2],a[6]||0,a[7]||0));
 if(H=='tudung'){const m=PM(l.hc);head.add(rb(1.56,1.48,1.15,m,0,.07,-.2,.42),rb(1.5,.26,.5,m,0,.63,.42,.12));head.add(rb(1.5,.55,1.2,m,0,-.72,0,.24));t.add(el(1.2,.62,.85,m,0,.82,0))}
 else if(H!='bear'){
  hb(0,.62,-.1,.72,.44,.7);hb(.63,.3,-.12,.17,.36,.46);hb(-.63,.3,-.12,.17,.36,.46);hb(0,.25,-.5,.68,.55,.3);
  if(!H||H=='hair')[[.1,1,.3,.17,.34,.17,1,-.2],[-.22,1,.2,.15,.32,.15,.9,.35],[.38,.95,.12,.14,.3,.14,.6,-.7],[-.45,.92,.05,.13,.28,.13,.5,.7],[0,.9,.5,.24,.2,.2,1.2,0]].forEach(a=>hb(...a));
  if(H=='long'||H=='bun')hb(-.25,.66,.45,.45,.17,.2,.3,.25),hb(.35,.66,.45,.32,.15,.2,.3,-.3);
  if(H=='long'){hb(0,-.35,-.62,.62,.85,.26);head.add(el(.3,.18,.12,'#ff5d47',.45,1,.2,0,-.3))}
  if(H=='bun')hb(0,1.12,-.3,.4,.36,.4)}
 if(H=='songkok')head.add(cyl(.68,.72,.55,'#121318',0,.86,-.02));
 if(H=='fedora')head.add(cyl(1.15,1.15,.09,'#7a5a3c',0,.62,0),cyl(.58,.7,.6,'#94704c',0,.94,0),cyl(.71,.72,.14,'#3a2a1c',0,.73,0));
 if(H=='cap')head.add(cyl(.7,.7,.42,'#a82a2a',0,.84,0),cyl(.72,.72,.1,'#ffd23f',0,.67,0),rb(.95,.08,.5,'#1a1a1e',0,.63,.72,.03));
 if(H=='straw')head.add(cyl(.05,1.35,.75,'#e8c25c',0,.95,0,24));
 if(H=='bear')head.add(rb(1.42,1.5,1.35,PM('#15161a',{roughness:.95}),0,1.02,-.04,.5));
 if(H=='beret')head.add(el(.85,.22,.8,'#8a2230',.12,.86,0,0,-.15),el(.12,.14,.06,'#ffd23f',-.35,.86,.7));
 root.add(t);root.scale.setScalar(s);return root}

let hero=function(h){
 const r=rig([{shirt:'#f7f9ff',leg:'#1d3a7a',skin:'#cf9468',face:'smile'},{shirt:'#f7f9ff',leg:'#1d3a7a',skin:'#cf9468',face:'girl',hat:'tudung',hc:'#eef3ff',skirt:1,kurung:1,long:1}].map(o=>({...o,shoe:['#1c1c22','#ff8a1f','#38e0c0'][S.up.laju]}))[h]),u=r.userData;
 u.t.add(rb(.3,.95,.08,'#1d3a7a',0,.2,.52,.03),rb(.45,.16,.06,'#ffd23f',.55,.45,.52,.02));
 u.t.add(rb(1.6,1.7,.75,'#ff5d47',0,0,-.85,.2),rb(1.2,.7,.3,'#ffd23f',0,-.35,-1.28,.1));for(const x of [-.7,.7])u.t.add(rb(.22,1.9,.1,'#d9432f',x,.05,.51,.04));
 const lv=S.up.pen,k=1+lv*.28,c=['#ffb81f','#46b6ff','#ff4fa0'][lv],p=G(cyl(.2*k,.2*k,2.4*k,PM(c,lv?{emissive:c,emissiveIntensity:.35}:{}),0,1.2*k,0,6),cyl(.02,.2*k,.5*k,'#f0cf9c',0,2.65*k,0,6),el(.07*k,.12*k,.07*k,'#222',0,2.83*k,0),cyl(.21*k,.21*k,.2*k,'#c9d0d8',0,-.05*k,0,6),el(.2*k,.18*k,.2*k,'#ff8f9f',0,-.25*k,0));
 p.position.set(0,-1.9,.3);p.rotation.x=1.45;u.aR.add(p);
 if(S.up.heart){const s2=G(rb(1.3+S.up.heart*.15,1.5+S.up.heart*.15,.2,S.up.heart>1?PM('#ffc830',{metalness:.5,roughness:.3}):'#2c8fd1',0,0,0,.09),el(.35,.35,.14,'#fff',0,0,.1));s2.position.set(-.62,-1.3,.2);s2.rotation.y=-1.3;u.aL.add(s2)}
 if(S.up.lens){const r2=mesh(new V.TorusGeometry(.32,.08,8,20),PM('#ffd23f',{metalness:.5}),.33,.12,.7);u.head.add(r2)}
 return r};

/* lima bos */
let boss=function(i){
 let r,fl=0;
 if(i==0){r=G();const a=PM('#6a5c9e'),b=PM('#8b7cc4');for(const p of [[-1.1,1.4,0,1.05],[1.1,1.4,0,1.05],[-.6,2.5,0,1.1],[.7,2.45,-.1,1],[0,1.6,.4,1.35],[-1.7,1,-.2,.6],[1.8,1,-.1,.65]])r.add(el(p[3],p[3]*.9,p[3]*.9,p[3]>1.04?a:b,p[0],p[1],p[2]));r.add(decal(face('king'),2.1,2.1,0,1.9,1.78));fl=.35;r.scale.setScalar(.85)}
 if(i==1){r=rig({shirt:'#ff8a1f',leg:'#8a2bd1',skin:'#ffb52e',face:'odd',hat:'x'},.72);const u=r.userData;u.head.children.filter(o=>o.geometry==SPG).forEach(o=>o.visible=false);u.head.rotation.z=.3;u.t.add(decal(text('?',128,128,'','#fff',1),1.5,1.5,0,0,.53));for(const x of [-.4,.4]){const s=cyl(.05,.05,.8,'#8a2bd1',x,.95,0,8);s.rotation.z=-x;u.head.add(s,el(.2,.2,.2,'#38e0c0',x*1.75,1.35,0))}u.aR.scale.set(1.3,1.35,1.3)}
 if(i==2){r=rig({shirt:'#2f6b3c',leg:'#1a3322',skin:'#8fd07a',face:'mask',hat:'fedora',long:1},.76);const u=r.userData;u.t.add(el(1.35,1.5,1.05,PM('#b98b52',{roughness:.95}),.5,.3,-1.45),el(.4,.45,.35,'#8d6535',.7,1.95,-1.35));for(const [t,x,y,a] of [['1961',-.2,1.9,.3],['MA63',1.2,1.75,-.4]]){const d=decal(text(t,128,80,'#fff','#12292d'),1,.62,x,y,-1.1,{side:2});d.rotation.z=a;u.t.add(d)}}
 if(i==3){r=rig({shirt:'#10204f',leg:'#10204f',skin:'#18307a',face:'ink',hat:'x',long:1},.8);const u=r.userData,m=PM('#0d1a45',{roughness:.12,emissive:'#12308a',emissiveIntensity:.35});u.lL.visible=u.lR.visible=false;u.head.children.filter(o=>o.geometry==SPG).forEach(o=>o.visible=false);u.t.add(el(1.25,.9,.85,m,0,-1.1,0),el(.8,.8,.6,m,.2,-1.8,0),el(.4,.7,.35,m,.5,-2.5,0));for(const p of [[-.5,.62,.3,.5],[.1,.72,.45,.7],[.5,.6,.35,.45]])u.head.add(el(p[2],p[3],p[2],m,p[0],p[1],0));
  const q=G(cyl(.05,.09,3.4,'#f1e6c8',0,1,0,8),el(.42,1.2,.07,'#fff',.15,2.2,0,0,-.12));q.position.set(0,-1.9,.3);q.rotation.x=1;u.aR.add(q);fl=.55}
 if(i==4){r=rig({shirt:'#7d1230',leg:'#2a0a1c',skin:'#5b3a8a',face:'king',hat:'x',long:1},1);const u=r.userData,au=PM('#ffc830',{metalness:.65,roughness:.25,emissive:'#7a4a00',emissiveIntensity:.5});u.head.children.filter(o=>o.geometry==SPG).forEach(o=>o.visible=false);u.head.scale.setScalar(1.3);u.head.position.y=1.95;
  u.head.add(cyl(.72,.66,.4,au,0,.75,0,8));for(let a=0;a<8;a++){const s=Math.sin(a*.785),c=Math.cos(a*.785);u.head.add(cyl(.01,.17,.5,au,s*.6,1.15,c*.6,6),el(.09,.09,.09,a%2?'#ff3b4e':'#38e0c0',s*.6,1.42,c*.6))}
  u.t.add(rb(3,4,.2,'#b3122e',0,-1,-.75,.09),rb(3.1,.5,1.4,PM('#fff3e0',{roughness:1}),0,1,-.05,.2),el(.3,.3,.15,'#ff3b4e',0,.75,.7));for(const a of [u.aL,u.aR])a.add(rb(1.25,.8,1.25,au,0,-.05,0,.2));
  const q=G(cyl(.1,.1,3.6,au,0,.9,0,10),el(.45,.45,.45,PM('#a84bff',{emissive:'#a84bff',emissiveIntensity:.9}),0,2.9,0));q.position.set(0,-1.9,.3);q.rotation.x=1.2;u.aR.add(q)}
 r.userData.fl=fl;return r};

/* properti */
const PR={
 palm(){const g=G();for(let i=0;i<6;i++)g.add(cyl(.2-i*.012,.24-i*.012,.75,i%2?'#9a6a3e':'#855630',Math.sin(i*.3)*.5,.37+i*.72,0,10));for(let i=0;i<7;i++){const l=G(rb(2.1,.1,.55,i%2?'#3aa84c':'#2c8a45',1,-.12,0,.04),rb(.9,.09,.4,'#2c8a45',2.2,-.45,0,.04));l.rotation.set(0,i*.9,-.12);l.position.set(.5,4.6,0);g.add(l)}g.add(el(.2,.22,.2,'#7a4a22',.7,4.3,.2),el(.2,.22,.2,'#7a4a22',.3,4.3,.3));return g},
 pot(){const g=G(cyl(.62,.45,.8,'#c9553d',0,.4,0),el(.75,.6,.75,'#3f9a55',0,1.15,0));for(let i=0;i<7;i++)g.add(el(.17,.17,.17,i%2?'#ff6f91':'#ffd23f',Math.sin(i*.9)*.6,1.35+(i%3)*.15,Math.cos(i*.9)*.6));return g},
 crate(){const g=G(rb(1.5,1.5,1.5,PM('#c78b4a',{roughness:.8}),0,.75,0,.06));for(const y of [.15,1.35])g.add(rb(1.62,.2,1.62,'#8d5a2a',0,y,0,.04));return g},
 bush(){return G(rb(1.5,1.1,1.4,'#3f9a4c',0,.55,0,.3),rb(1,.8,1,'#55b862',.25,1.15,.1,.28))},
 bench(){return G(rb(2,.14,.7,'#c27a48',0,.65,0,.05),rb(2,.6,.12,'#a8653a',0,1.15,-.3,.05),rb(.15,.65,.6,'#333',-.8,.32,0,.04),rb(.15,.65,.6,'#333',.8,.32,0,.04))},
 lamp(){return G(cyl(.1,.16,4.2,'#1f2a30',0,2.1,0,10),rb(.6,.75,.6,PM('#fff2a8',{emissive:'#ffd870',emissiveIntensity:1}),0,4.5,0,.1),cyl(.05,.5,.35,'#1f2a30',0,5.05,0,4))},
 chest(){const lid=G(rb(1.5,.5,1,'#b8703a',0,.2,.5,.16),rb(.35,.45,.1,'#ffd23f',0,.05,1.02,.03));lid.position.set(0,.8,-.5);const g=G(rb(1.5,.8,1,'#9a5a2b',0,.4,0,.08),rb(1.56,.12,1.06,'#ffd23f',0,.72,0,.04),lid);g.userData.lid=lid;return g},
 box(){const g=G(rb(1.25,1.25,1.25,PM('#8a3ffc',{emissive:'#8a3ffc',emissiveIntensity:.35}),0,0,0,.18));for(let i=0;i<4;i++){const d=decal(text('?',128,128,'','#ffe14d',.95),1,1,Math.sin(i*1.571)*.635,0,Math.cos(i*1.571)*.635);d.rotation.y=i*1.571;g.add(d)}return g}};
const wins=(wall,fr,gl,c,r)=>mk(c*64,r*80,(g,w,h)=>{g.fillStyle=wall;g.fillRect(0,0,w,h);for(let i=0;i<c;i++)for(let j=0;j<r;j++){const x=i*64+14,y=j*80+16;g.fillStyle=fr;g.fillRect(x-5,y-5,46,58);g.fillStyle=gl;g.fillRect(x,y,36,48);g.fillStyle='#ffffff55';g.fillRect(x,y,36,16);g.fillStyle=fr;g.fillRect(x+16,y,4,48);g.fillRect(x,y+24,36,3)}});
const house=(w,h,d,wall,fr,gl,c,r,x,z)=>{const m=new V.MeshStandardMaterial({map:tex(wins(wall,fr,gl,c,r)),roughness:.8}),p=PM(wall,{roughness:.8}),o=mesh(new V.BoxGeometry(w,h,d),[p,p,p,p,m,p],x,h/2,z);return o};
const roof=(w,h,d,c,x,y,z)=>{const s=new V.Shape();s.moveTo(-w/2,0);s.lineTo(w/2,0);s.lineTo(0,h);const g=new V.ExtrudeGeometry(s,{depth:d,bevelEnabled:false});g.translate(0,0,-d/2);return mesh(g,c,x,y,z)};
const sign=(t,w,h,x,y,z,bg='#0a4a52',fg='#ffd23f')=>G(rb(w,h,.2,bg,x,y,z,.08),decal(text(t,Math.round(w/h*96),96,'',fg,.72),w,h,x,y,z+.12));
const arch=(w,h,m,x,z)=>{const s=new V.Shape();s.moveTo(-w/2,0);s.lineTo(w/2,0);s.lineTo(w/2,h);s.absarc(0,h,w/2,0,Math.PI);s.lineTo(-w/2,0);const o=mesh(new V.ShapeGeometry(s,12),m,x,0,z);o.castShadow=false;return o};
const sea=z=>{const m=new V.Mesh(new V.PlaneGeometry(160,24),new V.MeshStandardMaterial({color:'#2fa3b4',roughness:.12,metalness:.15}));m.rotation.x=-Math.PI/2;m.position.set(0,.06,z);m.receiveShadow=true;return m};
let _fc;const flagC=()=>_fc=_fc||mk(280,140,(g)=>{if(RI.my)return g.drawImage(RI.my,0,0,280,140);for(let i=0;i<14;i++){g.fillStyle=i%2?'#fff':'#d9202e';g.fillRect(0,i*10,280,10)}g.fillStyle='#1b2f86';g.fillRect(0,0,140,80);g.fillStyle='#ffd23f';g.beginPath();g.arc(52,40,29,0,7);g.fill();g.fillStyle='#1b2f86';g.beginPath();g.arc(61,40,25,0,7);g.fill();g.fillStyle='#ffd23f';g.beginPath();for(let i=0;i<28;i++){const r=i%2?9:22,a=i*Math.PI/14;g.lineTo(88+Math.sin(a)*r,40-Math.cos(a)*r)}g.fill()});
const LM={
 hotel(w){w.add(house(24,8,5,'#fff4df','#ffffff','#2d5e72',12,1,0,-7));const a=w.children[w.children.length-1];a.material[4]=new V.MeshStandardMaterial({color:'#fff4df',roughness:.8});
  const d=decal(wins('#fff4df','#ffffff','#3a7488',11,1),23,2.9,0,6,-4.47,{toneMapped:true});w.add(d);for(let i=-5;i<6;i++)w.add(arch(1.5,2.5,Math.abs(i)<1?'#6b3626':'#35707d',i*2.1,-4.46));
  w.add(bx(25,.5,6,'#ffffff',0,8,-7),bx(24.4,.25,.5,'#e3cba0',0,4.4,-4.4),roof(10,2.8,5,'#ef6a4c',0,8.5,-7),sign('HOTEL ADELPHI',7.4,1.3,0,8.9,-4.2));for(let i=0;i<9;i++){const s=bx(.8,.1,1.8,i%2?'#ffffff':'#ef6a4c',-3.2+i*.8,3.9,-3.8);s.rotation.x=.35;w.add(s)}
  w.add(house(8,6,5,'#e8b06a','#fff','#2d5e72',4,2,-17.5,-7.5),house(8,7,5,'#d98a5a','#fff','#2d5e72',4,2,17.5,-7.5))},
 kinabalu(w){w.add(sea(-15));const c=['#7d6a93','#8d7aa3','#6c5a83'];[[0,26,15],[-13,18,13],[13,19,14],[-24,11,12],[25,12,12],[5,22,9],[-6,21,9]].forEach((p,i)=>{const o=cyl(i==0?2:.6,p[2],p[1],PM(c[i%3],{flatShading:true,roughness:.95}),p[0],p[1]/2-1,-42,7+i%3);o.rotation.y=i;o.castShadow=false;w.add(o)});
  [[-13,'#e2583e'],[-7.5,'#ffb02e'],[7.5,'#2f9f8f'],[13,'#e2583e']].forEach(([x,f])=>{const g=G(rb(4,2.2,3,'#c98f5a',0,2.7,0,.08),roof(5.2,1.8,3.8,f,0,3.8,0),rb(.9,1.5,.1,'#5b3a26',.8,2.4,1.5,.03),rb(.9,.8,.1,'#bfe8f0',-.9,2.8,1.5,.03),rb(4.4,.2,4,'#8a5a34',0,1.55,.3,.05));for(const a of [-1.7,1.7])for(const b of [-1.2,1.8])g.add(cyl(.13,.13,1.6,'#5b3a26',a,.8,b,8));g.position.set(x,0,-6.5);w.add(g)});
  w.add(sign('JESSELTON',5,1.1,0,4.3,-5.2,'#ffffff','#0a4a52'),cyl(.1,.1,4,'#5b3a26',-2,2,-5.3,8),cyl(.1,.1,4,'#5b3a26',2,2,-5.3,8))},
 kuching(w){w.add(sea(-13));const wh='#fffaf0';const g=G(bx(10,4.6,5,wh,0,0,0),bx(3.4,8.6,3.4,wh,0,0,.6),cyl(.05,2.7,2.6,'#3f6a78',0,9.9,.6,4));g.children[2].rotation.y=.785;for(let i=0;i<8;i++)if(i!=3&&i!=4)g.add(bx(.7,.7,.7,wh,-4.5+i*1.28,4.6,2.1));const a=arch(1.6,2,'#5a3a2a',0,2.33);g.add(a,rb(.8,1.2,.1,'#2d5e72',0,6.6,2.3,.04),rb(.8,1.1,.1,'#2d5e72',-3.2,2.6,2.52,.04),rb(.8,1.1,.1,'#2d5e72',3.2,2.6,2.52,.04));g.position.set(0,0,-26);g.scale.setScalar(1.35);w.add(g);
  ['#ffb35c','#f0708a','#6cc5c0','#ffd66b'].forEach((c,i)=>{const x=[-19,-13,13,19][i];w.add(house(5,4.4,4,c,'#fff','#2d5e72',3,1,x,-25),roof(6,2,4.8,'#a4442f',x,4.4,-25))});
  for(const x of [-6.5,7]){const b=G(rb(4,.7,1.5,'#7a3f22',0,.4,0,.2),rb(2,.12,1.4,'#ffe08a',0,1.7,0,.05),cyl(.06,.06,1.1,'#5b3a26',-.8,1.2,0,6),cyl(.06,.06,1.1,'#5b3a26',.8,1.2,0,6));b.position.set(x,0,-7.5);b.userData.boat=1;w.add(b)}
  w.add(bx(60,.5,.5,'#c9b58a',0,0,-2.2),sign('KUCHING',4.4,1.1,-4,3.2,-2.4,'#ffffff','#0a4a52'),cyl(.1,.1,3,'#5b3a26',-5.6,1.5,-2.6,8),cyl(.1,.1,3,'#5b3a26',-2.4,1.5,-2.6,8))},
 london(w){w.add(house(20,8,5,'#b5553f','#f4efe6','#35506b',10,2,-3,-7),bx(21,.5,5.8,'#ece8e0',-3,8,-7));for(const x of [-11,-7,2,6])w.add(bx(1.1,2,1.1,'#94412f',x,8.4,-7));
  w.add(bx(6,.4,2,'#ece8e0',-3,5.6,-4),roof(6.6,1.8,2,'#ffffff',-3,6,-4),bx(1.8,3.6,.2,'#1b2f4a',-3,0,-4.4),sign('MARLBOROUGH HOUSE',6,.8,-3,5,-2.95,'#1b2f4a','#ffffff'));for(const x of [-5.5,-4.3,-1.7,-.5])w.add(cyl(.22,.25,4.6,'#ffffff',x,2.3,-3.3,12));
  const s=PM('#c7a878',{roughness:.8});w.add(bx(3,13,3,s,12,0,-9),bx(3.5,3.6,3.5,'#d8bb8a',12,12,-9),cyl(.05,2.5,4,'#4d5d63',12,17.6,-9,4));w.children[w.children.length-1].rotation.y=.785;const cl=cyl(1.35,1.35,.2,'#fbf6e3',12,13.8,-7.2,24);cl.rotation.x=Math.PI/2;w.add(cl,bx(.12,1,.08,'#222',12,13.8,-7.05),bx(.8,.12,.08,'#222',12.35,13.75,-7.05));
  const b=G(rb(5,3.4,2,'#d62f2f',0,2.1,0,.25),rb(4.6,.7,2.05,'#cfe6f2',0,2.9,0,.1),rb(3.8,.7,2.05,'#cfe6f2',.3,1.6,0,.1));for(const x of [-1.5,1.5]){const o=cyl(.5,.5,2.1,'#1b1b1f',x,.5,0,16);o.rotation.x=Math.PI/2;b.add(o)}b.position.set(12.5,0,-4);w.add(b);
  for(let i=0;i<9;i++)w.add(bx(6,9+i*37%8,5,'#8c9ab4',-32+i*8,0,-28))},
 stadium(w){const N=9*46,h=new V.InstancedMesh(SPG,PM('#ffffff'),N),b=new V.InstancedMesh(BXG,PM('#ffffff',{roughness:.7}),N),d=new V.Object3D(),C=new V.Color();let n=0;
  for(let r=0;r<9;r++){const R=26+r*1.5;for(let i=0;i<46;i++){const a=(i-22.5+(r%2)*.5)*.044,x=Math.sin(a)*R,z=16-Math.cos(a)*R,y=1.6+r*.95;d.position.set(x,y+.95,z);d.scale.setScalar(.33);d.updateMatrix();h.setMatrixAt(n,d.matrix);h.setColorAt(n,C.set(['#8a5636','#c98a5b','#e0aa7c'][(i*7+r)%3]).convertSRGBToLinear());d.position.y=y+.35;d.scale.set(.75,.75,.5);d.updateMatrix();b.setMatrixAt(n,d.matrix);b.setColorAt(n++,C.set(['#ff5d47','#ffd23f','#2c8fd1','#ffffff','#f08ab0','#3b8f5a'][(i*5+r*3)%6]).convertSRGBToLinear())}
   const t=mesh(new V.CylinderGeometry(R+.7,R+.7,.95,40,1,true,Math.PI-1.05,2.1),new V.MeshStandardMaterial({color:'#dfe6e8',side:1}),0,1.1+r*.95,16);w.add(t);const s=mesh(new V.RingGeometry(R-.8,R+.75,40,1,Math.PI/2-1.05,2.1),PM('#cfd8da'),0,1.6+r*.95,16);s.rotation.x=-Math.PI/2;w.add(s)}
  w.add(h,b,sign('STADIUM MERDEKA',10,1.6,0,3.4,-8.4,'#ffffff','#0a4a52'),bx(4,2.4,.3,'#7a2f2a',0,0,-8.5));
  const fl=flagC();for(const x of [-9,9]){w.add(cyl(.12,.16,11,'#e8ecee',x,5.5,-6,10));const f=mesh(new V.PlaneGeometry(4.4,2.2,12,1),new V.MeshStandardMaterial({map:tex(fl),side:2,roughness:.8}),x+2.3,9.7,-6);f.userData.flag=1;w.add(f)}
  for(const x of [-20,20]){w.add(cyl(.3,.4,17,'#dfe7ea',x,8.5,-13,10));w.add(rb(4,2,.5,'#4b6470',x,17,-13,.1));for(let i=0;i<8;i++)w.add(el(.35,.35,.15,PM('#fff6c2',{emissive:'#fff0a0',emissiveIntensity:.8}),x-1.4+(i%4)*.95,16.6+(i>>2)*.85,-12.7))}}};
const grass=()=>mk(256,256,(g,w,h)=>{g.fillStyle='#62b545';g.fillRect(0,0,w,h);g.fillStyle='#6fc350';g.fillRect(0,0,128,128);g.fillRect(128,128,128,128);noise(g,w,h,2500,.07)});
const pave=(a,b,j)=>mk(256,256,(g,w,h)=>{g.fillStyle=j;g.fillRect(0,0,w,h);for(let x=0;x<4;x++)for(let y=0;y<4;y++){g.fillStyle=(x*3+y*5)%7<3?a:b;g.fillRect(x*64+2,y*64+2,60,60)}noise(g,w,h,2500,.07)});
const GR=[()=>pave('#e6a56c','#dc955b','#b87443'),grass,()=>pave('#d9c08a','#cdb279','#a8905c'),()=>pave('#9ea3b0','#8d93a2','#6d7280'),grass];
const SKY=[['#3f8fe0','#cfeaf7','#ffffff','#fff2d6',1.9],['#5c4a94','#ff9e6b','#ffd6b0','#ffb27a',1.8],['#3f9fd0','#dff5ea','#ffffff','#fff2d6',1.9],['#7f93b5','#d5dde9','#dfe5ee','#e6ecff',1.25],['#2f86e0','#ffe9b8','#fff8e6','#ffe6b0',1.95]];

/* cahaya, langit */
const hemi=new V.HemisphereLight(0xcfe3ff,0x8a7a62,.62),sun=new V.DirectionalLight(0xfff2d6,1.9),fill=new V.DirectionalLight(0x9dbcff,.4);
sun.position.set(-13,22,16);fill.position.set(18,10,14);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-20,right:20,top:20,bottom:-20,near:1,far:70});sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;scene.add(hemi,sun,fill);
const skc=mk(4,256,()=>{}),skt=tex(skc),dome=new V.Mesh(new V.SphereGeometry(300,24,16),new V.MeshBasicMaterial({map:skt,side:1,fog:false,depthWrite:false,toneMapped:false}));scene.add(dome);
const cm=new V.MeshLambertMaterial({color:'#fff',emissive:'#fff',emissiveIntensity:.45,fog:false}),clouds=[];for(let i=0;i<9;i++){const c=G();for(let j=0;j<6;j++){const o=el(3+j%3,1.5+(j%2)*.8,2,cm,(j-2.5)*2.4,(j%3)*.7,0);o.castShadow=o.receiveShadow=false;c.add(o)}c.position.set(-90+i*23,24+(i*7%14),-75-(i%3)*14);c.userData.x=c.position.x;clouds.push(c);scene.add(c)}
const ptc=[];for(let i=0;i<22;i++){const p=mesh(BXG,PM(['#ffd23f','#ff5d47','#38e0c0','#ffffff'][i%4],{emissive:['#ffd23f','#ff5d47','#38e0c0','#ffffff'][i%4],emissiveIntensity:.5}),0,-9,0);p.scale.setScalar(.2);p.castShadow=false;p.visible=false;scene.add(p);ptc.push(p)}
const burst=(x,y,z)=>ptc.forEach(p=>{p.visible=true;p.position.set(x,y,z);p.v=[(Math.random()-.5)*9,Math.random()*8+2,(Math.random()-.5)*9];p.l=.8});

