// Banda sonora con pistas de YouTube (El Señor de los Anillos) + efectos Web Audio y voz guía.
let X,out,mus,duck,rv,wind,wf,wat,nz,en=true,vz=true,reg='vega',T0=0,bar=0,cur=null,pass=0,peligro=0,noche=0;
try{en=localStorage.getItem('hontanar-snd')!='0';vz=localStorage.getItem('hontanar-voz')!='0'}catch{}

// ---------- Reproductor de YouTube integrado ----------
const YT_TRACKS={
  general:'NsatIdFMB4M',
  rivendell:'62j1xAdYKAQ',
  moria:'Or2QHt7BEgI',
  mordor1:'jnf2oO2TJ_g',
  mordor2:'dGYHaMeuKtY'
};
const YT_MAP={
  vega:'general', sotavento:'general', llanos:'general', nacar:'general', ventisca:'general',
  fronda:'rivendell', paramo:'rivendell',
  yunque:'moria',
  cienaga:'mordor1', salar:'mordor2'
};

let ytPlayer=null, ytReady=false, ytCurId=null, ytLoading=false;

function initYT(){
  if(ytLoading||ytPlayer)return;
  ytLoading=true;
  if(!document.getElementById('yt-music-box')){
    const div=document.createElement('div');
    div.id='yt-music-box';
    div.style.cssText='position:fixed;width:1px;height:1px;left:-9999px;top:-9999px;opacity:0;pointer-events:none;overflow:hidden;';
    const inner=document.createElement('div');
    inner.id='yt-player-frame';
    div.appendChild(inner);
    document.body.appendChild(div);
  }
  const create=()=>{
    ytPlayer=new YT.Player('yt-player-frame',{
      height:'10', width:'10',
      videoId:YT_TRACKS[YT_MAP[reg]||'general'],
      playerVars:{autoplay:en?1:0, controls:0, disablekb:1, fs:0, loop:1, playlist:YT_TRACKS[YT_MAP[reg]||'general'], modestbranding:1, rel:0},
      events:{
        onReady:e=>{
          ytReady=true;
          ytCurId=YT_TRACKS[YT_MAP[reg]||'general'];
          e.target.setVolume(en?45:0);
          if(en) e.target.playVideo();
        },
        onStateChange:e=>{
          // Si termina la pista, repetirla
          if(e.data===0 && en && ytReady) ytPlayer.playVideo();
        }
      }
    });
  };
  if(window.YT && window.YT.Player){create();}
  else{
    window.onYouTubeIframeAPIReady=create;
    const tag=document.createElement('script');
    tag.src='https://www.youtube.com/iframe_api';
    document.head.appendChild(tag);
  }
}

function setYTTrack(region){
  if(!ytReady||!ytPlayer)return;
  const key=YT_MAP[region]||'general';
  const id=YT_TRACKS[key];
  if(id===ytCurId)return;
  ytCurId=id;
  try{
    ytPlayer.loadVideoById({videoId:id, suggestedQuality:'small'});
    if(en) ytPlayer.playVideo(); else ytPlayer.pauseVideo();
  }catch{}
}

// ---------- Web Audio (efectos, ambiente y respaldo) ----------
const hz=m=>440*2**((m-69)/12);
export const on=()=>en,voz=()=>vz;

export function start(){
  initYT();
  if(X){X.resume?.(); if(ytReady&&en)ytPlayer.playVideo?.(); return;}
  try{X=new(window.AudioContext||webkitAudioContext)()}catch{return}
  out=X.createGain();out.gain.value=en?.8:0;
  const cp=X.createDynamicsCompressor();out.connect(cp);cp.connect(X.destination);
  rv=X.createConvolver();const b=X.createBuffer(2,X.sampleRate*3.4,X.sampleRate);
  for(let c=0;c<2;c++){const d=b.getChannelData(c);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,2.8)}
  rv.buffer=b;const rg=X.createGain();rg.gain.value=.42;
  duck=X.createGain();mus=X.createGain();mus.gain.value=.55;mus.connect(duck);duck.connect(out);duck.connect(rv);rv.connect(rg);rg.connect(out);
  nz=X.createBuffer(1,X.sampleRate*3,X.sampleRate);const n=nz.getChannelData(0);let l=0;
  for(let i=0;i<n.length;i++){l=l*.96+(Math.random()*2-1)*.04;n[i]=l*5}
  const ns=(f,q,t)=>{const s=X.createBufferSource();s.buffer=nz;s.loop=true;const fl=X.createBiquadFilter();fl.type=t;fl.frequency.value=f;fl.Q.value=q;const g=X.createGain();g.gain.value=0;s.connect(fl);fl.connect(g);g.connect(out);s.start();return[g,fl]};
  [wind,wf]=ns(420,.8,'bandpass');[wat]=ns(900,.5,'highpass');
}

export function toggle(){
  en=!en;
  try{localStorage.setItem('hontanar-snd',en?'1':'0')}catch{}
  if(X)out.gain.setTargetAtTime(en?.8:0,X.currentTime,.1);
  if(ytReady&&ytPlayer){
    try{
      if(en){ytPlayer.setVolume(45);ytPlayer.playVideo();}
      else{ytPlayer.pauseVideo();}
    }catch{}
  }
  if(!en)callar();
}

export function bell(f=440,v=.25){
  if(!X)return;const t=X.currentTime;
  [[.5,1,4],[1,1,3.2],[1.19,.5,2.4],[1.5,.4,2],[2,.5,1.6],[2.74,.25,1],[3.76,.12,.6]].forEach(([m,a,d])=>{
    const w=X.createOscillator(),g=X.createGain();w.frequency.value=f*m;
    g.gain.setValueAtTime(v*a,t);g.gain.exponentialRampToValueAtTime(.0004,t+d);
    w.connect(g);g.connect(out);g.connect(rv);w.start(t);w.stop(t+d+.1);
  });
}

const note=(f,t,d,v,ty='triangle')=>{
  const o=X.createOscillator(),g=X.createGain();o.type=ty;o.frequency.value=f;
  g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0004,t+d);
  o.connect(g);g.connect(out);o.start(t);o.stop(t+d+.05);
};

export function fx(k){
  if(!X)return;const t=X.currentTime;
  if(k=='step')note(70+Math.random()*30,t,.07,.05,'sine');
  if(k=='get')[0,4,7,12].forEach((n,i)=>note(440*2**(n/12),t+i*.07,.5,.08));
  if(k=='quest')[0,5,7,12,16].forEach((n,i)=>note(293.7*2**(n/12),t+i*.12,1.4,.09));
  if(k=='hurt')note(90,t,.5,.2,'sawtooth');
  if(k=='ui')note(660,t,.12,.05);
  if(k=='no')note(150,t,.3,.1,'square');
}

export function update(r,windV,waterV,active,o={}){
  if(!X)return;
  const t=X.currentTime;reg=r;peligro=o.peligro||0;noche=o.noche||0;
  wind.gain.setTargetAtTime(active?windV:0,t,.6);
  wf.frequency.setTargetAtTime(320+Math.sin(t*.4)*140+windV*500,t,.4);
  wat.gain.setTargetAtTime(active?waterV:0,t,.4);
  if(!en)return;
  setYTTrack(reg);
}

export const suspend=()=>{if(X)update(reg,0,0,false);if(ytReady&&ytPlayer)try{ytPlayer.pauseVideo()}catch{}};
export const estado=()=>({ctx:X?.state,cur:YT_MAP[reg]||'general',bar,pass});

// ---------- Voz guía ----------
const SY=typeof speechSynthesis!='undefined'?speechSynthesis:null;let vc=null,hide=0,resp=0;
const elegir=()=>{if(!SY)return;const v=SY.getVoices().filter(v=>/^es/i.test(v.lang));const p=v=>(/es[-_](CO|MX|US|419)/i.test(v.lang)?4:0)+(/paulina|sabina|soledad|salom|dalia|m[oó]nica|helena|laura|elena|female|mujer|google/i.test(v.name)?3:0)+(/natural|neural|premium|enhanced/i.test(v.name)?3:0);vc=v.sort((a,b)=>p(b)-p(a))[0]||null};
if(SY){try{elegir();SY.addEventListener?.('voiceschanged',elegir)}catch{}}
export const hayVoz=()=>{elegir();return!!vc};
const sub=(t,ms)=>{const e=document.querySelector('#sub');if(!e)return;clearTimeout(hide);e.lastChild.textContent=t;e.hidden=false;hide=setTimeout(()=>e.hidden=true,ms)};
const baja=v=>{if(duck&&X)duck.gain.setTargetAtTime(v,X.currentTime,.25);if(ytReady&&ytPlayer&&en)try{ytPlayer.setVolume(v<0.5?15:45)}catch{}};
export function decir(t,o={}){if(!t)return;t=t.replace(/<[^>]+>/g,'').replace(/[«»]/g,'');const ms=Math.max(4200,t.length*78);if(!o.mudo)sub(t,ms);if(!vz||!en||!SY)return;elegir();if(!vc)return;try{SY.cancel();const u=new SpeechSynthesisUtterance(t);u.voice=vc;u.lang=vc.lang;u.rate=.93;u.pitch=.88;u.onstart=()=>baja(.35);u.onend=u.onerror=()=>{baja(1);clearTimeout(resp)};clearTimeout(resp);resp=setTimeout(()=>baja(1),ms+4000);SY.speak(u)}catch{}}
export function callar(){try{SY?.cancel()}catch{}baja(1);const e=document.querySelector('#sub');if(e)e.hidden=true}
export function conmutarVoz(){vz=!vz;try{localStorage.setItem('hontanar-voz',vz?'1':'0')}catch{}if(!vz)try{SY?.cancel()}catch{}return vz}
