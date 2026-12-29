/* ===== BUNYI: muzik dan kesan dijana dalam pelayar, tiada fail luar ===== */
let vol=2,mg=null,sg=null,out=null,nb=null,trk='',sN=0,sT=0; /* vol 2=semua, 1=kesan sahaja, 0=senyap */
const PENT=[0,2,4,7,9],MIN=[0,3,5,7,10],SLEN=[0,1,5,7,8],SUS=[0,2,5,7,10],HIJ=[0,1,4,7,8];
/* [bpm, nada asas, skala, bunyi melodi, akord 4 bar, melodi 4x16 langkah] */
const TR={
title:[104,60,PENT,'triangle',[0,-3,5,7],['4...5.7.5...4...','5...4.2.4.......','7...5.4.5.7.9...','7.5.4.5.4.......']],
m0:[116,60,PENT,'triangle',[0,5,-3,7],['4.5.7...5.4.2...','5.7.8...7.5.4...','4.5.7...9.7.5.4.','5.4.2.4.5.......']],
m1:[108,57,PENT,'sine',[0,-3,5,0],['7..5..4.5..7..9.','7..5..4.2.......','5..7..9.7..5..4.','2..4..5.4.......']],
m2:[112,62,SLEN,'sine',[0,8,5,7],['5.6.5.3.5...7...','8.7.6.5.6.......','5.6.7.8.7.6.5...','3.5.6.3.5.......']],
m3:[100,62,PENT,'square',[0,7,-3,5],['7...7.8.9...7...','6...6.7.8...6...','5.6.7.5.4.5.6.4.','5...7...5.......']],
m4:[126,60,PENT,'square',[0,5,7,0],['5.5.5.7.9...7...','8.8.8.7.5...7...','6.6.7.8.9.8.7.6.','7...9...5.......']],
m5:[118,65,PENT,'triangle',[0,-3,5,7],['5...7.5.4.5.7...','7...9.7.5.7.9...','8.8.7.5.4.5.7...','6.7.6.4.5.......']],
m6:[96,62,SLEN,'sine',[0,-2,5,7],['5..6..7.8..7..6.','5..6..3.5.......','8..9..8.7..6..7.','6..5..3.5.......']],
m7:[122,67,PENT,'square',[0,5,-3,7],['5.4.2.4.5.5.5...','4.4.4...5.7.7...','5.4.2.4.5.7.8.7.','5.4.5.7.5.......']],
pesta:[100,62,PENT,'sine',[0,5,-3,7],['7...7.5.7...9...','5...5.4.5...7...','4.5.7.5.4...2...','5.7.9.7.5.......']],
run:[132,64,PENT,'square',[0,7,5,-3],['5.7.5.7.9...7.5.','4.5.4.5.7...5.4.','5.7.9.7.5.7.9...','7.5.4.5.7.......']],
food:[124,65,PENT,'triangle',[0,5,7,0],['7.7.5.7.9.7.5.4.','5.5.4.5.7.5.4.2.','4.5.7.4.5.7.9.7.','5.7.5.4.5.......']],
tower:[110,58,SLEN,'triangle',[0,5,-2,7],['5...6.7.8...7...','6...5.6.7.......','8...7.8.9...7...','6.7.6.5.5.......']],
belt:[128,55,MIN,'square',[0,0,3,-2],['5.5...7.5...4...','5.5...8.7...5...','7.7...9.8...7...','5.4.5.7.5.......']],
sport:[140,62,PENT,'sawtooth',[0,5,7,5],['5.55..7.9...7...','8.88..7.5...7...','6.66..7.8.9.8.7.','7...9...5.......']],
fly:[118,67,PENT,'triangle',[0,-3,5,7],['9.....7...5...7.','8.....7...5.....','7...8...9...7...','5...7...5.......']],
boss:[146,57,MIN,'sawtooth',[0,0,-2,-4],['5.55..7.5.4.5...','5.55..8.7.5.4...','4.44..6.4.3.4...','3.4.5.7.8.7.5.4.']],
/* lagu tambahan: 8 bar, bahagian A dan B. Unsur ke-7 ialah gaya gendang */
joget:[138,62,PENT,'triangle',[0,5,7,0,-3,5,7,0],['7.57.57.9.7.5...','8.78.78.7.5.4...','7.57.57.9.8.7...','5.7.5.4.5.......','4.54.54.7.5.4...','5.75.75.8.7.5...','9.79.79.8.7.5...','7.5.4.2.5.......'],'j'],
laut:[92,57,SUS,'sine',[0,5,-2,0,7,5,-2,0],['5...7..8.7..5...','4...5..7.5......','8...7..5.4..5...','7.......5.......','9...8..7.8......','7...5..4.5..7...','8..7..5.4...2...','5...............'],'o'],
misteri:[96,57,HIJ,'sine',[0,0,1,0,-4,-4,1,0],['5..6....5..3....','5..6..8..7......','6..7....6..5....','3..4..5.........','8..7....6..7....','5..6..5..3......','7..6..7..8......','6..5..5.........'],'m'],
kereta:[144,64,PENT,'square',[0,0,5,5,7,5,0,7],['5.5.7.5.5.7.9...','5.5.7.5.4.2.4...','6.6.8.6.6.8.9...','8.7.6.5.6.......','9.9.7.9.8.7.5...','8.8.6.8.7.6.5...','5.7.9.7.5.7.9.8.','7...8...9.......'],'t'],
istana:[84,60,PENT,'triangle',[0,-3,5,7,0,-3,2,7],['5.......7...8...','9.......8.7.....','8...7...5...7...','7...............','9.......9...8...','7...8...9.......','8...7...5...4...','5...............'],'r'],
wira:[132,57,MIN,'sawtooth',[0,-2,-4,-2,0,3,-2,0],['5...5.7.8...7...','7...7.5.4...5...','6...6.7.8.9.8...','7.......5.......','9..9..8.7...8...','8..8..7.6...7...','7.6.5.7.8.7.9...','8...7...5.......'],'w'],
teka:[104,65,SUS,'square',[0,-2,5,0,3,-2,5,0],['5.7...5.8...7...','4.5...4.7...5...','6.8...6.9...8...','7.5.7...5.......','8.....8.7.5.....','7.....7.5.4.....','6.7.8.....9.8...','7.8.5...........'],'o'],
arked:[150,60,PENT,'square',[0,7,-3,5,0,7,5,7],['5.7.9.7.5.7.9...','4.7.9.7.4.7.9...','5.7.8.7.5.7.8...','6.8.9.8.6.8.9...','9.9.8.7.9.9.8...','7.7.5.4.7.7.9...','8.8.7.6.8.8.6...','7.8.9.7.5.......'],'t'],
kedai:[112,65,PENT,'triangle',[0,-3,2,7,0,-3,5,7],['7..5..7.....8...','7..5..4.........','5..7..8..7..5...','4.....5.........','9..8..7.....5...','7..5..7..8......','8..7..5..4..5...','7.....5.........'],'b'],
kedai2:[100,62,SUS,'sine',[0,5,-2,3,0,5,7,0],['5..7..8.....7...','8..7..5.........','7..5..4.....5...','4...............','8..9..8.....7...','5..7..8.........','9..8..7..5..7...','5...............'],'b'],
end:[128,60,PENT,'triangle',[0,5,7,0],['5.7.9.7.9...7...','8.9.8.7.5...7...','6.7.8.7.9.8.7.6.','7.8.9...5.......']]};
const noiseBuf=c=>{const b=c.createBuffer(1,c.sampleRate*.5,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;return b};
const HZ=m=>440*Math.pow(2,(m-69)/12);
const tone=(c,o,ty,f,t,d,v,f2)=>{const s=c.createOscillator(),g=c.createGain();s.type=ty;s.frequency.setValueAtTime(f,t);if(f2)s.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(g).connect(o);s.start(t);s.stop(t+d+.02)};
const hiss=(c,o,b,t,d,v,ty,f,f2)=>{const s=c.createBufferSource(),g=c.createGain(),q=c.createBiquadFilter();s.buffer=b;q.type=ty;q.frequency.setValueAtTime(f,t);if(f2)q.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(q).connect(g).connect(o);s.start(t,Math.random()*.1);s.stop(t+d)};
/* gaya gendang: j joget/kompang, o ombak, m misteri, t cepat, r diraja, w wira, b bossa */
function gendang(c,o,b,g,i,n,t){
 const K=v=>tone(c,o,'sine',130,t,.16,v,42),S=v=>{hiss(c,o,b,t,.12,v,'bandpass',1900);tone(c,o,'triangle',210,t,.08,v*.8,120)},H=v=>hiss(c,o,b,t,.03,v,'highpass',7500),P=(f,v)=>tone(c,o,'sine',f,t,.1,v,f*.72),I=(...a)=>a.includes(i);
 if(g=='j'){if(I(0,6,8,14))P(180,.2);if(I(3,4,11,12))P(340,.12);if(I(2,7,10,15))P(260,.09);if(I(0,8))K(.24);if(i%2)H(.03)}
 if(g=='o'){if(I(0,10))K(.2);if(I(4,12))hiss(c,o,b,t,.3,.05,'bandpass',900,2600);if(I(3,7,11,15))P(420,.05)}
 if(g=='m'){if(I(0))K(.26);if(I(6,14))P(150,.12);if(I(3,11))P(520,.045);if(i%4==2)H(.025)}
 if(g=='t'){if(i%4==0)K(.3);if(I(4,12))S(.11);if(i%4==2)H(.07);else if(i%2==0)H(.03);if(n%64>59)S(.07)}
 if(g=='r'){if(I(0))K(.3);if(I(8))K(.2);if(I(4,12))S(.07);if(I(13,14,15)&&(n>>4)%2)S(.05)}
 if(g=='w'){if(I(0,3,8,11))K(.3);if(I(4,12))S(.13);if(i%2==0)H(.04);if(I(14,15))P(140,.16)}
 if(g=='b'){if(I(0,6,8,14))K(.17);if(I(3,6,10,12))P(760,.05);if(i%2==0)H(.035)}
 if(n%128==0)hiss(c,o,b,t,.45,.05,'highpass',5000)}
function note(c,o,b,k,n,t){ /* satu langkah 1/16 */
 const [bpm,rt,sc,ty,ch,mel,gd]=TR[k],L=mel.length,st=60/bpm/4,bar=(n>>4)%L,i=n%16,r=rt+ch[bar],bs=k=='boss',rep=(n>>6)%2,
  /* susunan berubah setiap 8 bar: penuh, tambah harmoni, lapang, penuh */
  bh=k=='title'?0:(n>>7)%4,lp=bh==2,hm=bh==1||bh==3,x=mel[bar][i],q=ty=='square'||ty=='sawtooth'?.055:.13;
 if(x!='.'){const d=+x-5+(rep&&!bs&&L==4&&i%8==0?2:0),m=rt+12+sc[((d%5)+5)%5]+12*Math.floor(d/5);tone(c,o,lp?'sine':ty,HZ(m),t,st*(mel[bar][i+1]=='.'?3.2:1.6),lp?.13:q);if(hm&&i%4==0)tone(c,o,'triangle',HZ(m-(bh==1&&sc==PENT?5:12)),t,st*2.4,.045);if(!bs)tone(c,o,'sine',HZ(m+12),t,st*1.5,.03)}
 if(bs?i%2==0:[0,3,6,8,11,14].includes(i))tone(c,o,'triangle',HZ(r-24+(i%8==6?7:0)),t,st*1.9,.2);
 if(!bs&&i%4==2)for(const a of [0,7,12])tone(c,o,'triangle',HZ(r+a),t,st*1.2,.032);
 if(lp&&!bs){if(i%4==2)hiss(c,o,b,t,.03,.035,'highpass',7500);if(i==0)tone(c,o,'sine',130,t,.16,.2,42);if(i%2==0)tone(c,o,'sine',HZ(r+12+[0,7,12,7][(i>>1)%4]),t,st*1.7,.05);return}
 if(gd)return gendang(c,o,b,gd,i,n,t);
 if(i%8==0||bs&&i%4==0)tone(c,o,'sine',130,t,.16,.34,42);
 if(i%8==4){hiss(c,o,b,t,.13,.13,'bandpass',1900);tone(c,o,'triangle',210,t,.08,.1,120)}
 if(i%2==0&&(k!='title'||i%4==2))hiss(c,o,b,t,.035,i%4==2?.06:.03,'highpass',7500);
 if(k=='m0'||k=='m1'||k=='m2'){if([3,6,11,14].includes(i))tone(c,o,'sine',i%2?330:240,t,.09,.09,i%2?250:180)}
 if(n%64==0)hiss(c,o,b,t,.45,.06,'highpass',5000)}
const wake=()=>{try{if(!ac){ac=new AudioContext();out=ac.createDynamicsCompressor();out.connect(ac.destination);mg=ac.createGain();sg=ac.createGain();mg.connect(out);sg.connect(out);nb=noiseBuf(ac);setVol()}if(ac.state!='running')ac.resume()}catch(e){}};
const setVol=()=>{if(!ac)return;mg.gain.setTargetAtTime(vol==2?.95:0,ac.currentTime,.08);sg.gain.setTargetAtTime(vol?1.6:0,ac.currentTime,.02)};
for(const e of ['pointerdown','pointerup','keydown'])addEventListener(e,wake,true);
document.addEventListener('visibilitychange',()=>{if(ac)document.hidden?ac.suspend():ac.resume()});
const music=k=>{if(k==trk)return;trk=k;sN=0;if(ac)sT=ac.currentTime+.12};
setInterval(()=>{if(!ac||ac.state!='running'||!trk)return;if(sT<ac.currentTime)sT=ac.currentTime+.05;const st=60/TR[trk][0]/4;while(sT<ac.currentTime+.25){if(vol==2)note(ac,mg,nb,trk,sN,sT);sN++;sT+=st}},70);
const beep=(...f)=>{if(!ac||!vol)return;f.forEach((h,i)=>{const t=ac.currentTime+i*.075;tone(ac,sg,'triangle',h,t,.2,.17);tone(ac,sg,'sine',h*2,t,.13,.05)})};
const FX={
 step(c,o,b,t){hiss(c,o,b,t,.06,.22,'lowpass',900)},
 coin(c,o,b,t){tone(c,o,'square',988,t,.07,.09);tone(c,o,'square',1319,t+.06,.2,.09)},
 pick(c,o,b,t){tone(c,o,'sine',300,t,.13,.2,760)},
 put(c,o,b,t){tone(c,o,'sine',170,t,.16,.35,60);hiss(c,o,b,t,.08,.16,'lowpass',1400);[659,880,1175].forEach((f,i)=>tone(c,o,'triangle',f,t+.07+i*.06,.22,.13))},
 no(c,o,b,t){tone(c,o,'triangle',262,t,.16,.26,196);tone(c,o,'triangle',196,t+.15,.26,.26,131)},
 hurt(c,o,b,t){hiss(c,o,b,t,.2,.3,'lowpass',1600,200);tone(c,o,'square',300,t,.22,.12,70)},
 boom(c,o,b,t){hiss(c,o,b,t,.42,.25,'lowpass',1100,90);tone(c,o,'sine',120,t,.35,.3,34)},
 zap(c,o,b,t){tone(c,o,'sawtooth',420,t,.32,.07,1500);hiss(c,o,b,t,.32,.09,'bandpass',900,4200)},
 roar(c,o,b,t){tone(c,o,'sawtooth',95,t,.65,.2,48);tone(c,o,'square',101,t,.6,.07,55);hiss(c,o,b,t,.6,.16,'lowpass',600,200)},
 fall(c,o,b,t){tone(c,o,'sine',1500,t,1.1,.05,320)},
 win(c,o,b,t){[523,659,784,1047,784,1047].forEach((f,i)=>{const d=i==5?.6:.16;tone(c,o,'square',f,t+i*.12,d,.07);tone(c,o,'triangle',f/2,t+i*.12,d,.13)});hiss(c,o,b,t+.6,.45,.09,'highpass',5000)},
 lose(c,o,b,t){[392,349,311,247].forEach((f,i)=>tone(c,o,'triangle',f,t+i*.17,.3,.16))},
 up(c,o,b,t){[523,698,880,1047,1397].forEach((f,i)=>tone(c,o,'square',f,t+i*.055,.16,.1))},
 tick(c,o,b,t){tone(c,o,'square',1100,t,.04,.05)},
 paper(c,o,b,t){hiss(c,o,b,t,.12,.14,'highpass',2600);hiss(c,o,b,t+.13,.16,.12,'highpass',3400)}};
Object.assign(FX,{warp(c,o,b,t){hiss(c,o,b,t,.48,.2,'bandpass',300,2600);for(let i=0;i<4;i++)hiss(c,o,b,t+.4+i*.42,.48,.2+i*.05,'bandpass',500+i*400,3000+i*900);tone(c,o,'sawtooth',55,t,2.1,.12,440);tone(c,o,'sine',110,t,2.1,.2,1320);hiss(c,o,b,t+2.1,.5,.3,'lowpass',5000,300)},
 slow(c,o,b,t){tone(c,o,'sine',900,t,.9,.2,90);tone(c,o,'triangle',450,t,.9,.14,45)},rewind(c,o,b,t){for(let i=0;i<7;i++)tone(c,o,'triangle',300+i*130,t+i*.055,.07,.1,500+i*150)},dial(c,o,b,t){for(let i=0;i<3;i++){hiss(c,o,b,t+i*.05,.03,.2,'highpass',2500);tone(c,o,'square',700-i*90,t+i*.05,.03,.06)}}});
const sfx=n=>{if(ac&&vol&&ac.state=='running')FX[n](ac,sg,nb,ac.currentTime)};
/* bunyi penemuan: nada naik bagi setiap fakta */
const chime=n=>{if(!ac||!vol)return;const f=523*Math.pow(2,[0,2,4,7,9,12,14,16][n%8]/12);[1,1.26,1.5,2].forEach((k,i)=>{const t=ac.currentTime+i*.07;tone(ac,sg,'triangle',f*k,t,.34,.19);tone(ac,sg,'sine',f*k*2,t,.22,.06)})};
/* suasana setiap ragam jelajah */
const LAGR={jalan:'m2',gelap:'misteri',belayar:'laut',kamera:'pesta',puzzle:'teka',belon:'fly',tv:'arked',dinding:'istana',kampung:'food'};
const suasana=(m,v)=>{if(!ac||!vol||ac.state!='running')return 2;const t=ac.currentTime,o=sg,b=nb,r=Math.random();
 if(m=='belayar'){hiss(ac,o,b,t,2.6,.05,'lowpass',v==2?500:700,250);if(r<.3&&v<2)tone(ac,o,'sine',1500,t+.5,.22,.03,1900);return 2.8}
 if(m=='gelap'){if(v==2){for(let i=0;i<3;i++)tone(ac,o,'sine',300+r*200,t+i*.12,.1,.05,700);return 2.2}if(v==1){tone(ac,o,'sine',1300,t,.09,.07,700);return 1.7+r}for(let i=0;i<4;i++)tone(ac,o,'sine',4100,t+i*.07,.04,.016);return 1.5+r}
 if(m=='kamera'){if(v==1){hiss(ac,o,b,t,2,.04,'lowpass',600);return 2.2}tone(ac,o,'sine',90,t,.2,.16,60);tone(ac,o,'sine',90,t+.3,.16,.1,60);hiss(ac,o,b,t+.6,.5,.03,'bandpass',900);return 1.2}
 if(m=='belon'){hiss(ac,o,b,t,2,.03,'bandpass',v==2?400:800,1200);return 2.4}
 if(m=='jalan'||m=='kampung'){const f=2300+r*700;for(let i=0;i<3;i++)tone(ac,o,'sine',f,t+i*.13,.08,.022,f*1.25);return 2.4+r*2}
 return 3};
const duck=on=>{if(ac&&vol==2)mg.gain.setTargetAtTime(on?.35:.95,ac.currentTime,.1)};
