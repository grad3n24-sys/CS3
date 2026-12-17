/* ---------- оружие: сборка 3D ---------- */
const stc={},mc={};
const sm=(c,m,r)=>new T.MeshStandardMaterial({color:c,metalness:m,roughness:r});
const scr=tex(128,128,(g,w,h)=>{g.fillStyle='#808080';g.fillRect(0,0,w,h);for(let k=0;k<180;k++){g.strokeStyle=`rgba(${R()<.5?255:0},${R()<.5?255:0},${R()<.5?255:0},.25)`;g.lineWidth=1;g.beginPath();const x=R()*w,y=R()*h;g.moveTo(x,y);g.lineTo(x+R()*14-3,y+R()*3);g.stroke()}},3,3);
function paint(g,w,h,i){const c1=SK[i][1],c2=SK[i][2],rr=(a,b)=>a+R()*(b-a);
 const gr=st=>{const q=g.createLinearGradient(0,0,w,h*.3);st.forEach((c,k)=>q.addColorStop(k/(st.length-1),c));g.fillStyle=q;g.fillRect(0,0,w,h)};
 if(i==1){g.fillStyle='#eef0f2';g.fillRect(0,0,w,h);g.fillStyle='#ff7a18';g.fillRect(0,h*.15,w*.45,h*.28);g.fillRect(w*.5,h*.55,w*.5,h*.3);g.fillStyle='#16181c';g.fillRect(0,h*.62,w*.5,h*.1);g.fillRect(w*.5,h*.1,w*.5,h*.08);for(let k=0;k<26;k++)g.fillRect(rr(0,w*.9),rr(h*.05,h*.95),rr(10,60),3);g.strokeStyle='#16181c';g.lineWidth=5;g.beginPath();g.moveTo(w*.05,h*.9);g.lineTo(w*.2,h*.76);g.lineTo(w*.35,h*.9);g.stroke()}
 else if(i==2){gr(['#7a5a12','#e6c35a','#8a6a1c']);g.lineWidth=2;for(let y=0;y<h+16;y+=16)for(let x=((y/16)%2)*14;x<w;x+=28){g.strokeStyle='#0e3b1e';g.fillStyle=`rgba(${rr(20,60)|0},${rr(110,170)|0},60,.55)`;g.beginPath();g.arc(x,y,15,0,Math.PI);g.fill();g.stroke()}}
 else if(i==3)gr(['#7b2cff','#ff2d95','#ff9a3d','#ffe03d','#9dff5a']);
 else if(i==4){g.fillStyle='#f2f4f6';g.fillRect(0,0,w,h);g.strokeStyle='#27d4ff';g.fillStyle='#27d4ff';g.lineWidth=3;for(let y=10;y<h;y+=22){g.beginPath();g.moveTo(0,y);let x=0;while(x<w){x+=rr(20,60);g.lineTo(x,y);const yy=y+(R()<.5?-1:1)*rr(6,10);g.lineTo(x+10,yy);g.lineTo(x+20,yy);g.lineTo(x+30,y);x+=30}g.stroke()}for(let k=0;k<30;k++){g.beginPath();g.arc(R()*w,R()*h,4,0,TAU);g.fill()}g.fillStyle='#16181c';g.fillRect(0,h*.82,w*.6,h*.06)}
 else if(i==5){g.fillStyle='#0b1f1a';g.fillRect(0,0,w,h);const cs=['#ff2d95','#25f5b3','#ffe600','#35a7ff'];g.lineCap='round';for(let k=0;k<45;k++){g.strokeStyle=cs[k%4];g.lineWidth=rr(5,14);g.beginPath();const x=R()*w,y=R()*h;g.moveTo(x,y);g.bezierCurveTo(x+rr(-60,60),y+rr(-40,40),x+rr(-60,60),y+rr(-40,40),x+rr(-90,90),y+rr(-50,50));g.stroke()}g.strokeStyle='#000';g.lineWidth=3;for(let k=0;k<25;k++){g.beginPath();const x=R()*w,y=R()*h;g.moveTo(x,y);g.quadraticCurveTo(x+rr(-30,30),y+rr(-30,30),x+rr(-50,50),y+rr(-30,30));g.stroke()}}
 else if(i==6){g.fillStyle='#2b4f9e';g.fillRect(0,0,w,h);for(let k=0;k<70;k++){const x=R()*w,y=R()*h,r=rr(14,50),q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,['#e3b04b','#8a5ad8','#3d6bff','#f0d27a'][k%4]);q.addColorStop(1,'rgba(43,79,158,0)');g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2)}}
 else if(i==7){g.fillStyle='#111317';g.fillRect(0,0,w,h);g.fillStyle='#e4202e';g.fillRect(0,h*.2,w,h*.12);g.fillRect(0,h*.62,w,h*.18);g.fillStyle='#fff';g.fillRect(0,h*.36,w,3);g.fillRect(0,h*.84,w,2);g.fillStyle='#e4202e';for(let k=0;k<12;k++)g.fillRect(rr(0,w),h*.4,rr(8,30),h*.2)}
 else{gr([c1,c2]);for(let k=0;k<40;k++){g.fillStyle='rgba(255,255,255,.1)';g.fillRect(R()*w,0,2,h)}}
 nz(g,w,h,700,.06)}
function skinTex(g,w,h,i){g.scale(4,4);paint(g,w/4,h/4,i);g.setTransform(1,0,0,1,0,0);
 for(let k=0;k<900;k++){g.strokeStyle=`rgba(255,255,255,${.04+R()*.12})`;g.lineWidth=1+R()*1.5;g.beginPath();const x=R()*w,y=R()*h;g.moveTo(x,y);g.lineTo(x+R()*160-30,y+R()*10-5);g.stroke()}
 for(let k=0;k<420;k++){g.strokeStyle=`rgba(0,0,0,${.05+R()*.12})`;g.lineWidth=1+R();g.beginPath();const x=R()*w,y=R()*h;g.moveTo(x,y);g.lineTo(x+R()*110-20,y+R()*8-4);g.stroke()}
 for(let k=0;k<700;k++){g.fillStyle=`rgba(210,216,226,${.25+R()*.4})`;g.fillRect(R()*w,R()*h,1+R()*5,1+R()*2)}
 for(let k=0;k<14;k++){const x=R()*w,y=R()*h,r=40+R()*120,q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,'rgba(20,14,8,.22)');q.addColorStop(1,'rgba(20,14,8,0)');g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2)}
 g.save();g.globalAlpha=.5;g.fillStyle=(i==1||i==4)?'#1a1d22':'#ffffff';g.font='800 '+(h*.06|0)+'px "Exo 2",sans-serif';g.textBaseline='middle';const t=SK[i][0].toUpperCase();for(let k=0;k<3;k++){g.save();g.translate(w*(.08+k*.32),h*(.2+(k%2)*.55));g.rotate(-.03);g.fillText(t,0,0);g.restore()}g.restore();
 let e=g.createLinearGradient(0,0,0,h);e.addColorStop(0,'rgba(0,0,0,.34)');e.addColorStop(.1,'rgba(0,0,0,0)');e.addColorStop(.9,'rgba(0,0,0,0)');e.addColorStop(1,'rgba(0,0,0,.34)');g.fillStyle=e;g.fillRect(0,0,w,h);
 e=g.createLinearGradient(0,0,w,h);e.addColorStop(.38,'rgba(255,255,255,0)');e.addColorStop(.5,'rgba(255,255,255,.16)');e.addColorStop(.62,'rgba(255,255,255,0)');g.fillStyle=e;g.fillRect(0,0,w,h)}
function skinMat(i){if(stc[i])return stc[i];let rc;const map=tex(2048,1024,(g,w,h)=>{skinTex(g,w,h,i);rc=document.createElement('canvas');rc.width=512;rc.height=256;const r=rc.getContext('2d');r.filter='grayscale(1) contrast(.7) brightness(.8)';r.drawImage(g.canvas,0,0,512,256)});const rt=new T.CanvasTexture(rc);rt.wrapS=rt.wrapT=T.RepeatWrapping;return stc[i]=new T.MeshPhysicalMaterial({map,bumpMap:map,bumpScale:1.4,roughnessMap:rt,roughness:.85,metalness:.55,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.5})}
const EDGE=sm(0xf6f9ff,1,.06),SPINE=sm(0x7d8693,.9,.3),DK=sm(0x15171d,.8,.4);
function uvs(g,w,h,d,t){if(!t)return g;const u=g.attributes.uv,s=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]];for(let f=0;f<6;f++)for(let i=0;i<4;i++){const k=f*4+i;u.setXY(k,u.getX(k)*s[f][0]/t,u.getY(k)*s[f][1]/t)}return g}
function detail(g,w){if(w.med)return;const add=(geo,m,x,y,z,r)=>{const q=new T.Mesh(geo,m);q.position.set(x,y,z);if(r)q.rotation.set(r[0],r[1],r[2]);g.add(q)},B=(a,b,c)=>new T.BoxGeometry(a,b,c);
 if(w.k){w.parts.forEach(p=>{const[t,a,b,c,x,y,z,m,r]=p;if(t!='b')return;
  if(m==4&&c>=.05){add(B(a+.001,b*.16,c*.98),EDGE,x,y-b*.42,z,r);add(B(a+.004,b*.12,c),SPINE,x,y+b*.44,z,r)}
  if(m==1&&Math.max(b,c)>=.09){const al=c>=b;for(let k=1;k<5;k++){const f=k/5-.5;add(B(a+.003,al?b+.003:.006,al?.006:c+.003),DK,x,al?y:y+f*b,al?z+f*c:z)}}});return}
 if(w.nd)return;const bb=new T.Box3().setFromObject(g),z0=g.userData.mz,L=bb.max.z-z0;
 if(w.s!=1)for(let z=z0+L*.35;z<bb.max.z-L*.3;z+=.04)add(B(.034,.008,.014),DK,0,.054,z);
 add(B(.006,.03,.008),DK,0,-.05,-.03);add(B(.006,.008,.07),DK,0,-.063,0);add(B(.005,.025,.008),DK,0,-.04,0);add(B(.004,.028,.07),DK,.034,.012,-.02);
 add(new T.CylinderGeometry(.022,.022,.05,12),DK,0,.03,z0+.03,[1.5708,0,0]);add(B(.012,.025,.012),DK,0,.07,z0+.1);add(B(.03,.02,.014),DK,0,.065,bb.max.z-L*.35);
 w.parts.forEach(p=>{const[t,a,b,c,x,y,z,m]=p;if(t!='b'||m!=1)return;
  if(c>=.25)for(let k=0;k<4;k++){const zz=z-c*.3+k*c*.2;add(B(.004,.02,.03),DK,x+a/2,y,zz);add(B(.004,.02,.03),DK,x-a/2,y,zz)}
  if(a>=.05)[[1,1],[1,-1],[-1,1],[-1,-1]].forEach(s=>add(new T.CylinderGeometry(.006,.006,.004,8),EDGE,x+s[0]*(a/2+.001),y+s[1]*b*.3,z+s[1]*c*.38,[0,0,1.5708]))})}
function hands(g,w){if(w.med)return;const G=g;g=new T.Group();G.add(g);G.userData.h=g;const gl=sm(0x23262e,.1,.8),sl=sm(0x4b5a3a,0,.9),mk=(a,b,c,x,y,z,m,r)=>{const q=new T.Mesh(new T.BoxGeometry(a,b,c),m);q.position.set(x,y,z);if(r)q.rotation.set(r[0],r[1],r[2]);g.add(q)};
 if(w.k){mk(.05,.06,.07,0,-.02,.04,gl);mk(.06,.06,.4,0,-.1,.3,sl,[.35,0,0])}
 else if(w.s==1){mk(.05,.06,.08,0,-.09,.05,gl);mk(.06,.07,.4,0,-.15,.28,sl,[.3,0,0]);mk(.05,.05,.07,-.03,-.06,0,gl)}
 else{const hz=w.hz||[.1,-.37];mk(.05,.06,.08,0,-.1,hz[0],gl);mk(.06,.07,.45,0,-.17,hz[0]+.3,sl,[.3,0,0]);mk(.06,.05,.1,0,-.06,hz[1],gl);mk(.06,.06,.5,-.08,-.14,hz[1]+.27,sl,[.15,-.3,0])}}
function build(id,sk){const key=id+sk;if(mc[key])return mc[key];const w=W[id],g=new T.Group(),ms=[sm(0x20242e,.8,.35),skinMat(sk),sm(new T.Color(SK[sk][2]),.5,.4),sm(0xb8661c,.05,.55),sm(0xd5dce8,.95,.16),sm(0xd8262c,.2,.5),new T.MeshStandardMaterial({color:0x44aaff,emissive:0x1a66cc,roughness:.1,metalness:.3})];
 if(!sk&&w.dc){ms[1]=sm(w.dc[0],.5,.45);ms[2]=sm(w.dc[1],.6,.35)}
 w.parts.forEach(p=>{const[t,a,b,c,x,y,z,m,r]=p;const q=new T.Mesh(t=='b'?uvs(new T.BoxGeometry(a,b,c),a,b,c,m==1?(w.k?.1:.28):0):t=='c'?new T.CylinderGeometry(a,a,b,12):new T.TorusGeometry(a,b,6,18,c),ms[m]);if(t=='c')q.rotation.x=Math.PI/2;else if(r)q.rotation.set(r[0],r[1],r[2]);q.position.set(x,y,z);g.add(q)});
 if(!w.k){const mz=new T.Box3().setFromObject(g).min.z,f=new T.Mesh(new T.PlaneGeometry(.22,.22),new T.MeshBasicMaterial({color:0xffd070,transparent:true,opacity:.95,blending:T.AdditiveBlending,depthWrite:false,side:2}));f.position.set(0,.03,mz-.05);f.visible=false;g.add(f);g.userData.f=f;g.userData.mz=mz}
 detail(g,w);if(w.k){const o=new T.Group();o.add(g);o.userData.k=g;hands(o,w);return mc[key]=o}hands(g,w);
 return mc[key]=g}
/* ---------- состояние ---------- */
const P={x:0,y:0,z:27,vy:0,yaw:0,pitch:0,hp:100,ar:100,money:4500,med:1,heal:0,crouch:0,gnd:1,alive:1,speed:0};
const inv={slots:['ak47','deagle','karambit'],own:{ak47:1,glock:1,deagle:1,karambit:1,bayonet:1,butterfly:1,bowie:1,falchion:1,pushdagger:1,combat:1,crowbar:1,baton:1},skin:{}},ammo={};
let state='menu',paused=0,shopOpen=0,round=1,ctS=0,ttS=0,time=120,bots=[],fx=[],cs=0,cd=0,reloadT=0,scoped=0,punch=0,fireHeld=0,fireEdge=0,jumpReq=0,crT=0,atk=0,clock=0,hmT=0,flT=0,dmT=0,bobT=0,AC,sel='ak47';
const K={w:0,a:0,s:0,d:0},joy={x:0,y:0},cur=()=>inv.slots[cs];
function refill(){for(const id in W)if(!W[id].k)ammo[id]={m:W[id].m,r:W[id].rs}}refill();
/* ---------- звук ---------- */
function snd(v,f,d){if(!AC||v<.03)return;const n=AC.sampleRate*d|0,b=AC.createBuffer(1,n,AC.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=(Math.random()*2-1)*Math.pow(1-i/n,2);const s=AC.createBufferSource();s.buffer=b;const fl=AC.createBiquadFilter();fl.frequency.value=f;const g=AC.createGain();g.gain.value=.35*v;s.connect(fl);fl.connect(g);g.connect(AC.destination);s.start()}
/* ---------- вьюмодель ---------- */
const VM=new T.Group();cam.add(VM);const fll=new T.PointLight(0xffb040,0,5);cam.add(fll);fll.position.set(.2,-.1,-1);
const vm={name:'',t:9,dur:1,kick:0,m:null};
const tr_=new T.Mesh(new T.PlaneGeometry(.8,.09),new T.MeshBasicMaterial({color:0xbfe6ff,transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false,side:2}));cam.add(tr_);tr_.position.set(0,-.08,-.55);
function play(n,d){vm.name=n;vm.t=0;vm.dur=d}
function showModel(id){while(VM.children.length)VM.remove(VM.children[0]);vm.m=build(id,inv.skin[id]||0);VM.add(vm.m)}
function setSlot(i,f){if(i==cs&&!f)return;cs=i;reloadT=0;relT=0;meleeT=0;boltT=0;scoped=0;showModel(cur());const kk=W[cur()].k;play(kk?'ins':'draw',kk?1.6:.45)}
const base=w=>w.k?[.22,-.2,-.5,.45,.1,0,1.3]:w.s?[.16,-.15,-.4,.02,.04,0,.85]:[.18,-.2,-.32,.02,.07,0,.62];
function vmUpdate(dt){const w=W[shopOpen?sel:cur()];if(shopOpen&&vm.id!=sel){showModel(sel);vm.id=sel;play(W[sel].k?'ins':'draw',W[sel].k?3.2:.5)}
 if(shopOpen&&w.k&&vm.t>vm.dur+1.2)play('ins',3.2);
 vm.t+=dt;const u=cl(vm.t/vm.dur,0,1),s=Math.sin(u*Math.PI),e=u*u*(3-2*u);let px=0,py=0,pz=0,rx=0,ry=0,rz=0,kx=0,ky=0,kz=0,kpx=0,kpy=0,kpz=0;
 vm.kick*=Math.exp(-14*dt);pz+=vm.kick*.06;rx+=vm.kick*.09;
 bobT+=dt*(4+P.speed*6);const mvf=P.speed*P.gnd;px+=Math.sin(bobT)*.012*mvf;py+=Math.abs(Math.cos(bobT))*.01*mvf+Math.sin(clock*1.6)*.002;
 const n=vm.name;
 if(n=='draw'){py-=(1-e)*.35;rx-=(1-e)*.8}
 else if(n=='reload'){py-=s*.16;rx-=s*.8;rz+=s*.45;px-=s*.04}
 else if(n=='bolt'){rz+=s*.4;py-=s*.03;px-=s*.03}
 else if(n=='s1'){px-=.55*s;rz-=1.2*s;ry+=1*s;pz-=.12*s}
 else if(n=='s2'){px+=.1*s;py-=.05*s;rz+=1.1*s;ry-=.9*s;rx-=.4*s;pz-=.1*s}
 else if(n=='st'){pz-=.55*s;rx-=.35*s;py+=.03*s}
 else if(n=='ins'){if(w.k){if(w.ins==0){kx-=e*TAU*2;kpy+=.07*s;kpz+=.08*s}else if(w.ins==1){ky+=e*TAU;kz+=.5*s;kpx-=.08*s}else if(w.ins==3){kz+=e*TAU*2;kpy+=.1*s;kpz+=.05*s}else{kx+=e*TAU*3;kz+=.9*s;kpy+=.05*s;kpz+=.06*s}}else{ry+=.9*s;rz+=.55*s;px-=.1*s;rx+=.15*s}}
 const b=base(w);let sc_=b[6];
 if(shopOpen){const q=w.k?2:1;VM.position.set(.62+px*q,-.02+py*q,-.8+pz*q);VM.rotation.set(.15+rx,clock*.7+ry,rz);VM.scale.setScalar(w.k?2.6:w.s?1.9:1.15)}
 else{VM.position.set(b[0]+px,b[1]+py,b[2]+pz);VM.rotation.set(b[3]+rx,b[4]+ry,b[5]+rz);VM.scale.setScalar(sc_)}
 const sw_=n=='s1'||n=='s2';tr_.material.opacity=sw_&&!shopOpen?Math.sin(u*Math.PI)*.6:0;if(sw_){tr_.position.x=n=='s1'?.35-.7*u:-.35+.7*u;tr_.rotation.z=n=='s1'?-.35:.35}
 if(vm.m&&vm.m.userData.k){const k=vm.m.userData.k;k.rotation.set(kx,ky,kz);k.position.set(kpx,kpy,kpz)}
 if(vm.m&&vm.m.userData.h)vm.m.userData.h.visible=!shopOpen;
 if(vm.m&&vm.m.userData.f){vm.m.userData.f.visible=flT>0;vm.m.userData.f.rotation.z=R()*TAU}
 fll.intensity=flT>0?2.5:0;flT-=dt;
 VM.visible=state!='menu'||shopOpen?!(scoped&&W[cur()].z>1.5&&!shopOpen):0}
/* ---------- эффекты ---------- */
const v1=new T.Vector3(),v2=new T.Vector3();
const TG=new T.BoxGeometry(.012,.012,1),SG=new T.SphereGeometry(.07,6,6);
function tracer(a,b,c=0xffe08a){const q=new T.Mesh(TG,new T.MeshBasicMaterial({color:c,transparent:true}));q.scale.z=a.distanceTo(b);q.position.copy(a).add(b).multiplyScalar(.5);q.lookAt(b);sc.add(q);fx.push({o:q,t:.07,l:.07})}
function spark(p,c){const q=new T.Mesh(SG,new T.MeshBasicMaterial({color:c,transparent:true}));q.position.copy(p);sc.add(q);fx.push({o:q,t:.3,l:.3,g:5})}
function feed(t){const d=document.createElement('div');d.textContent=t;$('feed').appendChild(d);setTimeout(()=>d.remove(),4000)}
let banT;function banner(a,b){$('bt1').textContent=a;$('bt2').textContent=b||'';$('ban').style.opacity=1;clearTimeout(banT);banT=setTimeout(()=>$('ban').style.opacity=0,2600)}
