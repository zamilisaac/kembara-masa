/* pilih lagu: lagu asas ikut level, ulang main dapat lagu lain dalam kumpulan yang sama */
const RASA=[['run','arked','sport','wira','joget','kereta','boss'],['m1','m2','laut','m6','teka','misteri','istana','m7','fly'],['m0','m3','m4','m5','pesta','food','tower','belt']],MAIN={};
const lagu=i=>{const a=TK[i];if(!a)return'';const g=RASA.find(g=>g.includes(a));return g?g[(g.indexOf(a)+Math.max(0,(MAIN[i]||1)-1)*2)%g.length]:a};
/* ===== mesej di jalur bawah, dengar soalan, ulang ini, rehat, laporan ibu bapa ===== */
let tsT=0;
const toast=(t,c='#8ff5f5',l=2200)=>{const e=$('ts');e.textContent=t;e.style.background=c;e.hidden=false;e.className='';void e.offsetWidth;e.className='on';$('bot').classList.add('dim');clearTimeout(tsT);tsT=setTimeout(noToast,l)};
const noToast=()=>{clearTimeout(tsT);$('ts').hidden=true;$('bot').classList.remove('dim')};
/* rekod jawapan: S.ac[bab]=[betul,salah], S.w=fakta yang masih lemah, RV=yang salah dalam level ini */
const RV=new Map(),esc=t=>(t+'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const acn=k=>{const c=LV[R.i].ch,s=S.ac[c]=S.ac[c]||[0,0];s[k]++};
const qz=()=>(R.ph=='mini'&&!R.over)||(R.ph=='boss'&&R.cur&&!R.lock);
const rt=q=>{if(!qz())return;const bb=kn(q)<1;tahu(q,1);if(!bb)acn(0);const k=R.i+'|'+q,w=S.w[k];if(w&&--w.n<=0)delete S.w[k]};
const wr=(q,a)=>{if(!qz())return;tahu(q,0);if(!percuma())acn(1);const k=R.i+'|'+q,w=S.w[k];S.w[k]={q,a,n:Math.min(3,(w?w.n:0)+1)};RV.set(k,[q,a]);const K=Object.keys(S.w);if(K.length>60)delete S.w[K[0]]};
const weak=n=>Object.values(S.w).sort((a,b)=>b.n-a.n).slice(0,n);
const rvH=()=>{const v=[...RV.values()].slice(-3);return v.length?`<div class="rv"><h3>Ulang ini</h3>${v.map(([q,a],i)=>`<div><span>${esc(q)}<b>${esc(a)}</b></span><button data-a="v${i}" aria-label="Dengar: ${esc(q)} ${esc(a)}">${ic('sfx',22)}</button></div>`).join('')}</div>`:''};
const rvF=()=>Object.fromEntries([...RV.values()].slice(-3).map(([q,a],i)=>['v'+i,()=>speak(q+'. '+a)]));
/* suara: butang dengar tetap berbunyi walaupun muzik ditutup */
const voz=()=>{try{const v=speechSynthesis.getVoices();return v.find(x=>/^ms/i.test(x.lang))||v.find(x=>/^id/i.test(x.lang))}catch(e){}};
const speak=t=>{const k=voz();if(!k)return false;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.voice=k;u.lang=k.lang;u.rate=.88;u.onstart=()=>duck(1);u.onend=u.onerror=()=>duck(0);speechSynthesis.speak(u);return true}catch(e){return false}};
/* jeda */
let PZ=0,rsI=0;
const hush=()=>{try{speechSynthesis.cancel()}catch(e){}duck(0)};
const pz=(h,f={},c='')=>{PZ=1;joy=null;$('joy').hidden=true;for(const k in keys)delete keys[k];const e=$('pz');e.className=c;e.innerHTML=h;e.hidden=false;e.scrollTop=0;e.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{sfx('pick');f[b.dataset.a](b)});const b=e.querySelector('.jump');b&&b.focus({preventScroll:true})};
const unpz=()=>{PZ=0;clearInterval(rsI);hush();$('pz').hidden=true;$('pz').innerHTML='';if(ac&&ac.state=='suspended')ac.resume()};
addEventListener('keydown',e=>{if(!PZ)return;e.stopImmediatePropagation();if(e.key=='Escape'&&$('pz').className!='rs')unpz()},true);
/* pilihan jawapan yang sedang ada di skrin */
const OPT={4:()=>R.ch.map(p=>p[0]),15:()=>R.ch.map(p=>p[0]),7:()=>D().s,16:()=>D().s,10:()=>R.rw[R.row].o.map(a=>PR5[a]),11:()=>R.gate.p.map(p=>p.t),18:()=>R.gate.p.map(p=>p.t),12:()=>KM5,13:()=>R.gate.o,14:()=>R.L.map(i=>FEST[i.i].n),22:()=>R.sp.map(s=>s.d[1]),23:()=>R.fs.filter(f=>!f.lv).map(f=>f.t),25:()=>R.nm.map(n=>n.t),27:()=>R.sd?[R.cu[2],R.cu[1]]:[R.cu[1],R.cu[2]],28:()=>R.np.map(p=>KMU[p.i][0]),29:()=>TUJ,30:()=>R.tg.map(t=>t.t),31:()=>R.op.map(o=>o.t)};
function dengar(){if(!qz()||PZ)return;const c=$('q').cloneNode(true);c.querySelectorAll('#tm').forEach(e=>e.remove());const q=[...c.childNodes].map(n=>n.textContent.trim()).filter(Boolean).join('. ')||LV[R.i].when;let o=[];try{o=R.ph=='boss'?R.pads.map(p=>p.t):OPT[R.i]?OPT[R.i]():[]}catch(e){}
 const aj=diajar()?R.aj.a:'',t=q+(aj?'. Jawapan: '+aj:o.length?'. Pilihan: '+o.join(', '):'');
 pz(`<div class="con"><div class="dq">${esc(q)}</div>${o.length?`<ul>${o.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}${aj?`<ul><li style="color:#ffd23f">Jawapan: ${esc(aj)}</li></ul>`:''}<div class="two"><button data-a="s">${ic('sfx',26)} Dengar lagi</button>${R.dq?'':`<button data-a="n">${ic('book',26)} Buka nota</button>`}<button data-a="x" class="jump"><span>Sambung main</span></button></div><p class="nv" ${voz()?'hidden':''}>Telefon ini tiada suara Bahasa Melayu.</p></div>`,{s:()=>speak(t),n:()=>nota(R.i,{tutup:dengar}),x:unpz});speak(t)}
$('bL').innerHTML=ic('sfx',30);$('bL').onclick=dengar;
/* masa main dan rehat */
let SES=0,svT=0;try{const o=JSON.parse(localStorage.getItem('kembaraRehat'));if(o&&Date.now()-o.t<3e5)SES=o.s}catch(e){}
const clockT=d=>{if(d>300){SES=0;return}if(document.hidden||PZ||R.ph=='title')return;d=Math.min(d,1);SES+=d;const t=today();S.dy[t]=(S.dy[t]||0)+d;if((svT+=d)>15){svT=0;const k=Object.keys(S.dy);while(k.length>14)delete S.dy[k.shift()];save();try{localStorage.setItem('kembaraRehat',JSON.stringify({s:SES,t:Date.now()}))}catch(e){}}};
function rehat(){if(!S.rm||SES<S.rm*60||PZ)return;const go=()=>{SES=0;try{localStorage.removeItem('kembaraRehat')}catch(e){}unpz()};
 pz(`<div class="con"><div class="dq">Masa rehat!</div><p>Kamu dah main ${Math.round(SES/60)} minit. Bangun, minum air dan pandang jauh dari skrin.</p><button data-a="r" class="jump"><span>Rehat 5 minit</span></button><button data-a="x">Sambung main</button></div>`,{x:go,r(){let n=300;const end=Date.now()+3e5;SES=0;if(ac)ac.suspend();const f=()=>{n=Math.max(0,Math.round((end-Date.now())/1000));const e=$('rc');if(!e)return;e.textContent=(n/60|0)+':'+String(n%60).padStart(2,'0');if(!n){clearInterval(rsI);if(ac)ac.resume();sfx('win');$('rh').textContent='Dah segar? Jom sambung!'}};
  pz(`<div class="con"><div class="dq" id="rh">Rehatkan mata</div><div class="rc" id="rc">5:00</div><button data-a="x">Sambung main</button></div>`,{x:go},'rs');clearInterval(rsI);rsI=setInterval(f,500)}},'rs')}
/* laporan ibu bapa */
function laporan(){
 const L=LV.length,done=LV.filter((_,i)=>S.clr[i]).length,st=LV.reduce((a,_,i)=>a+(S.st[i]||0),0),A=Object.values(S.ac).reduce((a,b)=>[a[0]+b[0],a[1]+b[1]],[0,0]),pc=a=>a[0]+a[1]>4?Math.round(a[0]/(a[0]+a[1])*100)+'%':'Belum cukup data';
 const D7=Array.from({length:7},(_,i)=>{const d=new Date();d.setDate(d.getDate()-6+i);return[['Ahd','Isn','Sel','Rab','Kha','Jum','Sab'][d.getDay()],Math.round((S.dy[d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()]||0)/60)]}),mx=Math.max(10,...D7.map(d=>d[1])),W=weak(6),KF=Object.entries(S.kn||{}),kf=(f,l)=>KF.filter(([k,v])=>f(v)&&(!l||l.includes(+k.split('|')[0]))).length,jl=NOTA.reduce((a,_,i)=>a+setN(i).length,0),jd=Object.keys(S.nt||{}).length;
 pz(`<div class="con lp"><div class="dq">Laporan ibu bapa</div>
 <div class="kp"><div><b>${done}/${L}</b>level siap</div><div><b>${st}/${L*3}</b>bintang</div><div><b>${A[0]+A[1]>4?pc(A):'Belum'}</b>jawapan betul</div></div>
 <h3>Apa yang anak ingat</h3><div class="kp"><div><b>${kf(v=>v==2)}</b>ingat sendiri</div><div><b>${kf(v=>v==1)}</b>baru belajar</div><div><b>${kf(v=>v<1)}</b>perlu ulang</div></div><p class="nt">Bilangan fakta. "Ingat sendiri" bermaksud dijawab betul tanpa petunjuk. Laluan dan kad nota siap: ${jd} daripada ${jl}.</p>
 <h3>Masa main, 7 hari</h3><div class="br">${D7.map(d=>`<div><i>${d[1]||''}</i><u style="height:${Math.max(3,d[1]/mx*70)}px"></u>${d[0]}</div>`).join('')}</div><p class="nt">Angka dalam minit.</p>
 <h3>Kemajuan ikut tajuk</h3>${CH.map((c,j)=>{const n=c.l.filter(i=>S.clr[i]).length;return`<div class="pr"><span>${c.c} ${c.n}</span><em>${n}/${c.l.length} level</em><div><i style="width:${n/c.l.length*100}%"></i></div><small>Ingat sendiri ${kf(v=>v==2,c.l)} fakta. Jawapan betul: ${pc(S.ac[j]||[0,0])}</small></div>`}).join('')}
 <h3>Tanya anak soalan ini</h3>${W.length?W.map(w=>`<div class="wk"><span>${esc(w.q)}</span><b>${esc(w.a)}</b></div>`).join(''):`<p class="nt">Belum ada jawapan yang perlu diulang. Soalan yang anak salah akan muncul di sini.</p>`}
 <h3>Peringatan rehat</h3><div class="rm">${[15,20,30,0].map(m=>`<button data-a="m${m}" aria-pressed="${S.rm==m}" class="${S.rm==m?'on':''}">${m?m+' minit':'Tutup'}</button>`).join('')}</div>
 <p class="nt">Rekod ini hanya disimpan dalam telefon ini. Ia bermula dari kemas kini 27 Disember 2026.</p><button data-a="x" class="jump"><span>Tutup laporan</span></button></div>`,
 {x:unpz,...Object.fromEntries([15,20,30,0].map(m=>['m'+m,()=>{S.rm=m;save();const y=$('pz').scrollTop;laporan();$('pz').scrollTop=y}]))},'pg')}
