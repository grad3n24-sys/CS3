/* ---------- рендер и текстуры ---------- */
const nz=(g,w,h,n,a)=>{for(let i=0;i<n;i++){g.fillStyle=R()<.5?`rgba(0,0,0,${a})`:`rgba(255,255,255,${a})`;g.fillRect(R()*w,R()*h,2+R()*6,2+R()*6)}};
function tex(w,h,fn,rx,ry){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx||1,ry||1);t.anisotropy=4;return t}
const mt=(t,r=.9)=>new T.MeshStandardMaterial({map:t,roughness:r});
const FL=mt(tex(256,256,(g,w,h)=>{g.fillStyle='#d8b87c';g.fillRect(0,0,w,h);nz(g,w,h,900,.07);g.strokeStyle='rgba(90,60,30,.35)';g.lineWidth=2;for(let i=0;i<=w;i+=64){g.beginPath();g.moveTo(i,0);g.lineTo(i,h);g.moveTo(0,i);g.lineTo(w,i);g.stroke()}},15,15));
const WL=mt(tex(256,256,(g,w,h)=>{g.fillStyle='#c99d68';g.fillRect(0,0,w,h);nz(g,w,h,900,.08);g.strokeStyle='rgba(80,50,25,.5)';g.lineWidth=3;for(let y=0;y<h;y+=64){g.beginPath();g.moveTo(0,y);g.lineTo(w,y);g.stroke();for(let x=((y/64)%2)*64;x<w;x+=128){g.beginPath();g.moveTo(x,y);g.lineTo(x,y+64);g.stroke()}}}));
const CR=mt(tex(256,256,(g,w,h)=>{g.fillStyle='#8a5b2c';g.fillRect(0,0,w,h);nz(g,w,h,700,.1);g.strokeStyle='#4a2d12';g.lineWidth=14;g.strokeRect(7,7,w-14,h-14);g.lineWidth=8;g.beginPath();g.moveTo(10,10);g.lineTo(w-10,h-10);g.moveTo(w-10,10);g.lineTo(10,h-10);g.stroke()}),.8);
const PM=mt(tex(128,128,(g,w,h)=>{g.fillStyle='#3cc3e0';g.fillRect(0,0,w,h);g.strokeStyle='rgba(255,255,255,.3)';g.lineWidth=3;for(let i=0;i<5;i++){g.beginPath();g.arc(R()*w,R()*h,10+R()*30,0,TAU);g.stroke()}}),.3);
const rd=new T.WebGLRenderer({canvas:$('c'),antialias:true});rd.setPixelRatio(Math.min(devicePixelRatio,1.75));rd.shadowMap.enabled=true;rd.shadowMap.type=T.PCFSoftShadowMap;
const sc=new T.Scene(),cam=new T.PerspectiveCamera(75,1,.04,160);cam.rotation.order='YXZ';sc.add(cam);
sc.background=tex(2,256,(g,w,h)=>{const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'#4a95e0');q.addColorStop(.6,'#a9d4f5');q.addColorStop(1,'#f2e4c4');g.fillStyle=q;g.fillRect(0,0,w,h)});
sc.fog=new T.Fog(0xe6dcc2,40,110);
sc.add(new T.HemisphereLight(0xdbeaff,0xb58b55,.95));
const sun=new T.DirectionalLight(0xfff0d2,1.15);sun.position.set(26,42,16);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-38,right:38,top:38,bottom:-38,far:110});sun.shadow.bias=-.0005;sc.add(sun);
const flr=new T.Mesh(new T.PlaneGeometry(64,64),FL);flr.rotation.x=-Math.PI/2;flr.receiveShadow=true;sc.add(flr);
/* ---------- карта ---------- */
const col=[];
function box(cx,cz,w,d,h,m,tile=4,y0=0){const g=new T.BoxGeometry(w,h,d),u=g.attributes.uv,s=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]];for(let f=0;f<6;f++)for(let i=0;i<4;i++){const k=f*4+i;u.setXY(k,u.getX(k)*s[f][0]/tile,u.getY(k)*s[f][1]/tile)}
 const q=new T.Mesh(g,m);q.position.set(cx,y0+h/2,cz);q.castShadow=q.receiveShadow=true;sc.add(q);col.push({x0:cx-w/2,x1:cx+w/2,z0:cz-d/2,z1:cz+d/2,h:y0+h})}
[[0,-30.5,62,1],[0,30.5,62,1],[-30.5,0,1,62],[30.5,0,1,62]].forEach(a=>box(a[0],a[1],a[2],a[3],7,WL));
[[-12,-14,16,1.2],[12,-8,1.2,14],[-14,6,1.2,12],[8,12,14,1.2],[0,-2,10,1.2],[-22,-4,8,1.2],[20,-20,10,1.2],[22,4,1.2,8],[-6,20,1.2,8],[0,-22,1.2,10]].forEach(a=>box(a[0],a[1],a[2],a[3],4,WL));
[[-16,-16],[16,-16],[-16,16],[16,16],[0,10]].forEach(a=>box(a[0],a[1],2,2,6,WL));
box(6,-14,8,6,.5,PM,4);box(-6,12,6,6,.5,PM,4);
let sd=7;const sr=()=>(sd=sd*16807%2147483647)/2147483647;
for(let i=0;i<22;i++){const x=(sr()-.5)*54,z=(sr()-.5)*54,s=1.4+sr()*1.1;if(Math.abs(x)<4&&z>22)continue;box(x,z,s,s,Math.min(s,2.2),CR,s)}
function hit(x,z,r,y){for(const b of col)if(b.h>y+.6&&x>b.x0-r&&x<b.x1+r&&z>b.z0-r&&z<b.z1+r)return 1;return 0}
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
