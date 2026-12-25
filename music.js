// Pip battle music: flute and harp loops, made live with Web Audio
// (copied from the "Pip title theme" page source in hush/music/index.html)
window.PipMusic=(()=>{
const N={C:0,'C#':1,Db:1,D:2,'D#':3,Eb:3,E:4,F:5,'F#':6,G:7,'G#':8,A:9,Bb:10,B:11};
const hz=n=>{const m=n.match(/^([A-G][#b]?)(\d)$/);return 440*2**((N[m[1]]+12*(+m[2]+1)-69)/12)};
let ac,irBuf,bus,timer,cur=null,next=0,step=0,melT=0,mi=0,noiseBuf;
function init(){
 ac=new (window.AudioContext||window.webkitAudioContext)();
 const len=ac.sampleRate*2.5;irBuf=ac.createBuffer(2,len,ac.sampleRate);
 for(let c=0;c<2;c++){const d=irBuf.getChannelData(c);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*(1-i/len)**3}
 noiseBuf=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const nd=noiseBuf.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=Math.random()*2-1;
}
function out(n,wet=1,pan=0){let src=n;if(pan&&ac.createStereoPanner){const p=ac.createStereoPanner();p.pan.value=pan;n.connect(p);src=p}
 src.connect(bus.dry);const s=ac.createGain();s.gain.value=wet;src.connect(s);s.connect(bus.wet)}
function env(g,t,a,peak,hold,rel){g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(peak,t+a);g.gain.setValueAtTime(peak,t+a+hold);g.gain.linearRampToValueAtTime(0,t+a+hold+rel)}
// instruments
function lead(f,t,d,{type='sine',cut=3000,vib=.006,amp=.15,att=.05,wet=1,pan=0,rel=.08,vdel=.4}={}){
 const o=ac.createOscillator(),g=ac.createGain(),fl=ac.createBiquadFilter(),l=ac.createOscillator(),lg=ac.createGain();
 o.type=type;o.frequency.value=f;fl.type='lowpass';fl.frequency.value=cut;fl.Q.value=1;
 l.frequency.value=5.5;lg.gain.setValueAtTime(0,t);lg.gain.setValueAtTime(0,t+Math.min(d*.5,vdel*.5));lg.gain.linearRampToValueAtTime(f*vib,t+Math.min(d,vdel));l.connect(lg);lg.connect(o.frequency);
 env(g,t,att,amp,Math.max(0,d-att-.05),rel);o.connect(fl);fl.connect(g);out(g,wet,pan);
 o.start(t);l.start(t);o.stop(t+d+rel+.15);l.stop(t+d+rel+.15)
}
function pluck(f,t,{amp=.1,dec=1.8,type='triangle',cut=2400,pan=0,wet=1}={}){
 const o=ac.createOscillator(),g=ac.createGain(),fl=ac.createBiquadFilter();o.type=type;o.frequency.value=f;
 fl.type='lowpass';fl.frequency.setValueAtTime(cut,t);fl.frequency.exponentialRampToValueAtTime(Math.min(400,cut*.5),t+dec*.6);
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(amp,t+.005);g.gain.exponentialRampToValueAtTime(.0005,t+dec);
 o.connect(fl);fl.connect(g);out(g,wet,pan);o.start(t);o.stop(t+dec+.05)
}
// harp: plucked string with a soft second partial and a bright onset
function harp(f,t,{amp=.08,dec=1.6,pan=-.25}={}){
 pluck(f,t,{amp,dec,cut:2600,pan});
 const o=ac.createOscillator(),g=ac.createGain();o.type='sine';o.frequency.value=f*2;
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(amp*.3,t+.003);g.gain.exponentialRampToValueAtTime(.0004,t+dec*.35);o.connect(g);out(g,1,pan);o.start(t);o.stop(t+dec*.4)
}
function drum(t,{f=110,end=45,amp=.5,dec=.35}={}){const o=ac.createOscillator(),g=ac.createGain();o.type='sine';o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(end,t+dec);
 g.gain.setValueAtTime(amp,t);g.gain.exponentialRampToValueAtTime(.001,t+dec);o.connect(g);out(g,.4);o.start(t);o.stop(t+dec+.02)}
function noise(t,{amp=.12,dec=.12,cut=3000,type='highpass',q=1,wet=.5,pan=0}={}){const s=ac.createBufferSource(),g=ac.createGain(),fl=ac.createBiquadFilter();s.buffer=noiseBuf;s.loopStart=Math.random()*.5;fl.type=type;fl.frequency.value=cut;fl.Q.value=q;
 g.gain.setValueAtTime(amp,t);g.gain.exponentialRampToValueAtTime(.001,t+dec);s.connect(fl);fl.connect(g);out(g,wet,pan);s.start(t,Math.random()*.8);s.stop(t+dec+.02)}
// frame drum: a deep skin thump with a soft hand slap on top
function frame(t,hard=1){drum(t,{f:120,end:55,amp:.38*hard,dec:.32});noise(t,{amp:.05*hard,dec:.06,cut:900,type:'bandpass',q:.8,wet:.3})}
function tap(t,amp=.04){noise(t,{amp,dec:.045,cut:2400,type:'bandpass',q:1.2,wet:.35,pan:.1})}
function grace(f,t,pan=0){const o=ac.createOscillator(),g=ac.createGain();o.type='triangle';o.frequency.value=f*2**(2/12);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.08,t+.01);g.gain.linearRampToValueAtTime(0,t+.05);o.connect(g);out(g,1,pan);o.start(t);o.stop(t+.07)}
function bell(f,t,amp){for(const[m,v,d]of[[1,1,1.6],[2.76,.25,.5],[5.4,.08,.25]]){const o=ac.createOscillator(),g=ac.createGain();o.type='sine';o.frequency.value=f*m;
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(amp*v,t+.004);g.gain.exponentialRampToValueAtTime(.0004,t+d);o.connect(g);out(g);o.start(t);o.stop(t+d+.05)}}
function cello(ns,t,d){for(const n of ns){const o=ac.createOscillator(),o2=ac.createOscillator(),g=ac.createGain(),fl=ac.createBiquadFilter();o.type='triangle';o2.type='sine';o.frequency.value=hz(n);o2.frequency.value=hz(n)*2;
 fl.type='lowpass';fl.frequency.value=900;env(g,t,.5,.05,d-.8,.6);o.connect(fl);o2.connect(fl);fl.connect(g);out(g);o.start(t);o2.start(t);o.stop(t+d+.2);o2.stop(t+d+.2)}}
// bowed cello for driving eighths: two slightly detuned saws, dark filter, a little bow noise
function bow(f,t,d,amp=.05){for(const det of[-5,5]){const o=ac.createOscillator(),g=ac.createGain(),fl=ac.createBiquadFilter();o.type='sawtooth';o.frequency.value=f;o.detune.value=det;
 fl.type='lowpass';fl.frequency.setValueAtTime(380,t);fl.frequency.linearRampToValueAtTime(820,t+.05);fl.frequency.linearRampToValueAtTime(520,t+d);fl.Q.value=.7;
 env(g,t,.025,amp,Math.max(0,d-.08),.06);o.connect(fl);fl.connect(g);out(g,.6);o.start(t);o.stop(t+d+.15)}
 noise(t,{amp:.012,dec:.08,cut:700,type:'bandpass',q:2,wet:.2})}
function breath(t,pan=0){noise(t,{amp:.025,dec:.12,cut:1800,type:'bandpass',pan})}
function fiddle(f,t,d){lead(f,t,d,{type:'triangle',cut:2400,vib:.007,amp:.1,att:.14});lead(f,t,d,{type:'sawtooth',cut:1100,vib:.007,amp:.035,att:.18,wet:1.2})}
// battle flute: quick tongued attack, breath chiff, a faint overtone so it cuts through
function bflute(f,t,d,len,amp=.14){const p=.15;if(len>=4)grace(f,t-.04,p);breath(t,p);
 const dd=len<=1?d*.8:d*.94;lead(f,t,dd,{type:'sine',cut:3000,vib:.005,amp,att:.025,pan:p,rel:.06,vdel:.25});
 lead(f*2,t,dd,{type:'triangle',cut:4000,vib:.005,amp:amp*.08,att:.03,pan:p,rel:.05,vdel:.25})}
const S={
 // title theme (flute and harp waltz), used on the title, tower and map screens
 flute:{e:.31,bar:6,
  mel:'A4:2 C5:2 E5:2 D5:3 C5 B4:2 C5:2 B4:2 A4:2 E4:6 A4:2 C5:2 E5:2 G5:3 F5 E5:2 D5:2 B4:2 G#4:2 A4:6 C5:2 E5:2 A5:2 G5:3 E5 D5:2 F5:2 E5:2 D5:2 E5:6 A5:3 G5 E5:2 F5:2 D5:2 B4:2 C5:2 B4:2 G#4:2 A4:6',
  ch:'Am Dm Am E Am C E Am Am C Dm E Am Dm E Am',
  cm:{Am:['A2','E3','A3','C4'],Dm:['D3','A3','D4','F4'],E:['E2','B2','E3','G#3'],C:['C3','G3','C4','E4']},
  note:(f,t,d,len)=>{if(len===6)grace(f,t-.05);breath(t);lead(f,t,d*.95,{type:'sine',cut:2600,vib:.005,amp:.15,att:.09})},
  acc(c,b,t){pluck(hz(c[[0,1,2,3,2,1][b]]),t,{amp:.1,dec:2})}},
 battleA:{e:.2,bar:8,
  mel:'D5 E5 F5:2 A5:2 F5 E5 G5:2 E5 C5 E5:2 G5:2 A5 G5 F5 E5 D5:2 A4:2 C#5:2 E5 G5 A5:3 -:1 D5 E5 F5:2 A5:2 D6:2 C6 Bb5 A5 G5 E5:2 C5:2 D5:2 F5 Bb5 A5:2 G5:2 A5:4 E5:2 C#5:2 '+
      'D5 E5 F5:2 A5:2 F5 E5 G5:2 E5 C5 E5:2 G5:2 A5 G5 F5 E5 D5:2 F5:2 E5 F5 E5 D5 C#5:2 A4:2 Bb4 D5 F5:2 Bb5:2 A5 G5 G5 F5 E5:2 C5:2 E5:2 A5:2 G5 F5 E5:2 C#5:2 D5:6 -:2 '+
      'F5:2 A5:2 C6:2 A5:2 G5:2 E5:2 C5:2 E5:2 F5 E5 D5 E5 F5:2 A5:2 E5:6 -:2 D5:2 F5:2 Bb5:2 A5 G5 A5:2 F5:2 C5:2 F5:2 G5 A5 Bb5 A5 G5:2 D5:2 E5:2 C#5:2 A4:2 -:2',
  ch:'Dm C Dm A Dm C Bb A Dm C Dm A Bb C A Dm F C Dm Am Bb F Gm A',
  cm:{Dm:['D2','A2','D3','F3'],C:['C2','G2','C3','E3'],A:['A1','E2','A2','C#3'],Bb:['Bb1','F2','Bb2','D3'],F:['F2','C3','F3','A3'],Am:['A1','E2','A2','C3'],Gm:['G1','D2','G2','Bb2']},
  note:(f,t,d,len)=>bflute(f,t,d,len,.14),
  acc(c,b,t,bar){
   harp(hz(c[[1,2,3,2,1,2,3,2][b]])*2,t,{amp:b%2?.05:.07,dec:1.2});
   if(b===0||b===4)pluck(hz(c[0])*2,t,{amp:.13,dec:.55,cut:900,wet:.4});
   if(b===3||b===7)pluck(hz(c[1])*2,t,{amp:.06,dec:.35,cut:800,wet:.4});
   if(b===0)frame(t,1);else if(b===4)frame(t,.8);else if(b===3)frame(t,.45);
   if(b===2||b===6)tap(t,.05);else if(b===7&&bar%4===3)tap(t,.035);
  }},
 battleB:{e:.18,bar:8,
  mel:'A4:3 C5 B4:2 A4:2 E5:3 F5 E5:2 -:2 F5:2 E5 D5 C5:2 A4:2 G#4:3 A4 B4:2 E4:2 A4:3 C5 E5:2 A5:2 G5 F5 E5:2 C5:2 E5:2 F5:3 E5 D5:2 A4:2 B4:2 C5 B4 G#4:4 '+
      'A5:3 G5 F5:2 E5:2 F5:2 D5:2 Bb4:2 D5:2 E5:3 D5 C5:2 A4:2 B4 C5 D5 B4 G#4:2 E4:2 C5:2 F5:2 A5:3 G5 F5:2 D5:2 A4:2 F5:2 E5:3 F5 E5 D5 C5 B4 G#4:6 -:2 '+
      'D5 E5 F5:2 D5:2 A5:2 E5:6 -:2 F5 G5 A5:2 F5:2 D5:2 B4:2 G#5:2 E5:4 A5:3 G5 F5:2 C5:2 D5:3 F5 Bb5:4 A5 G#5 F5 E5 D5 C5 B4:2 G#4:2 B4:2 E5:2 -:2',
  ch:'Am Am F E Am Am Dm E Am Bb Am E F Dm E E Dm Am Dm E F Bb E E',
  cm:{Am:['A1','E2','A2','C3'],F:['F1','C2','F2','A2'],E:['E1','B1','E2','G#2'],Dm:['D2','A2','D3','F3'],Bb:['Bb1','F2','Bb2','D3']},
  note:(f,t,d,len)=>bflute(f,t,d,len,.13),
  acc(c,b,t,bar){
   const e=this.e,roll=(bar===15||bar===23);
   // driving low cello line, root and fifth, one octave up from the deep bass
   bow(hz(c[[0,0,1,0,2,0,1,0][b]])*2,t,e*.9,.045);
   if(b===0)cello([c[0]],t,8*e);
   // harp stabs on the off-beats
   if(b%2)harp(hz(c[[1,2,3,2][(b>>1)]])*4,t,{amp:.05,dec:.7,pan:-.3});
   if(b===0)frame(t,1.25);else if(b===3||b===6)frame(t,.85);
   if(b===2||b===5)tap(t,.05);
   if(roll&&b>=4){tap(t,.05);tap(t+e/2,.04)}
   if(b===0&&bar%2===0)drum(t,{f:70,end:35,amp:.35,dec:.7});
  }}
};
for(const k in S){const s=S[k];s.m=s.mel.trim().split(/\s+/).map(x=>{const[n,l]=x.split(':');return[n==='-'?null:n,+(l||1)]});s.c=s.ch.split(' ')}
function sched(){const s=S[cur];if(!s)return;
 while(next<ac.currentTime+.3){
  const bar=Math.floor(step/s.bar)%s.c.length,b=step%s.bar;
  s.acc.call(s,s.cm[s.c[bar]],b,next,bar);
  if(next>=melT-.001){const[n,l]=s.m[mi];if(n)s.note(hz(n),next,l*s.e,l);melT=next+l*s.e;mi=(mi+1)%s.m.length}
  next+=s.e;step++}
}
const LEVEL=.255;
function stop(fade=.6){if(!cur)return;clearInterval(timer);const g=bus.g,t=ac.currentTime;g.gain.cancelScheduledValues(t);g.gain.setValueAtTime(g.gain.value,t);g.gain.linearRampToValueAtTime(0,t+fade);setTimeout(()=>g.disconnect(),fade*1000+800);cur=null}
function play(id){
 try{if(!ac)init();ac.resume()}catch(e){return}
 if(cur===id)return;stop(.3);
 const g=ac.createGain();g.gain.setValueAtTime(0,ac.currentTime);g.gain.linearRampToValueAtTime(LEVEL,ac.currentTime+1.5);g.connect(ac.destination);
 const dry=ac.createGain();dry.connect(g);
 const wet=ac.createGain(),rv=ac.createConvolver(),rvg=ac.createGain();rv.buffer=irBuf;rvg.gain.value=.35;wet.connect(rv);rv.connect(rvg);rvg.connect(g);
 bus={g,dry,wet};cur=id;next=ac.currentTime+.1;step=0;mi=0;melT=next;timer=setInterval(sched,25)}
return{play,stop,get playing(){return cur}};
})();
