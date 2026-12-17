/* ---------- HUD ---------- */
const mmx=$('mm').getContext('2d');
function mini(){const g=mmx;g.clearRect(0,0,168,168);g.save();g.translate(84,84);g.rotate(P.yaw);g.scale(2.2,2.2);g.translate(-P.x,-P.z);
 col.forEach(b=>{g.fillStyle=b.h>2?'#7d8cb0':'#4d5a78';g.fillRect(b.x0,b.z0,b.x1-b.x0,b.z1-b.z0)});
 g.fillStyle='#ff3b4e';bots.forEach(b=>{if(b.dead)return;g.beginPath();g.arc(b.x,b.z,1.6,0,TAU);g.fill()});g.restore();
 g.fillStyle='#38d6ff';g.beginPath();g.moveTo(84,76);g.lineTo(79,90);g.lineTo(89,90);g.fill()}
function hud(){if(state=='menu')return;const w=W[cur()],a=ammo[w.id],t=Math.max(0,time);
 $('hp').textContent='✚ '+Math.ceil(P.hp);$('ar').textContent='⛨ '+Math.ceil(P.ar);$('mn').textContent='$'+P.money;$('md').textContent='🩹'+P.med;
 $('tm').textContent=Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');$('ct').textContent='CT '+ctS;$('tt').textContent=ttS+' T';$('en').textContent='Ур.'+round+' · Врагов: '+bots.filter(b=>!b.dead).length;
 document.querySelectorAll('#wb [data-s]').forEach((e,i)=>{e.textContent=W[inv.slots[i]].n;e.classList.toggle('on',i==cs)});
 const am=$('am');am.textContent=w.k?'∞':a.m+'/'+a.r;am.classList.toggle('z',!w.k&&!a.m);
 $('xh').style.setProperty('--g',(5+(w.sp||0)*500*(1+P.speed*1.5+(P.gnd?0:3)))+'px');$('xh').style.display=scoped||w.k?'none':'block';
 $('scp').style.display=scoped&&w.z>1.5?'block':'none';hmT=Math.max(0,hmT-.06);$('hm').style.opacity=hmT;dmT=Math.max(0,dmT-.03);$('dm').style.opacity=dmT;mini()}
/* ---------- магазин ---------- */
function shopRender(){let h='';GROUPS.forEach(([t,ids])=>{h+=`<h4>${t}</h4>`;ids.forEach(id=>{const w=W[id],own=inv.own[id],eq=inv.slots[w.s]==id;h+=`<div class="row ${id==sel?'on':''} ${own?'own':''}" data-id="${id}"><div>${w.n}<small>${w.med?'Лечит +60 HP · у вас: '+P.med:w.k?'Нож · мгновенное убийство':'Урон '+w.d+(w.pel?'×'+w.pel:'')+' · Патроны '+w.m+'/'+w.rs}</small></div><em>${eq?'выбрано':own?'есть':w.p?'$'+w.p:'бесплатно'}</em></div>`})});$('sl').innerHTML=h;
 $('sk').innerHTML=SK.map((s,i)=>`<i data-i="${i}" class="${(inv.skin[sel]||0)==i?'on':''}" style="background:linear-gradient(90deg,${s[1]},${s[2]})"></i>`).join('');
 $('sn').textContent='Скин: '+SK[inv.skin[sel]||0][0];const w=W[sel],own=inv.own[sel],eq=inv.slots[w.s]==sel,sb=$('sb');sb.textContent=eq?'ВЫБРАНО':own?'ВЫБРАТЬ':'КУПИТЬ $'+w.p;sb.disabled=eq||(!own&&P.money<w.p);$('sm').textContent='$'+P.money}
function openShop(){shopOpen=1;$('shop').classList.add('on');vm.id=null;sel=cur();shopRender();document.exitPointerLock&&document.exitPointerLock()}
function closeShop(){shopOpen=0;$('shop').classList.remove('on');showModel(cur());if(state!='menu'){const k=W[cur()].k;play(k?'ins':'draw',k?1.6:.45)}if(state=='menu')$('menu').classList.add('on')}
$('sl').onclick=e=>{const r=e.target.closest('.row');if(r){sel=r.dataset.id;vm.id=null;shopRender()}};
$('sk').onclick=e=>{const i=e.target.dataset.i;if(i!=null){inv.skin[sel]=+i;vm.id=null;save();shopRender()}};
$('sb').onclick=()=>{const w=W[sel];if(w.med){if(P.money<w.p)return;P.money-=w.p;P.med++;save();shopRender();return}if(!inv.own[sel]){if(P.money<w.p)return;P.money-=w.p;inv.own[sel]=1;if(!w.k)ammo[sel]={m:w.m,r:w.rs}}inv.slots[w.s]=sel;setSlot(w.s,1);play(w.k?'s1':'draw',.5);save();shopRender()};
$('sx').onclick=closeShop;
$('shopb').onclick=()=>{if(state!='menu'){paused=1;openShop()}};
$('arsm').onclick=()=>{$('menu').classList.remove('on');openShop()};
/* ---------- меню/пауза ---------- */
function start(){if(!AC)try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}$('menu').classList.remove('on');round=1;ctS=ttS=0;paused=0;startRound();try{document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen().then(()=>screen.orientation.lock('landscape')).catch(()=>{})}catch(e){}}
$('play').onclick=start;
$('pausb').onclick=()=>{if(state=='menu')return;paused=1;$('ps').textContent=`Убийств: ${bots.filter(b=>b.dead).length} · Раунд ${round}`;$('pz').classList.add('on');document.exitPointerLock&&document.exitPointerLock()};
$('pc').onclick=()=>{paused=0;$('pz').classList.remove('on')};
$('pa').onclick=()=>{$('pz').classList.remove('on');openShop()};
$('pr').onclick=()=>{$('pz').classList.remove('on');P.money=4500+bonus;P.med=1;save();start()};
$('pm').onclick=()=>{$('pz').classList.remove('on');paused=0;state='menu';bots.forEach(b=>{disp(b.g);sc.remove(b.g)});bots=[];meds.forEach(m=>{disp(m,1);sc.remove(m)});meds=[];save();$('menu').classList.add('on')};
const _cs=closeShop;closeShop=function(){_cs();if(state!='menu'){paused=0}};$('sx').onclick=closeShop;
/* ---------- управление ---------- */
let lk=null;const L=$('look'),sensV=()=>+$('sens').value*.0009;
L.addEventListener('pointerdown',e=>{if(paused||shopOpen||state=='menu')return;if(e.pointerType=='mouse'){if(!document.pointerLockElement){L.requestPointerLock&&L.requestPointerLock();return}if(e.button==2){scoped=!scoped;return}fireHeld=1;fireEdge=1}else if(e.clientX<innerWidth*.45){if(jid==null){jid=e.pointerId;J.style.left=(e.clientX-66)+'px';J.style.top=(e.clientY-66)+'px';J.style.bottom='auto';L.setPointerCapture(e.pointerId);jm(e)}}else if(!lk){lk={id:e.pointerId,x:e.clientX,y:e.clientY};L.setPointerCapture(e.pointerId)}});
L.addEventListener('pointermove',e=>{if(e.pointerId==jid)jm(e);if(lk&&e.pointerId==lk.id){P.yaw-=(e.clientX-lk.x)*sensV();P.pitch=cl(P.pitch-(e.clientY-lk.y)*sensV(),-1.45,1.45);lk.x=e.clientX;lk.y=e.clientY}});
const lu=e=>{if(e.pointerId==jid){jid=null;joy.x=joy.y=0;kn.style.transform='';J.style.left=J.style.top=J.style.bottom=''}if(lk&&e.pointerId==lk.id)lk=null;if(e.pointerType=='mouse')fireHeld=0};L.addEventListener('pointerup',lu);L.addEventListener('pointercancel',lu);
document.addEventListener('mousemove',e=>{if(document.pointerLockElement&&!paused&&!shopOpen){P.yaw-=e.movementX*.0022;P.pitch=cl(P.pitch-e.movementY*.0022,-1.45,1.45)}});
document.addEventListener('contextmenu',e=>e.preventDefault());
document.addEventListener('wheel',e=>{if(state!='menu')setSlot((cs+(e.deltaY>0?1:2))%3)});
const kmap={KeyW:'w',KeyA:'a',KeyS:'s',KeyD:'d'};
addEventListener('keydown',e=>{if(kmap[e.code])K[kmap[e.code]]=1;else if(e.code=='Space')jumpReq=1;else if(e.code=='KeyR')reload();else if(e.code=='KeyC')crT=crT?0:1;else if(e.code=='KeyF')play('ins',3.2);else if(e.code=='KeyH')useMed();else if(e.code=='KeyB')$('shopb').onclick();else if(/Digit[123]/.test(e.code))setSlot(+e.code[5]-1)});
addEventListener('keyup',e=>{if(kmap[e.code])K[kmap[e.code]]=0});
const hold=(id,dn,up)=>{const el=$(id);el.addEventListener('pointerdown',e=>{e.preventDefault();el.setPointerCapture(e.pointerId);dn()});['pointerup','pointercancel'].forEach(t=>el.addEventListener(t,()=>up&&up()))};
hold('fire',()=>{fireHeld=1;fireEdge=1},()=>fireHeld=0);
hold('jmp',()=>jumpReq=1);hold('medb',useMed);hold('rel',reload);hold('crb',()=>{crT=crT?0:1});hold('sco',()=>{if(reloadT<=0&&!W[cur()].k)scoped=!scoped});hold('insp',()=>{if(vm.name!='ins'||vm.t>vm.dur)play('ins',3.2)});
document.querySelectorAll('#wb [data-s]').forEach(b=>b.addEventListener('pointerdown',e=>{e.preventDefault();setSlot(+b.dataset.s)}));
const J=$('joy'),kn=$('knob');let jid=null;
function jm(e){const r=J.getBoundingClientRect(),dx=e.clientX-(r.left+66),dy=e.clientY-(r.top+66),l=Math.hypot(dx,dy),m=Math.min(l,46),a=Math.atan2(dy,dx);joy.x=Math.cos(a)*m/46;joy.y=Math.sin(a)*m/46;kn.style.transform=`translate(${Math.cos(a)*m}px,${Math.sin(a)*m}px)`}
J.style.display='grid';J.addEventListener('pointerdown',e=>{jid=e.pointerId;J.setPointerCapture(jid);jm(e)});J.addEventListener('pointermove',e=>{if(e.pointerId==jid)jm(e)});
['pointerup','pointercancel'].forEach(t=>J.addEventListener(t,()=>{jid=null;joy.x=joy.y=0;kn.style.transform=''}));
function rs(){rd.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}addEventListener('resize',rs);rs();
const setMap=i=>{buildMap((i+MAPS.length)%MAPS.length);$('mpn').textContent=MN[selMap]};
$('mpl').onclick=()=>setMap(selMap-1);$('mpr').onclick=()=>setMap(selMap+1);
/* ---------- квесты ---------- */
const QD=[['kills','Убей врагов',15,500],['hs','Попади в голову',5,600],['knife','Убей ножом',3,800],['wins','Выиграй раунды',3,700],['lvl','Дойди до уровня',5,1000]];
let QS,bonus=0;try{QS=JSON.parse(localStorage.ds_q);bonus=+localStorage.ds_b||0}catch(e){}
if(!QS||QS.length!=QD.length)QS=QD.map(q=>({p:0,t:q[2]}));
const qsave=()=>{try{localStorage.ds_q=JSON.stringify(QS);localStorage.ds_b=bonus}catch(e){}};
const qrew=i=>Math.round(QD[i][3]*QS[i].t/QD[i][2]);
function qchk(i,was){const s=QS[i];if(!was&&s.p>=s.t)banner('КВЕСТ ВЫПОЛНЕН',QD[i][1]+' · награда в меню «Квесты»')}
function qadd(k,n){QD.forEach((q,i)=>{if(q[0]==k){const was=QS[i].p>=QS[i].t;QS[i].p+=n;qchk(i,was)}});qsave()}
function qmax(k,v){QD.forEach((q,i)=>{if(q[0]==k){const was=QS[i].p>=QS[i].t;QS[i].p=Math.max(QS[i].p,v);qchk(i,was)}});qsave()}
function qrender(){$('ql').innerHTML=QD.map((q,i)=>{const s=QS[i],pr=Math.min(s.p,s.t);return`<div class="q"><div><b>${q[1]} ${pr}/${s.t}</b><em>+$${qrew(i)}</em></div><div class="qb"><i style="width:${pr/s.t*100}%"></i></div>${s.p>=s.t?`<button data-i="${i}">ЗАБРАТЬ НАГРАДУ</button>`:''}</div>`}).join('')}
$('ql').onclick=e=>{const i=e.target.dataset.i;if(i==null)return;const r=qrew(i);bonus+=r;P.money+=r;QS[i].p=0;QS[i].t=Math.round(QS[i].t*1.6);qsave();save();qrender()};
$('qbtn').onclick=()=>{$('menu').classList.remove('on');qrender();$('qs').classList.add('on')};
$('qx').onclick=()=>{$('qs').classList.remove('on');$('menu').classList.add('on')};
/* ---------- сохранение ---------- */
function save(){try{localStorage.ds_s=JSON.stringify({m:P.money,own:inv.own,sl:inv.slots,sk:inv.skin,med:P.med})}catch(e){}}
try{const d=JSON.parse(localStorage.ds_s);P.money=Number.isFinite(d.m)?d.m:4500+bonus;P.med=Number.isFinite(d.med)?d.med:1;Object.assign(inv.own,d.own);Object.assign(inv.skin,d.sk);if(d.sl&&d.sl.length==3&&d.sl.every(id=>W[id]))inv.slots=d.sl}catch(e){P.money=4500+bonus}
addEventListener('pagehide',save);document.addEventListener('visibilitychange',()=>{if(document.hidden)save()});
/* ---------- цикл ---------- */
showModel(cur());vm.id=null;
function dustUp(dt){const p=dust.geometry.attributes.position,a=p.array,v=dust.userData.v||0;for(let i=1;i<a.length;i+=3){a[i]+=v*dt+Math.sin(clock+i)*.002;if(a[i]<0)a[i]+=10;if(a[i]>10)a[i]-=10}p.needsUpdate=true}
let last=performance.now();
function loop(now){requestAnimationFrame(loop);const real=Math.min(.25,(now-last)/1000),dt=Math.min(.05,real);last=now;clock+=dt;dustUp(dt);
 if(state=='menu'){cam.position.set(Math.cos(clock*.12)*24,10,Math.sin(clock*.12)*24);cam.lookAt(0,1.5,0)}
 else if(!paused&&!shopOpen){let r=real;while(r>1e-4){const q=Math.min(r,.034);sim(q);r-=q}}
 if(!$('shop').classList.contains('on'))shopOpen=0;
 document.body.classList.toggle('lobby',state=='menu');
 vmUpdate(dt);if(state=='menu'&&!shopOpen)VM.visible=false;hud();rd.render(sc,cam)}
requestAnimationFrame(loop);
