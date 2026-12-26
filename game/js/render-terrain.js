"use strict";
/* Terrain: cached chunks, bilinear biome blend + hillshade, vector detail on top. */
function shade(hex,amt){
const n=parseInt(hex.slice(1),16);
let r=(n>>16)+amt,g=((n>>8)&255)+amt,b=(n&255)+amt;r=Math.max(0,Math.min(255,r));g=Math.max(0,Math.min(255,g));b=Math.max(0,Math.min(255,b));
return 'rgb('+r+','+g+','+b+')';}
const TAU=6.2832;
let glowPoints=[];
let frameCount=0;
function ellipse(x,y,rx,ry,color){
ctx.fillStyle=color;ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,TAU);ctx.fill();}
/* One sun for the whole world: warm light falls from the north-west, so every
   contact shadow stretches long toward the south-east with a soft penumbra. */
function groundShadow(x,y,rx,ry,alpha){
const a=alpha||0.22;
ctx.save();ctx.translate(x,y);ctx.rotate(0.30);
ctx.fillStyle='rgba(16,34,40,'+(a*0.42)+')';
ctx.beginPath();ctx.ellipse(rx*1.05,ry*0.55,rx*1.75,ry*0.92,0,0,TAU);ctx.fill();
ctx.fillStyle='rgba(14,32,30,'+(a*0.72)+')';
ctx.beginPath();ctx.ellipse(rx*0.55,ry*0.30,rx*1.18,ry*0.96,0,0,TAU);ctx.fill();
ctx.fillStyle='rgba(10,26,26,'+Math.min(0.5,a*1.25)+')';
ctx.beginPath();ctx.ellipse(rx*0.16,ry*0.12,rx*0.82,ry*0.88,0,0,TAU);ctx.fill();
ctx.restore();}
function nameplate(x,y,text,icon){
if(document.body.classList.contains('boss'))return;
if(mode!=='menu'&&Math.hypot(x-state.px,y-state.py)>560)return;
ctx.save();ctx.font='800 13.5px system-ui,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
const label=(icon?icon+' ':'')+text;
const tw=ctx.measureText(label).width+26;ctx.fillStyle='rgba(13,24,46,.88)';ctx.beginPath();ctx.roundRect(x-tw/2,y-13,tw,26,10);ctx.fill();
ctx.strokeStyle='rgba(245,206,124,.9)';ctx.lineWidth=1.4;ctx.stroke();ctx.fillStyle='#fff0bd';ctx.fillText(label,x,y+0.5);ctx.restore();}
/* pre-rendered glow sprites (shadowBlur is far too slow for 60fps) */
const glowSprites={};
function glowSprite(rgb){
if(glowSprites[rgb])return glowSprites[rgb];
const c=document.createElement('canvas');c.width=c.height=128;
const g=c.getContext('2d');
const grad=g.createRadialGradient(64,64,2,64,64,64);grad.addColorStop(0,'rgba('+rgb+',.85)');grad.addColorStop(0.35,'rgba('+rgb+',.32)');
grad.addColorStop(1,'rgba('+rgb+',0)');g.fillStyle=grad;g.fillRect(0,0,128,128);glowSprites[rgb]=c;return c;}
function drawGlow(x,y,r,rgb,alpha){
ctx.save();ctx.globalAlpha=alpha;ctx.drawImage(glowSprite(rgb),x-r,y-r,r*2,r*2);ctx.restore();}
/* Road network: spawn junction to every destination. */
let roadPath=null,roadSeed=null;
function getRoads(){
if(roadPath&&roadSeed===SEED)return roadPath;
const J={x:110.5*TILE,y:110.9*TILE};
const p=new Path2D();
const seg=(x1,y1,cx,cy,x2,y2)=>{p.moveTo(x1*TILE,y1*TILE);p.quadraticCurveTo(cx*TILE,cy*TILE,x2*TILE,y2*TILE);};
seg(106.5,111.2,108.4,110.4,110.5,110.9);seg(110.5,110.9,112.6,110.6,114.5,108.6);seg(114.5,108.6,119.5,104.6,124.2,102.2);
seg(124.2,102.2,126.8,101.8,129,102.1);seg(129,102.1,133.4,98.6,136.6,95.4);seg(129,102.1,129.2,105.2,129.4,108.6);
seg(110.5,110.9,113.6,112.4,116.5,112.9);seg(116.5,112.9,118.4,116.4,118,119.6);seg(110.5,110.9,110.2,114.6,111.6,118.4);
seg(111.6,118.4,114.6,120.4,117.2,120.6);seg(106.5,110.2,103.4,105.4,101.4,100.8);seg(114.5,108.6,117.8,106.2,121.4,106.8);
seg(121.4,106.8,124.6,105.4,127.2,103.6);roadPath=p;roadSeed=SEED;return p;}
let roadMask=null,roadMaskSeed=null;
function nearRoads(x,y){
if(x<92*TILE||x>142*TILE||y<88*TILE||y>126*TILE)return false;if(!roadMask||roadMaskSeed!==SEED){
const S=720,c=document.createElement('canvas');c.width=c.height=S;
const g=c.getContext('2d');g.scale(S/WORLD,S/WORLD);g.strokeStyle='#fff';g.lineWidth=76;g.lineCap='round';g.lineJoin='round';g.stroke(getRoads());
roadMask=g.getImageData(0,0,S,S).data;roadMaskSeed=SEED;}
const mx=Math.floor(x/WORLD*720),my=Math.floor(y/WORLD*720);return roadMask[(my*720+mx)*4+3]>40;}
function drawRoads(){
const road=getRoads();ctx.save();ctx.lineJoin='round';ctx.lineCap='round';if(restorationStage()>=2){
ctx.strokeStyle='rgba(255,205,90,'+(0.16+0.07*Math.sin(elapsed*2.4))+')';ctx.lineWidth=52;ctx.stroke(road);}
for(const[width,color]of[[44,'rgba(74,84,38,.28)'],[37,'#a87f4e'],[32,'#d9b273'],[24,'#eccd8f']]){
ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke(road);}ctx.setLineDash([2.5,11,5,16]);ctx.lineWidth=4;
ctx.strokeStyle='rgba(255,242,188,.55)';ctx.stroke(road);ctx.setLineDash([1.5,23]);ctx.lineWidth=7;
ctx.strokeStyle='rgba(146,108,62,.35)';ctx.stroke(road);ctx.setLineDash([]);ctx.restore();}
/* ----- terrain chunks ----- */
var terrainCache=new Map();
function clearTerrainCache(){if(terrainCache)terrainCache.clear();}
const CHUNK_TILES=8,CHUNK_PX=CHUNK_TILES*TILE;
const BIOME_RGB=[
[16,70,124],[43,131,198],[238,217,163],[104,184,80],
[62,143,70],[236,207,138],[141,143,163],[233,242,250]
];
function cornerColor(tx,ty){
const b=biomeAt(tx,ty);if(b<=1){
const d=Math.max(0,Math.min(1,(0.40-elevationAt(tx,ty))/0.24));return[94+(14-94)*d,196+(66-196)*d,232+(122-232)*d];}return BIOME_RGB[b];}
function buildChunk(cx,cy){
const ox=cx*CHUNK_PX,oy=cy*CHUNK_PX;
const c=document.createElement('canvas');c.width=c.height=CHUNK_PX;
const g=c.getContext('2d');
const S=CHUNK_PX/4;
const small=document.createElement('canvas');small.width=small.height=S;
const sg=small.getContext('2d');
const img=sg.createImageData(S,S);for(let j=0;j<S;j++)for(let i=0;i<S;i++){
const wx=ox+(i+0.5)*4,wy=oy+(j+0.5)*4;
const fx=wx/TILE-0.5,fy=wy/TILE-0.5;
const x0=Math.floor(fx),y0=Math.floor(fy),ux=fx-x0,uy=fy-y0;
const c00=cornerColor(x0,y0),c10=cornerColor(x0+1,y0);
const c01=cornerColor(x0,y0+1),c11=cornerColor(x0+1,y0+1);
let r=(c00[0]*(1-ux)+c10[0]*ux)*(1-uy)+(c01[0]*(1-ux)+c11[0]*ux)*uy;
let gg=(c00[1]*(1-ux)+c10[1]*ux)*(1-uy)+(c01[1]*(1-ux)+c11[1]*ux)*uy;
let bb=(c00[2]*(1-ux)+c10[2]*ux)*(1-uy)+(c01[2]*(1-ux)+c11[2]*ux)*uy;
const bHere=biomeAt(Math.round(fx),Math.round(fy));
const n1=noise2(wx*0.006,wy*0.006,SEED+5);
const n2=noise2(wx*0.030,wy*0.030,SEED+9);if(bHere===3){
const t=n1*0.55+n2*0.25;r+=(158-r)*t*0.45;gg+=(208-gg)*t*0.35;bb+=(84-bb)*t*0.4;}else if(bHere===4){
const m=0.78+n2*0.38;r*=m;gg*=m;bb*=m;gg+=n1*14;}else if(bHere===5){
const dune=0.5+0.5*Math.sin((wx+wy*0.35)*0.045+n1*5);
const m=0.90+dune*0.16;r*=m;gg*=m;bb*=m;}else if(bHere===6){
const band=0.5+0.5*Math.sin(wy*0.07+n1*4);
const m=0.86+band*0.20;r*=m;gg*=m;bb*=m;}else if(bHere===2){
const m=0.95+n2*0.09;r*=m;gg*=m;bb*=m;}if(bHere>1){
const eNW=elevationAt(Math.round(fx)-1,Math.round(fy)-1);
const eSE=elevationAt(Math.round(fx)+1,Math.round(fy)+1);
const slope=Math.max(-0.42,Math.min(0.34,(eNW-eSE)*2.35));
const sh=1+slope;r*=sh;gg*=sh;bb*=sh;
/* Slopes facing the sun warm up; slopes turned away fall into blue shade. */
if(slope>0){r+=slope*34;gg+=slope*17;bb-=slope*12;}
else{r+=slope*20;gg+=slope*6;bb-=slope*30;}
if(bHere===7&&sh<0.99){
const t=Math.min(0.55,(0.99-sh)*2.2);r+=(168-r)*t;gg+=(198-gg)*t;bb+=(236-bb)*t;}}else{
const m=0.94+n2*0.12;r*=m;gg*=m;bb*=m;}{
const stage=restorationStage();
const sat=0.88+stage*0.055,grey=(r+gg+bb)/3;r=(grey+(r-grey)*sat)*(1+stage*0.012);gg=grey+(gg-grey)*sat;bb=(grey+(bb-grey)*sat)*(1-stage*0.010);
/* Cinematic split-tone baked into the chunk: teal-blue shadows, warm
   highlights, and a gentle S-curve so darks deepen without going muddy. */
const lum=(r*0.30+gg*0.59+bb*0.11)/255;
const curve=1+(lum-0.5)*0.16;
r=128+(r-128)*curve;gg=128+(gg-128)*curve;bb=128+(bb-128)*curve;
const shadeAmt=Math.max(0,0.55-lum),hiAmt=Math.max(0,lum-0.45);
r-=shadeAmt*16;r+=hiAmt*22;gg-=shadeAmt*4;gg+=hiAmt*9;bb+=shadeAmt*26;bb-=hiAmt*15;}
const k=(j*S+i)*4;img.data[k]=r;img.data[k+1]=gg;img.data[k+2]=bb;img.data[k+3]=255;}sg.putImageData(img,0,0);
g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.drawImage(small,0,0,CHUNK_PX,CHUNK_PX);g.save();g.translate(-ox,-oy);
drawGroundPatches(g,ox,oy);for(let ty=cy*CHUNK_TILES;ty<(cy+1)*CHUNK_TILES;ty++)
for(let tx=cx*CHUNK_TILES;tx<(cx+1)*CHUNK_TILES;tx++){
tileDetail(g,tx,ty);escarpmentDetail(g,tx,ty);}
const realCtx=ctx;ctx=g;drawRoads();for(const b of BRIDGES)
if(b.tx*TILE>ox-160&&b.tx*TILE<ox+CHUNK_PX+160&&
b.ty*TILE>oy-160&&b.ty*TILE<oy+CHUNK_PX+160)drawWoodenBridge(b);ctx=realCtx;g.restore();return c;}
function getChunk(cx,cy){
const key=cx+cy*1000;
let c=terrainCache.get(key);if(c){terrainCache.delete(key);terrainCache.set(key,c);return c;}c=buildChunk(cx,cy);terrainCache.set(key,c);
if(terrainCache.size>80)terrainCache.delete(terrainCache.keys().next().value);return c;}
function drawTerrain(){
const cx0=Math.max(0,Math.floor(camX/CHUNK_PX)),cy0=Math.max(0,Math.floor(camY/CHUNK_PX));
const cx1=Math.min(Math.ceil(WORLD/CHUNK_PX)-1,Math.floor((camX+W)/CHUNK_PX));
const cy1=Math.min(Math.ceil(WORLD/CHUNK_PX)-1,Math.floor((camY+H)/CHUNK_PX));for(let cy=cy0;cy<=cy1;cy++)for(let cx=cx0;cx<=cx1;cx++)
ctx.drawImage(getChunk(cx,cy),cx*CHUNK_PX,cy*CHUNK_PX);}
/* farm soil, plaza cobbles, shrine gravel, wheat — painted into chunks */
function drawGroundPatches(g,ox,oy){
const inView=(x,y,w,h)=>x+w>ox&&x<ox+CHUNK_PX&&y+h>oy&&y<oy+CHUNK_PX;for(const f of FARMS){
const x=f.x*TILE,y=f.y*TILE,w=f.w*TILE,h=f.h*TILE;if(!inView(x,y,w,h))continue;g.fillStyle='#7a5230';g.beginPath();g.roundRect(x,y,w,h,10);g.fill();
g.fillStyle='#8a5f38';g.beginPath();g.roundRect(x+5,y+5,w-10,h-10,8);g.fill();for(let ry=y+12;ry<y+h-6;ry+=15){
g.strokeStyle='rgba(70,44,22,.55)';g.lineWidth=4;g.beginPath();g.moveTo(x+8,ry);g.lineTo(x+w-8,ry);g.stroke();for(let rx=x+14;rx<x+w-8;rx+=19){
const hh=hash2(rx,ry,77);g.strokeStyle=f.crop;g.globalAlpha=0.82;g.lineWidth=2.6;g.lineCap='round';g.beginPath();
g.moveTo(rx,ry-3);g.lineTo(rx-3,ry-10-hh*4);g.moveTo(rx,ry-3);g.lineTo(rx+3,ry-11-hh*3);g.stroke();
if(hh>0.72){g.fillStyle=f.crop;g.beginPath();g.arc(rx,ry-12,3.4,0,TAU);g.fill();}g.globalAlpha=1;}}}{
const x=PLACES.village.tx*TILE,y=102.1*TILE;if(inView(x-170,y-100,340,200)){
g.fillStyle='rgba(216,196,160,.92)';g.beginPath();g.ellipse(x,y,158,88,0,0,TAU);g.fill();
g.strokeStyle='rgba(160,132,92,.65)';g.lineWidth=3;g.beginPath();g.ellipse(x,y,158,88,0,0,TAU);g.stroke();
g.beginPath();g.ellipse(x,y,104,56,0,0,TAU);g.stroke();for(let i=0;i<70;i++){
const a=hash2(i,3,91)*TAU,rr=Math.sqrt(hash2(i,7,93));
const px=x+Math.cos(a)*rr*148,py=y+Math.sin(a)*rr*80;g.fillStyle=i%3?'rgba(188,166,128,.8)':'rgba(232,216,182,.9)';
g.beginPath();g.ellipse(px,py,7+hash2(i,1,95)*6,4.5,a,0,TAU);g.fill();}}}{
const ix=89.5*TILE,iy=183.5*TILE;if(inView(ix-170,iy-110,340,220)){
g.fillStyle='rgba(214,238,250,.94)';g.beginPath();g.ellipse(ix,iy,148,92,0,0,TAU);g.fill();g.fillStyle='rgba(168,216,242,.55)';
g.beginPath();g.ellipse(ix-26,iy-14,96,54,-0.2,0,TAU);g.fill();g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=2;for(let i=0;i<7;i++){
const sx=ix-104+hash2(i,4,171)*208,sy=iy-56+hash2(i,8,173)*112;g.beginPath();g.moveTo(sx,sy);g.lineTo(sx+26,sy+9);g.lineTo(sx+44,sy-4);g.stroke();}
g.fillStyle='rgba(255,255,255,.8)';g.beginPath();g.ellipse(ix-52,iy-34,44,13,-0.3,0,TAU);g.fill();}
const rx=PLACES.frostspire.tx*TILE,ry=179.6*TILE;if(inView(rx-170,ry-120,340,240)){
g.fillStyle='rgba(196,228,248,.55)';g.beginPath();g.ellipse(rx,ry,168,88,0,0,TAU);g.fill();
g.strokeStyle='rgba(90,140,190,.6)';g.lineWidth=2;for(let i=0;i<9;i++){
const a=hash2(i,5,181)*TAU,sx=rx+Math.cos(a)*36,sy=ry+Math.sin(a)*18;
g.beginPath();g.moveTo(sx,sy);g.lineTo(sx+Math.cos(a)*64,sy+Math.sin(a)*30);
g.lineTo(sx+Math.cos(a+0.5)*96,sy+Math.sin(a+0.5)*44);g.stroke();}
g.strokeStyle=restorationStage()>=4?'rgba(140,232,255,.9)':'rgba(80,140,210,.75)';g.lineWidth=3.4;
g.beginPath();g.ellipse(rx,ry,152,76,0,0,TAU);g.stroke();g.lineWidth=1.8;g.beginPath();g.ellipse(rx,ry,128,62,0,0,TAU);g.stroke();
g.font='15px serif';g.textAlign='center';g.fillStyle=restorationStage()>=4?'rgba(174,244,255,.95)':'rgba(110,150,190,.7)';
const runes='✦◆✧▲●✦◆✧▲●✦◆';for(let i=0;i<12;i++){
const a=i*TAU/12;g.fillText(runes[i],rx+Math.cos(a)*140,ry+Math.sin(a)*68+5);}}}{
const x=PLACES.shrine.tx*TILE,y=PLACES.shrine.ty*TILE;if(inView(x-150,y-120,300,240)){
g.fillStyle='rgba(238,230,214,.92)';g.beginPath();g.ellipse(x,y+10,138,96,0,0,TAU);g.fill();g.strokeStyle='rgba(190,176,150,.5)';g.lineWidth=2;
for(let rr=26;rr<130;rr+=24){g.beginPath();g.ellipse(x,y+10,rr,rr*0.68,0,0,TAU);g.stroke();}for(let i=0;i<6;i++){
g.fillStyle='#b9b3a6';g.beginPath();g.ellipse(x+(hash2(i,2,97)-.5)*14,y-78+i*30,17,10,0,0,TAU);g.fill();g.fillStyle='rgba(255,255,255,.35)';
g.beginPath();g.ellipse(x-4,y-81+i*30,9,4.5,0,0,TAU);g.fill();}}}}
function tileDetail(g,tx,ty){
const b=biomeAt(tx,ty),x=tx*TILE,y=ty*TILE;
const v=hash2(tx,ty,SEED+3),v2=hash2(tx*3+1,ty*5+2,SEED+17);
const px=i=>x+hash2(tx*7+i,ty,41+i)*TILE;
const py=i=>y+hash2(tx,ty*7+i,53+i)*TILE;if(b===3||b===4){
if(v>0.58){g.fillStyle='rgba(255,255,190,.06)';g.beginPath();g.ellipse(x+22,y+22,32,18,v*3,0,TAU);g.fill();}
g.strokeStyle=b===4?'rgba(22,70,30,.55)':'rgba(34,96,38,.5)';g.lineWidth=1.7;g.lineCap='round';
const tufts=b===4?3:2;for(let i=0;i<tufts;i++){
const gx=px(i),gy=py(i);g.beginPath();g.moveTo(gx,gy);g.quadraticCurveTo(gx-3,gy-6,gx-5,gy-9);
g.moveTo(gx+3,gy);g.quadraticCurveTo(gx+4,gy-7,gx+7,gy-10);g.moveTo(gx+1.5,gy);g.lineTo(gx+1,gy-8);g.stroke();}if(v2>0.93-restorationStage()*0.045){
const cols=['#ff8fab','#ffd76e','#ffffff','#c39bff'];
const col=cols[Math.floor(v2*40)%4],fx=px(9),fy=py(9);for(let i=0;i<6;i++){
const a=i*1.05+v*3,r=4+hash2(i,tx,61)*9;g.fillStyle=col;g.beginPath();g.arc(fx+Math.cos(a)*r,fy+Math.sin(a)*r*.7,2.7,0,TAU);g.fill();
g.fillStyle='#fff3b0';g.beginPath();g.arc(fx+Math.cos(a)*r,fy+Math.sin(a)*r*.7,1.1,0,TAU);g.fill();}}
if(v<0.10){g.fillStyle='rgba(120,120,110,.5)';g.beginPath();g.ellipse(px(13),py(13),5,3,v*4,0,TAU);g.fill();}}else if(b===2||b===5){
g.fillStyle='rgba(190,150,80,.28)';g.beginPath();g.ellipse(x+22,y+12+v*20,18,4.2,0,0,TAU);g.fill();
g.fillStyle='rgba(160,120,60,.5)';for(let i=0;i<5;i++)g.fillRect(px(i),py(i),2.2,2.2);
if(b===2&&v2>0.9){g.fillStyle='#ff9d6b';g.beginPath();g.arc(px(9),py(9),3.6,0,TAU);g.fill();}}else if(b===7){
g.fillStyle='rgba(255,255,255,.55)';g.beginPath();g.ellipse(x+10+v*24,y+12+v2*22,17,5.5,-0.25,0,TAU);g.fill();g.fillStyle='rgba(176,204,238,.35)';
g.beginPath();g.ellipse(x+16+v2*18,y+26+v*12,14,4.4,-0.25,0,TAU);g.fill();
if(v2>0.6){g.fillStyle='rgba(255,255,255,.95)';g.fillRect(px(6)-0.8,py(6)-3,1.6,6);g.fillRect(px(6)-3,py(6)-0.8,6,1.6);}}else if(b===6){
g.strokeStyle='rgba(70,72,92,.45)';g.lineWidth=1.6;g.beginPath();g.moveTo(px(2),py(2));g.lineTo(px(2)+9,py(2)+7);g.stroke();
g.fillStyle='rgba(255,255,255,.28)';g.beginPath();g.ellipse(px(5),py(5),8,3.4,-0.4,0,TAU);g.fill();}else if(isWater(b)){
g.strokeStyle='rgba(190,240,255,.16)';g.lineWidth=2;g.lineCap='round';for(let i=0;i<2;i++){
const ax=px(i+3),ay=py(i+3);g.beginPath();g.arc(ax,ay,6+hash2(tx+i,ty,67)*7,0.3,2.4);g.stroke();}
const nearLand=!isWater(biomeAt(tx+1,ty))||!isWater(biomeAt(tx-1,ty))||
!isWater(biomeAt(tx,ty+1))||!isWater(biomeAt(tx,ty-1));if(nearLand&&v2>0.78){
const lx=px(10),ly=py(10);g.fillStyle='#3f9e4d';g.beginPath();g.arc(lx,ly,8.5,0.5,TAU-0.4);g.lineTo(lx,ly);g.fill();
g.fillStyle='#57b866';g.beginPath();g.arc(lx-2,ly-2,5.5,0.5,TAU-0.4);g.lineTo(lx-2,ly-2);g.fill();
if(v>0.5){g.fillStyle='#ffb7d5';g.beginPath();g.arc(lx+3,ly-4,3.2,0,TAU);g.fill();
g.fillStyle='#ffe98a';g.beginPath();g.arc(lx+3,ly-4,1.4,0,TAU);g.fill();}}}}
function escarpmentDetail(g,tx,ty){
const b=biomeAt(tx,ty);if(b<6)return;
const drop=elevationAt(tx,ty)-elevationAt(tx,ty+1);if(drop>0.045){
const x=tx*TILE,y=ty*TILE;
const grad=g.createLinearGradient(0,y+TILE-16,0,y+TILE+8);grad.addColorStop(0,'rgba(52,60,88,0)');
grad.addColorStop(0.55,'rgba(52,60,88,'+Math.min(0.42,drop*3.4)+')');grad.addColorStop(1,'rgba(52,60,88,0)');
g.fillStyle=grad;g.fillRect(x,y+TILE-16,TILE,24);g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=2;
g.beginPath();g.moveTo(x,y+TILE-13);g.lineTo(x+TILE,y+TILE-13);g.stroke();}}
/* animated water: sparkle glints + scalloped foam along every shore edge */
function drawWaterFx(){
const tx0=Math.max(0,Math.floor(camX/TILE)),ty0=Math.max(0,Math.floor(camY/TILE));
const tx1=Math.min(WORLD_TILES-1,Math.floor((camX+W)/TILE));
const ty1=Math.min(WORLD_TILES-1,Math.floor((camY+H)/TILE));ctx.save();ctx.lineCap='round';for(let ty=ty0;ty<=ty1;ty++)for(let tx=tx0;tx<=tx1;tx++){
if(!isWater(biomeAt(tx,ty)))continue;
const x=tx*TILE,y=ty*TILE,v=hash2(tx,ty,71);
const sp=Math.sin(elapsed*2.2+tx*1.7+ty*2.3+v*6);if(sp>0.55){
ctx.strokeStyle='rgba(255,255,255,'+(0.18+0.30*sp)+')';ctx.lineWidth=2.2;
const gx=x+7+v*24,gy=y+9+((v*37)%1)*24;ctx.beginPath();ctx.moveTo(gx,gy);ctx.quadraticCurveTo(gx+6,gy-2.4,gx+13,gy);ctx.stroke();}
const swell=Math.sin(elapsed*2.4+tx*1.2+ty*0.9)*2.2;ctx.strokeStyle='rgba(255,255,255,.62)';ctx.lineWidth=2.6;
const edge=(horizontal,fixed,flip)=>{
ctx.beginPath();for(let i=0;i<=4;i++){
const t=i/4,wob=Math.sin(t*9.4+elapsed*3+tx+ty)*1.8;
const along=(horizontal?x:y)+t*TILE;
const off=fixed+flip*(3+swell+wob);
const ex=horizontal?along:off,ey=horizontal?off:along;if(i===0)ctx.moveTo(ex,ey);else ctx.lineTo(ex,ey);}ctx.stroke();
ctx.strokeStyle='rgba(190,240,255,.30)';ctx.lineWidth=5;ctx.stroke();ctx.strokeStyle='rgba(255,255,255,.62)';ctx.lineWidth=2.6;};
if(!isWater(biomeAt(tx,ty-1)))edge(true,y,1);if(!isWater(biomeAt(tx,ty+1)))edge(true,y+TILE,-1);if(!isWater(biomeAt(tx-1,ty)))edge(false,x,1);
if(!isWater(biomeAt(tx+1,ty)))edge(false,x+TILE,-1);}ctx.restore();}
