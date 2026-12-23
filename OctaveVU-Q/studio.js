'use strict';
const $ = id => document.getElementById(id);
const all = selector => [...document.querySelectorAll(selector)];
function group(selector, onChange) {
  const buttons = all(selector);
  buttons.forEach((btn, i) => btn.addEventListener('click', () => {
    buttons.forEach(b => b.setAttribute('aria-pressed', b === btn));
    onChange(i, btn);
  }));
}

group('[data-path]', (_, button) => {
  const process = button.dataset.path === 'process';
  $('process').hidden = !process;
  $('monitor').hidden = process;
  $('patchlabel').textContent = process ? 'VB-Audio Matrix Coconut · Process' : 'Windows loopback · Monitor';
});
const views = [
  ['instruments', $('screen').alt, $('explain').textContent],
  ['meters','Two VU meters above a fractional octave spectrum','Watch sustained levels on the needles and brief transients on the peak readouts. Monitor follows the selected source and opens no playback stream.'],
  ['spatial','Spatial controls with Adaptive selected','In Process, compare Room with Adaptive at the same Amount. Check the master bypass first. The Change meter reports a signal difference, not a listener’s judgment.'],
  ['room','Plan view of stereo speakers and two seats','Compare two listening positions ten inches apart. Moving a seat marker changes the geometry shown here and leaves the audio untouched.']
];
group('[data-view]', (i, btn) => {
  const [anchor,alt,note] = views[i];
  $('screen').src = $('full').href = 'images/' + btn.dataset.view + '.png';
  $('screen').alt = alt;
  $('explain').textContent = note;
  $('tourlink').href = 'OctaveVU-Q-Listening-Room.html#' + anchor;
});

// Linear amplitude scale. Tick positions are shared with the live needle.
const angle = amp => -49 + 69 * Math.min(1.425, amp);
function face(container, channel) {
  const ink = '#36281e', hot = '#bb3a23';
  function point(amp, radius) {
    const rad = angle(amp) * Math.PI / 180;
    return [(150 + radius*Math.sin(rad)).toFixed(2), (208 - radius*Math.cos(rad)).toFixed(2)];
  }
  function arc(from,to,r,w,c) {
    return '<path d="M'+point(from,r)+' A'+r+' '+r+' 0 0 1 '+point(to,r)+'" stroke="'+c+'" stroke-width="'+w+'" fill="none"/>';
  }
  const mark = (a, r1, r2, w, c) => '<path d="M'+point(a,r1)+' L'+point(a,r2)+'" stroke="'+c+'" stroke-width="'+w+'"/>';
  function label(value, a, r, size, color) {
    const [x,y] = point(a,r);
    return '<text x="'+x+'" y="'+y+'" dy=".32em" fill="'+color+'" font-size="'+size+'" transform="rotate('+angle(a)+' '+x+' '+y+')">'+value+'</text>';
  }
  let scale = arc(0,1,146,2,ink) + arc(1,1.413,146,6,hot) + arc(0,1,138,1,ink);
  for(let i=0;i<=50;i++) scale+=mark(i/50,138,i%5?135:131,1,ink);
  for(const db of [-20,-10,-7,-5,-3,-2,-1,0,1,2,3]) {
    const a = Math.pow(10,db/20), c = db>=0?hot:ink;
    scale += mark(a,146,158,db===0?2.6:1.8,c);
    scale += label(db>0?'+'+db:String(db).replace('-','−'),a,171,db===0?17:13,c);
  }
  for(const a of [0,.2,.4,.6,.8,1]) scale+=label(Math.round(a*100),a,122,9,ink);
  const id = 'light'+channel;
  container.innerHTML = `<svg viewBox="0 0 300 178" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="${id}" cy="65%" r="76%">
        <stop stop-color="#fff4ca"/><stop offset=".56" stop-color="#ffdda1"/><stop offset=".82" stop-color="#f2b964"/><stop offset="1" stop-color="#a46d35"/>
      </radialGradient>
      <linearGradient id="edge${id}" x2="0" y2="1"><stop stop-color="#321d0a" stop-opacity=".48"/><stop offset=".1" stop-color="#ffdb9b" stop-opacity="0"/><stop offset=".85" stop-color="#ffdf99" stop-opacity="0"/><stop offset="1" stop-color="#804211" stop-opacity=".45"/></linearGradient>
    </defs>
    <path d="M0 0h300v178H0z" fill="url(#${id})"/><path d="M0 0h300v178H0z" fill="url(#edge${id})"/>
    <g font-family="Arial,sans-serif" text-anchor="middle" fill="${ink}" font-weight="600">${scale}
      <text x="150" y="124" font-size="24" letter-spacing="1">VU</text>
      <text x="150" y="142" font-size="10" letter-spacing="2.4">${channel}</text>
    </g>
    <g class="arm" transform="rotate(-49 150 208)"><path d="M153 217V51" stroke="#683923" stroke-opacity=".22" stroke-width="3"/><path d="M148 217L149.3 49H150.7L152 217Z" fill="#261b11"/></g>
    <path d="M107 179Q116 157 150 157T193 179" fill="#211c16"/><path d="M109 178Q117 159 150 159T191 178" fill="#3d3730"/>
    <path d="M0 0H238L0 57Z" fill="#fff" opacity=".1"/>
  </svg>`;
  return container.querySelector('.arm');
}
const needles = all('.dial').map((el,i)=>face(el,i?'RIGHT':'LEFT'));

// Peak envelope of Direct in equal time bins. Previewing the route needs no audio download.
const envelope = [96,63,59,57,64,63,35,80,66,57,58,49,71,50,70,59,59,72,28,93,69,58,52,62,59,34,74,54,62,62,51,67,55,69,60,64,68,27,81,64,62,49,61,63,34,75,64,63,56,47,63,49,67,58,78,76,27,91,60,60,59,67,56,29,71,60,86,73,64,65,49,66,45,45,68,46,97,67,59,58,69,64,38,83,69,58,59,51,72,51,71,59,57,73,29,97,69,61,54,66,62,38,76,57,61,64,53,72,59,72,61,67,70,32,82,64,62,51,64,66,37,78,67,64,57,49,68,49,69,58,72,79,29,90,62,61,61,49,69,29,74,66,86,73,66,65,50,66,50,46,70,48,3,0,0,0,0,0,0,0];
const seek = $('seek'), play = $('play'), duration = Number(seek.max);
const wave = $('wave'), paint = wave.getContext('2d');
function timeline(t) {
  const width = wave.width, height = wave.height, progress = t/duration;
  paint.clearRect(0,0,width,height);
  const step = width/envelope.length;
  envelope.forEach((v,i) => {
    const h = Math.max(3,v);
    paint.fillStyle = i/envelope.length<progress ? '#ffbe68' : '#83d9c7';
    paint.fillRect(i*step,(height-h)/2,step*.66,h);
  });
  paint.fillStyle='#fff5de';
  paint.fillRect(Math.min(width-4,progress*width),0,4,height);
  seek.value=t;
  $('time').textContent='0:'+String(Math.floor(t)).padStart(2,'0')+' / 0:20';
}
timeline(0);
const cues = [
  $('cue').textContent,
  'Wide · Follow the edges of the piano while the bass plays.',
  'Room · Listen to the short tail after each drum hit.',
  'Adaptive · Does the center stay steady as the room sound changes?'
];
let context, master, buffers, voices=[], selected=0, start=0, offset=0, animation, loading=false;
const levels=[0,0];
const position=()=>voices.length?Math.max(0,Math.min(duration,context.currentTime-start)):offset;
function fade(param, gain) {
  const now=context.currentTime;
  param.cancelScheduledValues(now);
  param.setTargetAtTime(gain,now,.006);
}
group('.modes button', i => {
  selected=i;
  $('cue').textContent=cues[i];
  voices.forEach(({node},j)=>fade(node.gain,j===i?1:0));
});
$('level').oninput=()=>{if(master)fade(master.gain,$('level').value/100)};

// Reuse the offline comparison's four sample-aligned PCM renders. Never execute fetched HTML.
async function load() {
  const response=await fetch('Listening-Test/Compare.html');
  if(!response.ok)throw Error('Comparison missing');
  const html=await response.text();
  const line=html.split('\n').find(l=>l.startsWith("const pcm=['"));
  const encoded=line?.match(/[A-Za-z0-9+/=]{100,}/g);
  if(encoded?.length!==4)throw Error('Unexpected render count');
  const rate=48000, n=rate*duration;
  return encoded.map(text=>{
    const raw=atob(text);
    if(raw.length!==n*4)throw Error('Unexpected sample count');
    const buf=context.createBuffer(2,n,rate);
    for(let ch=0;ch<2;ch++){
      const samples=buf.getChannelData(ch);
      for(let j=0,k=ch*2;j<n;j++,k+=4){
        const value=raw.charCodeAt(k)|(raw.charCodeAt(k+1)<<8);
        samples[j]=(value>=32768?value-65536:value)/32768;
      }
    }
    return buf;
  });
}
function state(active) {
  $('lamp').classList.toggle('on',active);
  play.setAttribute('aria-label',active?'Pause example':'Play example');
  play.querySelector('path').setAttribute('d',active?'M5 4h5v16H5zM14 4h5v16h-5z':'M6 3v18l15-9z');
  $('status').textContent=active?'Playing · −20 LUFS':'Synthesized example · −20 LUFS';
}
function stop(t) {
  cancelAnimationFrame(animation);
  voices.forEach(({src,node})=>{
    src.onended=null;
    fade(node.gain,0);
    src.stop(context.currentTime+.035);
  });
  voices=[];
  offset=t;
  levels.fill(0);
  needles.forEach(needle=>needle.setAttribute('transform','rotate(-49 150 208)'));
  timeline(offset);
  state(false);
}
function tick(){
  const t=position();
  if(t>=duration){stop(0);return}
  timeline(t);
  // Approximate pre-volume VU indication from the selected render, 0 VU at −18 dBFS sine.
  const end=Math.floor(t*48000), begin=Math.max(0,end-7200);
  needles.forEach((needle,ch)=>{
    const x=buffers[selected].getChannelData(ch);
    let sum=0;
    for(let i=begin;i<end;i+=4)sum+=Math.abs(x[i]);
    const v=sum/1800*Math.PI/2*Math.pow(10,18/20);
    levels[ch]+=(v-levels[ch])*.24;
    needle.setAttribute('transform','rotate('+angle(levels[ch])+' 150 208)');
  });
  animation=requestAnimationFrame(tick);
}
function begin(t){
  const at=context.currentTime+.04;
  if(t>=duration)t=0;
  start=at-t;
  voices=buffers.map((buf,i)=>{
    const src=context.createBufferSource(), node=context.createGain();
    src.buffer=buf;
    src.connect(node).connect(master);
    node.gain.setValueAtTime(0,at);
    node.gain.linearRampToValueAtTime(i===selected?1:0,at+.018);
    src.start(at,t);
    return {src,node};
  });
  voices[0].src.onended=()=>stop(0);
  state(true);
  tick();
}
play.disabled=false;
play.onclick=async()=>{
  if(loading)return;
  if(voices.length){stop(position());return}
  try{
    loading=true;
    play.disabled=true;
    $('status').textContent='Loading example…';
    if(!context){
      context=new AudioContext();
      master=context.createGain();
      master.gain.value=$('level').value/100;
      master.connect(context.destination);
    }
    await context.resume();
    if(!buffers)buffers=await load();
    if(document.visibilityState==="visible")begin(offset);
    else state(false);
  }catch{
    $('status').innerHTML='<a href="Listening-Test/Compare.html">Open standalone player →</a>';
  }finally{loading=false;play.disabled=false}
};
seek.oninput=()=>{
  const t=Number(seek.value), active=voices.length;
  stop(t);
  if(active && t<duration)begin(t);
};
window.addEventListener('pagehide',()=>{if(voices.length)stop(position())});
