"use strict";
/* AETHERIA — procedural open world; no assets, no libraries, offline. */
const canvas=document.getElementById('game');
let ctx=canvas.getContext('2d',{alpha:false,desynchronized:true});
const mm=document.getElementById('minimap');
const mmx=mm.getContext('2d');
let W=0,H=0,DPR=1;
function resize(){
DPR=Math.min(window.devicePixelRatio||1,2);W=window.innerWidth;H=window.innerHeight;canvas.width=W*DPR;canvas.height=H*DPR;
ctx.setTransform(DPR,0,0,DPR,0,0);}window.addEventListener('resize',resize);resize();
if(window.matchMedia&&matchMedia('(pointer:coarse)').matches)document.body.classList.add('touch');
/* ---------- flow ---------- */
function startGame(fresh){
document.body.classList.remove('preview');initAudio();if(fresh){
weather='clear';weatherTimer=90;}if(fresh==='curated'){SEED=CURATED_SEED;state=newState();}
else if(fresh){SEED=Math.floor(Math.random()*1e9);state=newState();}else if(!state)state=newState();spawnEntities();
clearTerrainCache();mmCacheSeed=-1;camX=state.px-W/2;camY=state.py-H/2;mode='play';document.getElementById('menu').classList.add('hidden');
document.getElementById('pauseMenu').classList.add('hidden');document.getElementById('winMenu').classList.add('hidden');
document.getElementById('hud').classList.remove('hidden');updateQuestUI();checkQuests();clearTimeout(toastTimer);
document.getElementById('toast').classList.remove('show');
const guide=document.getElementById('guide');guide.classList.remove('hide');clearTimeout(window.__guideTimer);
window.__guideTimer=setTimeout(()=>guide.classList.add('hide'),8000);tone(392,0.4,'triangle',0.12);tone(587,0.5,'triangle',0.10,null,0.14);}
function pauseGame(){
if(mode!=='play')return;mode='pause';document.getElementById('pauseStats').innerHTML=
'💎 Crystals <b>'+state.crystalCount+' / 12</b> &nbsp;·&nbsp; ⚔ Slimes <b>'+state.slimesKilled+'</b> &nbsp;·&nbsp; 🍓 Berries <b>'+state.berryCount+'</b><br>'+
'🗺 Biomes <b>'+Object.keys(state.biomesSeen).length+' / 8</b> &nbsp;·&nbsp; ⏱ <b>'+fmtTime(state.playSeconds)+'</b> &nbsp;·&nbsp; 🏅 Achievements <b>'+Object.keys(state.achievements).length+'</b>';
document.getElementById('pauseMenu').classList.remove('hidden');saveGame(true);}
function resumeGame(){mode='play';document.getElementById('pauseMenu').classList.add('hidden');}
document.getElementById('startBtn').addEventListener('click',()=>startGame('curated'));window.addEventListener('keydown',e=>{
if(mode==='menu'&&(e.code==='Enter'||e.code==='Space')){e.preventDefault();startGame('curated');}});
document.getElementById('continueBtn').addEventListener('click',()=>{if(loadGame())startGame(false);});
document.getElementById('resumeBtn').addEventListener('click',resumeGame);
document.getElementById('saveBtn').addEventListener('click',()=>saveGame(false));
document.getElementById('restartBtn').addEventListener('click',()=>startGame(true));
document.getElementById('winRestartBtn').addEventListener('click',()=>startGame(true));
document.getElementById('keepBtn').addEventListener('click',()=>{mode='play';document.getElementById('winMenu').classList.add('hidden');updateQuestUI();});
window.addEventListener('beforeunload',()=>{if(state&&mode!=='menu')saveGame(true);});setInterval(()=>{if(mode==='play')saveGame(true);},20000);
refreshContinue();
/* Title: hero + awakened tower + restoration wave over the sleeping vale. */
state=newState();state.crystalCount=3;state.restoration=1;spawnEntities();
state.px=109.7*TILE;state.py=111.9*TILE;state.facing=1;
document.body.classList.add('preview');document.getElementById('hud').classList.remove('hidden');updateQuestUI();
camX=state.px-W*.46;camY=state.py-H*.52;
/* Screenshot staging (?shot=atlas|village|boss|restore): frozen, composed frames of the real game. */
const shot=new URLSearchParams(location.search).get('shot');
if(shot&&shot!=='cover'){startGame('curated');elapsed=2.2;state.dayTime=0.40;
document.getElementById('guide').classList.add('hide');
if(shot==='village'){state.crystalCount=6;state.restoration=2;state.quest=3;state.slimesKilled=2;state.berryCount=3;
state.talkedTo.mira=true;state.dayTime=0.715;clearTerrainCache();mmCacheSeed=-1;updateQuestUI();updateHUD();
state.px=129.1*TILE;state.py=104.7*TILE;state.facing=-1;
camX=128.7*TILE-W/2;camY=100.9*TILE-H/2;
showDialog('🍞 Baker June','Slimes have taken the mill road, dear — defeat 5 and Dawnvale breathes again!','june');
clearTimeout(dialogTimer);}
else if(shot==='atlas'){state.crystalCount=9;state.restoration=3;state.quest=5;state.slimesKilled=8;state.berryCount=5;
state.talkedTo.mira=true;state.dayTime=0.42;clearTerrainCache();mmCacheSeed=-1;updateQuestUI();updateHUD();
state.px=116.2*TILE;state.py=126.8*TILE;state.facing=1;
waypoint={x:PLACES.frostspire.tx*TILE,y:PLACES.frostspire.ty*TILE};
camX=117*TILE-W/2;camY=121.6*TILE-H/2;toggleWorldAtlas(true);}
else if(shot==='boss'){state.crystalCount=9;state.restoration=3;state.quest=5;state.slimesKilled=8;state.berryCount=5;
state.talkedTo.mira=true;state.hp=64;clearTerrainCache();mmCacheSeed=-1;updateQuestUI();updateHUD();
state.px=84.7*TILE;state.py=181.1*TILE;state.facing=1;swingT=0.11;
const g=slimes.find(s=>s.guardian);
if(g){g.hp=6;g.flash=0;g.t=0.4;g.x=87.4*TILE;g.y=178.7*TILE;
rings.push({x:g.x,y:g.y+24,r:158,life:0.8,maxLife:0.8,color:'255,90,80'});
burst(g.x-40,g.y-60,26,'#ffd76e',240,0.9,4.4,60);burst(g.x-30,g.y-40,18,'#aef4ff',200,0.8,4,120);
floaters.push({x:g.x-16,y:g.y-130,text:'-2',color:'#ffd76e',life:1.3});}
document.body.classList.add('boss');
camX=85.9*TILE-W/2;camY=177.1*TILE-H/2;}
else if(shot==='restore'){state.crystalCount=9;state.restoration=3;clearTerrainCache();mmCacheSeed=-1;
state.px=118*TILE;state.py=124.6*TILE;state.facing=1;
restoreFx={x:state.px+120,y:state.py-90,t:1.6,stage:3,waved:true,answered:true};
restorationWaves=[{x:state.px,y:state.py,r:545,life:1.7,maxLife:2.9}];
camX=118*TILE-W/2;camY=121.8*TILE-H/2;showRestoreBanner(3);clearTimeout(bannerTimer);}
mode='pause';}
let last=performance.now();
function frame(now){
requestAnimationFrame(frame);
let dt=Math.min(0.05,(now-last)/1000);last=now;if(mode==='play')update(dt);else if(mode==='menu'){
elapsed+=dt;state.dayTime=.42;weather='clear';camX=state.px-W*.46+Math.sin(elapsed*.24)*5;camY=state.py-H*.52+Math.sin(elapsed*.31)*3;
for(const a of animals)a.hop+=dt*7;}renderScene();}requestAnimationFrame(frame);
