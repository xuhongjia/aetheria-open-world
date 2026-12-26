"use strict";
function inFarmRect(x,y){
for(const f of FARMS)
if(x>f.x*TILE-8&&x<(f.x+f.w)*TILE+8&&y>f.y*TILE-8&&y<(f.y+f.h)*TILE+8)return true;return false;}
/* Prop sprites: trees/bushes/rocks are baked once per variant+scale bucket and blitted, which is what keeps dense forest at 60fps. */
const propSprites=new Map();
function bakedSprite(key,w,h,ax,ay,painter){
let spr=propSprites.get(key);if(spr)return spr;
const c=document.createElement('canvas');c.width=Math.ceil(w);c.height=Math.ceil(h);
const realCtx=ctx,glowBefore=glowPoints.length;ctx=c.getContext('2d');ctx.translate(ax,ay);painter();ctx=realCtx;glowPoints.length=glowBefore;
spr={c,ax,ay};if(propSprites.size>260)propSprites.clear();propSprites.set(key,spr);return spr;}
function drawBakedTree(x,y,s,variant,seed){
const bucket=Math.round(s*6)/6,seedBucket=Math.floor(seed*5);
const key='tree|'+variant+'|'+bucket+'|'+seedBucket+'|'+(restorationStage()>=2?1:0);
const spr=bakedSprite(key,216*bucket,212*bucket,82*bucket,192*bucket,
()=>drawTree(0,0,bucket,variant,seedBucket/5+0.1));ctx.drawImage(spr.c,Math.round(x-spr.ax),Math.round(y-spr.ay));
if(variant==='ancient')glowPoints.push({x:x+30*s,y:y-43*s,r:74,rgb:'255,196,96',alpha:0.62});if(variant==='cherry')for(let i=0;i<4;i++){
const ph=(elapsed*0.14+i*0.27+seed)%1;ctx.fillStyle='rgba(251,194,218,'+(0.9*(1-ph))+')';ctx.beginPath();
ctx.ellipse(x-18*s+ph*52*s+Math.sin(elapsed*2+i*3)*5,
y-62*s+ph*58*s,3.4,2.1,ph*5,0,TAU);ctx.fill();}}
function drawBakedProp(kind,x,y,s,seed,painter){
const bucket=Math.round(s*6)/6,seedBucket=Math.floor(seed*5);
const spr=bakedSprite(kind+'|'+bucket+'|'+seedBucket,156*bucket,134*bucket,
62*bucket,118*bucket,()=>painter(bucket,seedBucket/5+0.1));ctx.drawImage(spr.c,Math.round(x-spr.ax),Math.round(y-spr.ay));}
function collectVegetationProps(props){
const stage=restorationStage();
const tx0=Math.max(0,Math.floor(camX/TILE)-1),ty0=Math.max(0,Math.floor(camY/TILE)-1);
const tx1=Math.min(WORLD_TILES-1,Math.floor((camX+W)/TILE)+1);
const ty1=Math.min(WORLD_TILES-1,Math.floor((camY+H)/TILE)+1);for(let ty=ty0;ty<=ty1;ty++)for(let tx=tx0;tx<=tx1;tx++){
const b=biomeAt(tx,ty);
const p=hash2(tx*7+1,ty*7+2,SEED+11);
const px2=tx*TILE+12+hash2(tx,ty,31)*20;
const py2=ty*TILE+27+hash2(tx,ty,37)*12;
const seed=hash2(tx,ty,211);if(isWater(b)){
const nearLand=!isWater(biomeAt(tx+1,ty))||!isWater(biomeAt(tx-1,ty))||
!isWater(biomeAt(tx,ty+1))||!isWater(biomeAt(tx,ty-1));if(nearLand&&p<0.30&&!onBridge(px2,py2)&&ty<168)
props.push({y:py2,fn:()=>drawBakedProp('reeds',px2,py2,0.9+seed*0.5,seed,(sc,sd)=>drawReeds(0,0,sc,sd))});continue;}
if(nearRoads(px2,py2)||nearStructure(px2,py2,14)||inFarmRect(px2,py2))continue;if(Math.hypot(px2-PLACES.village.tx*TILE,py2-102.1*TILE)<118)continue;
if(Math.hypot(px2-PLACES.shrine.tx*TILE,py2-PLACES.shrine.ty*TILE)<128)continue;
if(Math.hypot(px2-PLACES.frostspire.tx*TILE,py2-PLACES.frostspire.ty*TILE)<244)continue;
if(Math.hypot(px2-87.6*TILE,py2-179.6*TILE)<236)continue;
if(Math.hypot(px2-PLACES.tower.tx*TILE,py2-PLACES.tower.ty*TILE)<104)continue;if(Math.hypot(px2-80.8*TILE,py2-183*TILE)<92)continue;
const nearWater=isWater(biomeAt(tx+1,ty))||isWater(biomeAt(tx-1,ty))||
isWater(biomeAt(tx,ty+1))||isWater(biomeAt(tx,ty-1));
const distShrine=Math.hypot(tx-PLACES.shrine.tx,ty-PLACES.shrine.ty);
const distVillage=Math.hypot(tx-PLACES.village.tx,ty-PLACES.village.ty);
/* Thin incidental foliage around Dawnvale so houses, plaza and characters
   carry the village frame instead of competing with a wall of trees. */
if(distVillage<9.5&&seed<0.48)continue;
const treeScale=(0.82+seed*0.62)*(seed>0.965?1.45:1);
const withered=(b===3||b===4)&&hash2(tx,ty,201)<0.15*(1-stage/4);
const pickDeciduous=()=>{
if(withered)return 'withered';if(distShrine<8.5||(distVillage<9&&seed>0.84))return 'cherry';if(nearWater&&seed>0.45)return 'oak';
if(seed<0.13)return 'maple';if(seed<0.30)return 'birch';if(seed>0.985)return 'ancient';return 'oak';};if(b===4&&p<0.37)
props.push({y:py2,fn:()=>drawBakedTree(px2,py2,treeScale,p<0.17?'pine':pickDeciduous(),seed)});else if(b===3&&p<0.115)
props.push({y:py2,fn:()=>drawBakedTree(px2,py2,treeScale,pickDeciduous(),seed)});else if(b===7&&p<0.21)
props.push({y:py2,fn:()=>drawBakedTree(px2,py2,treeScale*(0.88+seed*0.62),'snowpine',seed)});else if(b===6&&p<0.10)
props.push({y:py2,fn:()=>drawBakedTree(px2,py2,treeScale,'pine',seed)});else if(b===5&&p<0.10)
props.push({y:py2,fn:()=>drawBakedProp('cactus',px2,py2,0.85+seed*0.7,seed,(sc,sd)=>drawCactus(0,0,sc,sd))});else if(b===2&&nearWater&&p<0.07)
props.push({y:py2,fn:()=>drawBakedTree(px2,py2,treeScale,'palm',seed)});else if((b===6||b===7)&&p<0.36)
props.push({y:py2,fn:()=>drawBakedProp(b===7?'snowrock':'rock',px2,py2,0.75+seed*1.05,seed,(sc,sd)=>drawRock(0,0,sc,b===7,sd))});
else if(b===5&&p<0.22)
props.push({y:py2,fn:()=>drawBakedProp('rock',px2,py2,0.6+seed*0.7,seed,(sc,sd)=>drawRock(0,0,sc,false,sd))});else if(b===2&&p<0.10)
props.push({y:py2,fn:()=>drawBakedProp('rock',px2,py2,0.5+seed*0.5,seed,(sc,sd)=>drawRock(0,0,sc,false,sd))});else if((b===3||b===4)&&p<0.41)
props.push({y:py2,fn:()=>drawBakedProp('bush',px2,py2,0.8+seed*0.7,seed,(sc,sd)=>drawBush(0,0,sc,false,sd))});else if(b===7&&p<0.30)
props.push({y:py2,fn:()=>drawBakedProp('snowbush',px2,py2,0.8+seed*0.6,seed,(sc,sd)=>drawBush(0,0,sc,true,sd))});}}
function collectStructureProps(props){
const inView=(x,y,m)=>x>camX-m&&x<camX+W+m&&y>camY-m&&y<camY+H+m;
const add=(tx,ty,fn,m)=>{
const x=tx*TILE,y=ty*TILE;if(inView(x,y,m||300))props.push({y,fn:()=>fn(x,y)});};add(PLACES.tower.tx,PLACES.tower.ty,drawDawnwatchTower,340);
add(PLACES.windmill.tx,PLACES.windmill.ty,drawSunwindMill,360);add(PLACES.shrine.tx,PLACES.shrine.ty-1.6,drawSakuraShrine,380);
add(PLACES.falls.tx,96.4,drawMistfall,400);add(PLACES.frostspire.tx,177.6,drawFrostspireSanctuary,420);
for(const h of HOUSES)add(h.tx,h.ty,()=>drawVillageHouse(h),300);add(PLACES.village.tx,102.2,drawVillageWell,260);
add(126.3,101.2,(x,y)=>drawMarketStall(x,y,'#d84f3d'),260);add(131.9,103.6,(x,y)=>drawMarketStall(x,y,'#3d6fd8'),260);add(132.6,100.4,(x,y)=>{drawCrate(x-16,y,24);drawBarrel(x+16,y);},260);
add(80.8,183.4,drawCampfire,260);
add(104.6,113.6,(x,y)=>drawDock(x,y,Math.PI),300);add(114.6,118.2,(x,y)=>drawBakedTree(x,y,1.5,'cherry',0.31),300);
add(121.6,118.4,(x,y)=>drawBakedTree(x,y,1.42,'cherry',0.67),300);add(124.8,103.8,(x,y)=>drawBakedTree(x,y,1.55,'ancient',0.43),300);
add(96.4,101.8,(x,y)=>drawBakedTree(x,y,1.4,'oak',0.79),300);add(79.2,175.4,(x,y)=>drawBakedTree(x,y,1.5,'snowpine',0.23),300);
add(90.8,181.8,(x,y)=>drawBakedTree(x,y,1.34,'snowpine',0.57),300);for(const[lx,ly]of LAMPS)add(lx,ly,(x,y)=>drawLampPost(x,y,true),220);
add(111.4,109.0,(x,y)=>drawSignpost(x,y,['Village →','← Tower','Shrine →']),220);
add(122.8,100.6,(x,y)=>drawSignpost(x,y,['Dawnvale Village','← Dawnwatch']),240);
add(123.4,102.2,(x,y)=>drawBannerPole(x,y,'#d84f3d'),220);
add(134.8,102.2,(x,y)=>drawBannerPole(x,y,'#3d6fd8'),220);
add(87.2,180.6,(x,y)=>drawBannerPole(x,y,'#6fd8f7'),220);
for(const[px3,py3,ph]of[[84.6,177.9,1],[90.6,177.9,0.62],[84.6,181.5,0.78],[90.6,181.5,1.12]])
add(px3,py3,(x,y)=>drawArenaPillar(x,y,ph),300);
}
/* Dawn Sigil: golden sun + four-point crystal, one arc per region — the game's emblem. */
function drawDawnSigil(x,y,r,rot,alpha){
ctx.save();ctx.translate(x,y);ctx.scale(1,0.42);ctx.globalAlpha=alpha;ctx.lineCap='round';
for(let i=0;i<4;i++){ctx.strokeStyle=i<restorationStage()?'rgba(255,215,110,.98)':'rgba(255,215,110,.45)';
ctx.lineWidth=r*0.075;ctx.beginPath();ctx.arc(0,0,r,rot+i*1.571+0.22,rot+i*1.571+1.35);ctx.stroke();
ctx.strokeStyle='rgba(255,246,200,.85)';ctx.lineWidth=r*0.028;ctx.beginPath();
ctx.arc(0,0,r*0.78,rot*1.4+i*1.571,rot*1.4+i*1.571+1.1);ctx.stroke();}
ctx.rotate(rot*0.7);ctx.fillStyle='rgba(255,230,160,.95)';ctx.beginPath();
ctx.moveTo(0,-r*0.52);ctx.lineTo(r*0.15,0);ctx.lineTo(0,r*0.52);ctx.lineTo(-r*0.15,0);ctx.closePath();ctx.fill();
ctx.fillStyle='rgba(140,232,255,.95)';ctx.beginPath();ctx.arc(0,0,r*0.11,0,TAU);ctx.fill();ctx.restore();}
/* Grey sleeping land beyond the wave, flowering dawn behind it. */
function drawRestoreVeil(x,y,r,strength){
ctx.save();ctx.beginPath();ctx.rect(camX-60,camY-60,W+120,H+120);ctx.arc(x,y,r,0,TAU);
ctx.fillStyle='rgba(58,68,94,'+(0.46*strength)+')';ctx.fill('evenodd');
drawGlow(x,y,r+40,'255,215,110',0.16*strength);
ctx.strokeStyle='rgba(255,236,170,'+(0.95*strength)+')';ctx.lineWidth=7;
ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.stroke();
ctx.strokeStyle='rgba(255,255,255,'+(0.8*strength)+')';ctx.lineWidth=2.2;
ctx.beginPath();ctx.arc(x,y,r-8,0,TAU);ctx.stroke();for(let i=0;i<30;i++){
const a=i*TAU/30+elapsed*0.55;
ctx.fillStyle=i%3?'rgba(255,236,170,.95)':'rgba(255,183,213,.95)';ctx.beginPath();
ctx.ellipse(x+Math.cos(a)*r,y+Math.sin(a)*r,6,3.4,a,0,TAU);ctx.fill();}ctx.restore();}
function renderScene(){
frameCount++;
const dl=daylight();glowPoints=[];if(camX<0||camY<0||camX+W>WORLD||camY+H>WORLD){
const sky=ctx.createLinearGradient(0,0,0,H);if(dl>0.6){sky.addColorStop(0,'#7ec8f7');sky.addColorStop(1,'#cdeffd');}
else if(dl>0.25){sky.addColorStop(0,'#f7a56b');sky.addColorStop(0.6,'#e56b8c');sky.addColorStop(1,'#5b4a8a');}
else{sky.addColorStop(0,'#0b1026');sky.addColorStop(1,'#1d2a52');}ctx.fillStyle=sky;ctx.fillRect(0,0,W,H);}
const shX=shake?(Math.random()-0.5)*shake:0;
const shY=shake?(Math.random()-0.5)*shake:0;ctx.save();ctx.translate(-Math.round(camX+shX),-Math.round(camY+shY));drawTerrain();drawWaterFx();
const props=[];collectVegetationProps(props);collectStructureProps(props);for(const b of state.berries)
if(!b.taken&&b.x>camX-70&&b.x<camX+W+70&&b.y>camY-70&&b.y<camY+H+70)
props.push({y:b.y,fn:()=>drawBerryBush(b)});for(const c of state.crystals)
if(!c.taken&&c.x>camX-280&&c.x<camX+W+280&&c.y>camY-320&&c.y<camY+H+120)
props.push({y:c.y,fn:()=>drawAetherCrystal(c)});for(const a of animals)
if(a.x>camX-80&&a.x<camX+W+80&&a.y>camY-80&&a.y<camY+H+80)
props.push({y:a.y,fn:()=>drawAnimal(a)});for(const n of npcs)
if(n.x>camX-160&&n.x<camX+W+160&&n.y>camY-200&&n.y<camY+H+120)
props.push({y:n.y,fn:()=>drawVillager(n)});for(const s of slimes)
if(!s.dead&&s.x>camX-160&&s.x<camX+W+160&&s.y>camY-200&&s.y<camY+H+120)
props.push({y:s.y,fn:()=>drawSlimeCreature(s)});props.push({y:state.py,fn:()=>{
const pr=23+Math.sin(elapsed*3.2)*2.6;ctx.strokeStyle='rgba(255,215,110,.9)';ctx.lineWidth=2.8;
ctx.beginPath();ctx.ellipse(state.px,state.py+22,pr,pr*0.36,0,0,TAU);ctx.stroke();ctx.strokeStyle='rgba(255,215,110,.30)';ctx.lineWidth=5.4;
ctx.beginPath();ctx.ellipse(state.px,state.py+22,pr+5.4,(pr+5.4)*0.36,0,0,TAU);ctx.stroke();ctx.save();
ctx.translate(state.px,state.py+22);ctx.scale(1.68,1.68);ctx.translate(-state.px,-(state.py+22));
drawHeroCharacter(state.px,state.py,state.facing,state.hop,state.hurtCd>0.55);ctx.restore();}});props.sort((a,b)=>a.y-b.y);
for(const p of props)p.fn();
if(mode==='menu'){const tr=560+Math.sin(elapsed*0.7)*38;
drawRestoreVeil(state.px,state.py-10,tr,0.62);
drawDawnSigil(state.px,state.py+24,104,elapsed*0.5,0.95);}
if(restoreFx){const f=restoreFx;
if(f.stage&&f.waved&&restorationWaves.length)
drawRestoreVeil(state.px,state.py-10,restorationWaves[restorationWaves.length-1].r,Math.min(1,restorationWaves[restorationWaves.length-1].life/1.6));
if(f.t>0.3&&f.t<3.3){const grow=Math.min(1,(f.t-0.3)/0.55);
drawDawnSigil(state.px,state.py+24,26+96*grow,elapsed*1.5,Math.min(1,grow)*(f.t>2.7?Math.max(0,1-(f.t-2.7)/0.6):1));}
if(f.t<0.55){const k=f.t/0.55,e=k*k;
const cx2=f.x+(state.px-f.x)*e,cy2=f.y+(state.py-34-f.y)*e-Math.sin(k*Math.PI)*36;
drawGlow(cx2,cy2,64,'140,232,255',0.9);ctx.save();ctx.translate(cx2,cy2);
ctx.scale(1.25-k*0.75,1.25-k*0.75);ctx.rotate(k*2.4);ctx.fillStyle='#aef4ff';ctx.beginPath();
ctx.moveTo(0,-26);ctx.lineTo(13,0);ctx.lineTo(0,26);ctx.lineTo(-13,0);ctx.closePath();ctx.fill();
ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(0,-26);ctx.lineTo(5,0);ctx.lineTo(0,16);ctx.lineTo(-5,0);ctx.closePath();ctx.fill();ctx.restore();}}
for(const w of restorationWaves){
const frac=1-w.life/w.maxLife;ctx.save();ctx.globalCompositeOperation='screen';
const grad=ctx.createRadialGradient(w.x,w.y,Math.max(1,w.r-130),w.x,w.y,w.r+40);grad.addColorStop(0,'rgba(255,215,110,0)');
grad.addColorStop(0.78,'rgba(255,215,110,'+(0.34*(1-frac))+')');grad.addColorStop(1,'rgba(140,232,255,0)');
ctx.fillStyle=grad;ctx.beginPath();ctx.arc(w.x,w.y,w.r+40,0,TAU);ctx.fill();ctx.strokeStyle='rgba(255,236,170,'+(0.9*(1-frac))+')';ctx.lineWidth=5;
ctx.beginPath();ctx.arc(w.x,w.y,w.r,0,TAU);ctx.stroke();ctx.strokeStyle='rgba(140,232,255,'+(0.6*(1-frac))+')';ctx.lineWidth=3;
ctx.beginPath();ctx.arc(w.x,w.y,w.r*0.82,0,TAU);ctx.stroke();for(let i=0;i<26;i++){
const a=i*TAU/26+frac*1.4;
const px=w.x+Math.cos(a)*w.r,py=w.y+Math.sin(a)*w.r*0.94;ctx.fillStyle=i%3?'rgba(255,236,170,.95)':'rgba(255,183,213,.95)';
ctx.beginPath();ctx.ellipse(px,py,5.4,3.2,a,0,TAU);ctx.fill();}ctx.restore();}for(const p of particles){
ctx.globalAlpha=Math.max(0,p.life/p.maxLife);ctx.fillStyle=p.color;ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,TAU);ctx.fill();}ctx.globalAlpha=1;
for(const r of rings){const rf=r.life/r.maxLife;
ctx.fillStyle='rgba('+r.color+','+(0.13*rf)+')';ctx.beginPath();ctx.ellipse(r.x,r.y,r.r,r.r*0.62,0,0,TAU);ctx.fill();
ctx.strokeStyle='rgba('+r.color+','+(0.95*rf)+')';ctx.lineWidth=6;
ctx.beginPath();ctx.ellipse(r.x,r.y,r.r,r.r*0.62,0,0,TAU);ctx.stroke();
ctx.strokeStyle='rgba(255,255,255,'+(0.55*rf)+')';ctx.lineWidth=2;
ctx.beginPath();ctx.ellipse(r.x,r.y,Math.max(1,r.r-6),Math.max(1,(r.r-6)*0.62),0,0,TAU);ctx.stroke();}
ctx.textAlign='center';
for(const f of floaters){const big=/^-\d/.test(f.text);
ctx.font=big?'900 34px system-ui,sans-serif':'800 16.5px system-ui,sans-serif';
ctx.globalAlpha=Math.min(1,f.life);ctx.lineWidth=5;ctx.strokeStyle='rgba(40,16,0,0.75)';ctx.strokeText(f.text,f.x,f.y);
ctx.fillStyle=f.color;ctx.fillText(f.text,f.x,f.y);}ctx.globalAlpha=1;ctx.restore();drawAtmosphere(dl);
{const g=slimes.find(s=>s.guardian);
if(g&&!g.dead&&mode!=='menu'&&Math.hypot(g.x-state.px,g.y-state.py)<640){
const bw=Math.min(580,W*0.60),bx=W/2-bw/2,frac=Math.max(0,g.hp/(g.maxHp||14));
ctx.save();ctx.textAlign='center';ctx.fillStyle='rgba(8,16,38,.78)';
ctx.beginPath();ctx.roundRect(bx-16,16,bw+32,74,14);ctx.fill();
ctx.strokeStyle='rgba(160,225,255,.85)';ctx.lineWidth=1.8;ctx.stroke();
ctx.fillStyle='#e6fbff';ctx.font='900 24px Georgia,serif';
ctx.fillText('❄  FROST GUARDIAN  ❄',W/2,44);
ctx.fillStyle='rgba(255,255,255,.20)';ctx.beginPath();ctx.roundRect(bx,54,bw,15,7);ctx.fill();
const bg=ctx.createLinearGradient(bx,0,bx+bw,0);bg.addColorStop(0,'#6fd8f7');bg.addColorStop(1,'#b18cff');
ctx.fillStyle=bg;if(frac>0){ctx.beginPath();ctx.roundRect(bx,54,bw*frac,15,7);ctx.fill();}
ctx.strokeStyle='rgba(230,251,255,.9)';ctx.lineWidth=1.6;
ctx.beginPath();ctx.roundRect(bx,54,bw,15,7);ctx.stroke();
ctx.fillStyle='#aef4ff';ctx.font='700 12.5px system-ui';
ctx.fillText('Warden of Frostspire — mind the slam',W/2,84);ctx.restore();}}
drawMinimap();drawQuestArrow();
if(typeof atlasOpen!=='undefined'&&atlasOpen&&frameCount%8===0)drawWorldAtlas();}
/* Cinematic light pass: one north-west sun grades the whole frame — warm
   highlights toward the light, cool blue shade away from it — with slow
   volumetric shafts slanting along the same axis as the cast shadows. */
function drawSunGrade(dl){
if(dl<0.06)return;
ctx.save();
const grade=ctx.createLinearGradient(0,0,W,H);
grade.addColorStop(0,'rgba(255,198,112,'+(0.27*dl)+')');
grade.addColorStop(0.42,'rgba(255,214,150,'+(0.05*dl)+')');
grade.addColorStop(0.72,'rgba(38,58,110,'+(0.07+0.05*(1-dl))+')');
grade.addColorStop(1,'rgba(16,28,72,'+(0.27+0.10*(1-dl))+')');
ctx.globalCompositeOperation='soft-light';ctx.fillStyle=grade;ctx.fillRect(0,0,W,H);
ctx.globalCompositeOperation='screen';
drawGlow(W*0.10,H*0.04,460,'255,205,130',0.40*dl);
drawGlow(W*0.30,H*0.16,300,'255,226,170',0.13*dl);
ctx.restore();}
function drawLightShafts(dl){
if(dl<0.16)return;
const dusk=1-Math.abs(dl-0.55)/0.55;
const strength=0.45+0.55*Math.max(0,dusk);
ctx.save();ctx.globalCompositeOperation='screen';
for(let i=0;i<5;i++){
const drift=Math.sin(elapsed*0.16+i*1.7)*26;
const x=W*(0.02+i*0.21)+drift,band=W*(0.055+0.02*Math.sin(i*2.3));
const grad=ctx.createLinearGradient(x,0,x+band,0);
const peak=(0.17-0.020*i)*strength*Math.min(1,dl+0.25);
grad.addColorStop(0,'rgba(255,224,170,0)');
grad.addColorStop(0.5,'rgba(255,224,170,'+peak+')');
grad.addColorStop(1,'rgba(255,224,170,0)');
ctx.fillStyle=grad;ctx.beginPath();
ctx.moveTo(x,-90);ctx.lineTo(x+band,-90);
ctx.lineTo(x+band-H*0.52,H+90);ctx.lineTo(x-H*0.52,H+90);
ctx.closePath();ctx.fill();}
/* Local shafts rise from the brightest landmarks and crystals. */
for(const gp of glowPoints){
if(gp.r<70)continue;
const x=gp.x-camX,y=gp.y-camY;
if(x<-160||x>W+160||y<-80||y>H+220)continue;
const beam=ctx.createLinearGradient(0,y-300,0,y);
beam.addColorStop(0,'rgba('+gp.rgb+',0)');
beam.addColorStop(0.72,'rgba('+gp.rgb+','+(0.16*strength)+')');
beam.addColorStop(1,'rgba('+gp.rgb+','+(0.30*strength)+')');
ctx.fillStyle=beam;ctx.beginPath();
ctx.moveTo(x-13,y);ctx.lineTo(x+13,y);
ctx.lineTo(x-58,y-300);ctx.lineTo(x-104,y-300);
ctx.closePath();ctx.fill();}
ctx.restore();}
function drawAtmosphere(dl){
ctx.save();for(const c of clouds){
const cx=((c.x+elapsed*c.v-camX*0.55)%(W+560)+W+560)%(W+560)-280;
const cy=((c.y-camY*0.55)%(H+340)+H+340)%(H+340)-170;ctx.globalAlpha=0.17+(weather!=='clear'?0.08:0);
ctx.drawImage(glowSprite('14,30,52'),cx-150*c.s,cy-48*c.s,430*c.s,132*c.s);}ctx.restore();
drawSunGrade(dl);drawLightShafts(dl);if(dl>0.45){
ctx.fillStyle='rgba(255,190,90,'+(0.035*dl)+')';ctx.fillRect(0,0,W,H);}if(dl<0.98){
const night=1-dl;ctx.fillStyle='rgba(10,16,52,'+(night*0.50)+')';ctx.fillRect(0,0,W,H);if(dl>0.15&&dl<0.62)
{ctx.fillStyle='rgba(255,140,70,'+(0.15*Math.sin((dl-0.15)/0.47*Math.PI))+')';ctx.fillRect(0,0,W,H);}
ctx.save();ctx.globalCompositeOperation='screen';
const glowAmt=Math.min(1,night*1.7);for(const gp of glowPoints)
drawGlow(gp.x-camX,gp.y-camY,gp.r,gp.rgb,gp.alpha*glowAmt);
const lx=state.px-camX,ly=state.py-camY-16;drawGlow(lx,ly,230,'255,196,96',0.30*night);ctx.restore();if(dl<0.5){
ctx.fillStyle='rgba(255,255,255,'+(0.7*(0.5-dl)*2)+')';for(let i=0;i<70;i++){
const sx=((hash2(i,3,5)*2400-camX*0.12)%(W+40)+W+40)%(W+40)-20;
const sy=hash2(i,9,5)*H*0.4;ctx.fillRect(sx,sy,1.8,1.8);}
const mx=W-96,my=72;ctx.save();ctx.globalCompositeOperation='screen';drawGlow(mx,my,62,'220,235,255',0.5*(0.5-dl)*2);ctx.restore();
ctx.fillStyle='#f4f0dc';ctx.beginPath();ctx.arc(mx,my,20,0,TAU);ctx.fill();ctx.fillStyle='rgba(190,190,175,.5)';
ctx.beginPath();ctx.arc(mx-6,my-4,4.2,0,TAU);ctx.fill();ctx.beginPath();ctx.arc(mx+7,my+6,3,0,TAU);ctx.fill();}
if(dl<0.38)drawAurora((0.38-dl)/0.38);}if(weather==='rain'){
ctx.strokeStyle='rgba(190,220,255,0.55)';ctx.lineWidth=1.6;ctx.beginPath();for(const d of rainDrops){
d.y+=d.v*0.016;d.x+=0.0016;if(d.y>1){d.y=-0.02;d.x=Math.random();}
const rx=d.x*W,ry=d.y*H;ctx.moveTo(rx,ry);ctx.lineTo(rx-5,ry+17);}ctx.stroke();ctx.fillStyle='rgba(40,60,110,0.14)';ctx.fillRect(0,0,W,H);
}else if(weather==='fog'){
for(let i=0;i<7;i++){
const fy=((i*173+elapsed*13)%(H+240))-120;
const fg=ctx.createLinearGradient(0,fy-90,0,fy+90);
fg.addColorStop(0,'rgba(226,236,248,0)');fg.addColorStop(0.5,'rgba(226,236,248,0.30)');fg.addColorStop(1,'rgba(226,236,248,0)');
ctx.fillStyle=fg;ctx.fillRect(0,fy-90,W,180);}}}
function drawAurora(strength){ctx.save();ctx.globalCompositeOperation='screen';
[['90,255,190',.30],['120,200,255',.22],['200,140,255',.16]].forEach(([rgb,al],bi)=>{
const by=40+bi*46,grad=ctx.createLinearGradient(0,by-26,0,by+120);
grad.addColorStop(0,'rgba('+rgb+','+(al*strength)+')');grad.addColorStop(1,'rgba('+rgb+',0)');
ctx.fillStyle=grad;ctx.beginPath();for(let x=-20;x<=W+20;x+=30){
const y=by+Math.sin(x*.0042+elapsed*.34+bi*1.7)*28;x<0?ctx.moveTo(x,y):ctx.lineTo(x,y);}
for(let x=W+20;x>=-20;x-=30)ctx.lineTo(x,by+112+Math.sin(x*.0042+elapsed*.34+bi*1.7)*28);
ctx.closePath();ctx.fill();});ctx.restore();}
