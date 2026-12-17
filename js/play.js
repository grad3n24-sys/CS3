let meleeT=0,relT=0,boltT=0,nextT=0,lastWin=0,relId=null;
function disp(o,dm){o.traverse(c=>{if(c.geometry)c.geometry.dispose();if(dm&&c.material)c.material.dispose()})}
/* ---------- боты ---------- */
const NAMES=['Шторм','Кобра','Тень','Волк','Сокол','Гром','Рысь','Ворон','Барс'];
const CAMO=[['#c2a878','#a08a5a','#8a7448'],['#4f5d3a','#3a4a2a','#6a7a4a'],['#3a3f4a','#2a2e38','#50566a']].map(p=>new T.MeshStandardMaterial({roughness:.9,map:tex(128,128,(g,w,h)=>{g.fillStyle=p[0];g.fillRect(0,0,w,h);for(let k=0;k<30;k++){g.fillStyle=p[1+k%2];g.beginPath();g.ellipse(R()*w,R()*h,6+R()*16,4+R()*9,R()*3,0,TAU);g.fill()}})}));
const sm_=(c,m,r,e)=>new T.MeshStandardMaterial({color:c,metalness:m,roughness:r,emissive:e||0,emissiveIntensity:e?1.8:0});
const BM_={d:sm_(0x1a1c20,.5,.6),v:sm_(0x23282c,0,.8),s:sm_(0xd9a77a,0,.8),h:sm_(0x2a2f22,0,.7),w:sm_(0x6b4423,0,.7),g:sm_(0xff3b3b,0,.5,0xff3b3b),f:new T.MeshBasicMaterial({color:0xffd070,transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:2})};
const BW=['ak47','m4','mp5','scar','g36','mp9','m16','famas'];
function botGun(id){const w=W[id],g=new T.Group(),mm=[BM_.d,BM_.v,BM_.d,BM_.w,BM_.v];w.parts.forEach(p=>{const[t,a,b,c,x,y,z,m,r]=p;const q=new T.Mesh(t=='b'?new T.BoxGeometry(a,b,c):t=='c'?new T.CylinderGeometry(a,a,b,8):new T.TorusGeometry(a,b,5,10,c),mm[m]||BM_.d);if(t=='c')q.rotation.x=Math.PI/2;else if(r)q.rotation.set(r[0],r[1],r[2]);q.position.set(x,y,z);g.add(q)});const mz=new T.Box3().setFromObject(g).min.z,f=new T.Mesh(new T.PlaneGeometry(.3,.3),BM_.f);f.position.set(0,.03,mz-.08);f.visible=false;g.add(f);g.userData.f=f;return g}
function botModel(i){const g=new T.Group(),cmo=CAMO[i%3];
 const add=(p,geo,m,x,y,z,sh)=>{const q=new T.Mesh(geo,m);q.position.set(x,y,z);if(sh)q.castShadow=true;p.add(q);return q},B=(a,b,c)=>new T.BoxGeometry(a,b,c),pv=(p,x,y)=>{const q=new T.Group();q.position.set(x,y,0);p.add(q);return q};
 const leg=s=>{const hip=pv(g,s*.13,.92),kn=pv(hip,0,-.46);add(hip,B(.2,.46,.22),cmo,0,-.23,0,1);add(kn,B(.17,.44,.2),cmo,0,-.22,0,1);add(kn,B(.2,.12,.32),BM_.d,0,-.46,-.05);add(hip,B(.22,.1,.24),BM_.v,0,-.1,0);return[hip,kn]};
 const[lL,kL]=leg(-1),[lR,kR]=leg(1);
 add(g,B(.52,.6,.3),cmo,0,1.24,0,1);add(g,B(.55,.48,.34),BM_.v,0,1.28,0,1);for(const x of[-.15,0,.15])add(g,B(.14,.14,.08),BM_.h,x,1.15,-.2);add(g,B(.56,.07,.32),BM_.d,0,.95,0);add(g,B(.34,.42,.16),BM_.h,0,1.28,.25);
 add(g,B(.26,.28,.26),BM_.s,0,1.69,0,1);add(g,B(.27,.14,.27),BM_.d,0,1.62,0);add(g,B(.34,.12,.36),BM_.h,0,1.84,0,1);add(g,B(.36,.05,.38),BM_.h,0,1.78,0);add(g,B(.28,.07,.05),BM_.g,0,1.72,-.14);
 const gn=botGun(BW[i%BW.length]);gn.scale.setScalar(.8);gn.position.set(.1,1.3,-.28);g.add(gn);
 const arm=s=>{const sh=pv(g,s*.33,1.45),el=pv(sh,0,-.3);sh.rotation.x=1.25;sh.rotation.z=s>0?-.12:.35;el.rotation.x=.3;add(sh,B(.14,.3,.16),cmo,0,-.15,0);add(el,B(.12,.28,.14),cmo,0,-.14,0);add(el,B(.1,.1,.12),BM_.d,0,-.3,0)};
 arm(1);arm(-1);
 g.userData={lL,lR,kL,kR,mf:gn.userData.f};return g}
function spawnBot(i,nm){let x,z,k=0;do{x=(R()-.5)*54;z=-28+R()*18}while(!free(x,z)&&k++<60);const g=botModel(i);sc.add(g);bots.push({x,y:0,z,yaw:0,hp:100+Math.min(150,(round-1)*15),dead:0,g,name:nm,cd:1,react:.6,ph:R()*6,wp:null,stuck:0,dtm:0,role:i%3,mh:100+Math.min(150,(round-1)*15),dir:R()<.5?1:-1,sT:R(),stop:0,ls:null,lt:0,seen:0})}
function shootAt(b,dist,k=1){if(b.g.userData.mf){b.g.userData.mf.visible=true;b.mft=.06}const L=Math.min(round-1,12),hp=cl(.62+L*.03-dist*.014,.08,.55+L*.03)*(P.crouch>.5?.85:1)*k,h=R()<hp;v1.set(b.x,b.y+1.4,b.z);v2.set(P.x+(h?0:(R()-.5)*2),P.y+1.2,P.z+(h?0:(R()-.5)*2));tracer(v1,v2,0xff9a6a);snd(1-dist/45,900,.1);if(h)hurt(8+R()*9+L*.8)}
function aim(b,tx,tz,k){const ty=Math.atan2(-(tx-b.x),-(tz-b.z));let df=ty-b.yaw;df=Math.atan2(Math.sin(df),Math.cos(df));b.yaw+=df*Math.min(1,k)}
function go(b,tx,tz,v,dt){const l=Math.hypot(tx-b.x,tz-b.z)||1;mv(b,(tx-b.x)/l*v*dt,(tz-b.z)/l*v*dt,.35)}
/* роли: 0 штурмовик, 1 обходит с фланга, 2 держит позицию */
function botAI(b,dt){
 if(!b.dead)unstick(b,.35);
 if(b.dead){b.dtm=Math.min(1,b.dtm+dt*3);b.g.rotation.x=-1.45*b.dtm;b.g.position.y=.15*b.dtm;return}
 const dx=P.x-b.x,dz=P.z-b.z,dist=Math.hypot(dx,dz)||1,o={x:b.x,y:b.y+1.6,z:b.z},d=new T.Vector3(dx,P.y-b.y-.2,dz).normalize(),spd=2.6+Math.min(round-1,8)*.12,px=b.x,pz=b.z;
 const see=P.alive&&dist<55&&cast(o,d,dist,null).t>=dist;let mvd=0;b.lt=Math.max(0,b.lt-dt);b.sT-=dt;
 if(see){b.ls=[P.x,P.z];b.lt=8;if(!b.seen){b.seen=1;bots.forEach(q=>{if(!q.dead&&q!==b&&Math.hypot(q.x-b.x,q.z-b.z)<32){q.ls=[P.x,P.z];q.lt=8}})}
  aim(b,P.x,P.z,dt*10);b.react-=dt;
  const fw=cam.getWorldDirection(new T.Vector3()),aimed=-(d.x*fw.x+d.y*fw.y+d.z*fw.z)>.97;
  if(b.sT<=0){b.dir=-b.dir;b.stop=!b.stop&&!aimed;b.sT=aimed?.25+R()*.3:.5+R()*.8}
  const rx=Math.cos(b.yaw)*b.dir,rz=-Math.sin(b.yaw)*b.dir,fx=-Math.sin(b.yaw),fz=-Math.cos(b.yaw);let vx=0,vz=0;
  if(b.hp<b.mh*.35){vx=-fx*1.2+rx*.6;vz=-fz*1.2+rz*.6}
  else if(!b.stop){const adv=b.role==0?(dist>7?1:0):b.role==1?(dist>14?.6:0):(dist>22?.4:dist<10?-.6:0);vx=rx*1.7+fx*adv*2;vz=rz*1.7+fz*adv*2}
  mv(b,vx*dt*(spd/2.6),vz*dt*(spd/2.6),.35);mvd=(vx||vz)?1:0;
  if(b.react<=0){b.cd-=dt;if(b.cd<=0){b.cd=(.22+R()*.35)*Math.max(.45,1-(round-1)*.06);shootAt(b,dist,b.stop?1.35:1)}}}
 else{b.react=(.45+R()*.4)*Math.max(.3,1-(round-1)*.08);b.seen=0;
  if(b.lt>0&&b.ls){if(Math.hypot(b.ls[0]-b.x,b.ls[1]-b.z)<1.6)b.lt=0;else{aim(b,b.ls[0],b.ls[1],dt*7);go(b,b.ls[0],b.ls[1],spd*1.15,dt);mvd=1}}
  else{if(!b.wp||Math.hypot(b.wp[0]-b.x,b.wp[1]-b.z)<1.4||b.stuck>1.2){b.stuck=0;
    if(b.role==0)b.wp=[P.x+(R()-.5)*10,P.z+(R()-.5)*10];
    else if(b.role==1){const a=Math.atan2(-dz,-dx)+(R()<.5?1.2:-1.2);b.wp=[P.x+Math.cos(a)*14,P.z+Math.sin(a)*14]}
    else{const c=wps.filter(w=>Math.hypot(w[0]-b.x,w[1]-b.z)<14);b.wp=c.length?c[R()*c.length|0]:wps[R()*wps.length|0]}
    if(!free(b.wp[0],b.wp[1]))b.wp=wps[R()*wps.length|0]}
   aim(b,b.wp[0],b.wp[1],dt*7);go(b,b.wp[0],b.wp[1],spd*(b.role==2?.7:1),dt);mvd=1;b.stuck=(Math.abs(b.x-px)+Math.abs(b.z-pz))<.2*dt?b.stuck+dt:0}}
 {const gg=gnd(b.x,b.z,b.y,.3);b.y=gg>b.y?gg:Math.max(gg,b.y-6*dt)}
 b.g.position.set(b.x,b.y,b.z);b.g.rotation.y=b.yaw;const sw=Math.sin(clock*9+b.ph)*.6*mvd,u=b.g.userData;u.lL.rotation.x=sw;u.lR.rotation.x=-sw;u.kL.rotation.x=-Math.max(0,-sw)*1.2;u.kR.rotation.x=-Math.max(0,sw)*1.2;if(b.mft>0){b.mft-=dt;u.mf.visible=b.mft>0}}
/* ---------- игрок ---------- */
function hurt(d){if(!P.alive||state!='play')return;const ab=Math.min(P.ar,d*.5);P.ar-=ab;P.hp-=d-ab*.5;dmT=1;if(P.hp<=0){P.hp=0;P.alive=0;endRound(0,'Вы погибли')}}
function melee(){if(cd>0)return;const n=atk++%3,names=['s1','s2','st'],dur=n==2?.6:.5;play(names[n],dur);cd=dur+.1;snd(.2,2500,.08);meleeT=dur*.4}
function dmg(b,d,head,w){if(b.dead)return;b.hp-=d;hmT=1;snd(.2,3000,.05);if(b.hp<=0){b.dead=1;qadd("kills",1);if(head)qadd("hs",1);if(w.k)qadd("knife",1);P.money+=300+(head?150:0);feed(`Вы [${w.n}${head?' HS':''}] Бот_${b.name}`);if(state=='play'&&bots.every(x=>x.dead))endRound(1,'Все противники уничтожены!')}}
function fire(){const w=W[cur()],a=ammo[w.id];if(cd>0||reloadT>0||P.heal>0||(vm.name=='draw'&&vm.t<vm.dur*.6))return;if(w.k){melee();return}
 if(!a.m){reload();return}a.m--;cd=1/w.r;
 const zs=scoped&&w.z>1.5,sp=w.sp*(1+P.speed*P.gnd*1.5+(P.gnd?0:3))*(zs?.04:1)*(P.crouch>.5?.7:1);
 for(let i=0;i<(w.pel||1);i++){cam.getWorldDirection(v1);const d=v1.clone();d.x+=(R()-.5)*2*sp;d.y+=(R()-.5)*2*sp;d.z+=(R()-.5)*2*sp;d.normalize();
  const r=cast(cam.position,d,120,bots),end=cam.position.clone().addScaledVector(d,r.t);
  if(vm.m&&vm.m.userData.f)vm.m.userData.f.getWorldPosition(v2);else v2.copy(cam.position);
  if(zs)v2.copy(cam.position).addScaledVector(d,.5);
  tracer(v2.clone(),end);spark(end,r.bot?0xff3b3b:0xe8d9b0);if(r.bot)dmg(r.bot,w.d*(r.head?(w.id=='deagle'?3.5:4):1),r.head,w)}
 vm.kick=1;flT=.05;punch+=w.rc*(zs?.4:1);P.yaw+=(R()-.5)*w.rc*.5;snd(1,w.id=='awp'?450:w.s?1500:1100,w.id=='awp'?.35:.13);
 if(w.id=='awp'||w.id=='nova')boltT=.15;
 bots.forEach(b=>{if(!b.dead&&Math.hypot(b.x-P.x,b.z-P.z)<(w.id=='m4'||w.id=='usp'?25:45)){b.ls=[P.x+(R()-.5)*6,P.z+(R()-.5)*6];b.lt=8}});
 if(!a.m&&a.r)relT=.25}
function reload(){const w=W[cur()],a=ammo[w.id];if(w.k||reloadT>0||a.m>=w.m||!a.r)return;reloadT=w.rl;relId=w.id;scoped=0;play('reload',w.rl);snd(.3,3000,.05)}
let meds=[];
function spawnMeds(){meds.forEach(m=>{disp(m,1);sc.remove(m)});meds=[];for(let k=0;k<2;k++){let x,z,t=0;do{x=(R()-.5)*50;z=(R()-.5)*50}while(!free(x,z)&&t++<60);const g=new T.Group(),mw=new T.MeshStandardMaterial({color:0xf2f2f2,roughness:.4}),mr=new T.MeshStandardMaterial({color:0xd8262c,roughness:.4}),c1=new T.Mesh(new T.BoxGeometry(.3,.06,.1),mr),c2=new T.Mesh(new T.BoxGeometry(.1,.06,.3),mr);c1.position.y=c2.position.y=.19;g.add(new T.Mesh(new T.BoxGeometry(.5,.35,.35),mw),c1,c2);g.position.set(x,.6,z);sc.add(g);meds.push(g)}}
function useMed(){if(state=='menu'||!P.alive||P.med<1||P.hp>=100||P.heal>0||reloadT>0)return;P.med--;P.heal=2;scoped=0;play('reload',2);snd(.3,2500,.05)}
function pl(dt){
 let ix=K.d-K.a+joy.x,iz=K.s-K.w+joy.y;const l=Math.hypot(ix,iz);if(l>1){ix/=l;iz/=l}
 const w=W[cur()],sp=5*(1-.45*P.crouch)*(w.k?1.12:1)*(scoped?.6:1),c=Math.cos(P.yaw),s=Math.sin(P.yaw),vx=(ix*c+iz*s)*sp,vz=(-ix*s+iz*c)*sp;
 unstick(P,.32);P.speed=Math.hypot(vx,vz)/5;mv(P,vx*dt,vz*dt,.32);
 for(const l of lav)if(P.y<.3&&Math.abs(P.x-l[0])<l[2]/2&&Math.abs(P.z-l[1])<l[3]/2){hurt(14*dt);break}
 if(jumpReq&&P.gnd){P.vy=7.6;P.gnd=0}jumpReq=0;
 P.vy-=22*dt;P.y+=P.vy*dt;const g=gnd(P.x,P.z,P.y,.32);if(P.y<=g&&P.vy<=0){P.y=g;P.vy=0;P.gnd=1}else if(P.y>g+.02)P.gnd=0;
 if(P.heal>0){P.heal-=dt;P.hp=Math.min(100,P.hp+30*dt)}
 P.crouch+=(crT-P.crouch)*Math.min(1,dt*10);punch*=Math.exp(-8*dt);
 const zf=scoped?(w.z>1.5?w.z:1.4):1;cam.fov+=(75/zf-cam.fov)*Math.min(1,dt*14);cam.updateProjectionMatrix();
 cam.position.set(P.x,P.y+1.65-.5*P.crouch,P.z);cam.rotation.set(P.pitch+punch,P.yaw,0);
 cd-=dt;if(reloadT>0){reloadT-=dt;if(reloadT<=0&&relId==w.id&&ammo[w.id]){const a=ammo[w.id],n=Math.min(w.m-a.m,a.r);a.m+=n;a.r-=n}}
 if(relT>0){relT-=dt;if(relT<=0)reload()}
 if(boltT>0){boltT-=dt;if(boltT<=0)play('bolt',.5)}
 if(meleeT>0){meleeT-=dt;if(meleeT<=0&&w.k){cam.getWorldDirection(v1);const r=cast(cam.position,v1,2.7,bots);if(r.bot)dmg(r.bot,9999,0,w)}}
 if(P.alive&&(fireHeld&&(w.au||w.k)||fireEdge))fire();fireEdge=0}
/* ---------- раунды ---------- */
function startRound(){bots.forEach(b=>{disp(b.g);sc.remove(b.g)});bots=[];cd=0;reloadT=0;relT=0;meleeT=0;boltT=0;scoped=0;fireHeld=0;const n=Math.min(9,4+round),nm=NAMES.slice().sort(()=>R()-.5);for(let i=0;i<n;i++)spawnBot(i,nm[i]);
 let x=0,z=27,k=0;while(!free(x,z)&&k++<40){x=(R()-.5)*8;z=24+R()*4}Object.assign(P,{x,z,y:0,vy:0,hp:100,ar:100,heal:0,alive:1,yaw:0,pitch:0});refill();spawnMeds();time=120;qmax('lvl',round);state='play';crT=0;setSlot(cs,1);banner('УРОВЕНЬ '+round,'Враги: здоровье '+(100+Math.min(150,(round-1)*15))+', стреляют точнее и быстрее')}
function endRound(win,msg){if(state!='play')return;state='between';if(win){ctS++;P.money+=2400;qadd("wins",1)}else{ttS++;P.money+=1400}banner(win?'УРОВЕНЬ ПРОЙДЕН':'УРОВЕНЬ ПОВТОРИТСЯ',(msg||'Время вышло')+' · +$'+(win?2400:1400)+(win?'':' · уровень '+round+' заново'));lastWin=win;nextT=3.3;save()}
function sim(dt){if(state=='between'){nextT-=dt;if(nextT<=0){if(lastWin)round++;startRound();return}}if(state=='play'){time-=dt;if(time<=0)endRound(0,'Время вышло')}if(state!='menu'){if(P.alive)pl(dt);else{punch*=.9;cam.rotation.set(P.pitch,P.yaw,Math.min(.9,cam.rotation.z+dt));cam.position.y=Math.max(.4,cam.position.y-dt*2)}bots.forEach(b=>botAI(b,dt));meds=meds.filter(m=>{m.rotation.y+=dt*2;m.position.y=.6+Math.sin(clock*3)*.08;if(P.alive&&Math.hypot(m.position.x-P.x,m.position.z-P.z)<1.3){disp(m,1);sc.remove(m);P.med++;feed('Подобрана аптечка');snd(.3,2000,.08);return 0}return 1})}
 fx=fx.filter(f=>{f.t-=dt;f.o.material.opacity=Math.max(0,f.t/f.l);if(f.g)f.o.scale.multiplyScalar(1+f.g*dt);if(f.t<=0){sc.remove(f.o);f.o.material.dispose();return 0}return 1})}
