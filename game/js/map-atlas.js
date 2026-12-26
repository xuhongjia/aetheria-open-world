"use strict";
let mmCache=null,mmCacheSeed=-1;
const LANDMARK_ICONS=[
[PLACES.tower,'♜'],[PLACES.village,'⌂'],[PLACES.windmill,'✿'],
[PLACES.shrine,'⛩'],[PLACES.falls,'≋'],[PLACES.frostspire,'❄']
];
let waypoint=null;
function paintMapBase(g,S,atlas){
const img=g.createImageData(S,S);
const rgb=BIOME_RGB;for(let y=0;y<S;y++)for(let x=0;x<S;x++){
const b=biomeAt(Math.floor(x/S*WORLD_TILES),Math.floor(y/S*WORLD_TILES));
const i=(y*S+x)*4,c=rgb[b];img.data[i]=c[0];img.data[i+1]=c[1];img.data[i+2]=c[2];img.data[i+3]=255;}
const tmp=document.createElement('canvas');tmp.width=tmp.height=S;tmp.getContext('2d').putImageData(img,0,0);g.imageSmoothingEnabled=true;
g.drawImage(tmp,0,0);
const stage=restorationStage();
const mask=document.createElement('canvas');mask.width=mask.height=S;
const mg=mask.getContext('2d');mg.fillStyle='rgba(88,96,118,.34)';mg.fillRect(0,0,S,S);mg.globalCompositeOperation='destination-out';
const restoredAt=[PLACES.tower,PLACES.village,PLACES.shrine,PLACES.frostspire];for(let i=0;i<stage;i++){
const p=restoredAt[i];
const grad=mg.createRadialGradient(p.tx/WORLD_TILES*S,p.ty/WORLD_TILES*S,2,
p.tx/WORLD_TILES*S,p.ty/WORLD_TILES*S,S*0.21);grad.addColorStop(0,'rgba(0,0,0,1)');grad.addColorStop(1,'rgba(0,0,0,0)');mg.fillStyle=grad;
mg.beginPath();mg.arc(p.tx/WORLD_TILES*S,p.ty/WORLD_TILES*S,S*0.21,0,TAU);mg.fill();}g.drawImage(mask,0,0);
g.save();g.scale(S/WORLD,S/WORLD);g.lineCap='round';g.lineJoin='round';g.strokeStyle='rgba(120,205,245,.95)';g.lineWidth=62;
for(const path of RIVER_PATHS){
g.beginPath();path.forEach(([tx,ty],i)=>i?g.lineTo(tx*TILE,ty*TILE):g.moveTo(tx*TILE,ty*TILE));g.stroke();}
g.strokeStyle='rgba(90,64,32,.85)';g.lineWidth=96;g.stroke(getRoads());g.strokeStyle='#ffd76e';g.lineWidth=58;g.stroke(getRoads());g.restore();
if(atlas){const u=S/WORLD_TILES;g.save();
for(let ty=2;ty<WORLD_TILES-2;ty+=2)for(let tx=2;tx<WORLD_TILES-2;tx+=2){
const b=biomeAt(tx,ty),x=tx*u,y=ty*u,h=hash2(tx,ty,501);
if(isWater(b)&&(!isWater(biomeAt(tx+2,ty))||!isWater(biomeAt(tx,ty+2)))){
g.fillStyle='rgba(62,44,24,.75)';g.beginPath();g.arc(x,y,Math.max(1.4,u*0.85),0,TAU);g.fill();}
else if((b===6||b===7)&&h>0.42){const s=u*(2.6+h*2);
g.fillStyle=b===7?'rgba(240,248,255,.92)':'rgba(96,92,120,.88)';
g.strokeStyle='rgba(62,44,24,.65)';g.lineWidth=1.1;g.beginPath();
g.moveTo(x-s/2,y+s/2);g.lineTo(x,y-s/2);g.lineTo(x+s/2,y+s/2);g.closePath();g.fill();g.stroke();}
else if(b===4&&h>0.55){g.fillStyle='rgba(28,92,44,.85)';
g.beginPath();g.arc(x,y-u*0.8,u*1.5,0,TAU);g.fill();
g.fillStyle='rgba(90,60,32,.9)';g.fillRect(x-0.8,y,1.6,u*1.5);}
else if(b===5&&h>0.8){g.strokeStyle='rgba(150,105,55,.7)';g.lineWidth=1.3;
g.beginPath();g.arc(x,y,u*1.7,3.4,5.9);g.stroke();}}
g.fillStyle='rgba(246,226,180,.20)';g.fillRect(0,0,S,S);g.restore();}}
function drawMinimap(){
if(frameCount%4!==0&&mmCache)return;
const S=mm.width;
const key=SEED+'-'+restorationStage();if(!mmCache||mmCacheSeed!==key){
mmCache=document.createElement('canvas');mmCache.width=mmCache.height=S;paintMapBase(mmCache.getContext('2d'),S);mmCacheSeed=key;}
mmx.drawImage(mmCache,0,0);mmx.strokeStyle='rgba(255,242,177,.9)';mmx.lineWidth=1.6;
mmx.strokeRect(camX/WORLD*S,camY/WORLD*S,W/WORLD*S,H/WORLD*S);
mmx.font='11px serif';mmx.textAlign='center';mmx.textBaseline='middle';for(const[p,icon]of LANDMARK_ICONS){
const x=p.tx/WORLD_TILES*S,y=p.ty/WORLD_TILES*S;mmx.fillStyle='rgba(8,18,40,.85)';mmx.beginPath();mmx.arc(x,y,7,0,TAU);mmx.fill();
mmx.strokeStyle='rgba(255,215,110,.9)';mmx.lineWidth=1.2;mmx.stroke();mmx.fillStyle='#ffe9a8';mmx.fillText(icon,x,y+0.5);}
if(restorationStage()>=3){mmx.fillStyle='#ff7d9c';
for(const b of state.berries)if(!b.taken){mmx.beginPath();mmx.arc(b.x/WORLD*S,b.y/WORLD*S,2.2,0,TAU);mmx.fill();}}
mmx.fillStyle=restorationStage()>=3?'#ffd76e':'#aef4ff';
for(const c of state.crystals)if(!c.taken){
const x=c.x/WORLD*S,y=c.y/WORLD*S,cs=restorationStage()>=3?4.2:2.8;
mmx.save();mmx.translate(x,y);mmx.rotate(0.785);mmx.fillRect(-cs,-cs,cs*2,cs*2);mmx.restore();}
if(waypoint){mmx.strokeStyle='rgba(216,79,61,.95)';mmx.lineWidth=2.4;mmx.setLineDash([4,4]);mmx.beginPath();mmx.moveTo(state.px/WORLD*S,state.py/WORLD*S);mmx.lineTo(waypoint.x/WORLD*S,waypoint.y/WORLD*S);mmx.stroke();mmx.setLineDash([]);mmx.fillStyle='#ff6b5e';mmx.font='16px serif';mmx.fillText('⚑',waypoint.x/WORLD*S,waypoint.y/WORLD*S);}if(state.quest===0){
const mira=npcs.find(n=>n.id==='mira');if(mira){mmx.fillStyle='#ffd76e';mmx.font='14px serif';mmx.fillText('✦',mira.x/WORLD*S,mira.y/WORLD*S+1);}}
const pxm=state.px/WORLD*S,pym=state.py/WORLD*S;mmx.save();mmx.translate(pxm,pym);
mmx.strokeStyle='rgba(255,255,255,'+(0.55+0.4*Math.sin(elapsed*4))+')';mmx.lineWidth=1.8;mmx.beginPath();mmx.arc(0,0,8,0,TAU);mmx.stroke();
mmx.rotate(state.facing>0?Math.PI/2:-Math.PI/2);mmx.fillStyle='#fff';
mmx.beginPath();mmx.moveTo(0,-7);mmx.lineTo(4.6,5);mmx.lineTo(0,2.4);mmx.lineTo(-4.6,5);mmx.closePath();mmx.fill();
mmx.strokeStyle='#b8862e';mmx.lineWidth=1.4;mmx.stroke();mmx.restore();
mmx.fillStyle='rgba(255,255,255,.92)';mmx.font='800 10.5px system-ui';mmx.textAlign='left';mmx.fillText('N ↑',5,12);}
function drawQuestArrow(){
let target=waypoint;if(!target&&state.quest===0){const m=npcs.find(n=>n.id==='mira');if(m)target=m;}else if(!target){
let bd=1e12;for(const c of state.crystals)if(!c.taken){const d=Math.hypot(c.x-state.px,c.y-state.py);if(d<bd){bd=d;target=c;}}}if(!target)return;
const sx=target.x-camX,sy=target.y-camY;if(sx>46&&sx<W-46&&sy>46&&sy<H-46)return;
const cx=W/2,cy=H/2;
const ang=Math.atan2(sy-cy,sx-cx);
const ax=cx+Math.cos(ang)*Math.min(W,H)*0.37;
const ay=cy+Math.sin(ang)*Math.min(W,H)*0.37;
const dist=Math.round(Math.hypot(target.x-state.px,target.y-state.py)/TILE*4);drawGlow(ax,ay,34,'255,205,80',0.7);
ctx.save();ctx.translate(ax,ay);ctx.rotate(ang);ctx.fillStyle='rgba(255,215,110,0.97)';ctx.strokeStyle='rgba(120,80,20,.8)';ctx.lineWidth=1.8;
ctx.beginPath();ctx.moveTo(18,0);ctx.lineTo(-10,-11);ctx.lineTo(-4.4,0);ctx.lineTo(-10,11);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();
ctx.font='800 13px system-ui';ctx.textAlign='center';
const label=dist+' m';
const tw=ctx.measureText(label).width+16;ctx.fillStyle='rgba(8,14,34,0.74)';ctx.beginPath();ctx.roundRect(ax-tw/2,ay+15,tw,19,9);ctx.fill();
ctx.fillStyle='#ffe9a8';ctx.fillText(label,ax,ay+29);}
/* Full world atlas (M): illustrated map beside the live world. */
let atlasOpen=false;
function drawWorldAtlas(){
const cv=document.getElementById('atlasCanvas');if(!cv)return;
const g=cv.getContext('2d'),S=cv.width,mapH=cv.height-118;g.clearRect(0,0,S,cv.height);
const grad=g.createLinearGradient(0,0,0,cv.height);grad.addColorStop(0,'#f3e3bc');grad.addColorStop(0.6,'#ecd9ac');grad.addColorStop(1,'#dfc48e');
g.fillStyle=grad;g.fillRect(0,0,S,cv.height);g.save();g.beginPath();g.roundRect(14,52,S-28,mapH-40,14);g.clip();
const baseKey=SEED+'-'+restorationStage();if(!drawWorldAtlas.base||drawWorldAtlas.key!==baseKey){
drawWorldAtlas.base=document.createElement('canvas');drawWorldAtlas.base.width=drawWorldAtlas.base.height=440;
paintMapBase(drawWorldAtlas.base.getContext('2d'),440,true);drawWorldAtlas.key=baseKey;}
const base=drawWorldAtlas.base;g.imageSmoothingEnabled=true;g.drawImage(base,14,52,S-28,mapH-40);
const mx=tx=>14+tx/WORLD_TILES*(S-28);
const my=ty=>52+ty/WORLD_TILES*(mapH-40);g.textAlign='center';g.textBaseline='middle';
const regions=[
['SUNSCAR DESERT',132,46,'#8a5f28'],['EMERALD WILDS',58,112,'#1f5c2e'],
['DAWNVALE',103,92,'#5c4a1e'],['THE HIGHLANDS',166,142,'#4a4e66'],
['GOLDEN COAST',44,156,'#8a6a30'],['FROSTSPIRE REACH',98,202,'#3d5a7d']
];for(const[label,tx,ty,col]of regions){
g.font='900 18px Georgia,serif';g.lineWidth=5;g.strokeStyle='rgba(255,248,230,.92)';g.strokeText(label,mx(tx),my(ty));g.fillStyle='rgba(255,248,230,.9)';
g.fillText(label,mx(tx)+1.4,my(ty)+1.4);g.fillText(label,mx(tx)-1.4,my(ty)-1.4);
g.fillStyle=col;g.fillText(label,mx(tx),my(ty));}
{const restoredAt=[PLACES.tower,PLACES.village,PLACES.shrine,PLACES.frostspire];
g.strokeStyle='rgba(255,190,60,.95)';g.lineWidth=2.6;g.setLineDash([7,5]);
for(let i=0;i<restorationStage();i++){const p=restoredAt[i];
g.beginPath();g.ellipse(mx(p.tx),my(p.ty),(S-28)*0.105,(mapH-40)*0.105,0,0,TAU);g.stroke();}
g.setLineDash([]);}g.font='800 11.5px system-ui';
const labelOff={'Dawnwatch Tower':[-56,16],'Dawnvale Village':[-34,-40],'Sunwind Mill':[56,15],
'Sakura Shrine':[54,17],'Mistfall':[-38,-24],'Frostspire Sanctuary':[0,15]};for(const[p,icon]of LANDMARK_ICONS){
const x=mx(p.tx),y=my(p.ty);const[lox,loy]=labelOff[p.name]||[0,14];g.fillStyle='rgba(8,18,40,.92)';g.beginPath();g.arc(x,y,13,0,TAU);g.fill();
g.strokeStyle='#ffd76e';g.lineWidth=2.2;g.stroke();g.fillStyle='#ffe9a8';g.font='15px serif';g.fillText(icon,x,y+0.5);g.font='800 13.5px system-ui';
const tw=g.measureText(p.name).width+14;g.fillStyle='rgba(8,18,40,.85)';g.beginPath();g.roundRect(x+lox-tw/2,y+loy,tw,20,9);g.fill();
g.fillStyle='#fff0bd';g.fillText(p.name,x+lox,y+loy+10.5);}g.fillStyle='#57c8ff';for(const c of state.crystals)if(!c.taken){
const x=mx(c.x/TILE),y=my(c.y/TILE);g.save();g.translate(x,y);g.rotate(0.785);g.fillRect(-4.6,-4.6,9.2,9.2);
g.strokeStyle='rgba(8,18,40,.8)';g.lineWidth=1.4;g.strokeRect(-4.6,-4.6,9.2,9.2);g.restore();}
const px=mx(state.px/TILE),py=my(state.py/TILE);
if(waypoint){const wx=mx(waypoint.x/TILE),wy=my(waypoint.y/TILE);
g.lineCap='round';g.strokeStyle='rgba(255,248,230,.95)';g.lineWidth=10;g.setLineDash([2,12]);
g.beginPath();g.moveTo(px,py);g.lineTo(wx,wy);g.stroke();
g.strokeStyle='#d84f3d';g.lineWidth=7;g.beginPath();g.moveTo(px,py);g.lineTo(wx,wy);g.stroke();g.setLineDash([]);
const distM=Math.round(Math.hypot(waypoint.x-state.px,waypoint.y-state.py)/TILE*4);
let dest='Waypoint',bd=1e12;for(const[p]of LANDMARK_ICONS){const d=Math.hypot(p.tx*TILE-waypoint.x,p.ty*TILE-waypoint.y);if(d<bd){bd=d;dest=p.name;}}
g.font='900 38px serif';g.fillStyle='#d84f3d';g.strokeStyle='rgba(255,248,230,.95)';g.lineWidth=4;
g.strokeText('⚑',wx,wy-8);g.fillText('⚑',wx,wy-8);
const lab='⚑ '+dest+' · '+distM+' m';g.font='800 13.5px system-ui';const lw=g.measureText(lab).width+18;
const lx=Math.max(14+lw/2,Math.min(S-14-lw/2,wx));
g.fillStyle='rgba(122,26,18,.92)';g.beginPath();g.roundRect(lx-lw/2,wy-42,lw,23,11);g.fill();
g.strokeStyle='#ffd76e';g.lineWidth=1.6;g.stroke();g.fillStyle='#fff3d6';g.fillText(lab,lx,wy-30);}
g.strokeStyle='rgba(255,255,255,.95)';g.lineWidth=3;g.beginPath();g.arc(px,py,17,0,TAU);g.stroke();
g.fillStyle='#fff';g.beginPath();g.moveTo(px,py-12);g.lineTo(px+8,py+9);g.lineTo(px,py+4.4);g.lineTo(px-8,py+9);g.closePath();g.fill();
g.strokeStyle='#b8862e';g.lineWidth=2;g.stroke();
g.font='900 11px system-ui';const yw=g.measureText('YOU').width+12;
g.fillStyle='rgba(8,18,40,.9)';g.beginPath();g.roundRect(px-yw/2,py+16,yw,17,8);g.fill();
g.fillStyle='#ffe9a8';g.fillText('YOU',px,py+25);
g.restore();g.strokeStyle='rgba(122,84,32,.9)';g.lineWidth=3;
g.beginPath();g.roundRect(14,52,S-28,mapH-40,14);g.stroke();
g.strokeStyle='rgba(255,215,110,.85)';g.lineWidth=1.4;
g.beginPath();g.roundRect(19,57,S-38,mapH-50,11);g.stroke();
g.textAlign='left';g.fillStyle='#5c3d14';
g.font='900 21px Georgia,serif';g.fillText('✦ AETHERIA',18,28);g.fillStyle='#7a5a28';g.font='italic 700 13px Georgia,serif';
g.fillText('Atlas of the Sleeping Vale — click to set a waypoint',168,29);
const cxp=S-44,cyp=30;g.strokeStyle='rgba(122,84,32,.85)';g.lineWidth=1.6;g.beginPath();g.arc(cxp,cyp,17,0,TAU);g.stroke();g.fillStyle='#ffd76e';
g.fillStyle='#b8862e';g.beginPath();g.moveTo(cxp,cyp-15);g.lineTo(cxp+4.4,cyp);g.lineTo(cxp,cyp+15);g.lineTo(cxp-4.4,cyp);g.closePath();g.fill();
g.fillStyle='#5c3d14';g.font='900 11px system-ui';g.textAlign='center';g.fillText('N',cxp,cyp-21);
const ly=cv.height-52;g.textAlign='left';g.font='700 12.5px system-ui';g.fillStyle='#5c3d14';g.fillText('◆ crystal    ♜ landmark',18,ly);
g.strokeStyle='#d8a83a';g.lineWidth=3.4;g.beginPath();g.moveTo(196,ly-4);g.lineTo(224,ly-4);g.stroke();
g.fillStyle='#5c3d14';g.fillText('golden road',230,ly);g.strokeStyle='#3d8fc6';g.beginPath();g.moveTo(322,ly-4);g.lineTo(350,ly-4);g.stroke();
g.fillStyle='#5c3d14';g.fillText('river',356,ly);
const stage=restorationStage();g.fillStyle='#8a5f14';g.font='800 13px system-ui';
g.fillText('Restoration of Dawn — '+RESTORATION_NAMES[stage]+'  ('+state.crystalCount+' / 12)',18,ly+24);for(let i=0;i<4;i++){
g.fillStyle=i<stage?'#d8a83a':'rgba(122,84,32,.28)';g.save();g.translate(S-96+i*24,ly+20);g.rotate(0.785);g.fillRect(-6,-6,12,12);g.restore();}
g.fillStyle='#7a5a28';g.font='700 11.5px system-ui';g.textAlign='right';g.fillText('M / Esc — close',S-74,48);}
document.getElementById('atlasCanvas').addEventListener('click',e=>{
const cv=e.currentTarget,r=cv.getBoundingClientRect(),S=cv.width,mapH=cv.height-118;
const px=(e.clientX-r.left)/r.width*S,py=(e.clientY-r.top)/r.height*cv.height;
const tx=(px-14)/(S-28)*WORLD_TILES,ty=(py-52)/(mapH-40)*WORLD_TILES;
if(tx<0||ty<0||tx>WORLD_TILES||ty>WORLD_TILES)return;
waypoint={x:tx*TILE,y:ty*TILE};toast('⚑ Waypoint','The golden arrow will guide you');drawWorldAtlas();});
function toggleWorldAtlas(force){
atlasOpen=force!==undefined?force:!atlasOpen;document.getElementById('atlas').classList.toggle('hidden',!atlasOpen);if(atlasOpen)drawWorldAtlas();}
