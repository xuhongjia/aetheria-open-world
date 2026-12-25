/* AETHERIA — render-props.js Vegetation and props: layered trees, bushes, rocks, dock, cart. */
"use strict";
/* ----- vegetation & props: layered silhouettes, never plain circles ----- */
function canopyPath(x,y,r,seed,lobes){
ctx.beginPath();
const n=lobes||7;for(let i=0;i<=n;i++){
const a=i/n*TAU;
const rr=r*(0.76+hash2(Math.floor(seed*10)+i,3,121)*0.44);
const px=x+Math.cos(a)*rr,py=y+Math.sin(a)*rr*0.86;if(i===0)ctx.moveTo(px,py);else{
const pa=(i-0.5)/n*TAU;ctx.quadraticCurveTo(x+Math.cos(pa)*r*1.06,y+Math.sin(pa)*r*0.92,px,py);}}ctx.closePath();}
function drawTree(x,y,s,variant,seed){
const stage=restorationStage();ctx.fillStyle='rgba(18,38,28,.20)';ctx.beginPath();ctx.ellipse(x+20*s,y+7*s,30*s,9*s,0.32,0,TAU);ctx.fill();
ellipse(x,y+3*s,17*s,5.6*s,'rgba(18,38,28,.24)');ctx.save();ctx.translate(x,y);ctx.scale(s,s);
const sway=Math.sin(elapsed*1.3+seed*9)*1.6;if(variant==='withered'){
ctx.strokeStyle='#6d6259';ctx.lineCap='round';ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(0,2);ctx.quadraticCurveTo(3,-24,-2,-42);ctx.stroke();
ctx.lineWidth=3.6;for(const[dx,dy]of[[-26,-58],[-12,-70],[8,-74],[24,-56],[16,-44]]){
ctx.beginPath();ctx.moveTo(-2,-40);ctx.quadraticCurveTo(dx*0.5,-52,dx+sway*0.4,dy);ctx.stroke();ctx.lineWidth=2;
ctx.beginPath();ctx.moveTo(dx*0.7,dy+12);ctx.lineTo(dx+7,dy-6);ctx.stroke();ctx.lineWidth=3.6;}if(stage>=2)for(let i=0;i<8;i++){
ctx.fillStyle='rgba(120,205,110,.9)';ctx.beginPath();ctx.arc(-20+hash2(i,2,131)*42,-72+hash2(i,5,133)*30,4.4,0,TAU);ctx.fill();}ctx.restore();return;
}if(variant==='pine'||variant==='snowpine'){
ctx.fillStyle='#5a4030';ctx.beginPath();ctx.moveTo(-4,2);ctx.lineTo(-2.4,-22);ctx.lineTo(2.4,-22);ctx.lineTo(4,2);ctx.closePath();ctx.fill();
const tiers=4;for(let i=0;i<tiers;i++){
const t=i/(tiers-1);
const wdt=54-t*31,baseY=-15-i*17,peakY=baseY-27;
const cols=variant==='snowpine'?['#2e6b57','#35795f','#3f8a6a','#4a9a76']:['#1f6b3a','#27824a','#2f9e57','#3cb464'];ctx.fillStyle=cols[i];
ctx.beginPath();ctx.moveTo(sway*t,peakY);ctx.quadraticCurveTo(wdt*0.34,peakY+12,wdt/2,baseY);for(let k=0;k<4;k++){
const sx=wdt/2-(k+0.5)*wdt/4;ctx.quadraticCurveTo(sx,baseY+8.6,sx-wdt/8,baseY);}ctx.quadraticCurveTo(-wdt*0.34,peakY+12,sway*t,peakY);ctx.fill();
ctx.fillStyle='rgba(255,255,220,.16)';ctx.beginPath();ctx.ellipse(-wdt*0.2,peakY+13,wdt*0.2,5,-0.5,0,TAU);ctx.fill();if(variant==='snowpine'){
ctx.fillStyle='rgba(244,250,255,.92)';ctx.beginPath();ctx.ellipse(-wdt*0.14+sway*t,peakY+9,wdt*0.30,4.6,-0.22,0,TAU);ctx.fill();
ctx.beginPath();ctx.ellipse(wdt*0.2,baseY-3,wdt*0.2,3.6,0.18,0,TAU);ctx.fill();}}ctx.restore();return;}if(variant==='palm'){
ctx.strokeStyle='#8a6a44';ctx.lineWidth=6.4;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(0,2);ctx.quadraticCurveTo(7,-26,15,-50);ctx.stroke();
ctx.strokeStyle='rgba(110,80,48,.7)';ctx.lineWidth=2;
for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(1+i*3.6,-8-i*11);ctx.lineTo(7+i*3.4,-10-i*11);ctx.stroke();}for(let i=0;i<7;i++){
const a=-2.7+i*0.52+sway*0.01;ctx.strokeStyle=i%2?'#3f9e4d':'#57b866';ctx.lineWidth=4.4;ctx.beginPath();ctx.moveTo(15,-50);
ctx.quadraticCurveTo(15+Math.cos(a)*30,-50+Math.sin(a)*22-9,15+Math.cos(a)*44,-50+Math.sin(a)*30+13);ctx.stroke();}ctx.fillStyle='#7a5230';
ctx.beginPath();ctx.arc(11,-46,4.4,0,TAU);ctx.fill();ctx.beginPath();ctx.arc(19,-45,4,0,TAU);ctx.fill();ctx.restore();return;}
const palettes={
oak:['#2c7a38','#37934a','#46b856','#6fce6a'],
birch:['#4da653','#63bd63','#7ed37a','#a4e58e'],
maple:['#c65a2e','#e07b39','#f09a44','#ffc46b'],
cherry:['#e58bb4','#f2a7c6','#fbc2da','#ffe0ee'],
ancient:['#256b34','#2f8342','#3f9e4d','#5cb85e']
};
const pal=palettes[variant]||palettes.oak;
const big=variant==='ancient'?1.5:1;ctx.fillStyle=variant==='birch'?'#e8e2d4':'#6b4632';ctx.beginPath();
ctx.moveTo(-5*big,2);ctx.quadraticCurveTo(-3.4*big,-20*big,-1.6,-34*big);ctx.lineTo(2.6,-34*big);ctx.quadraticCurveTo(4*big,-18*big,6*big,2);
ctx.quadraticCurveTo(0,-3,-5*big,2);ctx.fill();ctx.strokeStyle=variant==='birch'?'rgba(60,54,48,.75)':'rgba(70,44,28,.8)';
ctx.lineWidth=2;ctx.lineCap='round';
if(variant==='birch')for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(-3.4,-8-i*7);ctx.lineTo(2.6,-10-i*7);ctx.stroke();}ctx.lineWidth=4.4*big;
ctx.beginPath();ctx.moveTo(0,-28*big);ctx.quadraticCurveTo(-13*big,-38*big,-19*big,-48*big);ctx.stroke();
ctx.beginPath();ctx.moveTo(1,-30*big);ctx.quadraticCurveTo(12*big,-40*big,18*big,-50*big);ctx.stroke();
const cy=-56*big,r=30*big;ctx.fillStyle=pal[0];canopyPath(sway*0.4,cy+7,r,seed);ctx.fill();
ctx.strokeStyle='rgba(24,64,34,.35)';ctx.lineWidth=2.2;ctx.stroke();ctx.fillStyle=pal[1];canopyPath(-6+sway*0.6,cy,r*0.88,seed+2);ctx.fill();
ctx.fillStyle=pal[2];canopyPath(7+sway*0.8,cy-7,r*0.74,seed+4);ctx.fill();ctx.fillStyle=pal[3];canopyPath(-8+sway,cy-15,r*0.5,seed+6,6);ctx.fill();
for(let i=0;i<9;i++){
const a=hash2(i,Math.floor(seed*7),141)*TAU,rr=r*(0.35+hash2(i,4,143)*0.55);
const lx=Math.cos(a)*rr+sway*0.7,ly=cy-4+Math.sin(a)*rr*0.8;
ctx.fillStyle=variant==='cherry'?'rgba(255,240,248,.95)':(i%4===0&&variant==='oak'?'#ff6b6b':'rgba(255,255,220,.34)');
ctx.beginPath();ctx.arc(lx,ly,variant==='oak'&&i%4===0?2.9:2.3,0,TAU);ctx.fill();}if(variant==='cherry')for(let i=0;i<4;i++){
const ph=(elapsed*0.14+i*0.27+seed)%1;ctx.fillStyle='rgba(251,194,218,'+(0.9*(1-ph))+')';
ctx.beginPath();ctx.ellipse(-16+ph*44+Math.sin(elapsed*2+i*3)*5,cy+16+ph*44,3.2,2,ph*5,0,TAU);ctx.fill();}if(variant==='ancient'){
ctx.strokeStyle='rgba(90,140,80,.8)';ctx.lineWidth=2.4;
for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(-26+i*15,cy+18);ctx.quadraticCurveTo(-24+i*15,cy+32,-27+i*15,cy+42);ctx.stroke();}
drawLampPost(x+30*s,y-6*s,true);}ctx.restore();}
function drawBush(x,y,s,snowy,seed){
groundShadow(x,y+2,16*s,5*s,0.18);ctx.save();ctx.translate(x,y);ctx.scale(s,s);
const cols=snowy?['#3a7a63','#478a70','#eef6fc']:['#2f8342','#3f9e4d','#57b866'];ctx.fillStyle=cols[0];canopyPath(0,-8,16,seed,6);ctx.fill();
ctx.fillStyle=cols[1];canopyPath(-5,-13,12.4,seed+2,6);ctx.fill();ctx.fillStyle=cols[2];
if(snowy){ctx.beginPath();ctx.ellipse(-4,-20,11,4.6,-0.2,0,TAU);ctx.fill();}else for(let i=0;i<5;i++){
ctx.beginPath();ctx.arc(-10+hash2(i,3,151)*20,-16+hash2(i,6,153)*12,2.2,0,TAU);ctx.fill();}ctx.restore();}
function drawRock(x,y,s,snowy,seed){
ctx.fillStyle='rgba(20,36,44,.20)';ctx.beginPath();ctx.ellipse(x+13*s,y+5*s,21*s,7*s,0.3,0,TAU);ctx.fill();
ctx.save();ctx.translate(x,y);ctx.scale(s,s);
const jag=0.8+seed*0.45;ctx.fillStyle=snowy?'#aebdd2':'#7e8198';ctx.beginPath();ctx.moveTo(-20,2);ctx.lineTo(-13,-15*jag);ctx.lineTo(-2,-25*jag);
ctx.lineTo(11,-18*jag);ctx.lineTo(20,-6);ctx.lineTo(19,2);ctx.closePath();ctx.fill();ctx.fillStyle=snowy?'#d7e4f2':'#979bb2';
ctx.beginPath();ctx.moveTo(-13,-15*jag);ctx.lineTo(-2,-25*jag);ctx.lineTo(6,-9);ctx.lineTo(-6,-4);ctx.closePath();ctx.fill();
ctx.fillStyle=snowy?'#8d9db8':'#666a84';
ctx.beginPath();ctx.moveTo(11,-18*jag);ctx.lineTo(20,-6);ctx.lineTo(19,2);ctx.lineTo(6,-2);ctx.lineTo(6,-9);ctx.closePath();ctx.fill();
if(snowy){ctx.fillStyle='rgba(255,255,255,.94)';ctx.beginPath();ctx.ellipse(-3,-22*jag,11,4.6,-0.24,0,TAU);ctx.fill();}
else if(seed>0.55){ctx.fillStyle='rgba(96,150,84,.75)';ctx.beginPath();ctx.ellipse(-8,-13*jag,7.4,3.6,-0.3,0,TAU);ctx.fill();}
ctx.strokeStyle='rgba(52,54,76,.5)';ctx.lineWidth=1.7;ctx.beginPath();ctx.moveTo(-2,-25*jag);ctx.lineTo(1,-12);ctx.lineTo(-3,-4);ctx.stroke();
ctx.restore();}
function drawCactus(x,y,s,seed){
groundShadow(x,y+3,15*s,5*s,0.18);ctx.save();ctx.translate(x,y);ctx.scale(s,s);
const grad=ctx.createLinearGradient(-8,0,8,0);grad.addColorStop(0,'#57b866');grad.addColorStop(1,'#2e7a4a');ctx.fillStyle=grad;
ctx.beginPath();ctx.roundRect(-7,-44,14,46,7);ctx.fill();ctx.beginPath();ctx.roundRect(-19,-30,9,18,4.5);ctx.fill();ctx.fillRect(-13,-19,8,7);
ctx.beginPath();ctx.roundRect(11,-36,9,21,4.5);ctx.fill();ctx.fillRect(5,-22,8,7);ctx.strokeStyle='rgba(220,255,220,.55)';ctx.lineWidth=1.5;
for(let i=0;i<5;i++){ctx.beginPath();ctx.moveTo(-3+(i%3)*3.4,-38+i*8);ctx.lineTo(-1+(i%3)*3.4,-40+i*8);ctx.stroke();}ctx.fillStyle='#ff8fab';
for(let i=0;i<5;i++){const a=i*TAU/5;ctx.beginPath();ctx.arc(Math.cos(a)*3.6,-46+Math.sin(a)*3,3,0,TAU);ctx.fill();}
ctx.fillStyle='#ffe98a';ctx.beginPath();ctx.arc(0,-46,2.4,0,TAU);ctx.fill();ctx.restore();}
function drawReeds(x,y,s,seed){
ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.lineCap='round';for(let i=0;i<6;i++){
const rx=-11+i*4.4,lean=Math.sin(elapsed*1.6+seed*8+i)*3;ctx.strokeStyle=i%2?'#3f9e4d':'#57b866';ctx.lineWidth=2.6;
ctx.beginPath();ctx.moveTo(rx,4);ctx.quadraticCurveTo(rx+lean*0.4,-16,rx+lean,-30-(i%3)*6);ctx.stroke();
if(i%2===0){ctx.fillStyle='#7a5230';ctx.beginPath();ctx.roundRect(rx+lean-2.2,-40-(i%3)*6,4.4,13,2.2);ctx.fill();}}ctx.restore();}
function drawStumpAndLog(x,y,s,seed){
groundShadow(x,y+3,22*s,6*s,0.18);ctx.save();ctx.translate(x,y);ctx.scale(s,s);
ctx.fillStyle='#8a5f38';ctx.beginPath();ctx.roundRect(2,-8,34,11,5);ctx.fill();
ctx.fillStyle='#e0c49a';ctx.beginPath();ctx.ellipse(35,-2.4,5.4,5.4,0,0,TAU);ctx.fill();ctx.strokeStyle='rgba(140,100,60,.7)';ctx.lineWidth=1.6;
ctx.beginPath();ctx.ellipse(35,-2.4,3,3,0,0,TAU);ctx.stroke();ctx.fillStyle='#6b4632';ctx.fillRect(-14,-13,17,15);
ctx.fillStyle='#e0c49a';ctx.beginPath();ctx.ellipse(-5.4,-13,9.4,4.4,0,0,TAU);ctx.fill();ctx.strokeStyle='rgba(140,100,60,.75)';
ctx.beginPath();ctx.ellipse(-5.4,-13,5.6,2.6,0,0,TAU);ctx.stroke();
ctx.fillStyle='#d84f3d';ctx.beginPath();ctx.arc(12,-11,4.6,Math.PI,TAU);ctx.fill();ctx.fillStyle='#f3e6cf';ctx.fillRect(10.6,-11,2.8,4);
ctx.restore();}
function drawHayBale(x,y){
groundShadow(x,y+3,20,6,0.2);ctx.save();ctx.translate(x,y);ctx.fillStyle='#e8c85e';ctx.beginPath();ctx.arc(0,-14,16,0,TAU);ctx.fill();
ctx.strokeStyle='rgba(170,130,40,.65)';ctx.lineWidth=2.2;for(const r of[12,8,4]){ctx.beginPath();ctx.arc(0,-14,r,0.4,5.4);ctx.stroke();}
ctx.fillStyle='rgba(255,240,180,.5)';ctx.beginPath();ctx.ellipse(-6,-22,8,4.4,-0.5,0,TAU);ctx.fill();ctx.restore();}
function drawCart(x,y){
ctx.save();ctx.translate(x,y);castShadow(0,4,86,44);ctx.fillStyle='#8a5f38';ctx.beginPath();ctx.roundRect(-40,-30,80,24,5);ctx.fill();
ctx.fillStyle='#a8763e';ctx.fillRect(-40,-30,80,8);ctx.strokeStyle='rgba(90,58,30,.6)';ctx.lineWidth=2;
for(let i=1;i<4;i++){ctx.beginPath();ctx.moveTo(-40+i*20,-30);ctx.lineTo(-40+i*20,-6);ctx.stroke();}for(const wx of[-26,26]){
ctx.fillStyle='#5a4030';ctx.beginPath();ctx.arc(wx,-4,13,0,TAU);ctx.fill();ctx.strokeStyle='#c9965c';ctx.lineWidth=2.6;
for(let i=0;i<4;i++){const a=i*Math.PI/4;ctx.beginPath();ctx.moveTo(wx-Math.cos(a)*11,-4-Math.sin(a)*11);ctx.lineTo(wx+Math.cos(a)*11,-4+Math.sin(a)*11);ctx.stroke();}
ctx.fillStyle='#ffd76e';ctx.beginPath();ctx.arc(wx,-4,3.4,0,TAU);ctx.fill();}drawCrate(-18,-30,21);drawBarrel(16,-28);
ctx.fillStyle='#7ec850';ctx.beginPath();ctx.arc(30,-36,9,0,TAU);ctx.fill();ctx.restore();}
function drawDock(x,y,ang){
ctx.save();ctx.translate(x,y);ctx.rotate(ang);ctx.fillStyle='rgba(16,40,60,.28)';ctx.beginPath();ctx.roundRect(-8,-13,104,36,8);ctx.fill();
for(let i=0;i<7;i++){
ctx.fillStyle=i%2?'#a8763e':'#96683c';ctx.fillRect(i*14,-14,12.4,30);}for(const px of[4,48,90])for(const py of[-17,17]){
ctx.fillStyle='#5a4030';ctx.beginPath();ctx.arc(px,py,4.4,0,TAU);ctx.fill();}
const bob=Math.sin(elapsed*1.8)*2.4;ctx.save();ctx.translate(112,26+bob);ctx.rotate(0.5+Math.sin(elapsed*1.3)*0.04);ctx.fillStyle='#b83a4a';
ctx.beginPath();ctx.moveTo(-30,0);ctx.quadraticCurveTo(0,17,32,0);ctx.quadraticCurveTo(0,-8,-30,0);ctx.fill();
ctx.fillStyle='#e8d7b4';ctx.beginPath();ctx.ellipse(0,0,24,6.4,0,0,TAU);ctx.fill();ctx.strokeStyle='#8a5f38';ctx.lineWidth=3;ctx.lineCap='round';
ctx.beginPath();ctx.moveTo(-6,-2);ctx.lineTo(-24,-16);ctx.stroke();ctx.restore();ctx.restore();}
