"use strict";
let mode='menu';
let camX=0,camY=0,shake=0,swingT=0,elapsed=0;
let rings=[];
let restorationWaves=[];
let restoreFx=null,bannerTimer=null;
function showRestoreBanner(stage){
const a=AWAKENINGS[stage];if(!a)return;
document.getElementById('rbRegion').textContent=a.region;
document.getElementById('rbReward').textContent=a.reward;
document.getElementById('rbPips').textContent='◆ '.repeat(stage)+'◇ '.repeat(4-stage);
const el=document.getElementById('restoreBanner');el.classList.add('show');
clearTimeout(bannerTimer);bannerTimer=setTimeout(()=>el.classList.remove('show'),4600);}
function burst(x,y,n,color,speed,life,size,grav){
for(let i=0;i<n;i++){
if(particles.length>700)particles.shift();
const a=Math.random()*6.283,sp=speed*(0.3+Math.random()*0.9);
particles.push({x,y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp-30,life:life*(0.6+Math.random()*0.7),maxLife:life,color,size:size*(0.6+Math.random()),grav:grav||0});
}}
function floater(x,y,text,color){floaters.push({x,y,text,color:color||'#fff',life:1.4});}
function nearestInteractable(){
let best=null,bestD=92;
for(const n of npcs){const d=Math.hypot(n.x-state.px,n.y-state.py);if(d<bestD){bestD=d;best={kind:'npc',obj:n,label:'E — Talk to '+n.name};}}
for(const c of state.crystals)if(!c.taken){const d=Math.hypot(c.x-state.px,c.y-state.py);if(d<bestD){bestD=d;best={kind:'crystal',obj:c,label:'E — Recover Aether Crystal 💎'};}}
for(const b of state.berries)if(!b.taken){const d=Math.hypot(b.x-state.px,b.y-state.py);if(d<bestD){bestD=d;best={kind:'berry',obj:b,label:'E — Eat berries 🍓 (+HP)'};}}
return best;}
function interact(){
const it=nearestInteractable();if(!it)return;if(it.kind==='npc'){
state.talkedTo[it.obj.id]=true;sfx.talk();const line=(it.obj.id==='june'&&state.quest===3)?'Slimes have taken the mill road, dear — defeat 5 and Dawnvale breathes again!':it.obj.line;showDialog(it.obj.icon+' '+it.obj.name,line,it.obj.id);
burst(it.obj.x,it.obj.y-30,10,'#ffd76e',60,0.8,3,-40);}else if(it.kind==='crystal'){
it.obj.taken=true;state.crystalCount++;sfx.pickup();shake=Math.max(shake,4);
floater(it.obj.x,it.obj.y-46,'💎 '+state.crystalCount+' / 12','#aef');
const stage=restorationStage(),newStage=stage>(state.restoration||0)?stage:0;
if(newStage)state.restoration=stage;
/* Spectacle: absorb -> Dawn Sigil -> grey/flowering wave -> region answers -> banner. */
restoreFx={x:it.obj.x,y:it.obj.y-30,t:0,stage:newStage,waved:false,answered:false};
if(newStage){setTimeout(()=>showRestoreBanner(stage),2500);
if(typeof clearTerrainCache==='function')clearTerrainCache();mmCacheSeed=-1;}
else toast('Aether Crystal','💎 '+state.crystalCount+' of 12 recovered');
if(state.crystalCount===1)achievement('first-crystal','First Light — recover a crystal');if(state.crystalCount>=12&&!state.won)winGame();
saveGame(true);}else if(it.kind==='berry'){
it.obj.taken=true;it.obj.respawn=45;state.berryCount++;sfx.berry();state.hp=Math.min(100,state.hp+22);
burst(it.obj.x,it.obj.y,12,'#ff7d9c',80,0.7,3,-60);floater(it.obj.x,it.obj.y-34,'+22 HP','#9f9');}checkQuests();}
function attack(){
if(state.atkCd>0)return;state.atkCd=0.38;swingT=0.22;sfx.swing();
rings.push({x:state.px+state.facing*34,y:state.py-6,r:12,life:0.32,maxLife:0.32,color:'190,235,255'});
burst(state.px+state.facing*52,state.py-14,7,'#cfeeff',150,0.35,2.6,-20);
for(const s of slimes){
if(s.dead)continue;
const d=Math.hypot(s.x-state.px,s.y-state.py);if(d<(s.guardian?150:96)){
s.hp-=2;s.flash=0.18;sfx.hit();shake=Math.max(shake,s.guardian?8:5);floater(s.x,s.y-(s.guardian?150:48),'-2','#ffd76e');
const a=Math.atan2(s.y-state.py,s.x-state.px);s.vx+=Math.cos(a)*320;s.vy+=Math.sin(a)*320;burst(s.x,s.y,14,'#7ee787',130,0.6,4,160);if(s.hp<=0){
s.dead=true;s.respawn=30;state.slimesKilled++;burst(s.x,s.y,36,'#7ee787',190,0.9,5,200);floater(s.x,s.y-40,'Slime defeated!','#b6ffb6');
if(state.slimesKilled===1)achievement('slime1','First Victory — defeat a slime');
if(state.slimesKilled>=10)achievement('slime10','Slime Hunter — defeat 10 slimes');checkQuests();}}}}
function checkQuests(){
let advanced=false;while(state.quest<QUESTS.length&&QUESTS[state.quest].check(state)){
toast('✦ Quest Complete',QUESTS[state.quest].title);document.getElementById('guide').classList.add('hide');sfx.quest();state.quest++;advanced=true;
burst(state.px,state.py-30,36,'#ffd76e',150,1.1,4,-60);}if(advanced)saveGame(true);updateQuestUI();}
function winGame(){
state.won=true;mode='win';document.getElementById('winStats').innerHTML=
'💎 Crystals <b>12 / 12</b> &nbsp;·&nbsp; ⚔ Slimes defeated <b>'+state.slimesKilled+'</b><br>'+
'🍓 Berries eaten <b>'+state.berryCount+'</b> &nbsp;·&nbsp; 🗺 Biomes visited <b>'+Object.keys(state.biomesSeen).length+'</b><br>'+
'⏱ Time <b>'+fmtTime(state.playSeconds)+'</b>';document.getElementById('winMenu').classList.remove('hidden');sfx.quest();saveGame(true);}
