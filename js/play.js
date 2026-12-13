/* ---------- боты ---------- */
const NAMES=['Шторм','Кобра','Тень','Волк','Сокол','Гром','Рысь','Ворон','Барс'];
function botModel(i){const g=new T.Group(),m=c=>new T.MeshStandardMaterial({color:c,roughness:.8});
 const add=(p,w,h,d,x,y,z,c)=>{const q=new T.Mesh(new T.BoxGeometry(w,h,d),m(c));q.position.set(x,y,z);q.castShadow=true;p.add(q);return q};
 const pv=(x,y)=>{const p=new T.Group();p.position.set(x,y,0);g.add(p);return p};
 const top=[0x7a3b1d,0x58602f,0x6d2a2a][i%3],lL=pv(-.13,.8),lR=pv(.13,.8),aL=pv(-.34,1.4),aR=pv(.34,1.4);
 add(lL,.2,.8,.22,0,-.4,0,0x2b2b33);add(lR,.2,.8,.22,0,-.4,0,0x2b2b33);add(g,.55,.7,.3,0,1.15,0,top);add(g,.28,.28,.28,0,1.66,0,0xd9a77a);add(g,.32,.14,.32,0,1.8,0,0x2b2118);
 add(aL,.14,.6,.16,0,-.28,0,top);add(aR,.14,.6,.16,0,-.28,-.1,top);add(aR,.07,.1,.5,0,-.52,-.3,0x1a1a1a);
 g.userData={lL,lR,aL};return g}
function spawnBot(i,nm){let x,z,k=0;do{x=(R()-.5)*54;z=-28+R()*18}while(!free(x,z)&&k++<60);const g=botModel(i);sc.add(g);bots.push({x,y:0,z,yaw:0,hp:100,dead:0,g,name:nm,cd:1,react:.6,ph:R()*6,wp:null,stuck:0,dtm:0})}
function shootAt(b,dist){const hp=cl(.62-dist*.014,.08,.55)*(P.crouch>.5?.85:1),h=R()<hp;v1.set(b.x,1.4,b.z);v2.set(P.x+(h?0:(R()-.5)*2),P.y+1.2,P.z+(h?0:(R()-.5)*2));tracer(v1,v2,0xff9a6a);snd(1-dist/45,900,.1);if(h)hurt(8+R()*9)}
function botAI(b,dt){
 if(b.dead){b.dtm=Math.min(1,b.dtm+dt*3);b.g.rotation.x=-1.45*b.dtm;b.g.position.y=.15*b.dtm;return}
 const dx=P.x-b.x,dz=P.z-b.z,dist=Math.hypot(dx,dz),o={x:b.x,y:1.6,z:b.z},d=new T.Vector3(dx,P.y+1.4-1.6,dz).normalize();
 const see=P.alive&&dist<48&&cast(o,d,dist,null).t>=dist,px=b.x,pz=b.z;let mvd=0;
 if(see){b.react-=dt;b.ph+=dt;const ty=Math.atan2(-dx,-dz);let df=ty-b.yaw;df=Math.atan2(Math.sin(df),Math.cos(df));b.yaw+=df*Math.min(1,dt*9);
  const dir=Math.sin(b.ph*.9)>0?1:-1,rx=Math.cos(b.yaw)*dir*1.7,rz=-Math.sin(b.yaw)*dir*1.7,fw=dist>14?1.4:dist<6?-1.4:0;
  mv(b,(rx-Math.sin(b.yaw)*fw)*dt,(rz-Math.cos(b.yaw)*fw)*dt,.35);mvd=1;
  if(b.react<=0){b.cd-=dt;if(b.cd<=0){b.cd=.22+R()*.35;shootAt(b,dist)}}}
 else{b.react=.45+R()*.4;if(!b.wp||Math.hypot(b.wp[0]-b.x,b.wp[1]-b.z)<1.4||b.stuck>1.2){b.wp=R()<.35?[P.x+(R()-.5)*14,P.z+(R()-.5)*14]:wps[R()*wps.length|0];b.stuck=0}
  const wx=b.wp[0]-b.x,wz=b.wp[1]-b.z,l=Math.hypot(wx,wz)||1,ty=Math.atan2(-wx,-wz);let df=ty-b.yaw;df=Math.atan2(Math.sin(df),Math.cos(df));b.yaw+=df*Math.min(1,dt*7);mv(b,wx/l*2.6*dt,wz/l*2.6*dt,.35);mvd=1;
  b.stuck=(Math.abs(b.x-px)+Math.abs(b.z-pz))<.2*dt?b.stuck+dt:0}
 b.g.position.set(b.x,b.y,b.z);b.g.rotation.y=b.yaw;const sw=Math.sin(clock*9+b.ph)*.6*mvd,u=b.g.userData;u.lL.rotation.x=sw;u.lR.rotation.x=-sw;u.aL.rotation.x=-sw*.5}
/* ---------- игрок ---------- */
function hurt(d){if(!P.alive||state!='play')return;const ab=Math.min(P.ar,d*.5);P.ar-=ab;P.hp-=d-ab*.
