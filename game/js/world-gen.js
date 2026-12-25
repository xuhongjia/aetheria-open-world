/* AETHERIA — world-gen.js World generation: seeded noise, composed places, biomes, rivers, reachability. */
"use strict";
/* ---------- deterministic RNG + value noise ---------- */
function hash2(x,y,seed){
let h=Math.sin(x*127.1+y*311.7+seed*74.7)*43758.5453;return h-Math.floor(h);}
function smooth(t){return t*t*(3-2*t);}
function noise2(x,y,seed){
const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi;
const a=hash2(xi,yi,seed),b=hash2(xi+1,yi,seed);
const c=hash2(xi,yi+1,seed),d=hash2(xi+1,yi+1,seed);
const u=smooth(xf),v=smooth(yf);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v;}
function fbm(x,y,seed,oct){
let sum=0,amp=0.5,f=1,norm=0;for(let i=0;i<oct;i++){sum+=amp*noise2(x*f,y*f,seed+i*13);norm+=amp;amp*=0.5;f*=2.03;}return sum/norm;}
const CURATED_SEED=20261226;
let SEED=CURATED_SEED;
function mulberry(seed){return function(){seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed ^ seed>>>15,1|seed);t=t+Math.imul(t ^ t>>>7,61|t)^ t;return((t ^ t>>>14)>>>0)/4294967296;};}
/* ---------- world model ---------- */
const TILE=44;
const WORLD_TILES=220;
const WORLD=WORLD_TILES*TILE;
function elevation(tx,ty){
const nx=tx/WORLD_TILES-0.5,ny=ty/WORLD_TILES-0.5;
const island=Math.max(0,1-Math.sqrt(nx*nx+ny*ny)*1.85);return fbm(tx*0.016,ty*0.016,SEED,5)*0.90+island*0.34-0.14;}
function moisture(tx,ty){return fbm(tx*0.013+40,ty*0.013+40,SEED+7,4);}
function temperature(tx,ty){return 1-ty/WORLD_TILES+(fbm(tx*0.02,ty*0.02,SEED+21,3)-0.5)*0.45;}
/* Hand-composed places inside the procedural island. Coordinates are tiles. Terrain clearings below guarantee these always sit on sensible ground, whatever seed a fresh world rolls. */
const PLACES={
spawn:{tx:110.5,ty:110.5},
tower:{tx:106.5,ty:110.5,name:'Dawnwatch Tower'},
village:{tx:129,ty:101.5,name:'Dawnvale Village'},
windmill:{tx:137,ty:94,name:'Sunwind Mill'},
shrine:{tx:118,ty:121,name:'Sakura Shrine'},
falls:{tx:100.5,ty:97,name:'Mistfall'},
frostspire:{tx:83.5,ty:178.5,name:'Frostspire Sanctuary'}};
const HOUSES=[
{tx:124.3,ty:97.6,w:118,roof:'#d84f3d',wall:'#f3e2c2',sign:'🏠'},
{tx:129.2,ty:96.4,w:104,roof:'#3d6fd8',wall:'#f7ecd4',sign:''},
{tx:133.8,ty:97.8,w:112,roof:'#2e9e8f',wall:'#efe0c8',sign:''},
{tx:123.8,ty:105.8,w:108,roof:'#e8873a',wall:'#f7ecd4',sign:'🌾'},
{tx:134.2,ty:105.2,w:116,roof:'#7a5fc0',wall:'#f3e2c2',sign:''},
{tx:129.4,ty:107.6,w:122,roof:'#e56b8c',wall:'#fdf3e0',sign:'🍞 Bakery'}];
const FARMS=[
{x:120.4,y:108.2,w:3.6,h:3.4,crop:'#7ec850'},
{x:133.2,y:108.8,w:3.8,h:3.2,crop:'#e8b93a'},
{x:133.4,y:90.6,w:3.4,h:2.6,crop:'#f0c84e'}];
const LAMPS=[[126.2,99.6],[131.8,99.8],[126.4,104.6],[131.6,104.8],[118,119.2],[115.8,122.8],[120.2,122.8],[106.5,108.2],[137,96.6],[100.5,100.6]];
const COLLIDERS=[];for(const h of HOUSES)COLLIDERS.push({x:h.tx*TILE,y:h.ty*TILE-26,r:h.w*0.40});
COLLIDERS.push({x:PLACES.tower.tx*TILE,y:PLACES.tower.ty*TILE-20,r:40});
COLLIDERS.push({x:PLACES.windmill.tx*TILE,y:PLACES.windmill.ty*TILE-16,r:36});COLLIDERS.push({x:PLACES.village.tx*TILE,y:102.2*TILE,r:30});
COLLIDERS.push({x:PLACES.frostspire.tx*TILE,y:177.4*TILE,r:52});
/* Rivers: Mistfall stream runs south past the shrine; a village stream feeds it from the duck pond. Bridges are the intended crossings. */
const RIVER_PATHS=[
[[101,100],[102.6,105],[105.4,110.6],[109.6,115.2],[113.8,119.4],[117.4,123.6],[119,128]],
[[136.2,105.2],[133,108.2],[129.4,109.6],[125,110.6],[120.6,112.4],[116.4,115.6],[113.8,119.4]]
];
const BRIDGES=[
{tx:113.2,ty:118.2,len:150,ang:-0.72},
{tx:129.35,ty:109.3,len:132,ang:1.52},
{tx:88.6,ty:182.6,len:140,ang:0.5}];
function onBridge(px,py){
for(const b of BRIDGES){
const dx=px-b.tx*TILE,dy=py-b.ty*TILE;
const ca=Math.cos(-b.ang),sa=Math.sin(-b.ang);if(Math.abs(dx*ca-dy*sa)<b.len/2&&Math.abs(dx*sa+dy*ca)<30)return true;}return false;}
function riverDistance(tx,ty){
let best=1e9;for(const path of RIVER_PATHS)for(let i=0;i<path.length-1;i++){
const[ax,ay]=path[i],[bx,by]=path[i+1];
const abx=bx-ax,aby=by-ay;
const t=Math.max(0,Math.min(1,((tx-ax)*abx+(ty-ay)*aby)/(abx*abx+aby*aby)));best=Math.min(best,Math.hypot(tx-(ax+abx*t),ty-(ay+aby*t)));}return best;
}
function hitsCollider(x,y){
for(const c of COLLIDERS){const dx=x-c.x,dy=y-c.y;if(dx*dx+dy*dy<c.r*c.r)return true;}return false;}
function nearStructure(x,y,pad){
for(const c of COLLIDERS)if(Math.hypot(x-c.x,y-c.y)<c.r+(pad||26))return true;
if(Math.hypot(x-PLACES.shrine.tx*TILE,y-PLACES.shrine.ty*TILE)<120)return true;if(Math.hypot(x-PLACES.falls.tx*TILE,y-95*TILE)<150)return true;
return false;}
function rawBiomeAt(tx,ty){
if(tx<0||ty<0||tx>=WORLD_TILES||ty>=WORLD_TILES)return 0;if(SEED===CURATED_SEED){
const dx=tx-110,dy=ty-110;
const edge=noise2(tx*.19,ty*.19,317)*1.6;if(Math.hypot(dx/15,dy/10)<.94+edge*.09){
const lake=Math.hypot((dx+8.5)/4.5,(dy-3)/3.3)
+Math.sin(dy*1.3)*.055+Math.cos(dx*1.5)*.045;if(lake<.64)return 0;if(lake<1.00)return 1;if(lake<1.22)return 2;
if(dy<-4.5+edge||dx<-9+edge||dx>9-edge||dy>6.5-edge)return 4;return 3;}}{
const dx=tx-PLACES.village.tx,dy=ty-PLACES.village.ty;
const pond=Math.hypot((tx-136.5)/2.3,(ty-103.5)/1.7);if(pond<0.72)return 1;if(pond<1.05)return 2;
const d=Math.hypot(dx/12.5,dy/9)+noise2(tx*.22,ty*.22,411)*.10;if(d<0.86)return 3;if(d<1.02)return noise2(tx*.3,ty*.3,413)>.45?4:3;}{
const d=Math.hypot(tx-PLACES.windmill.tx,ty-PLACES.windmill.ty)+noise2(tx*.25,ty*.25,421)*1.4;if(d<4.6)return 3;
if(d<6.0)return noise2(tx*.3,ty*.3,423)>.5?4:3;}{
const d=Math.hypot((tx-PLACES.shrine.tx)/6.4,(ty-PLACES.shrine.ty)/5.2)+noise2(tx*.24,ty*.24,431)*.10;if(d<0.88)return 3;if(d<1.05)return 4;}{
const cliff=Math.hypot((tx-100.5)/5.2,(ty-94.6)/3.0);if(cliff<1.0)return 6;
const pond=Math.hypot((tx-100.5)/4.6,(ty-98.6)/2.7);if(pond<0.70)return 1;if(pond<1.02)return 2;if(Math.abs(tx-101.5)<0.8&&ty>100&&ty<107)return 1;
const d=Math.hypot((tx-100.5)/8.5,(ty-97)/7)+noise2(tx*.22,ty*.22,441)*.10;if(d<0.9)return noise2(tx*.28,ty*.28,443)>.55?4:3;}{
const d=Math.hypot((tx-84.5)/9.5,(ty-179)/7.5)+noise2(tx*.2,ty*.2,451)*.08;if(d<1.0){
const ice=Math.hypot((tx-89.5)/3.4,(ty-183.5)/2.2);if(ice<0.8)return 1;if(tx>90.5&&ty<179)return 6;return 7;}}if(tx>94&&tx<142&&ty>96&&ty<132){
const rd=riverDistance(tx+0.5,ty+0.5)+noise2(tx*.3,ty*.3,461)*0.35;if(rd<0.85)return 1;if(rd<1.35)return 2;}
const e=elevation(tx,ty),m=moisture(tx,ty),t=temperature(tx,ty);if(e<0.30)return 0;if(e<0.365)return 1;if(e<0.395)return 2;
if(e>0.78)return t<0.40?7:6;if(e>0.66)return 6;if(t<0.25)return 7;if(m<0.38&&t>0.50)return 5;if(m>0.52)return 4;return 3;}
/* Whole-world grids, built once per seed: biomeAt/elevationAt become O(1), which is what lets terrain render from cached chunks at 60fps. */
let biomeGrid=null,elevGrid=null,gridSeed=null;
function buildGrids(){
biomeGrid=new Uint8Array(WORLD_TILES*WORLD_TILES);elevGrid=new Float32Array(WORLD_TILES*WORLD_TILES);
for(let ty=0;ty<WORLD_TILES;ty++)for(let tx=0;tx<WORLD_TILES;tx++){
const i=ty*WORLD_TILES+tx;biomeGrid[i]=rawBiomeAt(tx,ty);elevGrid[i]=elevation(tx,ty);}gridSeed=SEED;
if(typeof clearTerrainCache==='function')clearTerrainCache();}
function biomeAt(tx,ty){
if(tx<0||ty<0||tx>=WORLD_TILES||ty>=WORLD_TILES)return 0;if(gridSeed!==SEED)buildGrids();return biomeGrid[ty*WORLD_TILES+tx];}
function elevationAt(tx,ty){
tx=Math.max(0,Math.min(WORLD_TILES-1,tx));ty=Math.max(0,Math.min(WORLD_TILES-1,ty));if(gridSeed!==SEED)buildGrids();
return elevGrid[ty*WORLD_TILES+tx];}
const BIOME_NAME=['Deep Ocean','Lake','Shore','Meadow','Forest','Desert','Highlands','Snowfield'];
const BIOME_COLORS=[
['#14508c','#175d9e'],['#2b83c6','#3593d4'],['#eed9a3','#ecd49c'],['#69b84f','#64b34b'],
['#3f8f46','#3c8943'],['#eccf8a','#e9ca84'],['#8d8fa3','#878aa0'],['#eef4fb','#dde9f5']
];
function isWater(b){return b===0||b===1;}
function walkable(px,py){
if(onBridge(px,py))return true;
const b=biomeAt(Math.floor(px/TILE),Math.floor(py/TILE));return!isWater(b);}
function reachableLand(px,py){
const N=WORLD_TILES;
const marked=new Uint8Array(N*N);
const queue=new Int32Array(N*N);
const sx=Math.floor(px/TILE);
const sy=Math.floor(py/TILE);
let head=0,tail=0;
const start=sy*N+sx;marked[start]=1;queue[tail++]=start;
function visit(x,y){
if(x<0||y<0||x>=N||y>=N)return;
const id=y*N+x;if(marked[id])return;if(isWater(biomeAt(x,y))){
marked[id]=2;return;}marked[id]=1;queue[tail++]=id;}while(head<tail){
const id=queue[head++];
const x=id%N;
const y=Math.floor(id/N);visit(x-1,y);visit(x+1,y);visit(x,y-1);visit(x,y+1);}return marked;}
