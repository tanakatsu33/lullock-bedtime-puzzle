import { turnRing, wrap } from './dial.js';
import { layout } from './render.js';
import { endBreathing } from './breathing.js';
export function bindInput(canvas,s) {
 let dragging=false,last=0;
 const wake=()=>{s.audio.start();s.audioStarted=true;};
 const point=e=>{const r=canvas.getBoundingClientRect(),l=layout(r.width,r.height);return {x:(e.clientX-r.left-l.x)/l.scale-l.cx,y:(e.clientY-r.top-l.y)/l.scale-l.cy};};
 const select=e=>{const p=point(e),r=Math.hypot(p.x,p.y),i=s.dial.rings.findIndex(v=>r>=v.inner-3&&r<=v.outer+3);if(i>=0)s.dial.selected=i;return {i,a:Math.atan2(p.y,p.x)};};
 canvas.addEventListener('pointerdown',e=>{wake();canvas.focus();if(s.mode==='breath'){endBreathing(s.breath);return;}if(s.mode!=='puzzle')return;const p=select(e);if(p.i<0||s.dial.rings[p.i].settled)return;dragging=true;last=p.a;s.interacting=true;canvas.setPointerCapture(e.pointerId);});
 canvas.addEventListener('pointermove',e=>{if(!dragging)return;const p=point(e),a=Math.atan2(p.y,p.x);turnRing(s.dial,s.dial.selected,wrap(a-last));last=a;});
 const release=()=>{dragging=false;s.interacting=false;};
 canvas.addEventListener('pointerup',release);canvas.addEventListener('pointercancel',release);window.addEventListener('blur',release);
 canvas.addEventListener('wheel',e=>{e.preventDefault();wake();if(s.mode!=='puzzle')return;select(e);turnRing(s.dial,s.dial.selected,Math.sign(e.deltaY)*.065);},{passive:false});
 window.addEventListener('keydown',e=>{
 if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Tab',' '].includes(e.key))e.preventDefault();wake();
 if(e.key.toLowerCase()==='m'){s.audio.toggle();return;}
 if(e.key==='Escape'&&s.mode==='breath'){endBreathing(s.breath);return;}
 if(s.mode!=='puzzle')return;
 if(e.key==='Tab'||e.key==='ArrowDown'||e.key==='ArrowUp'){
 const dir=e.shiftKey||e.key==='ArrowUp'?-1:1;
 for(let k=0;k<5;k++){s.dial.selected=(s.dial.selected+dir+5)%5;if(!s.dial.rings[s.dial.selected].settled)break;}
 }
 if(e.key==='ArrowLeft'||e.key==='ArrowRight')turnRing(s.dial,s.dial.selected,e.key==='ArrowLeft'?-.065:.065);
 });
}
