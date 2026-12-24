'use strict';

const get = id => document.getElementById(id);
function choices(attribute, onSelect) {
  const buttons = [...document.querySelectorAll('[data-' + attribute + ']')];
  buttons.forEach(button => button.addEventListener('click', () => {
    buttons.forEach(other => other.setAttribute('aria-pressed', String(other === button)));
    onSelect(button.dataset[attribute]);
  }));
}

// Saved end states of three independent, 300 ms bench checks.
// The browser draws the input and results. No signal processing or recording.
const tests = {
  stereo: {
    gains: [.98623357, .99252890, .97696425], sends: [.16957229, .14111875, .18565403],
    title: 'Reflections present.',
    note: 'The tones differ. The stereo gate allows part of the signal through to the virtual room.'
  },
  mono: {
    gains: [.01084019, .00607670, .02690576], sends: [0, 0, 0],
    title: 'No reflections.',
    note: 'The network made a prediction. The channels match, so the gate closed and the room received nothing.'
  },
  silent: {
    gains: null, sends: [0, 0, 0],
    title: 'No prediction.',
    note: 'With silent input the worker returned zeros. Studio accepted each update and still reported Ready.'
  }
};

function svgElement(name, attributes) {
  const el = document.createElementNS('http://www.w3.org/2000/svg', name);
  for (const [key, value] of Object.entries(attributes)) el.setAttribute(key, value);
  return el;
}

// Schematic only. The lines illustrate connectivity, never individual learned weights.
function drawNetwork() {
  const column = (x, count, top) => Array.from({length: count}, (_, i) =>
    [x, top + i * (134 - 2 * top) / (count - 1)]);
  const layers = [column(186,18,15), column(267,24,5), column(352,3,25)];
  for (let k=0; k<2; k++) {
    let lines = '';
    for (const [x,y] of layers[k]) {
      for (const [x2,y2] of layers[k+1]) lines += 'M'+x+' '+y+'L'+x2+' '+y2;
    }
    get('mesh').append(svgElement('path', {d:lines, stroke:k?'#eac58d':'#8ad6c5', opacity:k ? .32 : .22, 'stroke-width':k ? .75 : .38}));
  }
  layers.forEach((layer,k) => {
    for (const [cx,cy] of layer) {
      get('mesh').append(svgElement('circle', {cx,cy,r:[2.1,1.85,4][k], fill:['#83e4cd','#e4f9eb','#ffc16d'][k]}));
    }
  });
}
function wave(center, frequency, amplitude) {
  return Array.from({length: 480}, (_, n) => (n?'L':'M')+(n*177/479).toFixed(2)+' '+
    (center-167*amplitude*Math.sin(frequency*n)).toFixed(2)).join('');
}
function meter(el, value) {
  const width = (value * 100).toFixed(1) + '%';
  const bar = document.createElement('i');
  bar.style.setProperty('--v', width);
  const label = document.createElement('b');
  label.textContent = value === null ? '—' : width;
  el.replaceChildren(bar, label);
}
function bench(input) {
  const test = tests[input], quiet = !test.gains;
  const label = document.querySelector('[data-input="'+input+'"]').textContent;
  document.querySelector('.display').setAttribute('aria-label', label+', measured gains');
  get('left-wave').setAttribute('d', wave(43, .083, quiet ? 0 : .1));
  get('right-wave').setAttribute('d', input === 'stereo' ? wave(91, .085, .12) : wave(91, .083, quiet ? 0 : .1));
  get('mesh').style.opacity = quiet ? '.21' : '1';
  get('leads').replaceChildren();
  document.querySelectorAll('.meter').forEach((row,i) => {
    const gain = quiet ? null : test.gains[i];
    const y = 25 + 42*i;
    get('leads').append(svgElement('path', {
      d:'M360 '+y+'H'+(360+150*gain), stroke:'#ffc477', 'stroke-width':3, 'stroke-dasharray':'4 2'
    }));
    meter(row.children[1], gain);
    meter(row.children[2], test.sends[i]);
  });
  const title = document.createElement('strong');
  title.textContent = test.title;
  get('verdict').replaceChildren(title, ' ' + test.note);
}
drawNetwork();
bench('stereo');
choices('input', bench);
document.querySelector('.scope').hidden = false;
document.querySelector('#check .choose').hidden = false;

// The downloaded table is also the sole source for the interactive comparison.
async function comparison() {
  const response = await fetch('controls.csv');
  if (!response.ok) throw Error('Measurements unavailable');
  const data = {A:{earlier:[],repeat:[]}, B:{earlier:[],repeat:[]}};
  for (const line of (await response.text()).trim().split(/\r?\n/).slice(1)) {
    const [passage, play, ...fields] = line.split(',');
    const [time, gate, low, mid, high] = fields.map(Number);
    const target = data[passage][play];
    if (time !== (target.length+1)/5 || ![gate,low,mid,high].every(n => n>=0 && n<=1)) {
      throw Error('Invalid control readings');
    }
    target.push({time,gate,low,mid,high});
  }
  if (Object.values(data).some(pair => pair.earlier.length !== 99 || pair.repeat.length !== 99)) {
    throw Error('Incomplete comparison');
  }
  let key='A', band='mid', measured, estimated;
  const slider = get('position');
  const sum = numbers => numbers.reduce((a,b) => a+b, 0);
  const percent = n => (n*100).toFixed(1)+'%';
  const line = values => values.map((v,i) => (i?'L':'M')+(5*i)+' '+(180*(1-v)).toFixed(2)).join('');
  function inspect() {
    const index = Number(slider.value);
    get('cursor').setAttribute('d','M'+(5*index)+' 0V180');
    const values = [data[key].repeat[index].time.toFixed(1)+' s',
      'Adaptive '+percent(measured[index]), 'Fixed + gate '+percent(estimated[index])];
    slider.setAttribute('aria-valuetext',values.join(', '));
    get('point').replaceChildren(...values.map(value=>{
      const el = document.createElement('span');
      el.textContent = value;
      return el;
    }));
  }
  function render() {
    const {earlier,repeat} = data[key];
    const fixed = sum(earlier.map(row=>row[band])) / sum(earlier.map(row=>row.gate));
    measured = repeat.map(row=>row[band]);
    estimated = repeat.map(row=>fixed*row.gate);
    const gap = 100*sum(measured.map((v,i)=>Math.abs(v-estimated[i])))/repeat.length;
    get('learned').setAttribute('d',line(measured));
    get('fixed').setAttribute('d',line(estimated));
    get('result').textContent = 'Passage '+key+' · '+band+' band · Average gap of '+gap.toFixed(2)+' percentage points.';
    inspect();
  }
  choices('band', value=>{band=value;render()});
  choices('passage', value=>{key=value;render()});
  slider.addEventListener('input',inspect);
  get('learned').ownerSVGElement.addEventListener('click',event=>{
    const rect=event.currentTarget.getBoundingClientRect();
    slider.value=Math.round((event.clientX-rect.left)/rect.width*98);
    inspect();
  });
  render();
  get('fallback').hidden = true;
  get('explore').hidden = false;
}
comparison().catch(()=>{get('fallback').hidden=false});

function revealMethod() {
  const panel = get(location.hash.slice(1));
  if (panel?.tagName === 'DETAILS') {
    panel.open = true;
    panel.scrollIntoView({block:'start',behavior:'instant'});
  }
}
window.addEventListener('hashchange',revealMethod);
revealMethod();
