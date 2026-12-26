"use strict";
function castShadow(x,y,w,h){
ctx.fillStyle='rgba(20,36,30,.20)';ctx.beginPath();ctx.moveTo(x-w/2,y);ctx.lineTo(x+w/2,y);
ctx.lineTo(x+w/2+h*0.55,y+h*0.30);ctx.lineTo(x-w/2+h*0.55,y+h*0.30);ctx.closePath();ctx.fill();ellipse(x+w*0.18,y+5,w*0.52,10,'rgba(20,36,30,.22)');}
function drawDawnwatchTower(x,y){
const stage=restorationStage();ctx.save();ctx.translate(x,y);ctx.scale(1.72,1.72);castShadow(0,4,92,150);
ctx.fillStyle='#8d8578';ctx.beginPath();ctx.ellipse(0,4,52,14,0,0,TAU);ctx.fill();
ctx.fillStyle='#a89d8a';ctx.beginPath();ctx.ellipse(0,1,46,11,0,0,TAU);ctx.fill();
const wall=ctx.createLinearGradient(-36,0,36,0);wall.addColorStop(0,'#e8d7b4');wall.addColorStop(0.55,'#d9c5a2');wall.addColorStop(1,'#a98f6f');
ctx.fillStyle=wall;ctx.beginPath();ctx.moveTo(-34,2);ctx.lineTo(-30,-92);ctx.lineTo(30,-92);ctx.lineTo(34,2);ctx.closePath();ctx.fill();
ctx.strokeStyle='rgba(89,68,62,.30)';ctx.lineWidth=2;for(let i=0;i<7;i++){
const yy=-84+i*13;ctx.beginPath();ctx.moveTo(-31+i*0.4,yy);ctx.lineTo(31-i*0.4,yy);ctx.moveTo(i%2?-13:6,yy);ctx.lineTo(i%2?-13:6,yy+13);ctx.stroke();
}ctx.strokeStyle='rgba(70,52,48,.45)';ctx.lineWidth=2.4;
ctx.beginPath();ctx.moveTo(-34,2);ctx.lineTo(-30,-92);ctx.moveTo(34,2);ctx.lineTo(30,-92);ctx.stroke();
for(let i=0;i<9;i++){const ix=-30+hash2(i,4,101)*15,iy=-6-hash2(i,8,103)*74;
ctx.fillStyle='rgba(72,156,76,.85)';ctx.beginPath();ctx.arc(ix,iy,5.4,0,TAU);ctx.fill();}
ctx.fillStyle='#473447';ctx.beginPath();ctx.roundRect(-13,-36,26,38,[13,13,0,0]);ctx.fill();
ctx.fillStyle='#8c5135';ctx.beginPath();ctx.roundRect(-9,-31,18,33,[9,9,0,0]);ctx.fill();ctx.strokeStyle='rgba(60,34,20,.6)';ctx.lineWidth=1.6;
ctx.beginPath();ctx.moveTo(0,-31);ctx.lineTo(0,2);ctx.stroke();ctx.fillStyle='#ffe298';ctx.beginPath();ctx.arc(5,-15,2.4,0,TAU);ctx.fill();
drawLampPost(26,2,stage>=1);for(const[wx,wy]of[[-19,-72],[10,-72],[-5,-50]]){
ctx.fillStyle='#44384a';ctx.beginPath();ctx.roundRect(wx,wy,11,19,[5,5,2,2]);ctx.fill();ctx.fillStyle=stage>=1?'#ffd76e':'#5d6d8a';
ctx.beginPath();ctx.roundRect(wx+2,wy+2,7,15,[3,3,1,1]);ctx.fill();if(stage>=1)glowPoints.push({x:x+wx+5,y:y+wy+9,r:46,rgb:'255,190,90',alpha:0.5});}
ctx.fillStyle='#563646';ctx.fillRect(-43,-96,86,11);ctx.fillStyle='#a85e3c';ctx.fillRect(-41,-95,82,5);
for(let i=0;i<7;i++){ctx.fillStyle='#6b4632';ctx.fillRect(-38+i*12,-85,4,9);}
const wave=Math.sin(elapsed*2.6)*3;ctx.fillStyle='#b83a4a';ctx.beginPath();ctx.moveTo(24,-92);ctx.quadraticCurveTo(36,-80+wave,33,-58);
ctx.lineTo(27,-66);ctx.lineTo(21,-57);ctx.quadraticCurveTo(19,-78,17,-92);ctx.closePath();ctx.fill();
ctx.fillStyle='#ffd76e';ctx.beginPath();ctx.arc(26,-79+wave*0.4,5,0,TAU);ctx.fill();
const roof=ctx.createLinearGradient(-50,0,50,0);roof.addColorStop(0,'#ff9970');roof.addColorStop(0.45,'#e45d45');roof.addColorStop(1,'#9c3548');
ctx.fillStyle=roof;ctx.beginPath();ctx.moveTo(-50,-94);ctx.quadraticCurveTo(-18,-128,0,-152);
ctx.quadraticCurveTo(20,-128,50,-94);ctx.quadraticCurveTo(0,-84,-50,-94);ctx.fill();ctx.strokeStyle='rgba(120,40,50,.45)';ctx.lineWidth=2;
for(let i=1;i<4;i++){
ctx.beginPath();ctx.ellipse(0,-94-i*13,50-i*12,8,0,0.15,Math.PI-0.15);ctx.stroke();}ctx.fillStyle='#614448';ctx.fillRect(-2,-184,4,34);
ctx.fillStyle='#ffcf55';ctx.beginPath();ctx.moveTo(2,-183);ctx.lineTo(38,-176+Math.sin(elapsed*3)*3.4);ctx.lineTo(2,-166);ctx.closePath();ctx.fill();
if(stage>=1){
const beam=ctx.createLinearGradient(0,-460,0,-180);beam.addColorStop(0,'rgba(255,220,140,0)');beam.addColorStop(1,'rgba(255,220,140,.5)');
ctx.fillStyle=beam;ctx.beginPath();ctx.moveTo(-15,-460);ctx.lineTo(15,-460);ctx.lineTo(4,-180);ctx.lineTo(-4,-180);ctx.closePath();ctx.fill();
glowPoints.push({x,y:y-182,r:90,rgb:'255,210,110',alpha:0.75});}drawCrate(-46,-2,17);drawBarrel(44,-3);ctx.restore();
nameplate(x,y+62,PLACES.tower.name,'✦');}
function drawCrate(x,y,s){
ctx.save();ctx.translate(x,y);groundShadow(0,2,s*0.62,4.5,0.2);ctx.fillStyle='#b07f4a';ctx.fillRect(-s/2,-s,s,s);
ctx.fillStyle='#c9965c';ctx.fillRect(-s/2,-s,s,s*0.34);ctx.strokeStyle='rgba(90,58,30,.65)';ctx.lineWidth=2;ctx.strokeRect(-s/2,-s,s,s);
ctx.beginPath();ctx.moveTo(-s/2,-s);ctx.lineTo(s/2,0);ctx.moveTo(s/2,-s);ctx.lineTo(-s/2,0);ctx.stroke();ctx.restore();}
function drawBarrel(x,y){
ctx.save();ctx.translate(x,y);groundShadow(0,2,11,4,0.2);ctx.fillStyle='#8a5a33';ctx.beginPath();ctx.ellipse(0,-10,10.5,12,0,0,TAU);ctx.fill();
ctx.fillStyle='#a06a3c';ctx.beginPath();ctx.ellipse(-3,-12,6,9,0,0,TAU);ctx.fill();ctx.strokeStyle='rgba(60,38,20,.7)';ctx.lineWidth=2.2;
for(const yy of[-18,-10,-3]){ctx.beginPath();ctx.ellipse(0,yy,10.4,3.4,0,0.1,Math.PI-0.1);ctx.stroke();}ctx.restore();}
function drawLampPost(x,y,lit){
ctx.save();ctx.translate(x,y);groundShadow(0,2,8,3.4,0.2);ctx.fillStyle='#4a3b33';ctx.fillRect(-2,-44,4,44);ctx.fillRect(-8,-48,16,4);
ctx.fillStyle='#2e2a33';ctx.beginPath();ctx.roundRect(-7,-46,14,17,3);ctx.fill();ctx.fillStyle=lit?'#ffe2a0':'#8fa3bd';
ctx.beginPath();ctx.roundRect(-4.6,-43.6,9.2,12.4,2);ctx.fill();ctx.fillStyle='#2e2a33';
ctx.beginPath();ctx.moveTo(-9,-46);ctx.lineTo(0,-54);ctx.lineTo(9,-46);ctx.closePath();ctx.fill();ctx.restore();
if(lit)glowPoints.push({x,y:y-37,r:74,rgb:'255,196,96',alpha:0.62});}
function drawVillageHouse(h){
const x=h.tx*TILE,y=h.ty*TILE,w=h.w,wallH=w*0.52;ctx.save();ctx.translate(x,y);castShadow(0,4,w*1.04,wallH+w*0.42);
ctx.fillStyle='#9a8f7c';ctx.fillRect(-w/2-3,-12,w+6,14);
const wall=ctx.createLinearGradient(-w/2,0,w/2,0);wall.addColorStop(0,h.wall);wall.addColorStop(1,shade(h.wall,-34));
ctx.fillStyle=wall;ctx.fillRect(-w/2,-wallH,w,wallH);ctx.strokeStyle='rgba(96,64,40,.75)';ctx.lineWidth=4;ctx.strokeRect(-w/2,-wallH,w,wallH);
ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(-w/6,-wallH);ctx.lineTo(-w/6,0);ctx.moveTo(w/6,-wallH);ctx.lineTo(w/6,0);
ctx.moveTo(-w/2,-wallH*0.52);ctx.lineTo(w/2,-wallH*0.52);ctx.stroke();
ctx.fillStyle='#6b4632';ctx.beginPath();ctx.roundRect(-11,-34,22,34,[10,10,0,0]);ctx.fill();
ctx.fillStyle='#8a5a33';ctx.beginPath();ctx.roundRect(-8,-30,16,30,[7,7,0,0]);ctx.fill();
ctx.fillStyle='#ffd76e';ctx.beginPath();ctx.arc(4.6,-16,2.2,0,TAU);ctx.fill();ctx.fillStyle='#b9ac94';ctx.fillRect(-15,0,30,5);
for(const wx of[-w/2+13,w/2-27]){
ctx.fillStyle='#4a3b33';ctx.fillRect(wx,-wallH+12,15,18);ctx.fillStyle='#ffe2a0';ctx.fillRect(wx+2,-wallH+14,11,14);
ctx.fillStyle='#7a4a2b';ctx.fillRect(wx-1,-wallH+30,17,5);
ctx.fillStyle='#ff8fab';for(let i=0;i<4;i++){ctx.beginPath();ctx.arc(wx+2+i*4.4,-wallH+30,2.5,0,TAU);ctx.fill();}
glowPoints.push({x:x+wx+7,y:y-wallH+21,r:42,rgb:'255,196,96',alpha:0.42});}
const roofH=w*0.46,over=13;
const roof=ctx.createLinearGradient(-w/2-over,0,w/2+over,0);
roof.addColorStop(0,shade(h.roof,34));roof.addColorStop(0.5,h.roof);roof.addColorStop(1,shade(h.roof,-42));ctx.fillStyle=roof;ctx.beginPath();
ctx.moveTo(-w/2-over,-wallH+2);ctx.lineTo(0,-wallH-roofH);ctx.lineTo(w/2+over,-wallH+2);
ctx.quadraticCurveTo(0,-wallH+13,-w/2-over,-wallH+2);ctx.fill();ctx.strokeStyle='rgba(60,30,30,.35)';ctx.lineWidth=2;for(let i=1;i<4;i++){
const t=i/4,yy=-wallH-roofH*t+4;ctx.beginPath();ctx.moveTo(-(w/2+over)*(1-t*0.92),yy);
ctx.quadraticCurveTo(0,yy+9,(w/2+over)*(1-t*0.92),yy);ctx.stroke();}ctx.fillStyle=shade(h.roof,-52);ctx.fillRect(-7,-wallH-roofH-3,14,6);
const chx=w*0.27;ctx.fillStyle='#a89d8a';ctx.fillRect(chx,-wallH-roofH*0.78,13,26);
ctx.fillStyle='#8d8578';ctx.fillRect(chx-2,-wallH-roofH*0.78-4,17,6);
for(let i=0;i<3;i++){const ph=(elapsed*0.16+i*0.33+h.tx*0.13)%1;
ctx.fillStyle='rgba(245,248,252,'+(0.34*(1-ph))+')';
ctx.beginPath();ctx.arc(chx+6+ph*30,-wallH-roofH*0.78-12-ph*46,5+ph*11,0,TAU);ctx.fill();}if(h.sign){
const sx2=h.sign.length>3?-w/2-16:w/2+14;
ctx.strokeStyle='#5a4030';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(sx2+(sx2<0?18:-18),-wallH+4);ctx.lineTo(sx2,-wallH+4);ctx.stroke();
ctx.font='700 12px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';
const tw=ctx.measureText(h.sign).width+16;ctx.fillStyle='#6b4632';ctx.beginPath();ctx.roundRect(sx2-tw/2,-wallH+8,tw,21,5);ctx.fill();
ctx.fillStyle='#ffe9a8';ctx.fillText(h.sign,sx2,-wallH+19);}
if(h.sign==='Guildhall'){
ctx.fillStyle='#ffd76e';ctx.beginPath();ctx.arc(0,-wallH-roofH*0.42,15,0,TAU);ctx.fill();
ctx.strokeStyle='#7a5230';ctx.lineWidth=3;ctx.stroke();ctx.strokeStyle='#55340c';ctx.lineWidth=2.6;ctx.lineCap='round';
ctx.beginPath();ctx.moveTo(0,-wallH-roofH*0.42);ctx.lineTo(0,-wallH-roofH*0.42-9);
ctx.moveTo(0,-wallH-roofH*0.42);ctx.lineTo(7,-wallH-roofH*0.42+3);ctx.stroke();
ctx.fillStyle='#aef4ff';ctx.beginPath();ctx.arc(0,-wallH+24,10,0,TAU);ctx.fill();
ctx.strokeStyle='#ffd76e';ctx.lineWidth=2.6;ctx.stroke();
for(const bx of[-w/2+8,w/2-8]){ctx.fillStyle='#3d6fd8';ctx.beginPath();
ctx.moveTo(bx-8,-wallH+8);ctx.lineTo(bx+8,-wallH+8);ctx.lineTo(bx+8,-wallH+40);
ctx.lineTo(bx,-wallH+32);ctx.lineTo(bx-8,-wallH+40);ctx.closePath();ctx.fill();
ctx.fillStyle='#ffd76e';ctx.beginPath();ctx.arc(bx,-wallH+20,3.6,0,TAU);ctx.fill();}
glowPoints.push({x,y:y-wallH+24,r:64,rgb:'140,232,255',alpha:0.5});}ctx.restore();}
function drawVillageWell(x,y){
ctx.save();ctx.translate(x,y);ctx.scale(1.3,1.3);castShadow(0,4,64,70);ctx.fillStyle='#8d8578';ctx.beginPath();ctx.ellipse(0,0,30,13,0,0,TAU);ctx.fill();
ctx.fillStyle='#a89d8a';ctx.beginPath();ctx.ellipse(0,-7,29,12,0,0,TAU);ctx.fill();
ctx.fillStyle='#2b5f8a';ctx.beginPath();ctx.ellipse(0,-8,21,8.4,0,0,TAU);ctx.fill();ctx.strokeStyle='rgba(190,240,255,.7)';ctx.lineWidth=2;
ctx.beginPath();ctx.ellipse(-4,-9,11,4,0,0.4,2.6);ctx.stroke();ctx.fillStyle='#6b4632';ctx.fillRect(-27,-52,5,46);ctx.fillRect(22,-52,5,46);
ctx.fillStyle='#b83a4a';ctx.beginPath();ctx.moveTo(-36,-50);ctx.lineTo(0,-72);ctx.lineTo(36,-50);ctx.quadraticCurveTo(0,-42,-36,-50);ctx.fill();
ctx.strokeStyle='#5a4030';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(-24,-46);ctx.lineTo(24,-46);ctx.stroke();
ctx.strokeStyle='rgba(240,230,210,.9)';ctx.lineWidth=1.8;ctx.beginPath();ctx.moveTo(0,-46);ctx.lineTo(0,-26);ctx.stroke();
ctx.fillStyle='#8a5a33';ctx.beginPath();ctx.moveTo(-7,-26);ctx.lineTo(7,-26);ctx.lineTo(5,-15);ctx.lineTo(-5,-15);ctx.closePath();ctx.fill();
ctx.restore();}
function drawMarketStall(x,y,awning){
ctx.save();ctx.translate(x,y);castShadow(0,4,84,66);ctx.fillStyle='#8a5a33';ctx.fillRect(-38,-26,76,26);
ctx.fillStyle='#a06a3c';ctx.fillRect(-38,-26,76,8);
const goods=['#ff6b6b','#ffd76e','#7ec850','#ff9d3c','#c39bff'];for(let i=0;i<5;i++){
ctx.fillStyle=goods[i];for(let k=0;k<3;k++){ctx.beginPath();ctx.arc(-28+i*14+(k%2)*5,-30-Math.floor(k/2)*6,5,0,TAU);ctx.fill();}}
ctx.fillStyle='#6b4632';ctx.fillRect(-40,-66,4.4,42);ctx.fillRect(36,-66,4.4,42);for(let i=0;i<6;i++){
ctx.fillStyle=i%2?'#fdf6e8':awning;
const ax=-46+i*15.4;ctx.beginPath();ctx.moveTo(ax,-64);ctx.lineTo(ax+15.4,-64);ctx.lineTo(ax+12,-46);
ctx.quadraticCurveTo(ax+7.7,-41,ax+3.4,-46);ctx.closePath();ctx.fill();}ctx.restore();}
function drawSignpost(x,y,lines){
ctx.save();ctx.translate(x,y);groundShadow(0,2,12,4.4,0.22);ctx.fillStyle='#5a4030';ctx.fillRect(-3,-52,6,52);
ctx.fillStyle='#ffd76e';ctx.beginPath();ctx.arc(0,-55,4.6,0,TAU);ctx.fill();ctx.font='800 11.5px system-ui';ctx.textBaseline='middle';
lines.forEach((ln,i)=>{
const dir=ln[0]==='←'?-1:1;
const tw=ctx.measureText(ln).width+18;ctx.fillStyle='#7a5230';ctx.beginPath();
const bx=dir>0?2:-2-tw,by=-50+i*19;ctx.roundRect(bx,by,tw,16.5,4);ctx.fill();ctx.strokeStyle='rgba(60,38,20,.6)';ctx.lineWidth=1.6;ctx.stroke();
ctx.fillStyle='#ffeec4';ctx.textAlign='center';ctx.fillText(ln,bx+tw/2,by+8.6);});ctx.restore();}
function drawSunwindMill(x,y){
ctx.save();ctx.translate(x,y);castShadow(0,4,96,168);ctx.fillStyle='#8d8578';ctx.beginPath();ctx.ellipse(0,4,50,13,0,0,TAU);ctx.fill();
const wall=ctx.createLinearGradient(-38,0,38,0);wall.addColorStop(0,'#f7ecd4');wall.addColorStop(0.6,'#e8d7b4');wall.addColorStop(1,'#b39a72');
ctx.fillStyle=wall;ctx.beginPath();ctx.moveTo(-38,2);ctx.lineTo(-24,-104);ctx.lineTo(24,-104);ctx.lineTo(38,2);ctx.closePath();ctx.fill();
ctx.strokeStyle='rgba(96,64,40,.55)';ctx.lineWidth=3;
for(const yy of[-78,-50,-22]){ctx.beginPath();ctx.moveTo(-34+(yy+104)*0.13,yy);ctx.lineTo(34-(yy+104)*0.13,yy);ctx.stroke();}
ctx.fillStyle='#6b4632';ctx.beginPath();ctx.roundRect(-11,-36,22,38,[10,10,0,0]);ctx.fill();ctx.fillStyle='#ffe2a0';ctx.fillRect(-6,-88,12,16);
ctx.strokeStyle='#4a3b33';ctx.lineWidth=2.4;ctx.strokeRect(-6,-88,12,16);glowPoints.push({x,y:y-80,r:44,rgb:'255,196,96',alpha:0.45});
ctx.fillStyle='#a8763e';ctx.beginPath();ctx.moveTo(-34,-102);ctx.quadraticCurveTo(0,-140,34,-102);ctx.quadraticCurveTo(0,-92,-34,-102);ctx.fill();
ctx.strokeStyle='rgba(110,72,32,.55)';ctx.lineWidth=2;
for(let i=-3;i<=3;i++){ctx.beginPath();ctx.moveTo(i*8,-128+Math.abs(i)*4);ctx.lineTo(i*10.5,-100);ctx.stroke();}
ctx.save();ctx.translate(0,-116);ctx.rotate(elapsed*(restorationStage()>=2?1.2:0.42));for(let i=0;i<4;i++){
ctx.save();ctx.rotate(i*Math.PI/2);ctx.strokeStyle='#6b4632';ctx.lineWidth=4.4;ctx.lineCap='round';
ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-88);ctx.stroke();ctx.fillStyle='rgba(253,246,232,.94)';
ctx.beginPath();ctx.moveTo(3,-84);ctx.lineTo(27,-76);ctx.lineTo(24,-34);ctx.lineTo(3,-40);ctx.closePath();ctx.fill();
ctx.strokeStyle='rgba(140,110,70,.6)';ctx.lineWidth=1.8;ctx.stroke();ctx.beginPath();ctx.moveTo(4,-62);ctx.lineTo(26,-56);ctx.stroke();ctx.restore();
}ctx.fillStyle='#ffd76e';ctx.beginPath();ctx.arc(0,0,8,0,TAU);ctx.fill();ctx.strokeStyle='#8a5a33';ctx.lineWidth=2.6;ctx.stroke();ctx.restore();
drawCrate(-50,-2,18);drawBarrel(48,-3);ctx.restore();nameplate(x,y+30,PLACES.windmill.name,'✦');}
function drawSakuraShrine(x,y){
const stage=restorationStage();ctx.save();ctx.translate(x,y);castShadow(0,6,210,120);
const red=ctx.createLinearGradient(-90,0,90,0);red.addColorStop(0,'#e0584a');red.addColorStop(0.6,'#c73e3a');red.addColorStop(1,'#93303c');
ctx.fillStyle=red;for(const px of[-62,62]){ctx.beginPath();ctx.roundRect(px-9,-104,18,108,6);ctx.fill();}ctx.beginPath();
ctx.moveTo(-96,-118);ctx.quadraticCurveTo(0,-104,96,-118);ctx.lineTo(92,-100);ctx.quadraticCurveTo(0,-88,-92,-100);ctx.closePath();ctx.fill();
ctx.fillRect(-78,-84,156,12);ctx.fillRect(-6,-104,12,32);ctx.fillStyle='#ffd76e';ctx.beginPath();ctx.arc(0,-88,6.4,0,TAU);ctx.fill();
ctx.strokeStyle='#e8d9ae';ctx.lineWidth=5;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-58,-70);ctx.quadraticCurveTo(0,-56,58,-70);ctx.stroke();
ctx.fillStyle='#fdf6e8';for(const px of[-36,-12,12,36]){
const sw=Math.sin(elapsed*2.2+px)*2.4;ctx.beginPath();ctx.moveTo(px-4,-64);ctx.lineTo(px+4,-64);ctx.lineTo(px+sw,-46);ctx.closePath();ctx.fill();}
ctx.fillStyle='#7a5230';ctx.fillRect(-24,26,48,24);ctx.fillStyle='#96683c';ctx.fillRect(-27,20,54,9);
ctx.strokeStyle='rgba(60,38,20,.7)';ctx.lineWidth=2.4;
for(let i=0;i<5;i++){ctx.beginPath();ctx.moveTo(-18+i*9,21);ctx.lineTo(-18+i*9,29);ctx.stroke();}
ctx.fillStyle='#ffd76e';ctx.beginPath();ctx.arc(0,14,4.4,0,TAU);ctx.fill();
for(const[lx,ly]of[[-92,34],[92,34],[-92,-34],[92,-34]])drawStoneLantern(x+lx,y+ly,stage>=3);if(stage>=3){
const beam=ctx.createLinearGradient(0,-420,0,-110);beam.addColorStop(0,'rgba(255,170,200,0)');beam.addColorStop(1,'rgba(255,170,200,.45)');
ctx.fillStyle=beam;ctx.beginPath();ctx.moveTo(-13,-420);ctx.lineTo(13,-420);ctx.lineTo(4,-110);ctx.lineTo(-4,-110);ctx.closePath();ctx.fill();
glowPoints.push({x,y:y-112,r:96,rgb:'255,170,200',alpha:0.7});}ctx.restore();nameplate(x,y+78,PLACES.shrine.name,'✦');}
function drawStoneLantern(x,y,bright){
ctx.save();ctx.translate(x,y);groundShadow(0,2,15,5,0.22);ctx.fillStyle='#9a958c';ctx.fillRect(-4,-30,8,30);
ctx.fillStyle='#b5aea2';ctx.beginPath();ctx.roundRect(-11,-46,22,18,4);ctx.fill();ctx.fillStyle=bright?'#ffe9a8':'#ffd9a0';
ctx.beginPath();ctx.roundRect(-6.4,-42.4,12.8,11,3);ctx.fill();ctx.fillStyle='#8d887e';
ctx.beginPath();ctx.moveTo(-16,-46);ctx.lineTo(0,-60);ctx.lineTo(16,-46);ctx.closePath();ctx.fill();
ctx.beginPath();ctx.arc(0,-62,4,0,TAU);ctx.fill();ctx.fillStyle='#8d887e';ctx.beginPath();ctx.ellipse(0,1,13,4.6,0,0,TAU);ctx.fill();ctx.restore();
glowPoints.push({x,y:y-37,r:bright?86:58,rgb:'255,205,120',alpha:bright?0.72:0.5});}
function drawMistfall(x,y){
ctx.save();ctx.translate(x,y);castShadow(0,26,250,90);
const cliff=[[-128,30],[-112,-52],[-70,-96],[-18,-116],[38,-108],[88,-78],[122,-30],[128,30]];ctx.fillStyle='#7e8198';
ctx.beginPath();cliff.forEach((pt,i)=>i?ctx.lineTo(pt[0],pt[1]):ctx.moveTo(pt[0],pt[1]));ctx.closePath();ctx.fill();ctx.fillStyle='#979bb2';
ctx.beginPath();ctx.moveTo(-112,-52);ctx.lineTo(-70,-96);ctx.lineTo(-18,-116);ctx.lineTo(-6,-40);ctx.lineTo(-52,8);ctx.lineTo(-96,16);ctx.closePath();ctx.fill();
ctx.fillStyle='#666a84';
ctx.beginPath();ctx.moveTo(38,-108);ctx.lineTo(88,-78);ctx.lineTo(122,-30);ctx.lineTo(96,22);ctx.lineTo(52,-16);ctx.closePath();ctx.fill();
for(let i=0;i<10;i++){const mx=-104+hash2(i,6,111)*208,my=-104+hash2(i,9,113)*40;
ctx.fillStyle='rgba(72,156,76,.85)';ctx.beginPath();ctx.arc(mx,my,6+hash2(i,3,115)*7,0,TAU);ctx.fill();}
for(const[fx,fw]of[[-26,30],[6,40],[38,24]]){
const grad=ctx.createLinearGradient(0,-112,0,44);grad.addColorStop(0,'rgba(190,240,255,.92)');grad.addColorStop(1,'rgba(120,205,245,.75)');
ctx.fillStyle=grad;ctx.beginPath();ctx.moveTo(fx-fw/2,-110);ctx.quadraticCurveTo(fx-fw/2-4,-20,fx-fw/2-8,42);
ctx.lineTo(fx+fw/2+8,42);ctx.quadraticCurveTo(fx+fw/2+4,-20,fx+fw/2,-110);ctx.closePath();ctx.fill();
ctx.strokeStyle='rgba(255,255,255,.75)';ctx.lineWidth=2.6;ctx.lineCap='round';ctx.setLineDash([16,22]);ctx.lineDashOffset=-elapsed*190-fx*3;
for(let i=-1;i<=1;i++){
ctx.beginPath();ctx.moveTo(fx+i*fw*0.28,-106);ctx.lineTo(fx+i*fw*0.34,38);ctx.stroke();}ctx.setLineDash([]);}for(let i=0;i<9;i++){
const ph=(elapsed*0.5+i*0.17)%1;ctx.fillStyle='rgba(255,255,255,'+(0.30*(1-ph))+')';
ctx.beginPath();ctx.ellipse(-34+i*12+Math.sin(elapsed+i)*5,40-ph*30,13+ph*20,6+ph*8,0,0,TAU);ctx.fill();}
if(daylight()>0.45){
const cols=['255,120,120','255,190,90','255,240,150','140,230,160','130,190,255'];ctx.lineWidth=5;cols.forEach((c,i)=>{
ctx.strokeStyle='rgba('+c+',.20)';ctx.beginPath();ctx.arc(6,52,96-i*6,Math.PI*1.08,Math.PI*1.92);ctx.stroke();});}ctx.restore();
nameplate(x-118,y+66,PLACES.falls.name,'✦');}
function drawWoodenBridge(b){
const x=b.tx*TILE,y=b.ty*TILE;ctx.save();ctx.translate(x,y);ctx.rotate(b.ang);ctx.fillStyle='rgba(16,40,60,.30)';
ctx.beginPath();ctx.roundRect(-b.len/2+8,-16,b.len,44,12);ctx.fill();for(let i=0;i<11;i++){
const t=i/10,px=-b.len/2+t*b.len;
const lift=Math.sin(t*Math.PI)*13;ctx.fillStyle=i%2?'#a8763e':'#96683c';
ctx.beginPath();ctx.roundRect(px-b.len/22,-25-lift,b.len/11-2,50,4);ctx.fill();ctx.fillStyle='rgba(255,230,190,.28)';
ctx.fillRect(px-b.len/22,-25-lift,b.len/11-2,7);}for(const side of[-27,27]){
ctx.strokeStyle='#6b4632';ctx.lineWidth=5;ctx.lineCap='round';ctx.beginPath();for(let i=0;i<=10;i++){
const t=i/10,px=-b.len/2+t*b.len,lift=Math.sin(t*Math.PI)*13;if(i===0)ctx.moveTo(px,side-lift-17);else ctx.lineTo(px,side-lift-17);}ctx.stroke();
for(let i=0;i<=5;i++){
const t=i/5,px=-b.len/2+t*b.len,lift=Math.sin(t*Math.PI)*13;ctx.fillStyle='#5a4030';ctx.fillRect(px-3,side-lift-20,6,24);
ctx.fillStyle='#ffd76e';ctx.beginPath();ctx.arc(px,side-lift-21,3.2,0,TAU);ctx.fill();}}ctx.restore();}
function drawFrostspireSanctuary(x,y){
const stage=restorationStage();ctx.save();ctx.translate(x,y);ctx.scale(1.18,1.18);castShadow(0,8,230,170);
for(const sx of[-88,88]){ctx.fillStyle='#aebbd2';ctx.fillRect(sx-17,-108,34,108);
ctx.fillStyle='#8d99b2';ctx.fillRect(sx+6,-108,11,108);
const tg=ctx.createLinearGradient(sx-26,0,sx+26,0);tg.addColorStop(0,'#6fb7e8');tg.addColorStop(1,'#274b9f');
ctx.fillStyle=tg;ctx.beginPath();ctx.moveTo(sx-26,-104);ctx.quadraticCurveTo(sx,-148,sx+26,-104);
ctx.quadraticCurveTo(sx,-94,sx-26,-104);ctx.fill();
ctx.fillStyle='rgba(255,255,255,.9)';ctx.beginPath();ctx.ellipse(sx-4,-122,13,5,-0.3,0,TAU);ctx.fill();
ctx.fillStyle=stage>=3?'#ffd76e':'#6d87ad';ctx.beginPath();ctx.roundRect(sx-5,-84,10,20,[5,5,2,2]);ctx.fill();
if(stage>=3)glowPoints.push({x:x+sx*1.18,y:y-88,r:48,rgb:'255,196,96',alpha:0.5});}
ctx.fillStyle='#8d99b2';ctx.beginPath();ctx.ellipse(0,6,122,40,0,0,TAU);ctx.fill();
ctx.fillStyle='#aab6cc';ctx.beginPath();ctx.ellipse(0,-2,112,35,0,0,TAU);ctx.fill();
ctx.fillStyle='#e9f2fa';ctx.beginPath();ctx.ellipse(-16,-8,82,24,0,0,TAU);ctx.fill();for(let i=0;i<4;i++){
ctx.fillStyle=i%2?'#9aa7bf':'#aebbd2';ctx.fillRect(-30+i*2,26+i*13,60-i*4,12);
ctx.fillStyle='rgba(255,255,255,.75)';ctx.fillRect(-30+i*2,26+i*13,60-i*4,3.4);}
const wall=ctx.createLinearGradient(-64,0,64,0);wall.addColorStop(0,'#cfd9e8');wall.addColorStop(0.6,'#aebbd2');wall.addColorStop(1,'#7e8ca8');
ctx.fillStyle=wall;ctx.fillRect(-62,-86,124,86);ctx.strokeStyle='rgba(70,82,110,.5)';ctx.lineWidth=2.2;
for(let i=0;i<5;i++){ctx.beginPath();ctx.moveTo(-62,-70+i*16);ctx.lineTo(62,-70+i*16);ctx.stroke();}
for(const px of[-62,50]){ctx.fillStyle='#8d99b2';ctx.fillRect(px,-92,12,92);}
const roof=ctx.createLinearGradient(-84,0,84,0);roof.addColorStop(0,'#6fb7e8');roof.addColorStop(0.5,'#3d7bd6');roof.addColorStop(1,'#274b9f');
ctx.fillStyle=roof;ctx.beginPath();ctx.moveTo(-84,-84);ctx.quadraticCurveTo(-30,-128,0,-168);
ctx.quadraticCurveTo(30,-128,84,-84);ctx.quadraticCurveTo(0,-72,-84,-84);ctx.fill();ctx.fillStyle='rgba(255,255,255,.88)';
ctx.beginPath();ctx.moveTo(-58,-102);ctx.quadraticCurveTo(-24,-132,0,-164);
ctx.quadraticCurveTo(10,-134,30,-110);ctx.quadraticCurveTo(-14,-98,-58,-102);ctx.fill();ctx.strokeStyle='rgba(30,60,120,.4)';ctx.lineWidth=2;
for(let i=1;i<4;i++){ctx.beginPath();ctx.ellipse(0,-84-i*17,84-i*19,9,0,0.15,Math.PI-0.15);ctx.stroke();}
ctx.fillStyle='#2e3a56';ctx.beginPath();ctx.roundRect(-17,-52,34,52,[16,16,0,0]);ctx.fill();
ctx.fillStyle='#4a5a7d';ctx.beginPath();ctx.roundRect(-12,-46,24,46,[11,11,0,0]);ctx.fill();
const runeLit=stage>=4;ctx.fillStyle=runeLit?'#aef4ff':'#5d7ea8';ctx.beginPath();ctx.arc(0,-70,13,0,TAU);ctx.fill();
ctx.strokeStyle=runeLit?'#e6fbff':'#38506e';ctx.lineWidth=2.6;
ctx.beginPath();ctx.moveTo(0,-81);ctx.lineTo(9,-70);ctx.lineTo(0,-59);ctx.lineTo(-9,-70);ctx.closePath();ctx.stroke();
ctx.beginPath();ctx.moveTo(0,-81);ctx.lineTo(0,-59);ctx.stroke();if(runeLit)glowPoints.push({x,y:y-70,r:110,rgb:'140,232,255',alpha:0.8});
for(const wx of[-46,34]){
ctx.fillStyle='#2e3a56';ctx.beginPath();ctx.roundRect(wx,-64,12,24,[6,6,2,2]);ctx.fill();ctx.fillStyle=stage>=3?'#ffd76e':'#6d87ad';
ctx.beginPath();ctx.roundRect(wx+2,-62,8,20,[4,4,1,1]);ctx.fill();if(stage>=3)glowPoints.push({x:x+wx+6,y:y-52,r:46,rgb:'255,196,96',alpha:0.5});}
const bobC=Math.sin(elapsed*1.8)*4;drawGlow(0,-186+bobC,66,'140,232,255',0.8);
ctx.fillStyle='#aef4ff';ctx.beginPath();ctx.moveTo(0,-214+bobC);ctx.lineTo(14,-186+bobC);
ctx.lineTo(0,-158+bobC);ctx.lineTo(-14,-186+bobC);ctx.closePath();ctx.fill();
ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(0,-214+bobC);ctx.lineTo(6,-186+bobC);
ctx.lineTo(0,-168+bobC);ctx.lineTo(-6,-186+bobC);ctx.closePath();ctx.fill();
ctx.strokeStyle='rgba(174,244,255,.8)';ctx.lineWidth=2;
ctx.beginPath();ctx.ellipse(0,-186+bobC,26,8,0,0,TAU);ctx.stroke();
if(stage>=4){
const beam=ctx.createLinearGradient(0,-480,0,-190);beam.addColorStop(0,'rgba(160,240,255,0)');beam.addColorStop(1,'rgba(160,240,255,.55)');
ctx.fillStyle=beam;ctx.beginPath();ctx.moveTo(-15,-480);ctx.lineTo(15,-480);ctx.lineTo(4,-190);ctx.lineTo(-4,-190);ctx.closePath();ctx.fill();}
ctx.restore();nameplate(x,y+114,PLACES.frostspire.name,'✦');}
function drawCampfire(x,y){
ctx.save();ctx.translate(x,y);groundShadow(0,4,30,9,0.2);
for(let i=0;i<8;i++){const a=i*TAU/8;ctx.fillStyle='#9aa7bf';
ctx.beginPath();ctx.arc(Math.cos(a)*22,Math.sin(a)*8.4+2,5.4,0,TAU);ctx.fill();}
ctx.strokeStyle='#6b4632';ctx.lineWidth=5.4;ctx.lineCap='round';
ctx.beginPath();ctx.moveTo(-13,3);ctx.lineTo(12,-3);ctx.moveTo(-11,-3);ctx.lineTo(13,3);ctx.stroke();for(let i=0;i<3;i++){
const fh=[34,25,16][i]+Math.sin(elapsed*9+i*2.1)*4.4;ctx.fillStyle=['rgba(255,120,50,.92)','rgba(255,180,70,.95)','rgba(255,236,170,.98)'][i];
ctx.beginPath();ctx.moveTo(-9+i*3.4,1);ctx.quadraticCurveTo(-6+i*3+Math.sin(elapsed*7+i)*3,-fh*0.55,Math.sin(elapsed*5.4+i*1.7)*4,-fh);
ctx.quadraticCurveTo(7-i*3,-fh*0.5,9-i*3.4,1);ctx.closePath();ctx.fill();}ctx.restore();
glowPoints.push({x,y:y-14,r:104,rgb:'255,170,80',alpha:0.72});}
function drawBannerPole(x,y,color){
ctx.save();ctx.translate(x,y);groundShadow(0,2,10,4,0.2);ctx.fillStyle='#5a4030';ctx.fillRect(-2.4,-78,4.8,78);
ctx.fillStyle='#ffd76e';ctx.beginPath();ctx.arc(0,-81,4,0,TAU);ctx.fill();
const sw=Math.sin(elapsed*2.8+x*0.01)*4;ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(2,-78);ctx.quadraticCurveTo(24,-72+sw,30,-58+sw);
ctx.lineTo(16,-62);ctx.lineTo(24,-48+sw);ctx.quadraticCurveTo(10,-52,2,-50);ctx.closePath();ctx.fill();
ctx.fillStyle='rgba(255,255,255,.85)';ctx.beginPath();ctx.arc(13,-64+sw*0.5,3.6,0,TAU);ctx.fill();ctx.restore();}
function drawArenaPillar(x,y,h){
ctx.save();ctx.translate(x,y);castShadow(0,4,44,90*h);
ctx.fillStyle='#8d99b2';ctx.beginPath();ctx.ellipse(0,2,26,8,0,0,TAU);ctx.fill();
const grad=ctx.createLinearGradient(-14,0,14,0);grad.addColorStop(0,'#cfd9e8');
grad.addColorStop(1,'#7e8ca8');ctx.fillStyle=grad;ctx.fillRect(-13,-86*h,26,86*h);
ctx.strokeStyle='rgba(70,82,110,.55)';ctx.lineWidth=2;
for(let i=1;i<5;i++){ctx.beginPath();ctx.moveTo(-13,-86*h+i*17*h);ctx.lineTo(13,-86*h+i*17*h);ctx.stroke();}
ctx.fillStyle='#aebbd2';ctx.beginPath();ctx.moveTo(-17,-86*h);ctx.lineTo(0,-102*h);
ctx.lineTo(17,-86*h);ctx.lineTo(10,-80*h);ctx.lineTo(-10,-80*h);ctx.closePath();ctx.fill();
ctx.fillStyle='rgba(255,255,255,.92)';ctx.beginPath();ctx.ellipse(0,-94*h,14,4.6,-0.14,0,TAU);ctx.fill();
ctx.fillStyle=restorationStage()>=4?'#aef4ff':'#5d7ea8';ctx.font='15px serif';ctx.textAlign='center';
ctx.fillText('✦',0,-44*h);ctx.restore();
if(restorationStage()>=4)glowPoints.push({x,y:y-44*h,r:52,rgb:'140,232,255',alpha:0.55});}
