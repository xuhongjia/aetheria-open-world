"use strict";
const SAVE_KEY='aetheria-save-v1';
let state=null;
function newState(){
let sx=WORLD/2,sy=WORLD/2,bestScore=-1e9;for(let ty=62;ty<=158;ty+=2)for(let tx=62;tx<=158;tx+=2){
if(biomeAt(tx,ty)!==3)continue;
let score=-Math.hypot(tx-110,ty-110)*1.6;for(let dy=-8;dy<=8;dy+=2)for(let dx=-13;dx<=13;dx+=2){
const b=biomeAt(tx+dx,ty+dy);score+=b===3?3:b===4?2.6:b===1?2.2:b===2?1.2:b===0?0.4:b===5?-1.5:-4;}
if(score>bestScore){bestScore=score;sx=tx*TILE+22;sy=ty*TILE+22;}}if(SEED===CURATED_SEED){
sx=110.5*TILE;sy=110.5*TILE;}
const rnd=mulberry(SEED);
const crystals=[];if(SEED===CURATED_SEED){
crystals.push({
x:sx+6*TILE,
y:sy+2*TILE,
taken:false,
bob:0
});}
const reachable=reachableLand(sx,sy);
let guard=0;while(crystals.length<12&&guard++<12000){
const tx=8+Math.floor(rnd()*(WORLD_TILES-16)),ty=8+Math.floor(rnd()*(WORLD_TILES-16));
const b=biomeAt(tx,ty);if(isWater(b)||reachable[ty*WORLD_TILES+tx]!==1||nearStructure(tx*TILE+22,ty*TILE+22,30))continue;
const spacing=guard<4000?900:guard<8000?450:100;if(crystals.some(c=>
Math.hypot(c.x-(tx*TILE+22),c.y-(ty*TILE+22))<spacing
))continue;crystals.push({x:tx*TILE+22,y:ty*TILE+22,taken:false,bob:rnd()*6.28});}if(crystals.length<12){
for(let id=0;id<reachable.length&&crystals.length<12;id++){
if(reachable[id]!==1)continue;
const x=(id%WORLD_TILES+.5)*TILE;
const y=(Math.floor(id/WORLD_TILES)+.5)*TILE;if(crystals.some(c=>c.x===x&&c.y===y))continue;crystals.push({x,y,taken:false,bob:rnd()*6.28});}}
const berries=[{x:sx-190,y:sy+130,taken:false,respawn:0},{x:sx+230,y:sy+180,taken:false,respawn:0}];guard=0;while(berries.length<60&&guard++<3000){
const tx=4+Math.floor(rnd()*(WORLD_TILES-8)),ty=4+Math.floor(rnd()*(WORLD_TILES-8));
const b=biomeAt(tx,ty);if(b!==3&&b!==4)continue;berries.push({x:tx*TILE+10+rnd()*24,y:ty*TILE+10+rnd()*24,taken:false,respawn:0});}return{
seed:SEED,spawnX:sx,spawnY:sy,
px:sx,py:sy,hp:100,stamina:100,facing:1,
walkPhase:0,hop:0,atkCd:0,hurtCd:0,
crystals,berries,crystalCount:0,berryCount:0,slimesKilled:0,
quest:0,biomesSeen:{},talkedTo:{},dayTime:0.34,playSeconds:0,won:false,achievements:{},restoration:0
};}
/* Every 3 crystals wake a region AND grant a permanent ability. */
const RESTORATION_NAMES=['the Sleeping Vale','Dawnwatch Tower','Dawnvale Village','Sakura Shrine','Frostspire Sanctuary'];
const AWAKENINGS=[null,
{region:'DAWNWATCH AWAKENS',reward:'⚡ Dawn Dash unlocked — Shift surges, half stamina',at:[106.5,108.6],color:'#ffd76e'},
{region:'DAWNVALE AWAKENS',reward:'🪽 Wind Boots unlocked — you run with the mill wind',at:[129,100.6],color:'#ffe9a8'},
{region:'SAKURA AWAKENS',reward:'👁 Spirit Sight unlocked — hidden crystals & berries revealed',at:[118,119.4],color:'#ffb7d5'},
{region:'FROSTSPIRE AWAKENS',reward:'◆ Frost Ward unlocked — the complete Dawn Sigil halves harm',at:[83.5,176.4],color:'#aef4ff'}];
function restorationStage(){return Math.min(4,Math.floor((state?state.crystalCount:0)/3));}
const QUESTS=[
{title:'Meet the Elder',text:'Talk to Elder Mira — gold ! marker',check:s=>s.talkedTo.mira},
{title:'Wake Dawnwatch',text:'Recover 3 crystals — wake the tower, earn Dawn Dash ⚡',sub:s=>s.crystalCount+' / 3',check:s=>s.crystalCount>=3},
{title:'Explorer',text:'Visit 4 different biomes',sub:s=>Object.keys(s.biomesSeen).length+' / 4 biomes',check:s=>Object.keys(s.biomesSeen).length>=4},
{title:'Slime Trouble',text:'Defeat 5 slimes with Space ⚔',sub:s=>s.slimesKilled+' / 5',check:s=>s.slimesKilled>=5},
{title:'Wake the Shrine',text:'Recover 9 crystals — Sakura blooms, Spirit Sight 👁',sub:s=>s.crystalCount+' / 9',check:s=>s.crystalCount>=9},
{title:'Light Restored',text:'Recover all 12 — Frostspire wakes, Dawn Sigil complete ◆',sub:s=>s.crystalCount+' / 12',check:s=>s.crystalCount>=12}];
function saveGame(silent){
try{localStorage.setItem(SAVE_KEY,JSON.stringify(state));if(!silent)toast('Saved','💾 Progress saved');}catch(e){}refreshContinue();}
function loadGame(){
try{const raw=localStorage.getItem(SAVE_KEY);if(!raw)return false;const s=JSON.parse(raw);SEED=s.seed||SEED;state=Object.assign(newState(),s);return true;}
catch(e){return false;}}
function refreshContinue(){
let has=false;try{has=!!localStorage.getItem(SAVE_KEY);}catch(e){}document.getElementById('continueBtn').classList.toggle('hidden',!has);}
