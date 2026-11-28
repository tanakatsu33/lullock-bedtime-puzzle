// Test utility only. The shipped game imports no packages.
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
import { mkdirSync, statSync, readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
const require=createRequire(import.meta.url);
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'/home/hatch/workspace/tools/render/node_modules/playwright');
const server=spawn(process.execPath,['serve.ts','--port','8097'],{stdio:'inherit'});
let browser;
try {
 await new Promise(r=>setTimeout(r,700));
 browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_PATH||'/home/hatch/workspace/tools/render/chrome-headless-shell-linux64/chrome-headless-shell',args:['--no-sandbox']});
 const page=await browser.newPage({viewport:{width:1280,height:800},deviceScaleFactor:1});
 const errors=[],requests=[];
 page.on('pageerror',e=>errors.push(e.message));
 page.on('request',r=>{requests.push(r.url());assert.ok(r.url().startsWith('http://127.0.0.1:8097/'),'No external requests');});
 mkdirSync('screenshots',{recursive:true});
 for(const shot of JSON.parse(readFileSync('shots.json','utf8'))){
  await page.goto('http://127.0.0.1:8097/'+shot.url);await page.waitForTimeout(150);
  const first=await page.screenshot({type:'jpeg',quality:91});await page.waitForTimeout(120);
  const second=await page.screenshot({path:'screenshots/'+shot.file,type:'jpeg',quality:91});
  assert.ok(first.equals(second),'Staged renders are deterministic');
  assert.ok(second.length<=262144);console.log(shot.file,statSync('screenshots/'+shot.file).size,'bytes · 1280 × 800');
 }
 await page.goto('http://127.0.0.1:8097/?seed=1');
 assert.equal(await page.title(),'Lullock · a little closer to sleep');
 for(let i=0;i<5;i++){
  await page.mouse.click(824+82+i*33,390);
  const angle=(await page.evaluate(()=>window.lullockSnapshot())).angles[i];
  const steps=Math.round(Math.abs(angle)/.065);
  for(let j=0;j<steps;j++)await page.keyboard.press(angle>0?'ArrowLeft':'ArrowRight');
  await page.waitForTimeout(1800);
  assert.equal((await page.evaluate(()=>window.lullockSnapshot())).settled[i],true,`Ring ${i} settled through real keyboard input`);
 }
 await page.waitForTimeout(4500);
 assert.equal((await page.evaluate(()=>window.lullockSnapshot())).mode,'breath');
 await page.keyboard.press('Escape');await page.waitForTimeout(100);
 assert.equal((await page.evaluate(()=>window.lullockSnapshot())).mode,'sleep');
 assert.deepEqual(errors,[]);console.log('PASS: real-input solve → dusk → breath → Esc → sleep; no page errors; local-only requests:',requests.length);
}finally{await browser?.close();server.kill();}
