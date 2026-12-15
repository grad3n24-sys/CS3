/* ---------- оружие: сборка 3D ---------- */
const stc={},mc={};
const scr=tex(128,128,(g,w,h)=>{g.fillStyle='#808080';g.fillRect(0,0,w,h);for(let k=0;k<180;k++){g.strokeStyle=`rgba(${R()<.5?255:0},${R()<.5?255:0},${R()<.5?255:0},.25)`;g.lineWidth=1;g.beginPath();const x=R()*w,y=R()*h;g.moveTo(x,y);g.lineTo(x+R()*14-3,y+R()*3);g.stroke()}},3,3);
function paint(g,w,h,i){const c1=SK[i][1],c2=SK[i][2],q=g.createLinearGradient(0,0,w,h);q.addColorStop(0,c1);q.addColorStop(1,c2);g.fillStyle=q;g.fillRect(0,0,w,h);
 const ln=(n,c,a,l,t)=>{for(let k=0;k<n;k++){g.strokeStyle=c;g.globalAlpha=a;g.lineWidth=t;g.beginPath();const x=R()*w,y=R()*h;g.moveTo(x,y);g.lineTo(x+l*(R()-.3),y+(R()-.5)*l*.4);g.stroke()}g.globalAlpha=1};
 if(i==1){g.fillStyle=c2;g.fillRect(0,h*.4,w,h*.12);g.fillRect(0,h*.7,w,h*.06);g.fillStyle='#111';g.fillRect(0,h*.55,w,h*.05);ln(25,'#111',.5,30,2)}
 else if(i==2){for(let k=0;k<90;k++){g.fillStyle=`rgba(255,215,120,${.15+R()*.2})`;g.beginPath();g.arc(R()*w,R()*h,5+R()*8,0,TAU);g.fill()}ln(30,'#0b3d1a',.5,40,2)}
 else if(i==3)ln(60,'#fff',.15,50,1);
 else if(i==4){g.strokeStyle='#27d4ff';g.lineWidth=2;g.globalAlpha=.8;for(let y=8;y<h;y+=14){g.beginPath();g.moveTo(0,y);for(let x=0;x<w;x+=20){g.lineTo(x+10,y+(R()-.5)*8);g.lineTo(x+20,y)}g.stroke()}g.globalAlpha=1;ln(15,'#000',.4,30,2)}
 else if(i==5){for(let k=0;k<60;k++){g.fillStyle=R()<.5?c2:'#ffe600';g.globalAlpha=.5;g.beginPath();g.ellipse(R()*w,R()*h,4+R()*14,2+R()*6,R()*3,0,TAU);g.fill()}g.globalAlpha=1}
 else if(i==6){for(let k=0;k<400;k++){g.fillStyle=R()<.5?c1:c2;g.globalAlpha=.25;g.fillRect(R()*w,R()*h,6+R()*14,2+R()*3)}g.globalAlpha=1}
 else if(i==7){for(let y=0;y<h;y+=18){g.fillStyle=y%36?'#ff3b3b':'#111';g.fillRect(0,y,w,5+R()*3)}ln(20,'#000',.5,40,2)}
 else ln(40,'#fff',.12,40,1);
 nz(g,w,h,500,.06)}
function skinMat(i){return stc[i]||(stc[i]=new T.MeshStandardMaterial({map:tex(256,128,(g,w,h)=>paint(g,w,h,i)),bumpMap:scr,bumpScale:.4,metalness:.55,roughness:.3}))}
function detail(g,w){if(w.k||w.med)return;const bb=new T.Box3().setFromObject(g),d=sm(0x15171d,.8,.4),L=bb.max.z-bb.min.z,add=(a,b,c,x,y,z)=>{const q=new T.Mesh(new T.BoxGeometry(a,b,c),d);q.position.set(x,y,z);g.add(q)};
 if(w.s!=1)for(let z=bb.min.z+L*.35;z<bb.max.z-L*.3;z+=.04)add(.034,.008,.014,0,.054,z);
 add(.006,.03,.008,0,-.05,-.03);add(.006,.008,.07,0,-.063,0);add(.005,.025,.008,0,-.04,0);add(.004,.028,.07,.034,.012,-.02)}
function hands(g,w){if(w.med)return;const gl=sm(0x23262e,.1,.8),sl=sm(0x4b5a3a,0,.9),mk=(a,b,c,x,y,z,m,r)=>{const q=new T.Mesh(new T.BoxGeometry(a,b,c),m);q.position.set(x,y,z);if(r)q.rotation.set(r[0],r[1],r[2]);g.add(q)};
 if(w.k){mk(.05,.06,.07,0,-.02,.04,gl);mk(.06,.06,.4,0,-.1,.3,sl,[.35,0,0])}
 else if(w.s==1){mk(.05,.06,.08,0,-.09,.05,gl);mk(.06,.07,.4,0,-.15,.28,sl,[.3,0,0]);mk(.05,.05,.07,-.03,-.06,0,gl)}
 else{mk(.05,.06,.08,0,-.1,.1,gl);mk(.06,.07,.45,0,-.17,.4,sl,[.3,0,0]);mk(.06,.05,.1,0,-.06,-.37,gl);mk(.06,.06,.5,-.08,-.14,-.1,sl,[.15,-.3,0])}}
const sm=(c,m,r)=>new T.MeshStandardMaterial({color:c,metalness:m,roughness:r});
function build(id,sk){const key=id+sk;if(mc[key])return mc[key];const w=W[id],g=new T.Group(),ms=[sm(0x20242e,.8,.35),skinMat(sk),sm(new T.Color(SK[sk][2]),.5,.4),sm(0x7a4a24,.1,.7),sm(0xd5dce8,.95,.16),sm(0xd8262c,.2,.5)];
 w.parts.forEach(p=>{const[t,a,b,c,x,y,z,m,r]=p;const q=new T.Mesh(t=='b'?new T.BoxGeometry(a,b,c):t=='c'?new T.CylinderGeometry(a,a,b,12):new T.TorusGeometry(a,b,6,18,c),ms[m]);if(t=='c')q.rotation.x=Math.PI/2;else if(r)q.rotation.set(r[0],r[1],r[2]);q.position.set(x,y,z);g.add(q)});
 if(!w.k){const mz=new T.Box3().setFromObject(g).min.z,f=new T.Mesh(new T.PlaneGeometry(.22,.22),new T.MeshBasicMaterial({color:0xffd070,transparent:true,opacity:.95,blending:T.AdditiveBlending,depthWrite:false,side:2}));f.position.set(0,.03,mz-.05);f.visible=false;g.add(f);g.userData.f=f}
 detail(g,w);hands(g,w);
 return mc[key]=g}
/* ---------- состояние ---------- */
const P={x:0,y:0,z:27,vy:0,yaw:0,pitch:0,hp:100,ar:100,money:4500,med:1,heal:0,crouch:0,gnd:1,alive:1,speed:0};
const inv={slots:['ak47','deagle','karambit'],own:{ak47:1,glock:1,deagle:1,karambit:1,bayonet:1,butterfly:1,bowie:1,falchion:1,pushdagger:1},skin:{}},ammo={};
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
function setSlot(i,f){if(i==cs&&!f)return;cs=i;reloadT=0;scoped=0;showModel(cur());const kk=W[cur()].k;play(kk?'ins':'draw',kk?1.6:.45)}
const base=w=>w.k?[.22,-.2,-.48,.45,.1,0,1.1]:w.s?[.16,-.15,-.4,.02,.04,0,.85]:[.18,-.2,-.32,.02,.07,0,.62];
function vmUpdate(dt){const w=W[shopOpen?sel:cur()];if(shopOpen&&vm.id!=sel){showModel(sel);vm.id=sel;play(W[sel].k?'ins':'draw',W[sel].k?3.2:.5)}
 if(shopOpen&&w.k&&vm.t>vm.dur+1.2)play('ins',3.2);
 vm.t+=dt;const u=cl(vm.t/vm.dur,0,1),s=Math.sin(u*Math.PI),e=u*u*(3-2*u);let px=0,py=0,pz=0,rx=0,ry=0,rz=0;
 vm.kick*=Math.exp(-14*dt);pz+=vm.kick*.06;rx+=vm.kick*.09;
 bobT+=dt*(4+P.speed*6);const mvf=P.speed*P.gnd;px+=Math.sin(bobT)*.012*mvf;py+=Math.abs(Math.cos(bobT))*.01*mvf+Math.sin(clock*1.6)*.002;
 const n=vm.name;
 if(n=='draw'){py-=(1-e)*.35;rx-=(1-e)*.8}
 else if(n=='reload'){py-=s*.16;rx-=s*.8;rz+=s*.45;px-=s*.04}
 else if(n=='bolt'){rz+=s*.4;py-=s*.03;px-=s*.03}
 else if(n=='s1'){px-=.55*s;rz-=1.2*s;ry+=1*s;pz-=.12*s}
 else if(n=='s2'){px+=.1*s;py-=.05*s;rz+=1.1*s;ry-=.9*s;rx-=.4*s;pz-=.1*s}
 else if(n=='st'){pz-=.55*s;rx-=.35*s;py+=.03*s}
 else if(n=='ins'){if(w.k){if(w.ins==0){rx-=e*TAU*2;py+=.07*s;pz+=.08*s}else if(w.ins==1){ry+=e*TAU;rz+=.5*s;px-=.08*s}else if(w.ins==3){rz+=e*TAU*2;py+=.1*s;pz+=.05*s}else{rx+=e*TAU*3;rz+=.9*s;py+=.05*s;pz+=.06*s}}else{ry+=.9*s;rz+=.55*s;px-=.1*s;rx+=.15*s}}
 const b=base(w);let sc_=b[6];
 if(shopOpen){const q=w.k?2:1;VM.position.set(.62+px*q,-.02+py*q,-.8+pz*q);VM.rotation.set(.15+rx,clock*.7+ry,rz);VM.scale.setScalar(w.k?2.6:w.s?1.9:1.15)}
 else{VM.position.set(b[0]+px,b[1]+py,b[2]+pz);VM.rotation.set(b[3]+rx,b[4]+ry,b[5]+rz);VM.scale.setScalar(sc_)}
 const sw_=n=='s1'||n=='s2';tr_.material.opacity=sw_&&!shopOpen?Math.sin(u*Math.PI)*.6:0;if(sw_){tr_.position.x=n=='s1'?.35-.7*u:-.35+.7*u;tr_.rotation.z=n=='s1'?-.35:.35}
 if(vm.m&&vm.m.userData.f){vm.m.userData.f.visible=flT>0;vm.m.userData.f.rotation.z=R()*TAU}
 fll.intensity=flT>0?2.5:0;flT-=dt;
 VM.visible=state!='menu'||shopOpen?!(scoped&&W[cur()].z>1.5&&!shopOpen):0}
/* ---------- эффекты ---------- */
const v1=new T.Vector3(),v2=new T.Vector3();
function tracer(a,b,c=0xffe08a){const l=a.distanceTo(b),q=new T.Mesh(new T.BoxGeometry(.012,.012,l),new T.MeshBasicMaterial({color:c,transparent:true}));q.position.copy(a).add(b).multiplyScalar(.5);q.lookAt(b);sc.add(q);fx.push({o:q,t:.07,l:.07})}
function spark(p,c){const q=new T.Mesh(new T.SphereGeometry(.07,6,6),new T.MeshBasicMaterial({color:c,transparent:true}));q.position.copy(p);sc.add(q);fx.push({o:q,t:.15,l:.15})}
function feed(t){const d=document.createElement('div');d.textContent=t;$('feed').appendChild(d);setTimeout(()=>d.remove(),4000)}
let banT;function banner(a,b){$('bt1').textContent=a;$('bt2').textContent=b||'';$('ban').style.opacity=1;clearTimeout(banT);banT=setTimeout(()=>$('ban').style.opacity=0,2600)}
