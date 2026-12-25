/* AETHERIA — ui.js Toasts, NPC dialogue with portraits, quest tracker, weather clock. */
"use strict";
/* ---------- UI helpers ---------- */
let toastTimer=null;
function toast(title,text){
const el=document.getElementById('toast');document.getElementById('toastTitle').textContent=title;
document.getElementById('toastText').textContent=text;el.classList.add('show');clearTimeout(toastTimer);
toastTimer=setTimeout(()=>el.classList.remove('show'),3200);}
function achievement(id,text){
if(state.achievements[id])return;state.achievements[id]=true;toast('🏅 Achievement',text);sfx.quest();}
let dialogTimer=null;
function showDialog(name,text,npcId){
document.getElementById('dialogName').textContent=name;document.getElementById('dialogText').textContent=text;drawNpcPortrait(npcId||'mira');
document.getElementById('dialog').classList.add('show');clearTimeout(dialogTimer);
dialogTimer=setTimeout(()=>document.getElementById('dialog').classList.remove('show'),5200);}
function drawNpcPortrait(id){
const cv=document.getElementById('dialogPortrait');if(!cv)return;
const g=cv.getContext('2d');g.clearRect(0,0,84,84);
const skins={mira:'#f6c99b',june:'#ffd9b3',tom:'#e8b98a',rue:'#e8b98a',orin:'#ffd9b3'};
const robes={mira:'#5b4396',june:'#e56b8c',tom:'#3f7a5e',rue:'#2e9e8f',orin:'#3d6fd8'};g.fillStyle=robes[id]||'#5b4396';
g.beginPath();g.moveTo(14,84);g.quadraticCurveTo(18,56,42,54);g.quadraticCurveTo(66,56,70,84);g.closePath();g.fill();
g.fillStyle='#ffd76e';g.beginPath();g.arc(42,66,4.4,0,6.283);g.fill();g.fillStyle=skins[id]||'#ffd9b3';
g.beginPath();g.arc(42,38,19,0,6.283);g.fill();g.fillStyle='#26304a';g.beginPath();g.arc(35,37,2.6,0,6.283);g.fill();
g.beginPath();g.arc(49,37,2.6,0,6.283);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(36,36,1,0,6.283);g.fill();
g.beginPath();g.arc(50,36,1,0,6.283);g.fill();g.strokeStyle='#a8663c';g.lineWidth=2.2;g.lineCap='round';
g.beginPath();g.arc(42,44,6,0.3,Math.PI-0.3);g.stroke();g.fillStyle='rgba(255,150,150,.55)';g.beginPath();g.ellipse(29,44,5,3.4,0,0,6.283);g.fill();
g.beginPath();g.ellipse(55,44,5,3.4,0,0,6.283);g.fill();if(id==='mira'){
g.fillStyle='#f2f2f2';g.beginPath();g.moveTo(30,46);g.lineTo(54,46);g.lineTo(44,74);g.lineTo(38,62);g.closePath();g.fill();
g.beginPath();g.arc(24,38,8,0,6.283);g.fill();g.beginPath();g.arc(60,38,8,0,6.283);g.fill();g.fillStyle='#46337a';
g.beginPath();g.ellipse(42,24,27,7.4,-0.05,0,6.283);g.fill();g.beginPath();g.moveTo(26,23);g.quadraticCurveTo(34,-6,56,-8);
g.quadraticCurveTo(52,8,58,23);g.closePath();g.fill();g.fillStyle='#ffd76e';g.fillRect(27,18,30,5.4);
g.font='13px serif';g.textAlign='center';g.fillText('✦',42,12);}else if(id==='june'){
g.fillStyle='#7a4a2b';g.beginPath();g.arc(42,30,20,Math.PI*0.95,Math.PI*2.05);g.fill();g.beginPath();g.arc(24,16,9.4,0,6.283);g.fill();
g.fillStyle='#ff8fab';g.beginPath();g.arc(24,16,4,0,6.283);g.fill();
g.fillStyle='#fdf6e8';g.beginPath();g.moveTo(30,58);g.lineTo(54,58);g.lineTo(58,84);g.lineTo(26,84);g.closePath();g.fill();}else if(id==='tom'){
g.fillStyle='#8a8a92';g.beginPath();g.moveTo(29,45);g.lineTo(55,45);g.lineTo(46,70);g.lineTo(37,64);g.closePath();g.fill();g.fillStyle='#d84f3d';
g.beginPath();g.arc(42,27,20,Math.PI,6.283);g.fill();g.beginPath();g.ellipse(60,28,13,4.4,0.14,0,6.283);g.fill();}else if(id==='orin'){
g.fillStyle='#2b4a7d';g.beginPath();g.arc(42,29,21,Math.PI*0.94,Math.PI*2.06);g.fill();g.fillRect(20,24,9,22);g.fillRect(55,24,9,22);
g.fillStyle='#e8eef6';g.beginPath();g.ellipse(42,24,21,6.4,0,0,6.283);g.fill();g.beginPath();g.arc(42,8,7,0,6.283);g.fill();}else{
g.fillStyle='#1f6b5e';g.beginPath();g.arc(42,33,23,Math.PI*0.9,Math.PI*2.1);g.fill();g.beginPath();g.moveTo(20,30);g.quadraticCurveTo(42,2,64,30);
g.quadraticCurveTo(42,20,20,30);g.fill();g.fillStyle='#fdf3d8';g.beginPath();g.ellipse(42,56,14,6.4,0,0,6.283);g.fill();}}
function fmtTime(sec){const m=Math.floor(sec/60),s=Math.floor(sec%60);return m+'m '+(s<10?'0':'')+s+'s';}
function updateQuestUI(){
const q=QUESTS[state.quest];
document.getElementById('questTitle').textContent=q?'✦ Quest '+(state.quest+1)+' / '+QUESTS.length+' — '+q.title:'✦ Free Roam';
document.getElementById('questText').textContent=q?q.text:'The light is restored. Explore Aetheria freely!';
document.getElementById('questSub').textContent=(q&&q.sub?q.sub(state):'')+objectiveHint();}
function objectiveHint(){try{let t=null;if(state.quest===0){const m=npcs.find(n=>n.id==='mira');if(m)t=m;}else{let bd=1e12;for(const c of state.crystals)if(!c.taken){const d=Math.hypot(c.x-state.px,c.y-state.py);if(d<bd){bd=d;t=c;}}}if(!t)return '';const d=Math.round(Math.hypot(t.x-state.px,t.y-state.py)/TILE);return '  ·  ✦ '+(d*4)+' m';}catch(e){return '';}}
/* ---------- weather & time ---------- */
let weather='clear',weatherTimer=40,rainDrops=[],clouds=[];
for(let i=0;i<12;i++)clouds.push({x:Math.random()*3000,y:Math.random()*2000,s:0.6+Math.random()*1.6,v:4+Math.random()*9});
for(let i=0;i<180;i++)rainDrops.push({x:Math.random(),y:Math.random(),v:0.7+Math.random()*0.6});
function daylight(){
const t=state.dayTime;return Math.max(0,Math.min(1,Math.sin((t-0.25)*Math.PI*2)*1.6+0.25));}
