/* AETHERIA — audio.js Synthesised WebAudio sound effects, no audio files. */
"use strict";
/* ---------- audio (synthesised, no files) ---------- */
let AC=null,masterGain=null,ambientTimer=0;
function initAudio(){
if(AC){if(AC.state==='suspended')AC.resume();return;}try{
AC=new(window.AudioContext||window.webkitAudioContext)();masterGain=AC.createGain();masterGain.gain.value=0.5;masterGain.connect(AC.destination);
}catch(e){AC=null;}}
function tone(freq,dur,type,vol,slideTo,delay){
if(!AC)return;
const t0=AC.currentTime+(delay||0);
const o=AC.createOscillator(),g=AC.createGain();o.type=type||'sine';o.frequency.setValueAtTime(freq,t0);
if(slideTo)o.frequency.exponentialRampToValueAtTime(slideTo,t0+dur);g.gain.setValueAtTime(vol||0.15,t0);
g.gain.exponentialRampToValueAtTime(0.0001,t0+dur);o.connect(g);g.connect(masterGain);o.start(t0);o.stop(t0+dur+0.02);}
function noiseBurst(dur,vol,filterFreq){
if(!AC)return;
const len=Math.floor(AC.sampleRate*dur);
const buf=AC.createBuffer(1,len,AC.sampleRate);
const data=buf.getChannelData(0);for(let i=0;i<len;i++)data[i]=(Math.random()*2-1)*(1-i/len);
const src=AC.createBufferSource();src.buffer=buf;
const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=filterFreq||900;
const g=AC.createGain();g.gain.value=vol||0.12;src.connect(f);f.connect(g);g.connect(masterGain);src.start();}
const sfx={
pickup(){tone(880,0.14,'sine',0.16,1320);tone(1320,0.22,'sine',0.12,1760,0.07);},
berry(){tone(620,0.1,'triangle',0.14,930);},
swing(){noiseBurst(0.12,0.10,2400);},
hit(){tone(180,0.12,'square',0.10,90);noiseBurst(0.08,0.08,700);},
hurt(){tone(300,0.2,'sawtooth',0.12,140);},
quest(){[523,659,784,1047].forEach((f,i)=>tone(f,0.32,'triangle',0.15,null,i*0.11));},
talk(){tone(520,0.09,'sine',0.08,640);},
splash(){noiseBurst(0.25,0.06,500);},
bird(){const f=2200+Math.random()*900;tone(f,0.09,'sine',0.035,f*1.25);tone(f*1.1,0.08,'sine',0.03,f*0.9,0.12);}};
