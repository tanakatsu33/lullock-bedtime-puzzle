import { TAU } from './dial.js';
import { breathingPhase } from './breathing.js';
const mix=(a,b,t)=>a.map((v,i)=>Math.round(v+(b[i]-v)*t));
const color=(a,b,t,alpha=1)=>`rgba(${mix(a,b,t).join(',')},${alpha})`;
export function layout(w,h){const scale=Math.min(w/1280,h/800);return {scale,x:(w-1280*scale)/2,y:(h-800*scale)/2,cx:824,cy:390};}
function text(c,s,x,y,size,ink,serif=false,align='left') {c.fillStyle=ink;c.textAlign=align;c.font=`${size}px ${serif?'Georgia, serif':'Arial, sans-serif'}`;c.fillText(s,x,y);}
function circle(c,x,y,r,fill,stroke){c.beginPath();c.arc(x,y,r,0,TAU);if(fill){c.fillStyle=fill;c.fill();}if(stroke){c.strokeStyle=stroke;c.stroke();}}
function star(c,x,y,r,ink){c.strokeStyle=ink;c.lineWidth=1;c.beginPath();c.moveTo(x-r,y);c.lineTo(x+r,y);c.moveTo(x,y-r);c.lineTo(x,y+r);c.stroke();}
function hills(c,d,t){
  const layers=[{y:625,a:[166,151,139],b:[35,46,67]},{y:684,a:[126,133,128],b:[24,36,54]},{y:748,a:[94,115,111],b:[17,28,44]}];
  layers.forEach((l,i)=>{c.beginPath();c.moveTo(-20,850);c.lineTo(-20,l.y);for(let x=-20;x<=1320;x+=20)c.lineTo(x,l.y+Math.sin(x/160+i*2)*25+Math.sin(x/330+i)*30);c.lineTo(1320,850);c.closePath();c.fillStyle=color(l.a,l.b,d);c.fill();});
  c.strokeStyle=color([74,98,92],[49,64,76],d);c.lineWidth=1.4;
  for(let side=0;side<2;side++)for(let j=0;j<8;j++){
    const x=side?1210-j*17:28+j*17,y=800;
    c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+(side?-15:15),725-j*9,x+(side?-42:42),696-j*9);c.stroke();
    for(let k=0;k<4;k++){const yy=760-k*16-j*5,xx=x+(side?-1:1)*(800-yy)*.22;c.beginPath();c.ellipse(xx+(side?-7:7),yy,11,3,side?.6:-.6,0,TAU);c.stroke();}
  }
}
function clouds(c,d,time){c.fillStyle=color([246,224,189],[111,120,145],d,.14);for(let i=0;i<5;i++){
 const x=((i*341+time*1.3) % 1600)-200,y=150+i%3*118;
 c.beginPath();c.ellipse(x,y,130,13,0,0,TAU);c.ellipse(x+70,y-8,90,17,0,0,TAU);c.fill();}}
function moon(c,d){
 const g=c.createRadialGradient(-16,-20,2,0,0,66);g.addColorStop(0,color([255,235,188],[172,177,174],d));g.addColorStop(1,color([220,193,142],[107,127,145],d));
 circle(c,0,0,61,g,color([160,139,111],[152,164,173],d,.6));
 c.fillStyle=color([172,141,117],[95,113,133],d,.15);circle(c,-29,-27,10,c.fillStyle);circle(c,28,30,7,c.fillStyle);
 c.strokeStyle=color([104,99,96],[49,65,86],d);c.lineWidth=1.7;c.lineCap='round';
 for(const x of [-21,21]){c.beginPath();c.moveTo(x-8,-4);c.quadraticCurveTo(x, -13+22*d,x+8,-4);c.stroke();}
 c.beginPath();c.moveTo(-5,20);c.quadraticCurveTo(0,24,5,20);c.stroke();
 c.strokeStyle=color([169,142,108],[105,126,143],d,.6);c.beginPath();c.moveTo(1,1);c.lineTo(-2,10);c.lineTo(2,11);c.stroke();
}
function drawDial(c,s,opacity){
 const d=s.dusk.duskLevel, dial=s.dial;c.save();c.translate(824,390);c.globalAlpha=opacity;
 const halo=c.createRadialGradient(0,0,80,0,0,310);halo.addColorStop(0,color([255,229,176],[109,145,168],d,.18));halo.addColorStop(1,'transparent');circle(c,0,0,310,halo);
 c.lineWidth=1;circle(c,0,0,250,null,color([128,118,106],[133,151,169],d,.4));circle(c,0,0,257,null,color([128,118,106],[133,151,169],d,.18));
 c.save();c.rotate(dial.idle);
 const shades=[[222,184,132],[186,184,152],[155,176,165],[182,163,155],[218,194,157],[141,160,162]];
 dial.rings.forEach((r,i)=>{
   c.save();c.rotate(r.angle);const n=r.segments;
   for(let j=0;j<n;j++){
     const a=j*TAU/n-Math.PI/2+.015,b=(j+1)*TAU/n-Math.PI/2-.015;
     const base=shades[(j+i*2)%shades.length];
     c.beginPath();c.arc(0,0,r.outer,a,b);c.arc(0,0,r.inner,b,a,true);c.closePath();
     const g=c.createRadialGradient(0,0,r.inner,0,0,r.outer);g.addColorStop(0,color(base,[43+i*4,66+i*3,89+i*4],d));g.addColorStop(1,color(base.map(v=>v+9),[59+i*3,78+i*3,100+i*3],d));c.fillStyle=g;c.fill();
     c.strokeStyle=color([110,110,101],[125,145,160],d,.52);c.lineWidth=.8;c.stroke();
     c.save();c.rotate((a+b)/2);const mid=(r.inner+r.outer)/2;
     c.strokeStyle=color([251,233,194],[158,175,185],d,.43);c.lineWidth=.85;
     c.beginPath();c.moveTo(mid-9,0);c.quadraticCurveTo(mid,-9,mid+9,0);c.quadraticCurveTo(mid,9,mid-9,0);c.moveTo(mid-9,0);c.lineTo(mid+9,0);c.stroke();
     if(j%2===0)circle(c,mid,14,1.2,c.strokeStyle);c.restore();
   }
   // A unique golden seam is the home mark, not a repeated segment boundary.
   c.strokeStyle=color([255,234,182],[194,207,203],d,r.settled?.9:.85);c.lineWidth=r.settled?2.8:2;
   c.beginPath();c.moveTo(0,-r.inner-3);c.lineTo(0,-r.outer+3);c.stroke();
   circle(c,0,-(r.inner+r.outer)/2,3,color([250,226,170],[183,199,199],d));
   c.restore();
   if(i===dial.selected&&!r.settled){c.lineWidth=1;c.setLineDash([2,7]);circle(c,0,0,r.outer+2,null,color([255,236,191],[174,193,201],d,.7));c.setLineDash([]);}
 });
 moon(c,d);c.restore();
 // The destination follows the barely moving whole-dial frame.
 c.save();c.rotate(dial.idle);star(c,0,-273,9,color([255,234,183],[188,204,207],d));c.restore();
 c.lineWidth=2;c.strokeStyle=color([255,231,181],[153,182,191],d,.65);c.beginPath();c.arc(0,0,263,Math.PI*.56,Math.PI*.56+TAU*.87*s.dusk.glow);c.stroke();c.restore();
}
function breathing(c,s,ink){const phase=breathingPhase(s.breath);const swell=phase.swell;
 c.save();c.translate(824,390);const r=104+swell*32;
 const halo=c.createRadialGradient(0,0,20,0,0,r+85);halo.addColorStop(0,'rgba(149,182,186,.12)');halo.addColorStop(1,'transparent');circle(c,0,0,r+85,halo);
 for(let i=0;i<4;i++){c.lineWidth=i===0?1.5:.7;circle(c,0,0,r+i*13,null,`rgba(158,188,193,${.4-i*.09})`);}
 moon(c,1);c.restore();
 text(c,phase.words,824,600,28,ink,true,'center');text(c,'let the night hold the rest',824,632,12,'#899ba9',false,'center');}
export function render(c,w,h,s){
 const l=layout(w,h),d=s.dusk.duskLevel,ink=color([81,83,91],[178,190,202],d),soft=color([110,107,106],[125,145,165],d);
 c.setTransform(1,0,0,1,0,0);c.fillStyle=color([229,210,180],[18,27,48],d);c.fillRect(0,0,w,h);c.translate(l.x,l.y);c.scale(l.scale,l.scale);
 const bg=c.createLinearGradient(0,0,0,800);bg.addColorStop(0,color([223,204,179],[20,29,51],d));bg.addColorStop(.7,color([242,222,186],[32,43,66],d));bg.addColorStop(1,color([191,173,153],[27,40,57],d));c.fillStyle=bg;c.fillRect(0,0,1280,800);
 clouds(c,d,s.time);
 for(const p of s.stars){const a=(.1+d*.7)*p.a;star(c,p.x,p.y,p.r,color([255,244,209],[191,205,213],d,a));}
 hills(c,d,s.time);
 for(const p of s.motes){const speed=1-.8*d,x=p.x+Math.sin(s.time*.12*speed+p.y)*12,y=p.y+Math.cos(s.time*.18*speed+p.x)*9;circle(c,x,y,p.r,color([255,239,184],[171,194,171],d,.22+p.a*.3));}
 // Restrained editorial frame, always in the same position through the session.
 text(c,'☾  L U L L O C K',76,72,16,ink);text(c,'A LITTLE CLOSER TO SLEEP',1204,72,10,soft,false,'right');
 c.strokeStyle=color([126,117,105],[104,126,148],d,.3);c.lineWidth=1;c.beginPath();c.moveTo(76,94);c.lineTo(1204,94);c.stroke();
 const sleeping=s.mode==='sleep',cue=s.mode==='breath';
 text(c,sleeping?'Nothing left':cue?'Let go of':'Turn softly.',95,287,47,ink,true);
 text(c,sleeping?'to carry.':cue?'the day.':'Rest deeply.',95,344,47,ink,true);
 const lines=sleeping?['The moon is home.','You can rest here.']:cue?['The rings are home.','A breath is all that remains.']:['Bring each golden seam to the star.','One ring at a time, the day falls away.'];
 lines.forEach((v,i)=>text(c,v,98,392+i*25,15,soft));
 text(c,sleeping?'GOOD NIGHT':cue?'ONLY YOUR BREATH':'YOUR EVENING RITUAL',98,489,10,soft);
 c.beginPath();c.moveTo(98,508);c.lineTo(320,508);c.stroke();
 if(!cue&&!sleeping){text(c,'Drag a ring to turn it',98,538,14,ink);text(c,'or select, then use  ←  →',98,562,13,soft);text(c,d>.4?'Less light. A little more stillness.':'No hurry. The moon will wait.',98,611,16,soft,true);}
 if(!sleeping){if(cue){const f=breathingPhase(s.breath).dissolve;drawDial(c,s,1-f);c.save();c.globalAlpha=f;breathing(c,s,ink);c.restore();}else drawDial(c,s,1);}
 else {c.save();c.translate(824,390);circle(c,0,0,100,null,'rgba(138,164,181,.1)');moon(c,1);c.restore();text(c,'sleep well',824,562,38,ink,true,'center');text(c,'you have done enough for today',824,599,13,soft,false,'center');}
 text(c,'AN UNHURRIED PUZZLE FOR THE END OF THE DAY',76,752,9,soft);
 text(c,cue?'click or esc · rest now':sleeping?'a quiet place to leave the screen':`M · ${s.audio.muted?'sound off':'soft sound'}     ${s.audioStarted?'':'· begins with your touch'}`,1204,752,11,soft,false,'right');
}
