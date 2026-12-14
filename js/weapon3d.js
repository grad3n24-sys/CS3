/* ---------- оружие: сборка 3D ---------- */
const stc={},mc={};
function skinMat(i){return stc[i]||(stc[i]=new T.MeshStandardMaterial({map:tex(128,64,(g,w,h)=>{const q=g.createLinearGradient(0,0,w,h);q.addColorStop(0,SK[i][1]);q.addColorStop(1,SK[i][2]);g.fillStyle=q;g.fillRect(0,0,w,h);for(let k=0;k<26;k++){g.fillStyle='rgba(255,255,255,.09)';g.fillRect(R()*w,0,2+R()*5,h)}}),metalness:.5,roughness:.35}))}
const sm=(c,m,r)=>new T.MeshStandardMaterial({color:c,metalness:m,roughness:r});
function build(id,sk){const key=id+sk;if(mc[key])return mc[key];const w=W[id],g=new T.Group(),ms=[sm(0x20242e,.8,.35),skinMat(sk),sm(new T.Color(SK[sk][2]),.5,.4),sm(0x7a4a24,.1,.7),sm(0xd5dce8,.95,.16),sm(0xd8262c,.2,.5)];
 w.parts.forEach(p=>{const[t,a,b,c,x,y,z,m,r]=p;const q=new T.Mesh(t=='b'?new T.BoxGeometry(a,b,c):t=='c'?new T.CylinderGeometry(a,a,b,12):new T.TorusGeometry(a,b,6,18,c),ms[m]);if(t=='c')q.rotation.x=Math.PI/2;else if(r)q.rotation.set(r[0],r[1],r[2]);q.position.set(x,y,z);g.add(q)});
 if(!w.k){const mz=new T.Box3().setFromObject(g).min.z,f=new T.Mesh(new T.PlaneGeometry(.22,.22),new T.MeshBasicMaterial({color:0xffd070,transparent:true,opacity:.95,blending:T.AdditiveBlending,depthWrite:false,side:2}));f.position.set(0,.03,mz-.05);f.visible=false;g.add(f);g.userData.f=f}
 return mc[key]=g}
/* ---------- состояние ---------- */
const P={x:0,y:0,z:27,vy:0,yaw:0,pitch:0,hp:100,ar:100,money:4500,med:1,heal:0,crouch:0,gnd:1,alive:1,speed:0};
const inv={slots:['ak47','deagle','karambit'],own:{ak47:1,glock:1,deagle:1,karambit:1,bayonet:1,butterfly:1},skin:{}},ammo={};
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
const base=w=>w.k?[.24,-.2,-.5,.5,.15,0,1.1]:w.s?[.17,-.15,-.42,0,0,0,.85]:[.2,-.2,-.35,0,0,0,.6];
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
 else if(n=='ins'){if(w.k){if(w.ins==0){rx-=e*TAU*2;py+=.07*s;pz+=.08*s}else if(w.ins==1){ry+=e*TAU;rz+=.5*s;px-=.08*s}else{rx+=e*TAU*3;rz+=.9*s;py+=.05*s;pz+=.06*s}}else{ry+=.9*s;rz+=.55*s;px-=.1*s;rx+=.15*s}}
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
