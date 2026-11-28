export function createDusk() { return { duskLevel:0, glow:0 }; }
export function updateDusk(dusk, fraction, dt) {
  const target = fraction*fraction*(3-2*fraction);
  dusk.duskLevel += (target-dusk.duskLevel)*(1-Math.exp(-dt/5));
  dusk.glow += (fraction-dusk.glow)*(1-Math.exp(-dt/2));
}
export const quietGain = level => .075 * (1-.86*level);
