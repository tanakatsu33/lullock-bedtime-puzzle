import { quietGain } from './dusk.js';
export function createAudio() {
  let ctx, master, muted=false;
  return {
    get muted(){return muted;},
    start(){
      if(ctx){ctx.resume();return;}
      const Audio=window.AudioContext || window.webkitAudioContext;
      if(!Audio)return;
      ctx=new Audio(); master=ctx.createGain(); master.gain.value=0; master.connect(ctx.destination);
      [130.81,164.81,196,261.63].forEach((hz,i)=>{
        const o=ctx.createOscillator(),g=ctx.createGain();
        o.type=i===1?'triangle':'sine';o.frequency.value=hz;o.detune.value=(i-1.5)*2;
        g.gain.value=i===1?.09:.2;o.connect(g).connect(master);o.start();
      });
      const buffer=ctx.createBuffer(1,ctx.sampleRate*4,ctx.sampleRate), data=buffer.getChannelData(0);
      let x=17;for(let i=0;i<data.length;i++){x=(x*1664525+1013904223)>>>0;data[i]=(x/4294967296-.5)*.09;}
      const noise=ctx.createBufferSource(),filter=ctx.createBiquadFilter();
      noise.buffer=buffer;noise.loop=true;filter.type='lowpass';filter.frequency.value=650;
      noise.connect(filter).connect(master);noise.start();
    },
    update(level,sleep){if(ctx)master.gain.setTargetAtTime(muted||sleep?0:quietGain(level),ctx.currentTime,2);},
    toggle(){muted=!muted;},
    click(i){if(!ctx||muted)return;const o=ctx.createOscillator(),g=ctx.createGain();
      o.frequency.value=390+i*42;g.gain.setValueAtTime(0,ctx.currentTime);g.gain.linearRampToValueAtTime(.018,ctx.currentTime+.025);g.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+.3);
      o.connect(g).connect(master);o.start();o.stop(ctx.currentTime+.32);}
  };
}
