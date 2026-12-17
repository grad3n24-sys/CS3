/* ---------- рендер, свет, текстуры ---------- */
const nz=(g,w,h,n,a)=>{for(let i=0;i<n;i++){g.fillStyle=R()<.5?`rgba(0,0,0,${a})`:`rgba(255,255,255,${a})`;g.fillRect(R()*w,R()*h,2+R()*6,2+R()*6)}};
function tex(w,h,fn,rx,ry){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx||1,ry||1);t.anisotropy=8;t.encoding=T.sRGBEncoding;return t}
const mt=(t,r,b)=>new T.MeshStandardMaterial({map:t,roughness:r,bumpMap:t,bumpScale:b});
const rd=new T.WebGLRenderer({canvas:$('c'),antialias:true});rd.setPixelRatio(Math.min(devicePixelRatio,2));rd.shadowMap.enabled=true;rd.shadowMap.type=T.PCFSoftShadowMap;rd.outputEncoding=T.sRGBEncoding;rd.toneMapping=T.ACESFilmicToneMapping;rd.toneMappingExposure=1;
const pmrem=new T.PMREMGenerator(rd);
const sc=new T.Scene(),cam=new T.PerspectiveCamera(75,1,.04,160);cam.rotation.order='YXZ';sc.add(cam);
sc.fog=new T.Fog(0xe6dcc2,40,110);
const hemi=new T.HemisphereLight(0xdbeaff,0xb58b55,.5);sc.add(hemi);
const sun=new T.DirectionalLight(0xfff0d2,1.2);sun.position.set(26,42,16);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-38,right:38,top:38,bottom:-38,far:110});sun.shadow.bias=-.0005;sun.shadow.normalBias=.03;sc.add(sun);
const flr=new T.Mesh(new T.PlaneGeometry(70,70),new T.MeshStandardMaterial());flr.rotation.x=-Math.PI/2;flr.receiveShadow=true;sc.add(flr);
const dust=new T.Points((()=>{const g=new T.BufferGeometry(),a=[];for(let i=0;i<500;i++)a.push((R()-.5)*60,R()*8,(R()-.5)*60);g.setAttribute('position',new T.Float32BufferAttribute(a,3));return g})(),new T.PointsMaterial({color:0xfff2d0,size:.06,transparent:true,opacity:.55,depthWrite:false}));sc.add(dust);
const glow=new T.Sprite(new T.SpriteMaterial({map:tex(128,128,(g,w,h)=>{const q=g.createRadialGradient(64,64,0,64,64,64);q.addColorStop(0,'rgba(255,240,200,1)');q.addColorStop(.25,'rgba(255,220,150,.5)');q.addColorStop(1,'rgba(255,200,120,0)');g.fillStyle=q;g.fillRect(0,0,w,h)}),blending:T.AdditiveBlending,depthWrite:false,fog:false,transparent:true}));glow.position.set(60,97,37);glow.scale.set(46,46,1);sc.add(glow);
const rim=new T.DirectionalLight(0xaaccff,.3);rim.position.set(-20,15,-25);sc.add(rim);
const rad=a=>tex(64,64,(g,w,h)=>{const q=g.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,a);q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(0,0,w,h)});
const aoM=new T.MeshBasicMaterial({map:rad('rgba(0,0,0,.6)'),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}),
 stM=new T.MeshBasicMaterial({map:tex(128,128,(g,w,h)=>{for(let k=0;k<7;k++){const x=R()*w,y=R()*h,r=14+R()*34,q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,'rgba(0,0,0,.5)');q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2)}}),transparent:true,opacity:.5,depthWrite:false}),
 clM=new T.SpriteMaterial({map:rad('rgba(255,255,255,.9)'),transparent:true,opacity:.5,depthWrite:false,fog:false});
function ao(x,z,w,d){const q=new T.Mesh(new T.PlaneGeometry(w+1.6,d+1.6),aoM);q.rotation.x=-Math.PI/2;q.position.set(x,.02,z);sc.add(q);mo.push(q)}
function wins(cx,cz,w,d,h){const dm=cm(0x0c1118);for(const f of [[0,-1],[0,1],[-1,0],[1,0]]){const hor=f[0]==0,L=hor?w:d,off=(hor?d:w)/2+.66;for(let t=-L/2+2.2;t<L/2-1.5;t+=3.4){if(Math.abs(t)<2.3)continue;const q=new T.Mesh(new T.BoxGeometry(hor?1.3:.1,1.1,hor?.1:1.3),R()<.3?em(0xffe0a0):dm);q.position.set(cx+(hor?t:f[0]*off),2.6,cz+(hor?f[1]*off:t));sc.add(q);mo.push(q)}}}
/* ---------- три карты ---------- */
const rowK=(z,xs)=>xs.map(x=>[x,z,7,2.6,2.6,1]);
const MN=['ПУСТЫНЯ','ПОРТ','СТАНЦИЯ','ХРАМ','МЕТРО','ЗАВОД','НЕОН','ВУЛКАН'];
const MAPS=[
{sky:['#4a95e0','#a9d4f5','#f2e4c4'],fog:0xe6dcc2,fl:'#d8b87c',wl:'#c99d68',cr:'#8a5b2c',pc:'#3cc3e0',sun:0xfff0d2,si:1.2,hc:[0xdbeaff,0xb58b55],seed:7,C:10,B:4,
 W:[[-7,-11,8,1.2,3.5],[7,-11,8,1.2,3.5],[-7,11,8,1.2,3.5],[7,11,8,1.2,3.5],[-11,-7,1.2,8,3.5],[-11,7,1.2,8,3.5],[11,-7,1.2,8,3.5],[11,7,1.2,8,3.5]],
 P:[[-17,-17],[17,-17],[-17,17],[17,17],[-17,0],[17,0],[0,-17],[0,17]],pl:[[0,0,6,6]],
 Bd:[[-24,-20,8,8,4,'e'],[24,-20,8,8,4,'w'],[-25,10,7,9,4,'e']],D:[[24,25,'x-',4]]},
{sky:['#1f2a44','#7a5a6a','#f0a060'],fog:0x8a6f6a,fl:'#74767c',wl:'#8e9199',cr:'#2f5f9a',corr:1,bc:0xb8402a,pc:'#4a6a8a',sun:0xffb27a,si:1.1,hc:[0xb0a0c0,0x5a4a4a],seed:21,B:12,
 K:[...rowK(-18,[-20,-10,0,10,20]),...rowK(-8,[-16,-4,8,20]),...rowK(2,[-20,-8,4,16]),...rowK(12,[-18,-6,10]),[4,2,7,2.6,2.6,1,2.6],[-10,-18,7,2.6,2.6,1,2.6]],
 Bd:[[0,-26,14,6,5,'s']],P:[[-26,-2],[26,-2]],D:[[-26,24,'x+',5],[26,24,'x-',5]]},
{sky:['#5f9bd6','#cfe5f5','#ffffff'],fog:0xdbe8f1,fl:'#e9f0f6',wl:'#9ccfe8',cr:'#7b5a3a',bc:0x2f6fb0,pc:'#8fd8f0',sun:0xffffff,si:1.3,hc:[0xe0f0ff,0xc0d0e0],seed:33,pt:{c:0xffffff,s:.14,v:-1.4,n:500},C:6,B:3,
 Bd:[[-18,-16,12,10,4.5,'s'],[18,-16,12,10,4.5,'s'],[0,-25,10,6,4.5,'s'],[-20,8,10,12,4.5,'e'],[20,8,10,12,4.5,'w']],pl:[[0,0,10,8]],
 K:[[-6,-4,3,3,3,0],[6,4,3,3,3,0],[0,-8,3,3,3,0]],Cy:[[0,12,.8,12,0x888e96]],D:[[26,26,'x-',4],[-26,26,'x+',4]]},
{sky:['#6fb0a0','#a8d0a0','#e8f0b0'],fog:0x7ea07a,fn:[25,80],fl:'#4f7a3a',wl:'#6f7d5a',cr:'#5a4630',bc:0x3a5a2a,pc:'#3a8a7a',sun:0xfff0b0,si:1,hc:[0xcfe8c0,0x4a6a3a],hi:.65,seed:41,pt:{c:0xd8ff90,s:.09,v:.15,n:260},C:8,
 Z:[[0,-4,13,5]],W:[[-14,-2,1.2,8,2.5],[14,-2,1.2,8,2.5],[-8,6,6,1.2,3],[8,6,6,1.2,3],[0,-24,12,1.2,3.5]],Bd:[[-22,-14,7,7,3.5,'e']],
 Cy:[[-20,-20,.6,5,0x5a3b1e,0x2f6b2a],[-12,-24,.6,5,0x5a3b1e,0x2f6b2a],[12,-24,.6,5,0x5a3b1e,0x2f6b2a],[22,-18,.6,5,0x5a3b1e,0x2f6b2a],[-24,-6,.6,5,0x5a3b1e,0x2f6b2a],[24,-4,.6,5,0x5a3b1e,0x2f6b2a],[-20,8,.6,5,0x5a3b1e,0x2f6b2a],[20,8,.6,5,0x5a3b1e,0x2f6b2a],[-10,14,.6,5,0x5a3b1e,0x2f6b2a],[10,14,.6,5,0x5a3b1e,0x2f6b2a],[-26,18,.6,5,0x5a3b1e,0x2f6b2a],[26,18,.6,5,0x5a3b1e,0x2f6b2a],[-6,-16,.6,5,0x5a3b1e,0x2f6b2a],[6,-16,.6,5,0x5a3b1e,0x2f6b2a]]},
{sky:['#0a0d14','#161c26','#222a36'],fog:0x161a20,fn:[18,65],fl:'#3a3f46',wl:'#4c565f',cr:'#2c5aa0',corr:1,bc:0x6a5a2a,pc:'#3a4a5a',sun:0xaabbdd,si:.35,hc:[0xaab8d0,0x3a4048],hi:.9,seed:55,C:2,B:4,ceil:1,nd:1,
 W:[[-10,-21,1.2,12,5],[-10,-3,1.2,12,5],[-10,17,1.2,8,5],[10,-24,1.2,6,5],[10,-8,1.2,14,5],[10,12,1.2,10,5]],
 P:[[-4,-20],[4,-12],[-4,-4],[4,4],[-4,12],[4,18]],K:[[-20,-18,5,14,3.2,1],[20,14,5,14,3.2,1],[-18,-8,3,6,1.2,1],[18,4,3,6,1.2,1],[-20,10,6,3,1.2,1],[20,-18,6,3,1.2,1]]},
{sky:['#3c2f4a','#c4694a','#ffb36b'],fog:0xb4806a,fn:[35,100],fl:'#5c5a58',wl:'#8a6a50',cr:'#a0522d',bc:0xc0521e,pc:'#4a6a7a',sun:0xff9a4a,si:1.2,hc:[0xffd0a0,0x6a4a3a],seed:63,pt:{c:0xffc088,s:.08,v:.3,n:300},C:4,B:8,
 Cy:[[-18,-16,3.6,7,0xc9ccd2],[0,-20,3.6,7,0xc9ccd2],[18,-16,3.6,7,0xc9ccd2],[-20,2,2.4,5,0x8a3a2a],[20,2,2.4,5,0x8a3a2a],[-10,10,1.8,4,0x3a6a8a],[10,10,1.8,4,0x3a6a8a],[0,0,2.2,9,0x9a9fa8]],
 K:[[-9,-6,10,1.2,1.4,1],[9,-6,10,1.2,1.4,1],[0,8,12,1.2,1.4,1]],W:[[-6,-12,1.2,8,3.5],[6,-12,1.2,8,3.5]],D:[[-24,24,'x+',4],[24,24,'x-',4]]},
{sky:['#05050f','#1a1038','#3b1a6a'],fog:0x0a0a1a,fn:[30,90],fl:'#15151f',wl:'#262a44',cr:'#1c2a3a',bc:0x00ffd0,pc:'#2a1a5a',sun:0x8a8aff,si:.35,hc:[0x6a6aff,0x2a1a4a],hi:.7,seed:71,pt:{c:0x8ad8ff,s:.05,v:-14,n:450},B:2,
 Bd:[[-18,-18,10,10,6,'s'],[0,-20,8,8,6,'s'],[18,-18,10,10,6,'s'],[-18,0,10,10,6,'e'],[18,0,10,10,6,'w'],[-18,16,8,8,5,'e'],[18,16,8,8,5,'w']],
 E:[[0,0,2,2,6,0xff2dd0],[-8,-8,1,1,5,0x00e5ff],[8,-8,1,1,5,0x00e5ff],[-8,8,1,1,5,0xffe600],[8,8,1,1,5,0xffe600],[0,-10,1,1,4,0x00ff88],[0,10,1,1,4,0x00ff88]]},
{sky:['#2a0a0a','#8a2a10','#ff7a2a'],fog:0x6a2a1a,fn:[25,85],fl:'#2a2220',wl:'#4a3a36',cr:'#3a2a24',bc:0x8a3a1a,pc:'#5a2a1a',sun:0xff7a3a,si:.9,hc:[0xff9a6a,0x3a1a10],hi:.45,seed:83,pt:{c:0xff7a2a,s:.1,v:1.1,n:320},C:6,
 L:[[0,-4,14,10],[-22,-14,8,6],[22,10,8,8],[-20,12,6,5]],Z:[[0,-4,6,3]],
 K:[[-8,-14,4,4,3,0],[8,-14,4,4,3,0],[-14,0,4,4,3.5,0],[14,-12,4,4,3,0],[-10,18,4,4,3,0],[12,16,4,4,3,0]],W:[[-6,8,10,1.5,3],[8,-22,1.5,8,3.5],[-14,-22,8,1.5,3.5]]}];
const MC=[];let mo=[],selMap=0,col=[],sd=7;const sr=()=>(sd=sd*16807%2147483647)/2147483647;
function mats(i){if(MC[i])return MC[i];const m=MAPS[i];return MC[i]={
 FL:mt(tex(256,256,(g,w,h)=>{g.fillStyle=m.fl;g.fillRect(0,0,w,h);nz(g,w,h,900,.07);g.strokeStyle='rgba(0,0,0,.2)';g.lineWidth=2;for(let k=0;k<=w;k+=64){g.beginPath();g.moveTo(k,0);g.lineTo(k,h);g.moveTo(0,k);g.lineTo(w,k);g.stroke()}},17,17),.95,.5),
 WL:mt(tex(256,256,(g,w,h)=>{g.fillStyle=m.wl;g.fillRect(0,0,w,h);nz(g,w,h,900,.08);g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=3;for(let y=0;y<h;y+=64){g.beginPath();g.moveTo(0,y);g.lineTo(w,y);g.stroke();for(let x=((y/64)%2)*64;x<w;x+=128){g.beginPath();g.moveTo(x,y);g.lineTo(x,y+64);g.stroke()}}}),.85,1),
 CR:mt(tex(256,256,(g,w,h)=>{g.fillStyle=m.cr;g.fillRect(0,0,w,h);nz(g,w,h,700,.1);g.strokeStyle='rgba(0,0,0,.5)';g.lineWidth=14;g.strokeRect(7,7,w-14,h-14);if(m.corr){g.lineWidth=6;for(let x=24;x<w-20;x+=16){g.beginPath();g.moveTo(x,14);g.lineTo(x,h-14);g.stroke()}}else{g.lineWidth=8;g.beginPath();g.moveTo(10,10);g.lineTo(w-10,h-10);g.moveTo(w-10,10);g.lineTo(10,h-10);g.stroke()}}),.7,1),
 PM:mt(tex(128,128,(g,w,h)=>{g.fillStyle=m.pc;g.fillRect(0,0,w,h);g.strokeStyle='rgba(255,255,255,.3)';g.lineWidth=3;for(let k=0;k<5;k++){g.beginPath();g.arc(R()*w,R()*h,10+R()*30,0,TAU);g.stroke()}}),.25,.3),
 TM:new T.MeshStandardMaterial({color:new T.Color(m.wl).multiplyScalar(.55),roughness:.9}),
 BM:new T.MeshStandardMaterial({color:m.bc||0xa33a2a,roughness:.5,metalness:.4}),
 sky:tex(2,256,(g,w,h)=>{const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,m.sky[0]);q.addColorStop(.6,m.sky[1]);q.addColorStop(1,m.sky[2]);g.fillStyle=q;g.fillRect(0,0,w,h)})}}
function box(cx,cz,w,d,h,m,tile=4,y0=0){const g=new T.BoxGeometry(w,h,d),u=g.attributes.uv,s=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]];for(let f=0;f<6;f++)for(let i=0;i<4;i++){const k=f*4+i;u.setXY(k,u.getX(k)*s[f][0]/tile,u.getY(k)*s[f][1]/tile)}
 const q=new T.Mesh(g,m);q.position.set(cx,y0+h/2,cz);q.castShadow=q.receiveShadow=true;sc.add(q);mo.push(q);if(!y0&&h<=3.2&&w<12&&d<12)ao(cx,cz,w,d);col.push({x0:cx-w/2,x1:cx+w/2,z0:cz-d/2,z1:cz+d/2,h:y0+h})}
function trim(cx,cz,w,d,h,M){const a=new T.Mesh(new T.BoxGeometry(w+.2,.18,d+.2),M.TM),b=new T.Mesh(new T.BoxGeometry(w+.1,.35,d+.1),M.TM);a.position.set(cx,h+.08,cz);b.position.set(cx,.175,cz);sc.add(a,b);mo.push(a,b)}
function barrel(x,z,M){const q=new T.Mesh(new T.CylinderGeometry(.45,.45,1.1,14),M.BM);q.position.set(x,.55,z);q.castShadow=q.receiveShadow=true;sc.add(q);mo.push(q);col.push({x0:x-.4,x1:x+.4,z0:z-.4,z1:z+.4,h:1.1})}
function deco(M){for(let k=0;k<26;k++){const a=k/26*TAU,r=44+sr()*10,w=6+sr()*8,h=8+sr()*14,q=new T.Mesh(new T.BoxGeometry(w,h,w),M.WL);q.position.set(Math.cos(a)*r,h/2,Math.sin(a)*r);sc.add(q);mo.push(q)}}
function wall(cx,cz,L,hor,h,gap,M){const t=1.2,wb=(x,z,w,d)=>{box(x,z,w,d,h,M.WL);trim(x,z,w,d,h,M)};if(!gap)return hor?wb(cx,cz,L,t):wb(cx,cz,t,L);const s=(L-3.4)/2,o=L/2-s/2;if(hor){wb(cx-o,cz,s,t);wb(cx+o,cz,s,t)}else{wb(cx,cz-o,t,s);wb(cx,cz+o,t,s)}}
function bld(cx,cz,w,d,h,side,M){wall(cx,cz-d/2,w,1,h,side=='n',M);wall(cx,cz+d/2,w,1,h,side=='s',M);wall(cx-w/2,cz,d,0,h,side=='w',M);wall(cx+w/2,cz,d,0,h,side=='e',M);if(h>=4)wins(cx,cz,w,d,h)}
function deck(x,z,dir,n,M){box(x,z,6,6,n*.5,M.CR,6);const sx=dir=='x+'?1:dir=='x-'?-1:0,sz=dir=='z+'?1:dir=='z-'?-1:0;for(let j=1;j<n;j++){const dd=3+1.2*(n-1-j)+.6;box(x+sx*dd,z+sz*dd,sx?1.2:2.4,sz?1.2:2.4,j*.5,M.CR,2)}}
const lav=[],CM={},EM={};
const cm=c=>CM[c]||(CM[c]=new T.MeshStandardMaterial({color:c,roughness:.75}));
const em=c=>EM[c]||(EM[c]=new T.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:1.6}));
function cyl(x,z,r,h,c,lf){const q=new T.Mesh(new T.CylinderGeometry(r,r,h,18),cm(c));q.position.set(x,h/2,z);q.castShadow=q.receiveShadow=true;sc.add(q);mo.push(q);col.push({x0:x-r*.85,x1:x+r*.85,z0:z-r*.85,z1:z+r*.85,h});if(lf){const l=new T.Mesh(new T.ConeGeometry(r*3.4,h*.8,10),cm(lf));l.position.set(x,h*.95,z);l.castShadow=true;sc.add(l);mo.push(l)}}
function buildMap(i){selMap=i;const m=MAPS[i],M=mats(i);mo.forEach(o=>{sc.remove(o);if(o.isSprite)o.material.dispose();else o.geometry.dispose()});mo=[];col.length=0;sd=m.seed;
 flr.material=M.FL;sc.background=M.sky;sc.fog.color.setHex(m.fog);sun.color.setHex(m.sun);sun.intensity=m.si;hemi.color.setHex(m.hc[0]);hemi.groundColor.setHex(m.hc[1]);hemi.intensity=m.hi||.5;rim.intensity=.1+.25*m.si;const pt=m.pt||{c:0xfff2d0,s:.06,v:.05,n:220};dust.material.color.setHex(pt.c);dust.material.size=pt.s;dust.userData.v=pt.v;dust.geometry.setDrawRange(0,pt.n);sc.fog.near=m.fn?m.fn[0]:40;sc.fog.far=m.fn?m.fn[1]:110;
 const es=new T.Scene();es.add(new T.Mesh(new T.SphereGeometry(20,24,12),new T.MeshBasicMaterial({map:M.sky,side:T.BackSide})));if(sc.environment)sc.environment.dispose();sc.environment=pmrem.fromScene(es).texture;
 [[0,-30.5,62,1],[0,30.5,62,1],[-30.5,0,1,62],[30.5,0,1,62]].forEach(a=>{box(a[0],a[1],a[2],a[3],7,M.WL);trim(a[0],a[1],a[2],a[3],7,M)});
 (m.W||[]).forEach(a=>{box(a[0],a[1],a[2],a[3],a[4],M.WL);trim(a[0],a[1],a[2],a[3],a[4],M)});(m.P||[]).forEach(a=>box(a[0],a[1],2,2,6,M.WL));(m.pl||[]).forEach(a=>box(a[0],a[1],a[2],a[3],.5,M.PM));
 (m.K||[]).forEach(a=>box(a[0],a[1],a[2],a[3],a[4],a[5]?M.CR:M.WL,Math.max(a[2],a[3]),a[6]||0));(m.Bd||[]).forEach(a=>bld(a[0],a[1],a[2],a[3],a[4],a[5],M));
 (m.E||[]).forEach(a=>box(a[0],a[1],a[2],a[3],a[4],em(a[5]),4));(m.Cy||[]).forEach(a=>cyl(a[0],a[1],a[2],a[3],a[4],a[5]));
 (m.Z||[]).forEach(a=>{for(let t=0;t<a[3];t++){const w=a[2]-t*2.4;box(a[0],a[1],w,w,.5*(t+1),M.WL,6)}});
 lav.length=0;(m.L||[]).forEach(a=>{const q=new T.Mesh(new T.PlaneGeometry(a[2],a[3]),new T.MeshBasicMaterial({color:0xff5a1a}));q.rotation.x=-Math.PI/2;q.position.set(a[0],.04,a[1]);sc.add(q);mo.push(q);lav.push(a)});
 if(m.ceil){const q=new T.Mesh(new T.BoxGeometry(64,.5,64),cm(0x111418));q.position.set(0,6.6,0);sc.add(q);mo.push(q);for(let x=-18;x<=18;x+=18)for(let z=-24;z<=24;z+=12){const l=new T.Mesh(new T.BoxGeometry(3,.15,.6),em(0xcfe8ff));l.position.set(x,6.3,z);sc.add(l);mo.push(l)}}(m.D||[]).forEach(a=>deck(a[0],a[1],a[2],a[3],M));
 for(let k=0;k<(m.C||0);k++){const x=(sr()-.5)*54,z=(sr()-.5)*54,s=1.4+sr()*1.1;if(Math.abs(x)<4&&z>22)continue;box(x,z,s,s,Math.min(s,2.2),M.CR,s)}
 for(let k=0;k<(m.B||0);k++){const x=(sr()-.5)*52,z=(sr()-.5)*52;if(Math.abs(x)<4&&z>22)continue;barrel(x,z,M)}
 for(let k=0;k<60;k++){const z=1.2+sr()*3.5,q=new T.Mesh(new T.PlaneGeometry(z,z),stM);q.rotation.x=-Math.PI/2;q.rotation.z=sr()*6;q.position.set((sr()-.5)*56,.012,(sr()-.5)*56);sc.add(q);mo.push(q)}
 if(!m.nd&&m.si>.8)for(let k=0;k<10;k++){const a=k/10*TAU,q=new T.Sprite(clM.clone());q.material.color.set(m.sky[2]);q.position.set(Math.cos(a)*90,38+sr()*16,Math.sin(a)*90);q.scale.set(50+sr()*30,22,1);sc.add(q);mo.push(q)}
 if(!m.nd)deco(M);wps.length=0;while(wps.length<40){const x=(R()-.5)*56,z=(R()-.5)*56;if(free(x,z))wps.push([x,z])}}
function hit(x,z,r,y){for(const b of col)if(b.h>y+.6&&x>b.x0-r&&x<b.x1+r&&z>b.z0-r&&z<b.z1+r)return 1;return 0}
function unstick(e,r){if(!hit(e.x,e.z,r,e.y))return;for(let d=.25;d<3;d+=.25)for(let a=0;a<12;a++){const x=e.x+Math.cos(a*.5236)*d,z=e.z+Math.sin(a*.5236)*d;if(!hit(x,z,r,e.y)){e.x=x;e.z=z;return}}}
function mv(e,dx,dz,r){if(!hit(e.x+dx,e.z,r,e.y))e.x+=dx;if(!hit(e.x,e.z+dz,r,e.y))e.z+=dz}
function gnd(x,z,y,r=.3){let g=0;for(const b of col)if(b.h<=y+.6&&x>b.x0-r&&x<b.x1+r&&z>b.z0-r&&z<b.z1+r)g=Math.max(g,b.h);return g}
const free=(x,z)=>Math.abs(x)<28&&Math.abs(z)<28&&!hit(x,z,.6,0);
const wps=[];while(wps.length<40){const x=(R()-.5)*56,z=(R()-.5)*56;if(free(x,z))wps.push([x,z])}
/* ---------- лучи ---------- */
let _a=0,_b=0;
function sl(o,d,a,b){if(Math.abs(d)<1e-9)return o>=a&&o<=b;let t=(a-o)/d,u=(b-o)/d;if(t>u){const s=t;t=u;u=s}if(t>_a)_a=t;if(u<_b)_b=u;return 1}
function rb(o,d,x0,y0,z0,x1,y1,z1){_a=0;_b=1e9;if(!sl(o.x,d.x,x0,x1)||!sl(o.y,d.y,y0,y1)||!sl(o.z,d.z,z0,z1)||_a>_b)return -1;return _a}
function cast(o,d,max,bl){let best=max,hb=null,hd=0;for(const b of col){const t=rb(o,d,b.x0,0,b.z0,b.x1,b.h,b.z1);if(t>=0&&t<best)best=t}
 if(bl)for(const e of bl){if(e.dead)continue;let t=rb(o,d,e.x-.22,e.y+1.5,e.z-.22,e.x+.22,e.y+1.88,e.z+.22);if(t>=0&&t<best){best=t;hb=e;hd=1}t=rb(o,d,e.x-.33,e.y,e.z-.33,e.x+.33,e.y+1.5,e.z+.33);if(t>=0&&t<best){best=t;hb=e;hd=0}}
 return{t:best,bot:hb,head:hd}}

buildMap(0);
