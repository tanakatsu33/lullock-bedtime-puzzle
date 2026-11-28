import { createDial, updateDial, settledFraction } from './dial.js';
import { createDusk, updateDusk } from './dusk.js';
import { createBreathing, beginBreathing, updateBreathing } from './breathing.js';
import { createAudio } from './audio.js';
import { bindInput } from './input.js';
import { render } from './render.js';
import { seededRandom, stageShot } from './shots.js';
const params=new URLSearchParams(location.search);
const random=seededRandom(Number(params.get('seed')||Date.now()));
const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d');
const state={dial:createDial(random),dusk:createDusk(),breath:createBreathing(),audio:createAudio(),audioStarted:false,mode:'puzzle',time:0,interacting:false,completeWait:0,
 stars:Array.from({length:65},()=>({x:60+random()*1160,y:115+random()*470,r:.6+random()*2,a:random()})),
 motes:Array.from({length:23},()=>({x:40+random()*1200,y:150+random()*540,r:.8+random()*1.4,a:random()}))};
const staged=stageShot(state,params.get('shot'));
bindInput(canvas,state);
let width=0,height=0;
function resize(){const dpr=Math.min(2,devicePixelRatio||1);width=innerWidth;height=innerHeight;canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);}
window.addEventListener('resize',resize);resize();
function update(dt){
 if(state.mode!=='sleep')state.time+=dt;
 if(state.mode==='puzzle'){
  updateDial(state.dial,dt,state.interacting,i=>{state.audio.click(i);document.querySelector('#status').textContent='A ring has found its home.';});
  const fraction=settledFraction(state.dial);updateDusk(state.dusk,fraction,dt);
  if(fraction===1){state.completeWait+=dt;if(state.completeWait>4){state.mode='breath';beginBreathing(state.breath);}}
 }else if(state.mode==='breath'){
  updateDusk(state.dusk,1,dt);updateBreathing(state.breath,dt);
  if(state.breath.finished){state.mode='sleep';document.querySelector('#status').textContent='Sleep well.';}
 }
 state.audio.update(state.dusk.duskLevel,state.mode==='sleep');
}
let last=performance.now(),accumulator=0;
function frame(now){const elapsed=Math.min(.1,(now-last)/1000);last=now;accumulator+=elapsed;
 while(accumulator>=1/60){if(!staged)update(1/60);accumulator-=1/60;}
 render(ctx,canvas.width,canvas.height,state);requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
// Read-only snapshot is useful to browser smoke tests without a solve shortcut.
window.lullockSnapshot=()=>({mode:state.mode,duskLevel:state.dusk.duskLevel,settled:state.dial.rings.map(r=>r.settled),angles:state.dial.rings.map(r=>r.angle)});
