import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { createDusk, updateDusk, quietGain } from '../game/src/dusk.js';
import { createBreathing, beginBreathing, updateBreathing, breathingPhase } from '../game/src/breathing.js';
const dusk=createDusk();let last=0;
for(let i=0;i<600;i++){updateDusk(dusk,.8,1/60);assert.ok(dusk.duskLevel>=last);assert.ok(dusk.duskLevel-last<.004);last=dusk.duskLevel;}
assert.ok(quietGain(1)<quietGain(0));
const a=createDusk(),b=createDusk();updateDusk(a,1,1);for(let i=0;i<60;i++)updateDusk(b,1,1/60);assert.ok(Math.abs(a.duskLevel-b.duskLevel)<1e-12);
const cue=createBreathing();beginBreathing(cue);
for(const [t,word] of [[0,'settle'],[2.1,'breathe in'],[5.9,'breathe in'],[6.1,'breathe out'],[11.9,'breathe out'],[12.1,'breathe in']]){cue.elapsed=t;assert.ok(breathingPhase(cue).words.startsWith(word));}
cue.elapsed=31.99;updateBreathing(cue,.02);assert.ok(cue.finished);
function walk(dir){for(const file of readdirSync(dir)){const path=dir+'/'+file;if(statSync(path).isDirectory())walk(path);else{const text=readFileSync(path,'utf8');assert.ok(!/https?:|\beval\s*\(/.test(text),`offline and no eval: ${path}`);}}}
walk('game');console.log('PASS: smooth monotonic dusk, frame-rate-independent interpolation, quieter audio, full breathing phases, no external URLs or eval.');
