export const TAU = Math.PI * 2;
export const wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
export function createDial(random) {
  return { idle: 0, selected: 2, touched: false, rings: Array.from({length:5}, (_,i) => {
    const angle = (i % 2 ? -1 : 1) * (.38 + random() * 1.6);
    return { inner: 68+i*33, outer: 97+i*33, angle, target: angle, settled:false, near:0, shine:0, segments:12+i*2 };
  }) };
}
export function turnRing(dial, index, delta) {
  const r = dial.rings[index];
  if (!r || r.settled) return;
  dial.selected=index; dial.touched=true;
  r.target += Math.max(-.22, Math.min(.22, delta)); r.near=0;
}
export function updateDial(dial, dt, interacting, onSettle) {
  if (!interacting) dial.idle += dt*.006;
  for (const [i,r] of dial.rings.entries()) {
    if (r.settled) {
      r.angle += wrap(-r.angle)*(1-Math.exp(-dt*3));
      r.shine += (1-r.shine)*(1-Math.exp(-dt*1.5));
      continue;
    }
    r.angle += wrap(r.target-r.angle)*(1-Math.exp(-dt*4));
    if (!interacting && Math.abs(wrap(r.target))<.105 && Math.abs(wrap(r.angle))<.14) {
      r.near += dt;
      if(r.near>.35) { r.settled=true; r.target=0; onSettle(i); }
    } else r.near=0;
  }
}
export const settledFraction = dial => dial.rings.filter(r=>r.settled).length/dial.rings.length;
