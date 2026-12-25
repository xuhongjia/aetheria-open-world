/* AETHERIA — main.js Boot, game flow (menu/play/pause/win) and the frame loop. Loaded last. */
"use strict";"use strict";
/* ============================================================ AETHERIA — a complete open-world game in a single HTML file. Procedural biomes · day/night · weather · quests · NPCs · animals · slimes · particles · minimap · saves · synth audio. No external assets, no libraries, works fully offline. ============================================================ */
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
/* Live title screen: show the actual opening world and minimap. */
state=newState();spawnEntities();document.body.classList.add('preview');document.getElementById('hud').classList.remove('hidden');updateQuestUI();
camX=state.px-W*.46;camY=state.py-H*.43;
let last=performance.now();
function frame(now){
requestAnimationFrame(frame);
let dt=Math.min(0.05,(now-last)/1000);last=now;if(mode==='play')update(dt);else if(mode==='menu'){
elapsed+=dt;state.dayTime=.42;weather='clear';camX=state.px-W*.46+Math.sin(elapsed*.24)*7;camY=state.py-H*.43+Math.sin(elapsed*.31)*4;
for(const a of animals)a.hop+=dt*7;}renderScene();}requestAnimationFrame(frame);
