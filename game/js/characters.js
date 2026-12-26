"use strict";
function drawHeroCharacter(x,y,facing,hop,hurt){
ctx.fillStyle='rgba(16,34,40,.30)';ctx.beginPath();ctx.ellipse(x+9,y+21,19,6.4,0.24,0,TAU);ctx.fill();
const moving=Math.abs(state.hop)>0.6;
const step=moving?Math.sin(state.walkPhase):0;
const by=y-hop+(moving?0:Math.sin(elapsed*2.2)*1.1);ctx.save();ctx.translate(x,by);ctx.scale(facing,1);
const flutter=Math.sin(elapsed*5.2)*3+(moving?5:0);
const cape=ctx.createLinearGradient(0,-30,0,22);cape.addColorStop(0,hurt?'#ff8fa0':'#2f66c4');cape.addColorStop(1,hurt?'#d64560':'#1d3f86');
ctx.fillStyle=cape;ctx.beginPath();ctx.moveTo(-3,-27);ctx.quadraticCurveTo(-24-flutter,-8,-19-flutter,19);ctx.quadraticCurveTo(-9,13,-4,20);
ctx.quadraticCurveTo(1,12,5,19);ctx.quadraticCurveTo(9,-4,6,-26);ctx.closePath();ctx.fill();ctx.strokeStyle='#ffd76e';ctx.lineWidth=2.2;
ctx.beginPath();ctx.moveTo(-19-flutter,19);ctx.quadraticCurveTo(-9,13,-4,20);ctx.quadraticCurveTo(1,12,5,19);ctx.stroke();
ctx.strokeStyle='#4a3428';ctx.lineWidth=6.4;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-4,8);ctx.lineTo(-5+step*8,19);ctx.stroke();
ctx.beginPath();ctx.moveTo(5,8);ctx.lineTo(6-step*8,19);ctx.stroke();ctx.fillStyle='#6b4632';
ctx.beginPath();ctx.ellipse(-4+step*8,20,6.4,3.6,0,0,TAU);ctx.fill();ctx.beginPath();ctx.ellipse(7-step*8,20,6.4,3.6,0,0,TAU);ctx.fill();
const tunic=ctx.createLinearGradient(0,-28,0,14);tunic.addColorStop(0,hurt?'#ffb3c0':'#3d8fd6');tunic.addColorStop(1,hurt?'#e56b8c':'#2b5ea8');
ctx.fillStyle=tunic;ctx.beginPath();ctx.moveTo(-12,13);ctx.quadraticCurveTo(-14,-16,-6,-26);ctx.lineTo(9,-26);ctx.quadraticCurveTo(15,-12,13,13);
ctx.quadraticCurveTo(0,18,-12,13);ctx.fill();ctx.strokeStyle='rgba(20,44,86,.55)';ctx.lineWidth=2;ctx.stroke();
ctx.fillStyle='#8a5a33';ctx.fillRect(-12,3,25,5.4);ctx.fillStyle='#ffd76e';ctx.beginPath();ctx.arc(1,5.7,3.6,0,TAU);ctx.fill();
ctx.strokeStyle='#8a5a33';ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(1,2.4);ctx.lineTo(1,9);ctx.moveTo(-2.2,5.7);ctx.lineTo(4.2,5.7);ctx.stroke();
ctx.fillStyle='#c98d4b';ctx.beginPath();ctx.roundRect(-16,7,11,10,3);ctx.fill();ctx.fillStyle='#a8763e';ctx.fillRect(-16,7,11,4);
ctx.fillStyle='#aef4ff';ctx.beginPath();ctx.moveTo(2,-19);ctx.lineTo(6,-13);ctx.lineTo(2,-7);ctx.lineTo(-2,-13);ctx.closePath();ctx.fill();
ctx.strokeStyle='#ffd76e';ctx.lineWidth=1.4;ctx.stroke();
if(restorationStage()>=1){ctx.strokeStyle='rgba(255,215,110,.95)';ctx.lineWidth=1.8;
for(let i=0;i<4;i++){ctx.beginPath();ctx.arc(2,-13,8.6,i*1.571+elapsed*0.8,i*1.571+elapsed*0.8+1.05);ctx.stroke();}}
const scarf=ctx.createLinearGradient(-34,0,8,0);scarf.addColorStop(0,'#ff9d3c');scarf.addColorStop(1,'#ffd76e');
ctx.fillStyle=scarf;ctx.beginPath();ctx.moveTo(-6,-27);
ctx.quadraticCurveTo(-28-flutter,-26+Math.sin(elapsed*6)*2.6,-40-flutter,-12+Math.sin(elapsed*5)*3);
ctx.quadraticCurveTo(-30-flutter,-8,-20,-13);ctx.quadraticCurveTo(-12,-16,-8,-19);ctx.closePath();ctx.fill();
ctx.strokeStyle='rgba(160,90,20,.55)';ctx.lineWidth=1.6;ctx.stroke();
ctx.fillStyle='#ffcf55';ctx.beginPath();ctx.ellipse(1,-26,10.4,5.4,-0.14,0,TAU);ctx.fill();
ctx.fillStyle='#ffd9b3';ctx.beginPath();ctx.arc(2,-36,12.4,0,TAU);ctx.fill();ctx.fillStyle='#5a3a26';
ctx.beginPath();ctx.arc(0,-40,12.8,Math.PI*0.92,Math.PI*2.02);ctx.fill();ctx.beginPath();ctx.moveTo(-11,-42);ctx.quadraticCurveTo(-4,-54,5,-51);
ctx.quadraticCurveTo(13,-49,14,-40);ctx.quadraticCurveTo(7,-45,1,-43);ctx.quadraticCurveTo(-6,-45,-11,-42);ctx.fill();
ctx.strokeStyle='#ffd76e';ctx.lineWidth=2.6;ctx.beginPath();ctx.arc(2,-39,12.2,Math.PI*1.12,Math.PI*1.88);ctx.stroke();ctx.fillStyle='#26304a';
ctx.beginPath();ctx.arc(0,-34.6,2,0,TAU);ctx.fill();ctx.beginPath();ctx.arc(8.4,-34.6,2,0,TAU);ctx.fill();ctx.fillStyle='#fff';
ctx.beginPath();ctx.arc(0.7,-35.4,0.8,0,TAU);ctx.fill();ctx.beginPath();ctx.arc(9.1,-35.4,0.8,0,TAU);ctx.fill();
ctx.fillStyle='rgba(255,150,150,.55)';ctx.beginPath();ctx.ellipse(-4.4,-30.4,3.4,2.2,0,0,TAU);ctx.fill();
ctx.strokeStyle='#a8663c';ctx.lineWidth=1.8;ctx.lineCap='round';ctx.beginPath();ctx.arc(4.6,-29.6,3.4,0.25,Math.PI-0.7);ctx.stroke();if(swingT>0){
const p=1-swingT/0.22;for(let i=0;i<3;i++){
ctx.strokeStyle=i===0?'rgba(255,246,200,'+(0.95*(1-p))+')':'rgba(255,190,70,'+(0.75*(1-p)*(1-i*0.3))+')';ctx.lineWidth=15-i*3.6;ctx.lineCap='round';
ctx.beginPath();ctx.arc(2,-12,58-i*6,-1.65+p*2.5-i*0.24,-0.75+p*2.5-i*0.24);ctx.stroke();}ctx.save();ctx.translate(9,-14);ctx.rotate(-1.25+p*2.5);
ctx.fillStyle='#eef7ff';ctx.beginPath();
ctx.moveTo(8,-3);ctx.lineTo(52,-1.6);ctx.lineTo(60,0);ctx.lineTo(52,2.4);ctx.lineTo(8,3);ctx.closePath();ctx.fill();
ctx.fillStyle='#8fe8ff';ctx.fillRect(14,-1.1,36,2.2);ctx.fillStyle='#ffd76e';ctx.fillRect(4,-7.4,5,15);
ctx.fillStyle='#6b4632';ctx.fillRect(-3,-2.4,8,4.8);ctx.restore();ctx.strokeStyle='#ffd9b3';ctx.lineWidth=6;ctx.lineCap='round';
ctx.beginPath();ctx.moveTo(8,-20);ctx.lineTo(13+Math.cos(-1.25+p*2.5)*12,-14+Math.sin(-1.25+p*2.5)*12);ctx.stroke();}else{
ctx.strokeStyle='#ffd9b3';ctx.lineWidth=6;ctx.lineCap='round';
ctx.beginPath();ctx.moveTo(9,-20);ctx.quadraticCurveTo(16,-12,15,-3+step*2);ctx.stroke();ctx.save();ctx.translate(15,-2+step*2);ctx.rotate(0.62);
ctx.fillStyle='#dfeaf5';ctx.beginPath();
ctx.moveTo(-2.4,4);ctx.lineTo(2.4,4);ctx.lineTo(1.4,30);ctx.lineTo(0,35);ctx.lineTo(-1.4,30);ctx.closePath();ctx.fill();
ctx.fillStyle='#ffd76e';ctx.fillRect(-6.4,0,13,4.4);ctx.fillStyle='#6b4632';ctx.fillRect(-2.2,-6,4.4,6.4);ctx.restore();
ctx.strokeStyle='#ffd9b3';ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(-9,-20);ctx.quadraticCurveTo(-15,-11,-13,-2-step*2);ctx.stroke();}ctx.restore();
}
/* ----- NPCs: distinct silhouettes per villager ----- */
function drawVillager(n){
const bob=Math.sin(elapsed*2.4+n.homeX*0.01)*1.8;ctx.fillStyle='rgba(16,34,40,.28)';
ctx.beginPath();ctx.ellipse(n.x+7,n.y+18,16,5.6,0.24,0,TAU);ctx.fill();ctx.save();ctx.translate(n.x,n.y+bob);ctx.scale(n.dir||1,1);
const robe=(top,bottom,w)=>{
const grad=ctx.createLinearGradient(0,-30,0,18);grad.addColorStop(0,top);grad.addColorStop(1,bottom);ctx.fillStyle=grad;ctx.beginPath();
ctx.moveTo(-w,17);ctx.quadraticCurveTo(-w*0.72,-18,-6,-27);ctx.lineTo(8,-27);ctx.quadraticCurveTo(w*0.8,-14,w,17);
ctx.quadraticCurveTo(0,22,-w,17);ctx.fill();ctx.strokeStyle='rgba(30,26,50,.4)';ctx.lineWidth=2;ctx.stroke();};
const face=(skin)=>{
ctx.fillStyle=skin;ctx.beginPath();ctx.arc(1,-35,11.4,0,TAU);ctx.fill();ctx.fillStyle='#26304a';
ctx.beginPath();ctx.arc(-2.6,-34.4,1.9,0,TAU);ctx.fill();ctx.beginPath();ctx.arc(5.4,-34.4,1.9,0,TAU);ctx.fill();
ctx.strokeStyle='#a8663c';ctx.lineWidth=1.7;ctx.lineCap='round';ctx.beginPath();ctx.arc(1.6,-29.8,3.2,0.3,Math.PI-0.8);ctx.stroke();
ctx.fillStyle='rgba(255,150,150,.5)';ctx.beginPath();ctx.ellipse(-5.6,-30.4,3.2,2.1,0,0,TAU);ctx.fill();};if(n.id==='mira'){
robe('#7a5fc0','#46337a',16);ctx.fillStyle='#ffd76e';ctx.fillRect(-11,1,23,4.4);ctx.fillStyle='#f2f2f2';
ctx.beginPath();ctx.moveTo(-7,-30);ctx.lineTo(9,-30);ctx.lineTo(2,-2);ctx.lineTo(-3,-8);ctx.closePath();ctx.fill();face('#f6c99b');
ctx.fillStyle='#e8e8f2';ctx.beginPath();ctx.arc(-9,-34,5.4,0,TAU);ctx.fill();ctx.beginPath();ctx.arc(11,-34,5.4,0,TAU);ctx.fill();
ctx.fillStyle='#46337a';ctx.beginPath();ctx.ellipse(1,-43,18,5.4,-0.06,0,TAU);ctx.fill();
ctx.beginPath();ctx.moveTo(-11,-44);ctx.quadraticCurveTo(-4,-70,9,-78);ctx.quadraticCurveTo(7,-62,13,-44);ctx.closePath();ctx.fill();
ctx.fillStyle='#ffd76e';ctx.fillRect(-11,-48,24,4.6);ctx.font='12px serif';ctx.textAlign='center';ctx.fillText('✦',0,-58);
ctx.strokeStyle='#7a4a2b';ctx.lineWidth=4.4;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(20,16);ctx.lineTo(26,-40);ctx.stroke();
drawGlow(27,-46,26,'255,210,110',0.8);ctx.fillStyle='#ffe9a8';ctx.beginPath();ctx.arc(27,-46,6.4,0,TAU);ctx.fill();
ctx.strokeStyle='#b8862e';ctx.lineWidth=2;ctx.stroke();}else if(n.id==='june'){
robe('#e56b8c','#b83a5e',17);ctx.fillStyle='#fdf6e8';
ctx.beginPath();ctx.moveTo(-8,-14);ctx.lineTo(10,-14);ctx.lineTo(13,15);ctx.quadraticCurveTo(1,19,-11,15);ctx.closePath();ctx.fill();
ctx.fillStyle='#ffd76e';ctx.beginPath();ctx.arc(1,-4,3.4,0,TAU);ctx.fill();face('#ffd9b3');ctx.fillStyle='#7a4a2b';
ctx.beginPath();ctx.arc(0,-39,12.2,Math.PI*0.95,Math.PI*2.05);ctx.fill();ctx.beginPath();ctx.arc(-8,-49,6.4,0,TAU);ctx.fill();
ctx.fillStyle='#ff8fab';ctx.beginPath();ctx.arc(-8,-49,2.8,0,TAU);ctx.fill();ctx.fillStyle='#c98d4b';
ctx.beginPath();ctx.moveTo(12,2);ctx.lineTo(30,2);ctx.lineTo(26,15);ctx.lineTo(16,15);ctx.closePath();ctx.fill();ctx.fillStyle='#e8b93a';
ctx.beginPath();ctx.ellipse(18,0,6.4,4.2,-0.3,0,TAU);ctx.fill();ctx.beginPath();ctx.ellipse(25,-1,5.6,3.8,0.3,0,TAU);ctx.fill();
}else if(n.id==='tom'){
robe('#3f7a5e','#2c5743',15);ctx.fillStyle='#c98d4b';ctx.fillRect(-11,-16,23,17);
ctx.fillStyle='#a8763e';ctx.fillRect(-9,-8,7,6);ctx.fillRect(3,-8,7,6);face('#e8b98a');ctx.fillStyle='#8a8a92';
ctx.beginPath();ctx.moveTo(-7,-29);ctx.lineTo(10,-29);ctx.lineTo(4,-12);ctx.lineTo(-2,-14);ctx.closePath();ctx.fill();ctx.fillStyle='#d84f3d';
ctx.beginPath();ctx.arc(1,-41,12,Math.PI,TAU);ctx.fill();ctx.beginPath();ctx.ellipse(12,-40,9,3.2,0.14,0,TAU);ctx.fill();
ctx.strokeStyle='#7a4a2b';ctx.lineWidth=3;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(12,8);ctx.quadraticCurveTo(30,-22,48,-42);ctx.stroke();
ctx.strokeStyle='rgba(240,248,255,.75)';ctx.lineWidth=1.4;
ctx.beginPath();ctx.moveTo(48,-42);ctx.quadraticCurveTo(52,-18,49,4+Math.sin(elapsed*2)*2);ctx.stroke();
ctx.fillStyle='#ff6b6b';ctx.beginPath();ctx.arc(49,5+Math.sin(elapsed*2)*2,3,0,TAU);ctx.fill();}else if(n.id==='orin'){
robe('#3d6fd8','#274b9f',16);ctx.fillStyle='#e8eef6';ctx.fillRect(-13,-6,27,6);ctx.fillStyle='#ffd76e';ctx.fillRect(-3,-24,5,18);face('#ffd9b3');
ctx.fillStyle='#2b4a7d';ctx.beginPath();ctx.arc(1,-40,12.6,Math.PI*0.94,Math.PI*2.06);ctx.fill();ctx.fillRect(-12,-42,6,14);ctx.fillRect(8,-42,6,14);
ctx.fillStyle='#e8eef6';ctx.beginPath();ctx.ellipse(1,-43,13,4.6,0,0,TAU);ctx.fill();ctx.beginPath();ctx.arc(1,-54,4.6,0,TAU);ctx.fill();
drawLampPost(n.x+24,n.y+16,true);}else{
robe('#2e9e8f','#1f6b5e',15);ctx.fillStyle='#ffd76e';ctx.fillRect(-11,2,23,4.2);
ctx.fillStyle='#c98d4b';ctx.beginPath();ctx.roundRect(-18,6,11,10,3);ctx.fill();face('#e8b98a');ctx.fillStyle='#1f6b5e';
ctx.beginPath();ctx.arc(0,-38,14.4,Math.PI*0.9,Math.PI*2.1);ctx.fill();ctx.beginPath();ctx.moveTo(-13,-40);ctx.quadraticCurveTo(0,-58,14,-40);
ctx.quadraticCurveTo(0,-47,-13,-40);ctx.fill();ctx.fillStyle='#fdf3d8';ctx.beginPath();ctx.ellipse(1,-27,9.4,4.6,-0.1,0,TAU);ctx.fill();
ctx.strokeStyle='#7a4a2b';ctx.lineWidth=3.4;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(18,16);ctx.lineTo(22,-34);ctx.stroke();
ctx.fillStyle='#f3e6cf';ctx.beginPath();ctx.roundRect(10,-16,7,17,3);ctx.fill();
ctx.fillStyle='#d84f3d';ctx.beginPath();ctx.arc(13.5,-12,2.2,0,TAU);ctx.fill();}ctx.restore();
if(document.getElementById('dialog').classList.contains('show')||document.body.classList.contains('boss'))return;
if(Math.hypot(n.x-state.px,n.y-state.py)>470&&!(state.quest===0&&n.id==='mira'))return;
ctx.font='700 12.5px system-ui,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
const tw=ctx.measureText(n.name).width+18;ctx.fillStyle='rgba(8,14,34,0.68)';ctx.beginPath();ctx.roundRect(n.x-tw/2,n.y-66+bob,tw,20,9);ctx.fill();
ctx.strokeStyle='rgba(255,215,110,.45)';ctx.lineWidth=1.2;ctx.stroke();ctx.fillStyle='#ffe9a8';ctx.fillText(n.name,n.x,n.y-55.6+bob);
if(state.quest===0&&n.id==='mira'){
const markerY=n.y-92+Math.sin(elapsed*3.4)*4.4;drawGlow(n.x,markerY,34,'255,205,80',0.85);ctx.save();ctx.translate(n.x,markerY);
ctx.fillStyle='#ffcf43';ctx.strokeStyle='#784411';ctx.lineWidth=2.6;
ctx.beginPath();ctx.moveTo(0,-21);ctx.lineTo(18,0);ctx.lineTo(0,23);ctx.lineTo(-18,0);ctx.closePath();ctx.fill();ctx.stroke();
ctx.font='900 26px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#55340c';ctx.fillText('!',0,-1);ctx.restore();}}
/* ----- animals: drawn, animated, species-specific ----- */
function drawAnimal(a){
const hopY=a.kind==='butterfly'?Math.sin(elapsed*6+a.hop)*9-18
:Math.abs(Math.sin(a.hop))*(a.kind==='rabbit'||a.kind==='chicken'?7:2.4);ctx.fillStyle='rgba(16,34,40,.22)';
ctx.beginPath();ctx.ellipse(a.x+5,a.y+10,a.kind==='deer'?17:12,4.6,0.24,0,TAU);ctx.fill();
ctx.save();ctx.translate(a.x,a.y-hopY);ctx.scale(a.dir||1,1);
const legSwing=Math.sin(a.hop*1.4)*4;if(a.kind==='rabbit'){
ctx.fillStyle='#e8e2d8';ctx.beginPath();ctx.ellipse(0,-6,13,9.4,-0.16,0,TAU);ctx.fill();ctx.beginPath();ctx.arc(11,-12,7.6,0,TAU);ctx.fill();
ctx.save();ctx.translate(9,-18);ctx.rotate(-0.24+Math.sin(a.hop)*0.1);
ctx.fillStyle='#e8e2d8';ctx.beginPath();ctx.ellipse(0,-9,3.4,10.4,0,0,TAU);ctx.fill();
ctx.fillStyle='#ffb7d5';ctx.beginPath();ctx.ellipse(0,-9,1.7,7.6,0,0,TAU);ctx.fill();ctx.restore();ctx.save();ctx.translate(14,-18);ctx.rotate(0.16);
ctx.fillStyle='#ded5c8';ctx.beginPath();ctx.ellipse(0,-8.4,3.2,9.4,0,0,TAU);ctx.fill();ctx.restore();
ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(-13,-9,4.6,0,TAU);ctx.fill();
ctx.fillStyle='#26304a';ctx.beginPath();ctx.arc(13.4,-13,1.7,0,TAU);ctx.fill();
ctx.fillStyle='#ff8fab';ctx.beginPath();ctx.arc(18,-10.4,1.8,0,TAU);ctx.fill();}else if(a.kind==='deer'){
ctx.strokeStyle='#8a5f38';ctx.lineWidth=4.4;ctx.lineCap='round';for(const[lx,ph]of[[-11,0],[-6,3.1],[10,3.1],[15,0]]){
ctx.beginPath();ctx.moveTo(lx,-8);ctx.lineTo(lx+Math.sin(a.hop*1.4+ph)*4,7);ctx.stroke();}
ctx.fillStyle='#b07f4a';ctx.beginPath();ctx.ellipse(0,-17,21,12.4,-0.06,0,TAU);ctx.fill();
ctx.fillStyle='rgba(255,246,230,.85)';for(let i=0;i<5;i++){ctx.beginPath();ctx.arc(-12+hash2(i,2,161)*24,-22+hash2(i,5,163)*11,2.3,0,TAU);ctx.fill();}
ctx.strokeStyle='#b07f4a';ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(16,-22);ctx.quadraticCurveTo(24,-32,27,-40);ctx.stroke();
ctx.fillStyle='#c98d5a';ctx.beginPath();ctx.ellipse(30,-42,9.4,7,0.3,0,TAU);ctx.fill();
ctx.strokeStyle='#7a5230';ctx.lineWidth=2.8;for(const sgn of[-1,1]){
ctx.beginPath();ctx.moveTo(26+sgn*3,-48);ctx.quadraticCurveTo(22+sgn*6,-60,17+sgn*8,-66);
ctx.moveTo(23+sgn*5,-57);ctx.lineTo(16+sgn*6,-60);ctx.stroke();}
ctx.fillStyle='#26304a';ctx.beginPath();ctx.arc(31,-44,2,0,TAU);ctx.fill();
ctx.fillStyle='#fff';ctx.beginPath();ctx.ellipse(-21,-22,5,7,0.5,0,TAU);ctx.fill();}else if(a.kind==='fox'){
ctx.fillStyle='#e07b39';ctx.beginPath();ctx.ellipse(0,-9,16,9.4,-0.1,0,TAU);ctx.fill();ctx.beginPath();
ctx.moveTo(-13,-12);ctx.quadraticCurveTo(-32,-20+Math.sin(a.hop)*3,-36,-4);ctx.quadraticCurveTo(-24,2,-13,-3);ctx.closePath();ctx.fill();
ctx.fillStyle='#fdf6e8';ctx.beginPath();ctx.ellipse(-31,-7,7,5.4,-0.6,0,TAU);ctx.fill();
ctx.fillStyle='#e07b39';ctx.beginPath();ctx.arc(15,-16,8.6,0,TAU);ctx.fill();
ctx.beginPath();ctx.moveTo(19,-13);ctx.lineTo(29,-9);ctx.lineTo(18,-6);ctx.closePath();ctx.fill();for(const ex of[9,17]){
ctx.beginPath();ctx.moveTo(ex-4,-22);ctx.lineTo(ex,-33);ctx.lineTo(ex+5,-22);ctx.closePath();ctx.fill();}
ctx.fillStyle='#26304a';ctx.beginPath();ctx.arc(17,-17,1.9,0,TAU);ctx.fill();
ctx.strokeStyle='#b85a28';ctx.lineWidth=4;ctx.lineCap='round';
ctx.beginPath();ctx.moveTo(-8,-3);ctx.lineTo(-8+legSwing,6);ctx.moveTo(10,-3);ctx.lineTo(10-legSwing,6);ctx.stroke();}else if(a.kind==='turtle'){
ctx.fillStyle='#7a9a5e';ctx.beginPath();ctx.arc(15,-6,5.4,0,TAU);ctx.fill();
for(const lx of[-10,9]){ctx.beginPath();ctx.ellipse(lx,2,5.4,3.6,0,0,TAU);ctx.fill();}
ctx.fillStyle='#4a7a3e';ctx.beginPath();ctx.ellipse(0,-8,16.4,10.4,0,Math.PI,TAU);ctx.fill();
ctx.fillStyle='#5e9a4e';ctx.beginPath();ctx.ellipse(-2,-11,11.4,7.4,0,Math.PI,TAU);ctx.fill();ctx.strokeStyle='rgba(40,80,36,.65)';ctx.lineWidth=1.8;
for(const ox of[-9,0,9]){ctx.beginPath();ctx.moveTo(ox,-18);ctx.quadraticCurveTo(ox+2,-11,ox,-5);ctx.stroke();}
ctx.fillStyle='#26304a';ctx.beginPath();ctx.arc(17,-8,1.6,0,TAU);ctx.fill();}else if(a.kind==='butterfly'){
const flap=Math.abs(Math.sin(elapsed*14+a.hop))*0.9+0.18;
const cols=[['#ff8fab','#c39bff'],['#6fd8f7','#3d7bd6'],['#ffd76e','#ff9d3c']][Math.floor(a.homeX)%3];for(const sgn of[-1,1]){
ctx.save();ctx.scale(sgn*flap,1);ctx.fillStyle=cols[0];ctx.beginPath();ctx.ellipse(9,-5,9.4,6.4,-0.5,0,TAU);ctx.fill();
ctx.fillStyle=cols[1];ctx.beginPath();ctx.ellipse(7.4,3.4,7.4,5,0.5,0,TAU);ctx.fill();
ctx.fillStyle='rgba(255,255,255,.8)';ctx.beginPath();ctx.arc(11,-6.4,2.2,0,TAU);ctx.fill();ctx.restore();}
ctx.fillStyle='#3a3040';ctx.beginPath();ctx.ellipse(0,0,2.6,7.4,0,0,TAU);ctx.fill();ctx.strokeStyle='#3a3040';ctx.lineWidth=1.5;
ctx.beginPath();ctx.moveTo(0,-7);ctx.quadraticCurveTo(-5,-13,-8,-14);ctx.moveTo(0,-7);ctx.quadraticCurveTo(5,-13,8,-14);ctx.stroke();
}else if(a.kind==='sheep'){
ctx.strokeStyle='#5a4a42';ctx.lineWidth=4;ctx.lineCap='round';
ctx.beginPath();ctx.moveTo(-9,-4);ctx.lineTo(-9+legSwing*0.6,6);ctx.moveTo(9,-4);ctx.lineTo(9-legSwing*0.6,6);ctx.stroke();ctx.fillStyle='#f4efe4';
for(let i=0;i<8;i++){
const a2=i*TAU/8;ctx.beginPath();ctx.arc(Math.cos(a2)*12,-14+Math.sin(a2)*7.4,8.6,0,TAU);ctx.fill();}
ctx.beginPath();ctx.arc(0,-14,13.4,0,TAU);ctx.fill();ctx.fillStyle='#5a4a42';ctx.beginPath();ctx.ellipse(17,-16,7.4,6,0.2,0,TAU);ctx.fill();
ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(19,-18,1.6,0,TAU);ctx.fill();}else if(a.kind==='chicken'){
const peck=Math.max(0,Math.sin(elapsed*3.4+a.hop*3))*4;ctx.strokeStyle='#e8a33a';ctx.lineWidth=2.2;ctx.lineCap='round';
ctx.beginPath();ctx.moveTo(-3,0);ctx.lineTo(-3+legSwing*0.5,7);ctx.moveTo(4,0);ctx.lineTo(4-legSwing*0.5,7);ctx.stroke();
ctx.fillStyle='#fdf8ee';ctx.beginPath();ctx.ellipse(0,-8,12.4,9.4,-0.24,0,TAU);ctx.fill();
ctx.fillStyle='#f0e4cc';ctx.beginPath();ctx.ellipse(-2,-8,7.4,5.4,-0.4,0,TAU);ctx.fill();ctx.fillStyle='#fdf8ee';
ctx.beginPath();ctx.moveTo(-11,-13);ctx.quadraticCurveTo(-19,-22,-15,-26);ctx.quadraticCurveTo(-9,-20,-8,-14);ctx.closePath();ctx.fill();
ctx.save();ctx.translate(9,-14);ctx.rotate(peck*0.06);ctx.beginPath();ctx.arc(2,-4,6.4,0,TAU);ctx.fill();ctx.fillStyle='#e5484d';
for(let i=0;i<3;i++){ctx.beginPath();ctx.arc(-1+i*3.4,-10.4,2.7,0,TAU);ctx.fill();}ctx.beginPath();ctx.ellipse(5.4,1.4,2.4,3.6,0,0,TAU);ctx.fill();
ctx.fillStyle='#f0a832';ctx.beginPath();ctx.moveTo(7.4,-5.4);ctx.lineTo(13.4,-3.4+peck*0.4);ctx.lineTo(7.4,-1.4);ctx.closePath();ctx.fill();
ctx.fillStyle='#26304a';ctx.beginPath();ctx.arc(3.6,-5.4,1.6,0,TAU);ctx.fill();ctx.restore();}else if(a.kind==='duck'){
ctx.strokeStyle='rgba(255,255,255,.55)';ctx.lineWidth=2;
ctx.beginPath();ctx.ellipse(-6,6,17+Math.sin(elapsed*2.4+a.hop)*3,4.6,0,0.3,Math.PI-0.3);ctx.stroke();
ctx.fillStyle='#fdf8ee';ctx.beginPath();ctx.ellipse(0,-4,14.4,8.6,-0.1,0,TAU);ctx.fill();
ctx.beginPath();ctx.arc(12,-13,7,0,TAU);ctx.fill();
ctx.fillStyle='#3f9e4d';ctx.beginPath();ctx.arc(12,-15.4,6.4,Math.PI*0.95,Math.PI*2.02);ctx.fill();
ctx.fillStyle='#f0a832';ctx.beginPath();ctx.ellipse(19.4,-11,5.4,2.8,0.14,0,TAU);ctx.fill();
ctx.fillStyle='#26304a';ctx.beginPath();ctx.arc(13.4,-14,1.7,0,TAU);ctx.fill();}ctx.restore();}
/* ----- slimes & the Frost Guardian ----- */
function drawSlimeCreature(s){
const big=s.guardian?3.95:1;
const squash=1+Math.sin(s.t*5.2)*0.15;
const palettes={
7:['#dff6ff','#7ec8ee','#2b7fb8'],5:['#ffe2a0','#f0b84e','#c97e28'],
4:['#b8f0a8','#4cb85e','#2c7a38'],6:['#d8d4f0','#9a92c8','#5e559e']
};
let pal=palettes[s.kind]||['#c8f7c8','#5ecb6e','#2f9e4d'];
if(s.guardian)pal=['#8fd8f7','#3d6fd8','#241a5e'];ctx.fillStyle='rgba(16,34,40,.26)';
ctx.beginPath();ctx.ellipse(s.x+8*big,s.y+14*big,21*big,6.4*big,0.24,0,TAU);ctx.fill();ctx.save();ctx.translate(s.x,s.y);ctx.scale(big,big);
const grad=ctx.createLinearGradient(0,-32,0,14);grad.addColorStop(0,s.flash>0?'#ffffff':pal[0]);grad.addColorStop(0.55,s.flash>0?'#ffe2ea':pal[1]);
grad.addColorStop(1,s.flash>0?'#ffb3c0':pal[2]);ctx.fillStyle=grad;ctx.beginPath();ctx.ellipse(0,-5,22*squash,20/squash,0,0,TAU);ctx.fill();
ctx.strokeStyle='rgba(20,60,40,.35)';ctx.lineWidth=2;ctx.stroke();ctx.fillStyle='rgba(255,255,255,.42)';
ctx.beginPath();ctx.ellipse(0,-3,10.4*squash,8.6/squash,0,0,TAU);ctx.fill();
ctx.fillStyle='rgba(255,255,255,.75)';ctx.beginPath();ctx.ellipse(-8,-19,6.4,3.8,-0.55,0,TAU);ctx.fill();
const near=Math.hypot(state.px-s.x,state.py-s.y)<300;ctx.fillStyle=s.guardian?'#0b2a4a':'#173d22';ctx.beginPath();ctx.arc(-6.4,-8,s.guardian?3.6:2.9,0,TAU);ctx.fill();
ctx.beginPath();ctx.arc(6.4,-8,s.guardian?3.6:2.9,0,TAU);ctx.fill();ctx.fillStyle=s.guardian?'#aef4ff':'#fff';ctx.beginPath();ctx.arc(-5.4,-9.2,1.1,0,TAU);ctx.fill();
ctx.beginPath();ctx.arc(7.4,-9.2,1.1,0,TAU);ctx.fill();if(near){
ctx.strokeStyle='#173d22';ctx.lineWidth=2.6;ctx.lineCap='round';
ctx.beginPath();ctx.moveTo(-10.4,-14.4);ctx.lineTo(-3,-11.4);ctx.moveTo(10.4,-14.4);ctx.lineTo(3,-11.4);ctx.stroke();
ctx.fillStyle='#173d22';ctx.beginPath();ctx.ellipse(0,1.4,4.4,3.4,0,0,TAU);ctx.fill();
ctx.fillStyle='#ff9db0';ctx.beginPath();ctx.ellipse(0,3,2.8,1.8,0,0,TAU);ctx.fill();}else{
ctx.strokeStyle='#173d22';ctx.lineWidth=2.2;ctx.lineCap='round';ctx.beginPath();ctx.arc(0,-2.4,4.4,0.3,Math.PI-0.3);ctx.stroke();}
ctx.fillStyle='rgba(255,150,170,.55)';ctx.beginPath();ctx.ellipse(-12.4,-2.4,4.2,2.7,0,0,TAU);ctx.fill();
ctx.beginPath();ctx.ellipse(12.4,-2.4,4.2,2.7,0,0,TAU);ctx.fill();if(s.guardian){
/* Boss silhouette: violet core, translucent ice armour, crystal horns, orbiting shards, frost rune. */
ctx.fillStyle='rgba(36,26,94,.72)';ctx.beginPath();ctx.ellipse(0,-2,11*squash,9.4/squash,0,0,TAU);ctx.fill();
ctx.fillStyle='#aef4ff';ctx.beginPath();ctx.moveTo(0,-11);ctx.lineTo(4.6,-2);ctx.lineTo(0,7);ctx.lineTo(-4.6,-2);ctx.closePath();ctx.fill();
for(const[ax,ay,aw]of[[-17,-15,13],[15,-17,15],[-19,1,11],[18,0,12],[0,-23,16]]){
ctx.fillStyle='rgba(174,244,255,.55)';ctx.strokeStyle='rgba(230,251,255,.9)';ctx.lineWidth=1.3;
ctx.beginPath();ctx.moveTo(ax-aw/2,ay+7);ctx.lineTo(ax,ay-aw*0.72);ctx.lineTo(ax+aw/2,ay+7);
ctx.lineTo(ax+aw*0.22,ay+11);ctx.lineTo(ax-aw*0.22,ay+11);ctx.closePath();ctx.fill();ctx.stroke();}
for(const sgn of[-1,1]){const hg=ctx.createLinearGradient(0,-46,0,-16);
hg.addColorStop(0,'#e6fbff');hg.addColorStop(1,'#3d7bd6');ctx.fillStyle=hg;ctx.beginPath();
ctx.moveTo(sgn*9,-17);ctx.quadraticCurveTo(sgn*22,-30,sgn*27,-47);
ctx.quadraticCurveTo(sgn*17,-34,sgn*15,-19);ctx.closePath();ctx.fill();
ctx.strokeStyle='rgba(230,251,255,.85)';ctx.lineWidth=1.4;ctx.stroke();}
ctx.fillStyle='#aef4ff';for(let i=-2;i<=2;i++){
const cx2=i*7.4,ch=15-Math.abs(i)*3;
ctx.beginPath();ctx.moveTo(cx2-3.8,-20);ctx.lineTo(cx2,-20-ch);ctx.lineTo(cx2+3.8,-20);ctx.closePath();ctx.fill();}
for(let i=0;i<5;i++){const a=elapsed*1.7+i*TAU/5;
const ox=Math.cos(a)*31,oy=-12+Math.sin(a)*13;ctx.save();ctx.translate(ox,oy);ctx.rotate(a+1.57);
ctx.fillStyle='rgba(174,244,255,.92)';ctx.beginPath();ctx.moveTo(0,-8);ctx.lineTo(3.6,0);
ctx.lineTo(0,8);ctx.lineTo(-3.6,0);ctx.closePath();ctx.fill();ctx.restore();}
ctx.fillStyle='rgba(255,255,255,.85)';ctx.beginPath();ctx.ellipse(-8,-27,9,3.6,-0.3,0,TAU);ctx.fill();
ctx.fillStyle='#0b2a4a';ctx.beginPath();ctx.arc(-7,-6,3.1,0,TAU);ctx.fill();
ctx.beginPath();ctx.arc(7,-6,3.1,0,TAU);ctx.fill();ctx.fillStyle='#aef4ff';
ctx.beginPath();ctx.arc(-7,-6,1.6,0,TAU);ctx.fill();ctx.beginPath();ctx.arc(7,-6,1.6,0,TAU);ctx.fill();
ctx.strokeStyle='#0b2a4a';ctx.lineWidth=2.2;ctx.lineCap='round';ctx.beginPath();
ctx.moveTo(-12,-13);ctx.lineTo(-3,-9.4);ctx.moveTo(12,-13);ctx.lineTo(3,-9.4);ctx.stroke();
glowPoints.push({x:s.x,y:s.y-60,r:150,rgb:'140,232,255',alpha:0.6});}ctx.restore();if(s.guardian){
ctx.save();ctx.translate(s.x,s.y+34);ctx.scale(1,0.36);
ctx.strokeStyle='rgba(140,232,255,.8)';ctx.lineWidth=4;ctx.beginPath();ctx.arc(0,0,86,0,TAU);ctx.stroke();
ctx.strokeStyle='rgba(177,140,255,.65)';ctx.lineWidth=2.4;ctx.beginPath();ctx.arc(0,0,68,elapsed,elapsed+4.6);ctx.stroke();
ctx.font='17px serif';ctx.textAlign='center';ctx.fillStyle='rgba(174,244,255,.9)';
for(let i=0;i<8;i++){const a=i*TAU/8+elapsed*0.4;ctx.fillText('✦',Math.cos(a)*77,Math.sin(a)*77+6);}
ctx.restore();}else if(s.hp<3){
for(let i=0;i<3;i++){
ctx.fillStyle=i<s.hp?'#7ee787':'rgba(255,255,255,.32)';ctx.beginPath();ctx.arc(s.x-11+i*11,s.y-36,3.8,0,TAU);ctx.fill();
ctx.strokeStyle='rgba(20,60,40,.5)';ctx.lineWidth=1.2;ctx.stroke();}}}
function drawAetherCrystal(c){
const bobY=Math.sin(elapsed*2.2+c.bob)*6;groundShadow(c.x,c.y+10,30,9,0.24);ctx.fillStyle='#8d99b2';
ctx.beginPath();ctx.moveTo(c.x-24,c.y+12);ctx.lineTo(c.x-15,c.y-6);ctx.lineTo(c.x+15,c.y-6);ctx.lineTo(c.x+24,c.y+12);ctx.closePath();ctx.fill();
ctx.fillStyle='#aab6cc';ctx.beginPath();ctx.ellipse(c.x,c.y-6,16,5.4,0,0,TAU);ctx.fill();ctx.fillStyle='rgba(96,150,84,.8)';
ctx.beginPath();ctx.ellipse(c.x-13,c.y+4,7,3.4,-0.3,0,TAU);ctx.fill();drawGlow(c.x,c.y-30+bobY,86,'140,232,255',0.75);
const beamTop=restorationStage()>=3?380:230;
const beam=ctx.createLinearGradient(c.x,c.y-beamTop,c.x,c.y);beam.addColorStop(0,'rgba(118,240,255,0)');beam.addColorStop(0.65,'rgba(139,243,255,.20)');
beam.addColorStop(1,'rgba(220,255,255,.58)');ctx.fillStyle=beam;ctx.beginPath();ctx.moveTo(c.x-26,c.y-beamTop);ctx.lineTo(c.x+26,c.y-beamTop);
ctx.lineTo(c.x+9,c.y-4);ctx.lineTo(c.x-9,c.y-4);ctx.closePath();ctx.fill();
for(let i=0;i<3;i++){const a=elapsed*1.5+i*TAU/3+c.bob;
ctx.fillStyle='#aef4ff';ctx.beginPath();
ctx.arc(c.x+Math.cos(a)*36,c.y-26+Math.sin(a)*11+bobY*0.5,3.4,0,TAU);ctx.fill();}
ctx.strokeStyle='#cbffff';ctx.lineWidth=2.8;ctx.beginPath();ctx.ellipse(c.x,c.y+9,34+Math.sin(elapsed*3+c.bob)*3,10.4,0,0,TAU);ctx.stroke();
ctx.save();ctx.translate(c.x,c.y-30+bobY);ctx.scale(1.3,1.3);ctx.rotate(Math.sin(elapsed*1.6+c.bob)*0.13);
const cg=ctx.createLinearGradient(0,-28,0,24);cg.addColorStop(0,'#e6fbff');cg.addColorStop(0.5,'#6fd8f7');cg.addColorStop(1,'#2b7fd4');
ctx.fillStyle=cg;
ctx.beginPath();ctx.moveTo(0,-29);ctx.lineTo(15,-6);ctx.lineTo(8.4,23);ctx.lineTo(-8.4,23);ctx.lineTo(-15,-6);ctx.closePath();ctx.fill();
ctx.strokeStyle='rgba(230,251,255,.85)';ctx.lineWidth=1.8;ctx.stroke();ctx.fillStyle='rgba(255,255,255,.78)';
ctx.beginPath();ctx.moveTo(0,-29);ctx.lineTo(6.4,-6);ctx.lineTo(0,15);ctx.lineTo(-6.4,-6);ctx.closePath();ctx.fill();
ctx.fillStyle='rgba(43,127,212,.5)';
ctx.beginPath();ctx.moveTo(15,-6);ctx.lineTo(8.4,23);ctx.lineTo(0,15);ctx.lineTo(6.4,-6);ctx.closePath();ctx.fill();ctx.restore();
glowPoints.push({x:c.x,y:c.y-30+bobY,r:110,rgb:'140,232,255',alpha:0.65});}
function drawBerryBush(b){
groundShadow(b.x,b.y+6,17,5.4,0.2);ctx.fillStyle='#2c7a38';canopyPath(b.x,b.y-4,15,b.x*0.01,6);ctx.fill();
ctx.fillStyle='#3f9e4d';canopyPath(b.x-4,b.y-9,11.4,b.y*0.01,6);ctx.fill();ctx.fillStyle='#ff4d6d';
for(const[ox,oy]of[[-7,-6],[5,-11],[0,1],[9,-2],[-11,0],[3,-16]]){
ctx.beginPath();ctx.arc(b.x+ox,b.y+oy,3.4,0,TAU);ctx.fill();ctx.fillStyle='rgba(255,255,255,.75)';
ctx.beginPath();ctx.arc(b.x+ox-1,b.y+oy-1.2,1.1,0,TAU);ctx.fill();ctx.fillStyle='#ff4d6d';}}
