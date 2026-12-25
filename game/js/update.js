/* AETHERIA — update.js Per-frame simulation: movement, NPCs, animals, slimes, camera, HUD. */
"use strict";
/* ---------- update ---------- */
function update(dt){
elapsed+=dt;
if(Math.random()<dt*14)particles.push({x:camX+Math.random()*W,y:camY+Math.random()*H,vx:12+Math.random()*22,vy:-8-Math.random()*14,life:2.6,maxLife:2.6,color:daylight()<0.45?'#ffe9a8':'#ffffff',size:1.8,grav:-6});state.playSeconds+=dt;
state.dayTime=(state.dayTime+dt/240)%1;if((elapsed*2|0)!==((elapsed-dt)*2|0))updateQuestUI();weatherTimer-=dt;if(weatherTimer<=0){
weatherTimer=35+Math.random()*45;
const r=Math.random();weather=r<0.55?'clear':(r<0.8?'rain':'fog');if(weather==='rain')toast('Weather','🌧 Rain rolls over Aetheria');
if(weather==='fog')toast('Weather','🌫 Fog settles in the valleys');}
let ix=0,iy=0;if(keys.KeyA||keys.ArrowLeft)ix-=1;if(keys.KeyD||keys.ArrowRight)ix+=1;if(keys.KeyW||keys.ArrowUp)iy-=1;
if(keys.KeyS||keys.ArrowDown)iy+=1;ix+=joyVec.x;iy+=joyVec.y;
const mag=Math.hypot(ix,iy);
const wantSprint=(keys.ShiftLeft||keys.ShiftRight||touchRun)&&mag>0.1;
const sprinting=wantSprint&&state.stamina>1;if(sprinting)state.stamina=Math.max(0,state.stamina-26*dt);
else state.stamina=Math.min(100,state.stamina+16*dt);
const speed=sprinting?335:205;if(mag>0.08){
const nx=ix/Math.max(1,mag),ny=iy/Math.max(1,mag);if(Math.abs(nx)>0.15)state.facing=nx>0?1:-1;state.walkPhase+=dt*(sprinting?15:10.5);
state.hop=Math.abs(Math.sin(state.walkPhase))*(sprinting?7:4.5);
const tryX=state.px+nx*speed*dt,tryY=state.py+ny*speed*dt;if(walkable(tryX+Math.sign(nx)*14,state.py)&&!hitsCollider(tryX,state.py))state.px=tryX;
if(walkable(state.px,tryY+Math.sign(ny)*14)&&!hitsCollider(state.px,tryY))state.py=tryY;state.px=Math.max(30,Math.min(WORLD-30,state.px));
state.py=Math.max(30,Math.min(WORLD-30,state.py));
if(Math.random()<dt*(sprinting?9:4))burst(state.px,state.py+16,1,'rgba(255,255,255,0.55)',22,0.5,3,-25);}else state.hop*=0.8;
state.atkCd=Math.max(0,state.atkCd-dt);state.hurtCd=Math.max(0,state.hurtCd-dt);swingT=Math.max(0,swingT-dt);shake=Math.max(0,shake-dt*26);
const bHere=biomeAt(Math.floor(state.px/TILE),Math.floor(state.py/TILE));if(!state.biomesSeen[bHere]){
state.biomesSeen[bHere]=true;if(state.playSeconds>3)toast('🗺 New Biome',BIOME_NAME[bHere]);
if(Object.keys(state.biomesSeen).length>=6)achievement('explorer','Cartographer — visit 6 biomes');checkQuests();}
if(state.hurtCd<=0)state.hp=Math.min(100,state.hp+1.1*dt);for(const b of state.berries)if(b.taken){b.respawn-=dt;if(b.respawn<=0)b.taken=false;}
for(const n of npcs){
n.t+=dt;if(n.id==='mira'&&SEED===CURATED_SEED)continue;
const tx=n.homeX+Math.sin(n.t*0.23+n.homeY)*90;
const ty=n.homeY+Math.cos(n.t*0.19+n.homeX)*70;if(walkable(tx,ty)){n.dir=tx>=n.x?1:-1;n.x+=(tx-n.x)*dt*0.35;n.y+=(ty-n.y)*dt*0.35;}}
for(const a of animals){
a.t-=dt;a.hop+=dt*7;
if(a.t<=0){a.t=1.2+Math.random()*2.6;const ang=Math.random()*6.283,sp=26+Math.random()*55;a.vx=Math.cos(ang)*sp;a.vy=Math.sin(ang)*sp;}
const d=Math.hypot(a.x-state.px,a.y-state.py);
if(d<110&&a.kind!=='butterfly'&&a.kind!=='duck'){a.vx+=(a.x-state.px)/(d+1)*260*dt;a.vy+=(a.y-state.py)/(d+1)*260*dt;}
const nx2=a.x+a.vx*dt,ny2=a.y+a.vy*dt;
const nb=biomeAt(Math.floor(nx2/TILE),Math.floor(ny2/TILE));
const okSpot=a.kind==='butterfly'||(a.kind==='duck'?isWater(nb):!isWater(nb));
if(okSpot&&Math.hypot(nx2-a.homeX,ny2-a.homeY)<520){a.x=nx2;a.y=ny2;}else{a.vx*=-1;a.vy*=-1;}a.vx*=0.985;a.vy*=0.985;
if(Math.abs(a.vx)>4)a.dir=a.vx>0?1:-1;}
const nightBoost=daylight()<0.35?1.35:1;for(const s of slimes){
if(s.dead){s.respawn-=dt;if(s.respawn<=0&&!s.guardian){s.dead=false;s.hp=3;}continue;}s.t+=dt;s.flash=Math.max(0,s.flash-dt);
const d=Math.hypot(state.px-s.x,state.py-s.y);if(d<(s.guardian?520:430)&&d>(s.guardian?52:34)){
const hopPulse=Math.max(0,Math.sin(s.t*5.2));s.vx+=(state.px-s.x)/d*520*hopPulse*nightBoost*dt;s.vy+=(state.py-s.y)/d*520*hopPulse*nightBoost*dt;}
const nx2=s.x+s.vx*dt,ny2=s.y+s.vy*dt;if(walkable(nx2,ny2)){s.x=nx2;s.y=ny2;}s.vx*=0.90;s.vy*=0.90;if(d<46&&state.hurtCd<=0){
const dmg=s.guardian?16:9;state.hp-=dmg;state.hurtCd=0.9;shake=s.guardian?11:7;sfx.hurt();burst(state.px,state.py,16,'#ff8fa0',130,0.6,4,120);
floater(state.px,state.py-48,'-'+dmg+' HP','#ff9aa8');if(state.hp<=0){
state.hp=55;state.px=state.spawnX??WORLD/2;state.py=state.spawnY??WORLD/2;for(let r=0;r<60&&!walkable(state.px,state.py);r++){state.px+=TILE;}
toast('💫 You fainted','You wake in the meadow, crystals safe');saveGame(true);}}}
for(const p of particles){p.life-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=p.grav*dt;}particles=particles.filter(p=>p.life>0);
for(const f of floaters){f.life-=dt;f.y-=34*dt;}floaters=floaters.filter(f=>f.life>0);for(const r of rings){r.life-=dt;r.r+=260*dt;}
rings=rings.filter(r=>r.life>0);for(const w of restorationWaves){w.life-=dt;w.r+=430*dt;}restorationWaves=restorationWaves.filter(w=>w.life>0);
if(daylight()<0.45&&Math.random()<dt*7){
burst(state.px+(Math.random()-0.5)*W,state.py+(Math.random()-0.5)*H,1,'#ffe98a',14,2.6,2.6,-12);}ambientTimer-=dt;
if(ambientTimer<=0){ambientTimer=4+Math.random()*7;if(daylight()>0.6&&weather==='clear')sfx.bird();}
const targetX=state.px-W/2,targetY=state.py-H/2;camX+=(targetX-camX)*Math.min(1,dt*5.5);camY+=(targetY-camY)*Math.min(1,dt*5.5);
camX=Math.max(-140,Math.min(WORLD-W+140,camX));camY=Math.max(-140,Math.min(WORLD-H+140,camY));updateHUD();}
let hudTick=0;
function updateHUD(){
if((hudTick++&3)!==0)return;document.getElementById('hpFill').style.width=Math.max(0,state.hp)+'%';
document.getElementById('stFill').style.width=Math.max(0,state.stamina)+'%';
document.getElementById('crFill').style.width=(state.crystalCount/12*100)+'%';
document.getElementById('collectLine').textContent='💎 '+state.crystalCount+' / 12  ·  🍓 '+state.berryCount+'  ·  ⚔ '+state.slimesKilled;
const hours=Math.floor(state.dayTime*24),mins=Math.floor((state.dayTime*24-hours)*60);
const icon=daylight()>0.55?'☀':(daylight()>0.18?'🌇':'🌙');
const wIcon=weather==='rain'?' 🌧':(weather==='fog'?' 🌫':'');
document.getElementById('clock').textContent=icon+' '+String(hours).padStart(2,'0')+':'+String(mins).padStart(2,'0')+wIcon;
const it=nearestInteractable();
const prompt=document.getElementById('prompt');
if(it){prompt.textContent=(document.body.classList.contains('touch')?it.label.replace('E —','Tap E —'):it.label);prompt.classList.add('show');}
else prompt.classList.remove('show');}
