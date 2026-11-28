export function createBreathing() { return { elapsed:0, active:false, finished:false }; }
export function beginBreathing(cue) { cue.active=true; cue.elapsed=0; }
export function updateBreathing(cue,dt) {
  if(!cue.active || cue.finished) return;
  cue.elapsed += dt;
  if(cue.elapsed>=32) endBreathing(cue);
}
export function endBreathing(cue) { cue.finished=true; cue.active=false; }
export function breathingPhase(cue) {
  const t=Math.max(0,cue.elapsed-2)%10;
  const inward=t<4;
  const p=inward?t/4:1-(t-4)/6;
  return { words:cue.elapsed<2?'settle here …':inward?'breathe in …':'breathe out …', swell:(1-Math.cos(p*Math.PI))/2, dissolve:Math.min(1,cue.elapsed/2) };
}
