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
document.body.classList.add('preview');document.getElementById('hud').classList.remove('hidden');updateQuestUI();
camX=state.px-W*.46;camY=state.py-H*.43;
/* Screenshot staging (?shot=village|boss|restore): frozen, composed frames of the real game. */
const shot=new URLSearchParams(location.search).get('shot');
if(shot&&shot!=='cover'){startGame('curated');elapsed=2.2;state.dayTime=0.40;
document.getElementById('guide').classList.add('hide');
if(shot==='village'){state.px=128.2*TILE;state.py=105.2*TILE;state.facing=1;
camX=129*TILE-W/2;camY=101.8*TILE-H/2;
showDialog('🍞 Baker June','The mill turns again, the lanterns are lit — Dawnvale is awake, dear!','june');
clearTimeout(dialogTimer);}
else if(shot==='boss'){state.crystalCount=9;state.restoration=3;clearTerrainCache();mmCacheSeed=-1;
state.px=84.4*TILE;state.py=182.4*TILE;state.facing=1;
const g=slimes.find(s=>s.guardian);if(g)g.hp=9;
camX=86.2*TILE-W/2;camY=179.4*TILE-H/2;}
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
elapsed+=dt;state.dayTime=.42;weather='clear';camX=state.px-W*.46+Math.sin(elapsed*.24)*7;camY=state.py-H*.43+Math.sin(elapsed*.31)*4;
for(const a of animals)a.hop+=dt*7;}renderScene();}requestAnimationFrame(frame);
