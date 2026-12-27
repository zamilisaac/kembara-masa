const isle=c=>{const g=G();g.add(cyl(1.75,1.5,.28,PM('#5fb04a',{roughness:.9}),0,0,0,11),cyl(1.5,.25,1.5,PM('#7b5a3e',{flatShading:true,roughness:.95}),0,-.88,0,9));for(let i=0;i<5;i++)g.add(cyl(.02,.2,.7,PM('#5f4530',{flatShading:true}),Math.sin(i*1.3)*.9,-.7,Math.cos(i*1.3)*.9,5)),g.children[g.children.length-1].rotation.x=Math.PI;
 const put=(o,s,x,y,z)=>{o.scale.setScalar(s);o.position.set(x,y,z);g.add(o)};
 if(c==0){put(REGA.Tengkolok(),.75,0,.5,-.3);put(kapalO('#ffd23f'),.5,-.95,.25,.6);put(PR.palm(),.32,1.05,.14,.2)}
 if(c==1){put(kubuO(),.42,0,.14,-.45);put(jataPlane('my',1.5,.75),1,.55,1.75,-.2);put(meriamO(),.5,-.8,.2,.75)}
 if(c==2){put(REGA['Payung Ubur-ubur'](),.7,0,1.15,-.3);put(REGA.Cokmar(),.5,.95,.75,.3);put(REGA['Keris Panjang'](),.5,-.95,.8,.3)}
 if(c==3){put(jataPlane('jata',2.2,1.65),1,0,1.15,-.1);const r=raya(1.4);r.position.set(-.9,.3,.8);const q=raya(1.4);q.position.set(.9,.3,.8);g.add(r,q)}
 return g};
