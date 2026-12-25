/* AETHERIA — input.js Keyboard and touch input. */
"use strict";
/* ---------- input ---------- */
const keys={};
let joyVec={x:0,y:0},touchRun=false;window.addEventListener('keydown',e=>{
if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space'].includes(e.code))e.preventDefault();if(e.repeat)return;keys[e.code]=true;
if(mode==='play'){
if(e.code==='Space')attack();if(e.code==='KeyE')interact();if(e.code==='KeyM')toggleWorldAtlas();
else if(e.code==='Escape'&&atlasOpen)toggleWorldAtlas(false);else if(e.code==='KeyP'||e.code==='Escape')pauseGame();
}else if(mode==='pause'&&(e.code==='KeyP'||e.code==='Escape'))resumeGame();});window.addEventListener('keyup',e=>{keys[e.code]=false;});
function bindTouch(){
const base=document.getElementById('joyBase'),knob=document.getElementById('joyKnob');
let joyId=null;
function setKnob(dx,dy){knob.style.left=(39+dx*38)+'px';knob.style.top=(39+dy*38)+'px';}
base.addEventListener('touchstart',e=>{joyId=e.changedTouches[0].identifier;e.preventDefault();},{passive:false});
window.addEventListener('touchmove',e=>{
for(const t of e.changedTouches)if(t.identifier===joyId){
const r=base.getBoundingClientRect();
let dx=(t.clientX-(r.left+64))/52,dy=(t.clientY-(r.top+64))/52;
const m=Math.hypot(dx,dy);if(m>1){dx/=m;dy/=m;}joyVec={x:dx,y:dy};setKnob(dx,dy);}},{passive:false});window.addEventListener('touchend',e=>{
for(const t of e.changedTouches)if(t.identifier===joyId){joyId=null;joyVec={x:0,y:0};setKnob(0,0);}});
const hold=(id,down,up)=>{
const el=document.getElementById(id);el.addEventListener('touchstart',e=>{e.preventDefault();down();},{passive:false});
el.addEventListener('touchend',e=>{e.preventDefault();if(up)up();},{passive:false});};hold('btnAtk',()=>{if(mode==='play')attack();});
hold('btnAct',()=>{if(mode==='play')interact();});hold('btnRun',()=>{touchRun=true;},()=>{touchRun=false;});}bindTouch();
