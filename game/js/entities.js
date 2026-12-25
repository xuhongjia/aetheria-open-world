/* AETHERIA — entities.js Spawning villagers, wildlife, slimes and the Frost Guardian. */
"use strict";
/* ---------- entities ---------- */
let npcs=[],animals=[],slimes=[],particles=[],floaters=[];
function spawnEntities(){
const rnd=mulberry(SEED+99);
const names=[
['Elder Mira','mira','🧙','The last bell of Dawnwatch rang three nights ago, and the vale has slept grey ever since. Recover the crystals in threes, child — each trio wakes a place: tower, village, shrine, sanctuary. Watch the world bloom as you go.'],
['Fisher Tom','tom','🎣','Lakes are full of perch today. Mind the slimes after dark — they bounce first, ask later.'],
['Wanderer Rue','rue','🧭','Desert to the warm side, snow to the cold. The minimap never lies, but it does keep secrets.'],
['Baker June','june','🍞','Berries restore health, dear. Sprint with Shift, but watch your energy bar! The stream bridge to my bakery creaks, but it holds.'],
['Explorer Orin','orin','🧭','Frostspire guardian hoards the cold, traveller. Three crystals woke the tower; bring nine and even this sanctuary will remember dawn. Mind its slam — strike, then step away.']
];npcs=[];for(const[name,id,icon,line]of names){
let x=state.px,y=state.py,tries=0;while(tries++<600){
const tx=20+Math.floor(rnd()*(WORLD_TILES-40)),ty=20+Math.floor(rnd()*(WORLD_TILES-40));
const b=biomeAt(tx,ty);if(b===3||b===4||b===2){x=tx*TILE+22;y=ty*TILE+22;break;}}if(id==='mira'){
for(let i=0;i<800;i++){
const a=-0.85+rnd()*0.5,d=255+rnd()*70;
const x2=state.px+Math.cos(a)*d,y2=state.py+Math.sin(a)*d;if(walkable(x2,y2)){x=x2;y=y2;break;}}}if(id==='mira'&&SEED===CURATED_SEED){
x=state.spawnX+4*TILE;y=state.spawnY-2*TILE;}if(id==='june'){x=127.6*TILE;y=103.4*TILE;}if(id==='tom'){x=104.6*TILE;y=99.6*TILE;}
if(id==='rue'){x=135.2*TILE;y=95.6*TILE;}if(id==='orin'){x=80.8*TILE;y=182.2*TILE;}
npcs.push({name,id,icon,line,x,y,homeX:x,homeY:y,t:rnd()*10,dir:1});}animals=[];
const kinds=[['rabbit',26],['deer',17],['fox',12],['turtle',8],['butterfly',30],['sheep',10],['chicken',14],['duck',10]];
for(const[kind,count]of kinds)for(let i=0;i<count;i++){
let x=0,y=0,tries=0;while(tries++<300){
x=rnd()*WORLD;y=rnd()*WORLD;
const b=biomeAt(Math.floor(x/TILE),Math.floor(y/TILE));if(kind==='duck'?isWater(b):walkable(x,y))break;}
animals.push({kind,x,y,vx:0,vy:0,t:rnd()*10,hop:rnd()*6.28,dir:1,homeX:x,homeY:y});}
const residents=[
['chicken',126.6,104.2],['chicken',127.4,104.9],['chicken',130.8,100.6],['sheep',122.2,106.4],
['sheep',135.6,100.2],['duck',136.4,103.4],['duck',135.8,104.1],['duck',100.2,98.6],['duck',101.6,99.2],
['deer',104.8,103.2],['deer',96.8,101.4],['rabbit',112.6,114.6],['rabbit',108.4,106.2],
['fox',115.4,123.6],['butterfly',114.8,109.4],['butterfly',128.4,104.4],['butterfly',119.6,119.8],
['turtle',103.4,114.8],['sheep',134.6,92.4]
];for(const[kind,tx,ty]of residents)
animals.push({kind,x:tx*TILE,y:ty*TILE,vx:0,vy:0,t:rnd()*10,hop:rnd()*6.28,dir:1,homeX:tx*TILE,homeY:ty*TILE});slimes=[];for(let i=0;i<26;i++){
let x=0,y=0,tries=0;while(tries++<300){
x=rnd()*WORLD;y=rnd()*WORLD;if(walkable(x,y)&&Math.hypot(x-state.px,y-state.py)>700)break;}
slimes.push({x,y,hp:3,t:rnd()*10,vx:0,vy:0,flash:0,dead:false,respawn:0,kind:biomeAt(Math.floor(x/TILE),Math.floor(y/TILE))});}
slimes.push({x:87.6*TILE,y:179.6*TILE,hp:8,maxHp:8,t:0,vx:0,vy:0,flash:0,dead:false,respawn:0,kind:7,guardian:true,homeX:87.6*TILE,homeY:179.6*TILE});
particles=[];floaters=[];rings=[];restorationWaves=[];}
