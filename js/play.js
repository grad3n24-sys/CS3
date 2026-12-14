/* ---------- боты ---------- */
const NAMES=['Шторм','Кобра','Тень','Волк','Сокол','Гром','Рысь','Ворон','Барс'];
function botModel(i){const g=new T.Group(),m=c=>new T.MeshStandardMaterial({color:c,roughness:.8});
 const add=(p,w,h,d,x,y,z,c)=>{const q=new T.Mesh(new T.BoxGeometry(w,h,d),m(c));q.position.set(x,y,z);q.castShadow=true;p.add(q);return q};
 const pv=(x,y)=>{const p=new T.Group();p.position.set(x,y,0);g.add(p);return p};
 const top=[0x7a3b1d,0x58602f,0x6d2a2a][i%3],lL=pv(-.13,.8),lR=pv(.13,.8),aL=pv(-.34,1.4),aR=pv(.34,1.4);
 add(lL,.2,.8,.22,0,-.4,0,0x2b2b33);add(lR,.2,.8,.22,0,-.4,0,0x2b2b33);add(g,.55,.7,.3,0,1.15,0,top);add(g,.28,.28,.28,0,1.66,0,0xd9a77a);add(g,.32,.14,.32,0,1.8,0,0x2b2118);
 add(aL,.14,.6,.16,0,-.28,0,top);add(aR,.14,.6,.16,0,-.28,-.1,top);add(aR,.07,.1,.5,0,-.52,-.3,0x1a1a1a);
 g.userData={lL,lR,aL};return g}
function spawnBot(i,nm){let x,z,k=0;do{x=(R()-.5)*54;z=-28+R()*18}while(!free(x,z)&&k++<60);const g=botModel(i);sc.add(g);bots.push({x,y:0,z,yaw:0,hp:100+Math.min(150,(round-1)*15),dead:0,g,name:nm,cd:1,react:.6,ph:R()*6,wp:null,stuck:0,dtm:0})}
function shootAt(b,dist){const L=Math.min(round-1,12),hp=cl(.62+L*.03-dist*.014,.08,.55+L*.03)*(P.crouch>.5?.85:1),h=R()<hp;v1.set(b.x,1.4,b.z);v2.set(P.x+(h?0:(R()-.5)*2),P.y+1.2,P.z+(h?0:(R()-.5)*2));tracer(v1,v2,0xff9a6a);snd(1-dist/45,900,.1);if(h)hurt(8+R()*9+L*.8)}
function botAI(b,dt){
 if(b.dead){b.dtm=Math.min(1,b.dtm+dt*3);b.g.rotation.x=-1.45*b.dtm;b.g.position.y=.15*b.dtm;return}
 const dx=P.x-b.x,dz=P.z-b.z,dist=Math.hypot(dx,dz),o={x:b.x,y:1.6,z:b.z},d=new T.Vector3(dx,P.y+1.4-1.6,dz).normalize();
 const see=P.alive&&dist<48&&cast(o,d,dist,null).t>=dist,px=b.x,pz=b.z;let mvd=0;
 if(see){b.react-=dt;b.ph+=dt;const ty=Math.atan2(-dx,-dz);let df=ty-b.yaw;df=Math.atan2(Math.sin(df),Math.cos(df));b.yaw+=df*Math.min(1,dt*9);
  const dir=Math.sin(b.ph*.9)>0?1:-1,rx=Math.cos(b.yaw)*dir*1.7,rz=-Math.sin(b.yaw)*dir*1.7,fw=dist>14?1.4:dist<6?-1.4:0;
  mv(b,(rx-Math.sin(b.yaw)*fw)*dt,(rz-Math.cos(b.yaw)*fw)*dt,.35);mvd=1;
  if(b.react<=0){b.cd-=dt;if(b.cd<=0){b.cd=(.22+R()*.35)*Math.max(.45,1-(round-1)*.06);shootAt(b,dist)}}}
 else{b.react=(.45+R()*.4)*Math.max(.3,1-(round-1)*.08);if(!b.wp||Math.hypot(b.wp[0]-b.x,b.wp[1]-b.z)<1.4||b.stuck>1.2){b.wp=R()<.35?[P.x+(R()-.5)*14,P.z+(R()-.5)*14]:wps[R()*wps.length|0];b.stuck=0}
  const wx=b.wp[0]-b.x,wz=b.wp[1]-b.z,l=Math.hypot(wx,wz)||1,ty=Math.atan2(-wx,-wz);let df=ty-b.yaw;df=Math.atan2(Math.sin(df),Math.cos(df));b.yaw+=df*Math.min(1,dt*7);mv(b,wx/l*(2.6+Math.min(round-1,8)*.12)*dt,wz/l*(2.6+Math.min(round-1,8)*.12)*dt,.35);mvd=1;
  b.stuck=(Math.abs(b.x-px)+Math.abs(b.z-pz))<.2*dt?b.stuck+dt:0}
 b.g.position.set(b.x,b.y,b.z);b.g.rotation.y=b.yaw;const sw=Math.sin(clock*9+b.ph)*.6*mvd,u=b.g.userData;u.lL.rotation.x=sw;u.lR.rotation.x=-sw;u.aL.rotation.x=-sw*.5}
/* ---------- игрок ---------- */
function hurt(d){if(!P.alive||state!='play')return;const ab=Math.min(P.ar,d*.5);P.ar-=ab;P.hp-=d-ab*.5;dmT=1;if(P.hp<=0){P.hp=0;P.alive=0;endRound(0,'Вы погибли')}}
function melee(){if(cd>0)return;const n=atk++%3,names=['s1','s2','st'],dur=n==2?.6:.5;play(names[n],dur);cd=dur+.1;snd(.2,2500,.08);
 setTimeout(()=>{if(state=='menu')return;cam.getWorldDirection(v1);const r=cast(cam.position,v1,2.7,bots);if(r.bot)dmg(r.bot,9999,0,W[cur()])},dur*400)}
function dmg(b,d,head,w){if(b.dead)return;b.hp-=d;hmT=1;snd(.2,3000,.05);if(b.hp<=0){b.dead=1;P.money+=300+(head?150:0);feed(`Вы [${w.n}${head?' HS':''}] Бот_${b.name}`);if(state=='play'&&bots.every(x=>x.dead))endRound(1,'Все противники уничтожены!')}}
function fire(){const w=W[cur()],a=ammo[w.id];if(cd>0||reloadT>0||(vm.name=='draw'&&vm.t<vm.dur*.6))return;if(w.k){melee();return}
 if(!a.m){reload();return}a.m--;cd=1/w.r;
 const zs=scoped&&w.z>1.5,sp=w.sp*(1+P.speed*P.gnd*1.5+(P.gnd?0:3))*(zs?.04:1)*(P.crouch>.5?.7:1);
 for(let i=0;i<(w.pel||1);i++){cam.getWorldDirection(v1);const d=v1.clone();d.x+=(R()-.5)*2*sp;d.y+=(R()-.5)*2*sp;d.z+=(R()-.5)*2*sp;d.normalize();
  const r=cast(cam.position,d,120,bots),end=cam.position.clone().addScaledVector(d,r.t);
  if(vm.m&&vm.m.userData.f)vm.m.userData.f.getWorldPosition(v2);else v2.copy(cam.position);
  if(zs)v2.copy(cam.position).addScaledVector(d,.5);
  tracer(v2.clone(),end);spark(end,r.bot?0xff3b3b:0xe8d9b0);if(r.bot)dmg(r.bot,w.d*(r.head?(w.id=='deagle'?3.5:4):1),r.head,w)}
 vm.kick=1;flT=.05;punch+=w.rc*(zs?.4:1);P.yaw+=(R()-.5)*w.rc*.5;snd(1,w.id=='awp'?450:w.s?1500:1100,w.id=='awp'?.35:.13);
 if(w.id=='awp'||w.id=='nova')setTimeout(()=>play('bolt',.5),150);
 bots.forEach(b=>{if(!b.dead&&Math.hypot(b.x-P.x,b.z-P.z)<28&&R()<.6)b.wp=[P.x+(R()-.5)*8,P.z+(R()-.5)*8]});
 if(!a.m&&a.r)setTimeout(reload,250)}
function reload(){const w=W[cur()],a=ammo[w.id];if(w.k||reloadT>0||a.m>=w.m||!a.r)return;reloadT=w.rl;scoped=0;play('reload',w.rl);snd(.3,3000,.05)}
function pl(dt){
 let ix=K.d-K.a+joy.x,iz=K.s-K.w+joy.y;const l=Math.hypot(ix,iz);if(l>1){ix/=l;iz/=l}
 const w=W[cur()],sp=5*(1-.45*P.crouch)*(w.k?1.12:1)*(scoped?.6:1),c=Math.cos(P.yaw),s=Math.sin(P.yaw),vx=(ix*c+iz*s)*sp,vz=(-ix*s+iz*c)*sp;
 P.speed=Math.hypot(vx,vz)/5;mv(P,vx*dt,vz*dt,.32);
 if(jumpReq&&P.gnd){P.vy=7.6;P.gnd=0}jumpReq=0;
 P.vy-=22*dt;P.y+=P.vy*dt;const g=gnd(P.x,P.z,P.y);if(P.y<=g&&P.vy<=0){P.y=g;P.vy=0;P.gnd=1}else if(P.y>g+.02)P.gnd=0;
 P.crouch+=(crT-P.crouch)*Math.min(1,dt*10);punch*=Math.exp(-8*dt);
 const zf=scoped?(w.z>1.5?w.z:1.4):1;cam.fov+=(75/zf-cam.fov)*Math.min(1,dt*14);cam.updateProjectionMatrix();
 cam.position.set(P.x,P.y+1.65-.5*P.crouch,P.z);cam.rotation.set(P.pitch+punch,P.yaw,0);
 cd-=dt;if(reloadT>0){reloadT-=dt;if(reloadT<=0){const a=ammo[w.id],n=Math.min(w.m-a.m,a.r);a.m+=n;a.r-=n}}
 if(P.alive&&(fireHeld&&(w.au||w.k)||fireEdge))fire();fireEdge=0}
/* ---------- раунды ---------- */
function startRound(){bots.forEach(b=>sc.remove(b.g));bots=[];const n=Math.min(9,4+round),nm=NAMES.slice().sort(()=>R()-.5);for(let i=0;i<n;i++)spawnBot(i,nm[i]);
 let x=0,z=27,k=0;while(!free(x,z)&&k++<40){x=(R()-.5)*8;z=24+R()*4}Object.assign(P,{x,z,y:0,vy:0,hp:100,ar:100,alive:1,yaw:0,pitch:0});refill();time=120;state='play';crT=0;setSlot(cs,1);banner('УРОВЕНЬ '+round,'Враги: здоровье '+(100+Math.min(150,(round-1)*15))+', стреляют точнее и быстрее')}
function endRound(win,msg){if(state!='play')return;state='between';if(win){ctS++;P.money+=2400}else{ttS++;P.money+=1400}banner(win?'РАУНД ВЫИГРАН':'РАУНД ПРОИГРАН',(msg||'Время вышло')+' · +$'+(win?2400:1400));setTimeout(()=>{if(state=='between'){round++;startRound()}},3300)}
function sim(dt){if(state=='play'){time-=dt;if(time<=0)endRound(0,'Время вышло')}if(state!='menu'){if(P.alive)pl(dt);else{punch*=.9;cam.rotation.set(P.pitch,P.yaw,Math.min(.9,cam.rotation.z+dt));cam.position.y=Math.max(.4,cam.position.y-dt*2)}bots.forEach(b=>botAI(b,dt))}
 fx=fx.filter(f=>{f.t-=dt;f.o.material.opacity=Math.max(0,f.t/f.l);if(f.t<=0){sc.remove(f.o);return 0}return 1})}
