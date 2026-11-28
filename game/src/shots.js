export function seededRandom(seed) {let x=seed>>>0;return ()=>{x=(Math.imul(x,1664525)+1013904223)>>>0;return x/4294967296;};}
export function stageShot(s,name) {
 if(!['start','dusk','breath','sleep'].includes(name))return false;
 s.time=12;s.dial.idle=.018;
 s.dial.rings.forEach((r,i)=>{r.angle=[.68,-.82,1.15,-.48,.9][i];r.target=r.angle;});
 if(name!=='start'){
  s.dial.rings.forEach((r,i)=>{r.settled=name==='dusk'?i<4:true;r.angle=r.settled?0:.42;r.target=r.angle;r.shine=r.settled?1:0;});
  s.dusk.duskLevel=name==='dusk'?.78:1;s.dusk.glow=name==='dusk'?.8:1;s.dial.selected=4;
 }
 if(name==='breath'){s.mode='breath';s.breath.active=true;s.breath.elapsed=4.5;}
 if(name==='sleep'){s.mode='sleep';s.breath.finished=true;}
 return true;
}
