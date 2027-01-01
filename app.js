{
const $=i=>document.getElementById(i),{SETS,PARTS,FLOORS,SK,FK,DN,mod}=Core,NAME=Object.fromEntries(PARTS),PR='3D printed';
const isP=SETS.map(s=>s[0]===PR),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const LANE=['#d3261f','#1f63d6','#0f8f86'],U=5/60;
const base=()=>({sets:SETS.map((s,i)=>i?0:1),delta:{},printed:false,o:{seed:1234567,len:6,high:6,speed:4,twist:5,rail:5,stunt:7,lanes:2,floor:4,f:{level:true,vortex:true,free:true,cannon:true,split:true,merge:true,tunnel:true,zip:true,pairs:true,gentle:false}}});
let st=base(),foreign=null,T=null,step=0,steps=[],hist=[],layer='base',seen={};
const mySets=()=>st.sets.map((n,i)=>isP[i]&&!st.printed?0:n),myInv=()=>Core.inventory(mySets(),st.delta);
const cur=()=>foreign||{o:st.o,sets:mySets(),delta:st.delta},curCode=()=>{const c=cur();return Core.encode(c.o,c.sets,c.delta)};
const save=()=>{try{localStorage.setItem('marble-run-1',JSON.stringify(st))}catch(e){}};
const adopt=d=>{if(!d||!Array.isArray(d.sets))return;const b=base();st={...b,...d,sets:SETS.map((_,i)=>d.sets[i]|0),o:{...b.o,...d.o,f:{...b.o.f,...(d.o||{}).f}}}};

// ---------- controls
const SL=[['len','Length','Short','Uses most of the kit'],['high','Height','Low','Tall'],['speed','Slope','Gentle and steady','Steep drops'],['twist','Bends','Sweeping','Tight and twisty'],['rail','Rails','Short hops','Long spans'],['stunt','Stunts','Plain run','Packed']];
$('sliders').innerHTML=SL.map(([k,n,a,b])=>`<div class="sl"><label for="s-${k}">${n}</label><input type="range" id="s-${k}" min="1" max="10"><span>${a}</span><span>${b}</span></div>`).join('');
const TG=[['level','Clear raised levels','deck'],['vortex','Vortex drops','vortex'],['free','Freefall drops','free'],['cannon','Magnetic cannon','cannon'],['zip','Zipline','zip'],['split','Switches that split the track','sw'],['pairs','Skip switches only one marble reaches','sw'],['merge','Tracks that merge','sw'],['tunnel','Tunnels','tc'],['gentle','Wide bends only','']];
$('togs').innerHTML=TG.map(([k,n])=>`<label class="tog"><span>${n}</span><input type="checkbox" id="t-${k}"></label>`).join('');
const PS=[['Easy first build',{len:3,high:3,speed:4,twist:3,rail:4,stunt:2,lanes:1}],['Stunt show',{len:6,high:8,speed:5,twist:5,rail:5,stunt:10,lanes:1}],['Big race',{len:7,high:7,speed:5,twist:5,rail:6,stunt:4,lanes:3}],['Everything',{len:10,high:10,speed:3,twist:6,rail:5,stunt:9,lanes:2}]];
$('presets').innerHTML=PS.map(([n],i)=>`<button class="chip" data-p="${i}">${n}</button>`).join('');
const own=()=>{if(foreign){st.o={...foreign.o,f:{...foreign.o.f}};foreign=null}};
const push=()=>{hist.push(JSON.stringify({st,foreign}));if(hist.length>60)hist.shift()};
let timer=0;const change=fn=>{push();own();fn();save();sync();clearTimeout(timer);timer=setTimeout(make,140)};
for(const[k]of SL)$('s-'+k).addEventListener('input',e=>change(()=>st.o[k]=+e.target.value));
for(const[k]of TG)$('t-'+k).addEventListener('change',e=>change(()=>st.o.f[k]=e.target.checked));
$('presets').onclick=e=>{const b=e.target.closest('button');if(b)change(()=>Object.assign(st.o,PS[b.dataset.p][1]))};
$('lanes').onclick=e=>{const b=e.target.closest('button');if(b)change(()=>st.o.lanes=+b.dataset.n)};
$('floor').onchange=e=>change(()=>st.o.floor=+e.target.value);
$('new').onclick=()=>change(()=>st.o.seed=Math.floor(Math.random()*33554432));
$('undo').onclick=()=>{const h=hist.pop();if(!h)return;const d=JSON.parse(h);st=d.st;foreign=d.foreign;save();drawSets();sync();make()};

const stepper=(id,n,name)=>`<div class="step"><button data-k="${id}" data-d="-1" aria-label="One fewer ${esc(name)}">−</button><output>${n}</output><button data-k="${id}" data-d="1" aria-label="One more ${esc(name)}">+</button></div>`;
const setRow=(s,i)=>`<div class="set ${st.sets[i]?'on':''}"><div>${esc(s[1])}<p>${s[4]?`<a href="${s[4]}" target="_blank" rel="noopener">Model on ${esc(s[2])}</a>`:esc(s[2])}</p></div>${stepper(i,st.sets[i],s[1])}</div>`;
function drawSets(){const q=$('find').value.trim().toLowerCase(),open=new Set([...document.querySelectorAll('#sets details[open]')].map(d=>d.dataset.c));
  const have=SETS.map((s,i)=>[s,i]).filter(([s,i])=>st.sets[i]&&!isP[i]);let h=have.map(x=>setRow(...x)).join('');
  for(const c of[...new Set(SETS.map(s=>s[0]))].filter(c=>c!==PR)){const r=SETS.map((s,i)=>[s,i]).filter(([s,i])=>s[0]===c&&!st.sets[i]&&(!q||s[1].toLowerCase().includes(q))).sort((a,b)=>(a[1]&&1)-(b[1]&&1)||a[0][1].localeCompare(b[0][1]));if(r.length)h+=`<details data-c="${c}" ${q||open.has(c)?'open':''}><summary>${c}</summary>${r.map(x=>setRow(...x)).join('')}</details>`}
  $('sets').innerHTML=h||'';if(q&&!SETS.some((s,i)=>!isP[i]&&s[1].toLowerCase().includes(q)))$('sets').insertAdjacentHTML('beforeend','<p class="soft">No set by that name. You can add its pieces under Spare or missing pieces.</p>');
  $('printed').checked=st.printed;$('plist').hidden=!st.printed;
  $('plist').innerHTML=`<p class="small soft" style="margin:4px 0 10px">Set how many of each you have, or are happy to print. Look for more on <a href="https://www.printables.com/search/models?q=gravitrax" target="_blank" rel="noopener">Printables</a>, <a href="https://makerworld.com/en/search/models?keyword=gravitrax" target="_blank" rel="noopener">MakerWorld</a>, <a href="https://www.thingiverse.com/search?q=gravitrax" target="_blank" rel="noopener">Thingiverse</a> and <a href="https://cults3d.com/en/tags/gravitrax" target="_blank" rel="noopener">Cults</a>.</p>`+SETS.map((s,i)=>isP[i]?setRow(s,i):'').join('');
  const inv=myInv();$('parts0').innerHTML=PARTS.filter(([k])=>inv[k]||st.delta[k]||!/^(p[345]|st|rc)$/.test(k)).map(([k,n])=>`<div class="set"><div>${n}</div>${stepper(k,inv[k],n)}</div>`).join('')}
$('find').oninput=drawSets;
$('right').addEventListener('click',e=>{const b=e.target.closest('.step button');if(!b)return;const k=b.dataset.k,d=+b.dataset.d;
  change(()=>{if(/^\d+$/.test(k))st.sets[k]=Math.max(0,Math.min(99,st.sets[k]+d));else{const n=myInv()[k]+d;if(n>=0&&Math.abs((st.delta[k]||0)+d)<=99)st.delta[k]=(st.delta[k]||0)+d;if(!st.delta[k])delete st.delta[k]}drawSets()});
  const nb=document.querySelector(`.step button[data-k="${k}"][data-d="${d}"]`);if(nb)nb.focus({preventScroll:true})});
$('printed').onchange=e=>change(()=>{st.printed=e.target.checked;
  if(st.printed&&!SETS.some((s,i)=>isP[i]&&st.sets[i])){const q={'Tall block, 50 mm':4,'Straight tile':4,'Curved short rail':4,'Extra-long rail, 252 mm':2};SETS.forEach((s,i)=>{if(isP[i]&&q[s[1]])st.sets[i]=q[s[1]]})}drawSets()});

function sync(){const c=cur(),o=c.o,inv=Core.inventory(c.sets,c.delta);for(const[k]of SL)$('s-'+k).value=o[k];
  for(const[k,,p]of TG){$('t-'+k).checked=o.f[k];$('t-'+k).closest('label').classList.toggle('off',!!p&&!inv[p]&&!(k==='level'&&inv.deckS)&&!(k==='merge'&&inv.m3)||k==='pairs'&&!o.f.split)}
  for(const b of $('lanes').children)b.setAttribute('aria-pressed',+b.dataset.n===o.lanes);
  const ok=FLOORS.map((f,i)=>i).filter(i=>{const[w,h]=FLOORS[i];return w?w*h<=inv.plate:h<=inv.hex});
  if(ok.length&&!ok.includes(o.floor)){const size=i=>{const[w,h]=FLOORS[i];return w?w*h*27:h*7};o.floor=ok.reduce((a,b)=>size(b)>size(a)&&size(b)<=120||size(a)>120?b:a)}
  $('floor').innerHTML=ok.map(i=>{const[w,h]=FLOORS[i];return`<option value="${i}">${w?(w*h===1?'1 square plate':`${w} × ${h} square plates, ${w*31} × ${h*30} cm`):h+' hexagonal plates'}</option>`}).join('')||'<option>No base plates yet</option>';$('floor').value=o.floor;
  const m=myInv(),n=Object.entries(m).reduce((a,[,v])=>a+v,0);$('kit').textContent=n?`${n} usable pieces, with ${m.curve} curves, ${m.L} large height tiles and ${m.rs+m.rm+m.rl+m.rx+m.rc+m.bs+m.bl+m.br+m.bb} rails.`:'Add a set to start.';
  $('undo').disabled=!hist.length}

// ---------- codes
$('copy').onclick=async()=>{const t=curCode();try{await navigator.clipboard.writeText(t);$('codemsg').textContent='Code copied.'}catch(e){const r=document.createRange();r.selectNodeContents($('code'));getSelection().removeAllRanges();getSelection().addRange(r);$('codemsg').textContent='The code is selected. Copy it from here.'}};
$('copylink').onclick=async()=>{const t=location.href.split('#')[0]+'#'+curCode();try{await navigator.clipboard.writeText(t);$('codemsg').textContent='Link copied.'}catch(e){$('codemsg').textContent=t}};
function openCode(t,quiet){const d=Core.decode(t);if(!d){if(!quiet)$('codemsg').textContent="That code doesn't look right. Check every letter was copied.";return false}
  const mine=Core.encode(d.o,mySets(),st.delta)===Core.encode(d.o,d.sets,d.delta);if(!quiet)push();
  if(mine){st.o=d.o;foreign=null}else foreign=d;sync();make();if(!quiet){$('codemsg').textContent='Track opened.';$('open').value='';$('stage').scrollIntoView({block:'start'})}return true}
$('load').onclick=()=>openCode($('open').value);$('open').onkeydown=e=>{if(e.key==='Enter')openCode(e.target.value)};
addEventListener('hashchange',()=>{if(location.hash.slice(1)!==curCode())openCode(location.hash,true)});

// ---------- making
let worker=null,job=0;try{worker=new Worker('worker.js');
  worker.onmessage=e=>{if(e.data.id===job)show(e.data.T)};worker.onerror=()=>{worker=null;make()}}catch(e){worker=null}
function make(){const c=cur(),inv=Core.inventory(c.sets,c.delta),id=++job;$('msg').hidden=!!T;$('msg').textContent='Making a track…';
  if(worker)worker.postMessage({id,o:c.o,inv});else setTimeout(()=>{if(id===job)show(Core.generate(c.o,inv))},10)}
const cell=c=>String.fromCharCode(65+c.c)+(c.r+1),cm=h=>(h/2)+' cm';
function pile(s){const n={};s.b.forEach(k=>n[k]=(n[k]||0)+1);const a=[...Object.entries(n).map(([k,v])=>v+' × '+NAME[k].toLowerCase())];if(s.l)a.push(s.l+' large');if(s.s)a.push(s.s+' small');return a.length?a.join(' + ')+(s.l||s.s?' height tile'+(s.l+s.s>1?'s':''):''):''}
const dir=i=>DN[i];
function tileText(t){const p=t.paths[0],e=t.paths;switch(t.type){
  case'wide':return`<b>Curve tile</b>, wide bend joining ${dir(p.i)} and ${dir(p.o)}`;case'tight':return`<b>Curve tile</b>, tight bend joining ${dir(p.i)} and ${dir(p.o)}`;
  case'tc':return`<b>Curved tunnel</b> joining ${dir(p.i)} and ${dir(p.o)}`;case'ts':return`<b>Straight tunnel</b> from ${dir(p.i)} to ${dir(p.o)}`;
  case'junc':case'star':case'st':return`<b>${NAME[t.type]}</b>, straight from ${dir(p.i)} to ${dir(p.o)}`+(e[1]?` and from ${dir(e[1].i)} to ${dir(e[1].o)}`:'');
  case'merge':return`<b>2-in-1 tile</b> with the switch lever taken off. In from ${e.map(x=>dir(x.i)).join(' and ')}, out ${dir(p.o)}`;
  case'split':return`<b>Switch</b> with its lever on. In from ${dir(p.i)}, out ${e.map(x=>dir(x.o)).join(' or ')}`;
  case'm3':return`<b>3-in-1 tile</b> with its exit facing ${dir(p.o)}`;case'vortex':return`<b>Vortex</b> with an entrance facing ${dir(p.i)}`;
  case'free':return`<b>Freefall</b> in a hollow basic tile, entrance facing ${dir(p.i)}`;case'catch':return`<b>Catcher</b> in a basic tile, exit facing ${dir(p.o)}. Marbles drop onto it from above`;
  case'cannon':return`<b>Magnetic cannon</b>, shooting ${dir(p.o)}`;case'zip':return`<b>Zipline end tile</b> (upper), marble holder facing ${dir(p.o)}`;case'zipend':return`<b>Zipline end tile</b> (lower), marble holder facing ${dir(p.i)}`;
  case'launch':return`<b>Start tile</b> with exits facing ${e.map(x=>dir(x.o)).join(', ')}`;
  default:return`<b>Landing</b> in the solid basic tile, open to ${e.map(x=>dir(x.i)).join(', ')}`}}
function plan(){steps=[{t:T.fw?`Join ${T.fw*T.fh===1?'1 square plate':T.fw*T.fh+' square plates, '+T.fw+' across and '+T.fh+' deep'}.`:`Join ${T.fh} hexagonal plates as shown.`,n:'Columns are letters from the left. Rows are numbers from the top.',tiles:[],links:[],decks:[]}];
  const done=new Set(),ld=new Set(),deckOf=c=>T.decks.find(d=>d.foot.includes(c));
  const put=t=>{done.add(t);const L=T.links.filter(l=>!ld.has(l)&&done.has(l.a)&&done.has(l.b));L.forEach(l=>ld.add(l));const p=pile(t.stack),on=t.base?' on the clear level':'';
    const rails=L.filter(l=>l.type).map(l=>`${NAME[l.type].toLowerCase()} to ${cell((l.a===t?l.b:l.a).c)}`);
    steps.push({t:`At <b>${cell(t.c)}</b>${on}: ${p?p+', then the ':'the '}${tileText(t)}.`.replace('the <b>','<b>'),n:rails.length?'Hook on a '+rails.join(', and a ')+'.':'',tiles:[t],links:L,decks:[],layer:t.zone})};
  const ord=T.tiles.slice().sort((a,b)=>a.lane-b.lane||b.id-a.id);
  for(const d of T.decks){ord.filter(t=>t.zone==='base'&&deckOf(t.c)===d).forEach(put);
    const same=d.stacks.every(s=>JSON.stringify(s)===JSON.stringify(d.stacks[0]));
    steps.push({t:`Build three towers, each ${cm(d.P)} tall, at <b>${d.pillars.map(cell).join('</b>, <b>')}</b>. Rest the <b>${d.big?'large':'small'} clear level</b> on top, centred over ${cell(d.mid)}.`,n:same?'Each tower is '+pile(d.stacks[0])+'.':d.stacks.map((s,i)=>cell(d.pillars[i])+': '+pile(s)).join('. ')+'.',tiles:[],links:[],decks:[d],layer:'base'})}
  ord.filter(t=>!done.has(t)).forEach(put);
  const g=T.tiles.filter(t=>t.type==='cannon'),zs=T.tiles.filter(t=>t.type==='zip'),pre=[];
  if(g.length)pre.push('Load 2 marbles on the exit side of the cannon at '+g.map(t=>`${cell(t.c)} (${dir(t.paths[0].o)} side)`).join(' and ')+'.');
  zs.forEach(t=>pre.push(`Set the zipline's cable car at ${cell(t.c)} and rest a marble on its lower tile at ${cell(t.out[t.paths[0].o].b.c)}.`));
  steps.push({t:`Put ${T.lanes===1?'a marble':T.lanes+' marbles'} in the start tile at <b>${cell(T.start.c)}</b> and press.`,n:pre.length?'First: '+pre.join(' '):'',tiles:[],links:[],decks:[],all:true})}

function show(t){$('code').textContent=curCode();$('codemsg').textContent=$('codemsg').textContent==='Track opened.'?'Track opened.':'';
  if(t.error){T=null;group.clear();draw();$('msg').hidden=false;$('msg').textContent=t.error;$('stats').innerHTML='';$('roll').disabled=true;$('build').hidden=true;$('used').innerHTML='';$('prints').hidden=true;drawForeign();return}
  T=t;$('msg').hidden=true;$('roll').disabled=false;$('build').hidden=false;stop();plan();step=steps.length-1;
  $('layer').hidden=!T.decks.length;layer=T.decks.length&&T.start.zone==='top'?'top':'base';
  try{history.replaceState(null,'','#'+curCode())}catch(e){}
  const len=T.links.reduce((a,l)=>a+l.n*6,0),n=Object.values(T.used).reduce((a,b)=>a+b,0);
  const facts=[[(len/100).toFixed(1)+' m','of track'],[cm(T.start.h+2),'high'],[n,'pieces'],[T.lanes,T.lanes>1?'lanes':'lane']];if(T.splits)facts.push([T.splits,T.splits>1?'splits':'split']);
  const wantL=cur().o.lanes;if(T.lanes<wantL)facts[3]=[T.lanes,`of ${wantL} lanes fitted`];
  $('stats').innerHTML=facts.map(([a,b])=>`<span><b>${a}</b> ${b}</span>`).join('');
  const inv=foreign?myInv():Core.inventory(cur().sets,cur().delta),pm=SETS.filter((s,i)=>isP[i]);
  $('used').innerHTML=PARTS.filter(([k])=>T.used[k]).map(([k,nm])=>{const u=T.used[k],h=inv[k],bad=u>h;return`<div class="part ${bad?'bad':''}"><span>${nm}</span><b>${u} of ${h}</b><i style="--w:${Math.min(100,h?u/h*100:100)}%"></i></div>`}).join('');
  const c=cur(),off=Core.inventory(c.sets.map((v,i)=>isP[i]?0:v),c.delta),rest={};for(const[k]of PARTS)rest[k]=Math.max(0,T.used[k]-off[k]);
  const pu=[];SETS.forEach((s,i)=>{if(!isP[i]||!c.sets[i])return;const ks=Object.keys(s[3]),k=ks[0],q=Math.min(c.sets[i],rest[k]||0);if(q>0){ks.forEach(x=>rest[x]-=q);pu.push([s,q])}});
  $('prints').hidden=!pu.length;$('printuse').innerHTML=pu.map(([s,q])=>`<div class="part"><span><a href="${s[4]}" target="_blank" rel="noopener">${esc(s[1])}</a><br><span class="small soft">${esc(s[2])}</span></span><b>${q}</b></div>`).join('');
  drawForeign();stage(true);setStep(step)}
function drawForeign(){const b=$('foreign');b.hidden=!foreign;if(!foreign)return;const m=myInv(),short=T?PARTS.filter(([k])=>T.used[k]>m[k]).map(([k,n])=>`${T.used[k]-m[k]} × ${n.toLowerCase()}`):[];
  b.innerHTML=`<p><b>${short.length?'You are short of some pieces.':'You have every piece for this track.'}</b> ${esc(short.join(', '))}</p><div class="row"><button class="btn go" id="remake">Remake with my sets</button><button class="btn" id="takesets">Save these sets as mine</button></div>`;
  $('remake').onclick=()=>change(()=>{});$('takesets').onclick=()=>{push();st={sets:foreign.sets.slice(),delta:{...foreign.delta},printed:foreign.sets.some((n,i)=>n&&isP[i]),o:foreign.o};foreign=null;save();drawSets();sync();make()}}

function setStep(n){step=Math.max(0,Math.min(steps.length-1,n));const s=steps[step];$('srange').max=steps.length-1;$('srange').value=step;
  $('steptext').innerHTML=`<p class="small soft">Step ${step+1} of ${steps.length}</p><p>${s.t}</p>${s.n?`<p>${s.n}</p>`:''}`;$('prev').disabled=!step;$('next').textContent=step===steps.length-1?'Start from step 1':'Next step';
  if(s.layer&&T.decks.length)layer=s.layer;drawPlan();stage(false)}
$('next').onclick=()=>{stop();setStep(step===steps.length-1?0:step+1)};$('prev').onclick=()=>{stop();setStep(step-1)};$('srange').oninput=e=>{stop();setStep(+e.target.value)};
$('layer').onclick=e=>{const b=e.target.closest('button');if(b){layer=b.dataset.l;drawPlan()}};

// ---------- plan from above
const X=c=>c.c*.8660254,Z=c=>c.r+(c.c&1)*.5,VX=[0,.866,.866,0,-.866,-.866],VZ=[-1,-.5,.5,1,.5,-.5];
function visible(){const v={tiles:new Set(),links:new Set(),decks:new Set()};steps.slice(0,step+1).forEach(s=>{s.tiles.forEach(t=>v.tiles.add(t));s.links.forEach(t=>v.links.add(t));s.decks.forEach(t=>v.decks.add(t))});return v}
function drawPlan(){for(const b of $('layer').children)b.setAttribute('aria-pressed',b.dataset.l===layer);
  const k=40,px=c=>X(c)*k+44,pz=c=>Z(c)*k+44,hex=(c,r)=>[0,1,2,3,4,5].map(i=>{const a=i*Math.PI/3;return(px(c)+Math.cos(a)*r).toFixed(1)+','+(pz(c)+Math.sin(a)*r).toFixed(1)}).join(' ');
  const W=(T.C-1)*.866*k+88,H=(T.R-.5)*k+78,v=visible(),s=steps[step];let h='';
  for(let c=0;c<T.C;c++)h+=`<text x="${c*.866*k+44}" y="14" text-anchor="middle" font-size="12" fill="var(--soft)">${String.fromCharCode(65+c)}</text>`;
  for(let r=0;r<T.R;r++)h+=`<text x="9" y="${r*k+48}" text-anchor="middle" font-size="12" fill="var(--soft)">${r+1}</text>`;
  const deck=new Set(T.decks.flatMap(d=>d.foot.map(c=>c.i))),pil=new Map(T.decks.flatMap(d=>d.pillars.map(c=>[c.i,d])));
  for(const c of T.cells)if(layer==='base'?c.hole:deck.has(c.i))h+=`<polygon points="${hex(c,20)}" fill="${layer==='base'&&deck.has(c.i)?'light-dark(#dfe9f7,#26303f)':'var(--bg)'}" stroke="var(--line)"/>`;
  if(layer==='base')pil.forEach((d,i)=>{const c=T.cells[i];h+=`<polygon points="${hex(c,15)}" fill="${v.decks.has(d)?'light-dark(#9db4d4,#54709b)':'none'}" stroke="light-dark(#6d8ab3,#6d8ab3)"/>`});
  const on=t=>t.zone===layer,ghost=o=>o?1:.16;
  for(const l of T.links)if(on(l.a)||on(l.b)){const a=l.a.c,b=l.b.c,x1=px(a)+VX[l.ao]*k/2,z1=pz(a)+VZ[l.ao]*k/2,x2=px(b)+VX[l.bi]*k/2,z2=pz(b)+VZ[l.bi]*k/2,mx=px(a)+VX[l.ao]*k,mz=pz(a)+VZ[l.ao]*k;if(l.n>1)h+=`<path d="M${x1} ${z1}${l.bend?`Q${mx} ${mz} `:'L'}${x2} ${z2}" fill="none" stroke="${LANE[l.a.lane]}" ${l.type==='zip'?'stroke-dasharray="3 7" stroke-linecap="round"':''} stroke-width="${s.links.includes(l)?7:4}" opacity="${ghost(v.links.has(l))}"/>`}
  for(const t of T.tiles)if(on(t)){const now=s.tiles.includes(t),c=LANE[t.lane];h+=`<g opacity="${ghost(v.tiles.has(t))}"><polygon points="${hex(t.c,20)}" fill="${now?'var(--stage)':'light-dark(#fff,#37332a)'}" stroke="${now?'var(--ink)':c}" stroke-width="2"/>`;
    for(const p of t.paths)for(const[a,b]of p.i>=0&&p.o>=0?[[p.i,p.o]]:[[p.i>=0?p.i:p.o,-1]])h+=`<path d="M${px(t.c)+VX[a]*k/2} ${pz(t.c)+VZ[a]*k/2}Q${px(t.c)} ${pz(t.c)} ${b<0?px(t.c)+' '+pz(t.c):(px(t.c)+VX[b]*k/2)+' '+(pz(t.c)+VZ[b]*k/2)}" fill="none" stroke="${c}" stroke-width="5" opacity=".45"/>`;
    const tag={launch:'GO',landing:'END'}[t.type];h+=`<text x="${px(t.c)}" y="${pz(t.c)+(tag?0:5)}" text-anchor="middle" font-size="13" fill="${now?'#17161a':'var(--ink)'}">${(t.h-t.base)/2}</text>${tag?`<text x="${px(t.c)}" y="${pz(t.c)+12}" text-anchor="middle" font-size="10" fill="${now?'#17161a':'var(--ink)'}">${tag}</text>`:''}</g>`}
  $('plan').setAttribute('viewBox',`0 0 ${W.toFixed(0)} ${H.toFixed(0)}`);$('plan').innerHTML=h}

// ---------- 3D
const cv=$('view');let R=null,scene,cam,group,tgt,az=.5,el=.85,dist=12,mine=null,raf=0;
if(window.THREE){try{R=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true})}catch(e){}}
if(R){R.setPixelRatio(Math.min(2,devicePixelRatio||1));R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;scene=new THREE.Scene;cam=new THREE.PerspectiveCamera(36,1,.1,100);tgt=new THREE.Vector3;
  scene.add(new THREE.HemisphereLight(0xffffff,0xb99a55,1.9));const s=new THREE.DirectionalLight(0xffffff,2.4);s.position.set(-7,13,4);s.castShadow=true;s.shadow.mapSize.set(2048,2048);Object.assign(s.shadow.camera,{left:-11,right:11,top:11,bottom:-11,near:1,far:40});s.shadow.bias=-.0006;s.shadow.normalBias=.02;scene.add(s);scene.sun=s;group=new THREE.Group;scene.add(group)}
else group={clear(){}};
const M={};const mat=(c,o={})=>M[c+JSON.stringify(o)]||(M[c+JSON.stringify(o)]=new THREE.MeshStandardMaterial({color:c,roughness:.55,...o}));
const G={};if(R){const hx=(r,h)=>{const g=new THREE.CylinderGeometry(r,r,h,6);g.rotateY(Math.PI/6);return g};G.tile=hx(.555,1);G.pile=hx(.47,1);G.hole=hx(.43,1);G.full=hx(.576,1);G.ball=new THREE.SphereGeometry(.106,20,14)}
function inst(geo,m,list,o={}){if(!list.length)return;const I=new THREE.InstancedMesh(geo,m,list.length),q=new THREE.Matrix4;list.forEach(([x,y,z,h],i)=>{q.makeScale(1,h,1);q.setPosition(x,y+h/2,z);I.setMatrixAt(i,q)});I.castShadow=o.cast!==false;I.receiveShadow=true;group.add(I);return I}
const TH=2*U*.92,edge=(t,d)=>new THREE.Vector3(X(t.c)+VX[d]*.5,t.h*U+TH,Z(t.c)+VZ[d]*.5),mid=t=>new THREE.Vector3(X(t.c),t.h*U+TH,Z(t.c));
const curve=(a,m,b)=>new THREE.QuadraticBezierCurve3(a,m,b);
function ribbon(c,w,m,lift=.006,n=12){const P=c.getPoints(n),v=[],ix=[];P.forEach((p,i)=>{const t=c.getTangent(i/n),L=Math.hypot(t.x,t.z)||1,x=-t.z/L*w/2,z=t.x/L*w/2;v.push(p.x+x,p.y+lift,p.z+z,p.x-x,p.y+lift,p.z-z);if(i)ix.push(i*2-2,i*2,i*2-1,i*2-1,i*2,i*2+1)});
  const g=new THREE.BufferGeometry;g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();const x=new THREE.Mesh(g,m);x.receiveShadow=true;group.add(x);return x}
function tube(c,r,m,off,n=10){const pts=c.getPoints(n).map((p,i)=>{const t=c.getTangent(i/n),L=Math.hypot(t.x,t.z)||1;return new THREE.Vector3(p.x-t.z/L*off,p.y+.02,p.z+t.x/L*off)});const x=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),n,r,6),m);x.castShadow=true;group.add(x)}
function add(geo,m,x,y,z){const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;group.add(o);return o}
const linkCurve=l=>{const a=edge(l.a,l.ao),b=edge(l.b,l.bi);if(!l.bend)return new THREE.LineCurve3(a,b);const m=new THREE.Vector3(X(l.a.c)+VX[l.ao],(a.y+b.y)/2,Z(l.a.c)+VZ[l.ao]);return curve(a,m,b)};
function stage(fit){if(!R||!T)return;for(const c of group.children)if(!Object.values(G).includes(c.geometry))c.geometry.dispose();group.clear();const v=visible(),s=steps[step],ins=step<steps.length-1;
  const pl=[[],[]],ho=[];for(const c of T.cells){if(!c.hole&&!T.fw)continue;const i=T.fw?(Math.floor(c.c/6)+Math.floor(c.r/5))%2:(T.mids.findIndex(([q,r])=>{const a=r-(q-(q&1))/2,x=q-c.q,y=a-c.a;return Math.abs(x)+Math.abs(y)+Math.abs(x+y)<=2})%2);pl[i<0?0:i].push([X(c),-.1,Z(c),.07]);if(c.hole)ho.push([X(c),-.05,Z(c),.03])}
  inst(G.full,mat('#2c2b30'),pl[0],{cast:false});inst(G.full,mat('#3a393f'),pl[1],{cast:false});inst(G.hole,mat('#1a191c'),ho,{cast:false});
  const P={l:[],s:[],pillar:[],printed:[],now:[]},tl=[],now=[];
  const pile3=(c,y,st,hot)=>{let h=y*U;const put=(k,u)=>{(hot?P.now:P[k]).push([X(c),h,Z(c),u*U*.93]);h+=u*U};st.b.forEach(k=>{const u=Core.BLOCKS.find(b=>b[0]===k)[1];put(k==='pillar'?'pillar':'printed',u)});for(let i=0;i<st.l;i++)put('l',2);for(let i=0;i<st.s;i++)put('s',1)};
  for(const d of v.decks){const hot=ins&&s.decks.includes(d);d.pillars.forEach((c,i)=>pile3(c,0,d.stacks[i],hot));
    const I=inst(G.full,mat(hot?'#ffffff':'#dff0ff',{transparent:true,opacity:hot?.6:.34,depthWrite:false}),d.foot.map(c=>[X(c),d.P*U,Z(c),U*.8]),{cast:false});I.renderOrder=3}
  const grey=mat('#8d8f96'),red=mat('#d3261f'),green=mat('#35b24a'),dark=mat('#17161a');
  for(const t of v.tiles){const hot=ins&&s.tiles.includes(t),x=X(t.c),z=Z(t.c),y=t.h*U,top=y+TH,lm=mat(LANE[t.lane],{side:THREE.DoubleSide});pile3(t.c,t.base,t.stack,hot);(hot?now:tl).push([x,y,z,TH]);
    for(const p of t.paths){if(p.i>=0&&p.o>=0){const c=curve(edge(t,p.i),mid(t),edge(t,p.o));ribbon(c,.24,lm);if(t.type==='tc'||t.type==='ts')for(let i=0;i<7;i++){const q=c.getPoint((i+.5)/7),a=c.getTangent((i+.5)/7),r=new THREE.Mesh(new THREE.TorusGeometry(.17,.03,6,12,Math.PI),mat('#e8e8ea'));r.position.copy(q);r.rotation.y=Math.atan2(a.x,a.z);r.castShadow=true;group.add(r)}}
      else{const e=p.i>=0?p.i:p.o;ribbon(new THREE.LineCurve3(edge(t,e),mid(t)),.24,lm)}}
    if(t.type==='launch'){add(new THREE.CylinderGeometry(.3,.34,.1,24),green,x,top+.2,z);add(new THREE.CylinderGeometry(.09,.09,.24,12),green,x,top+.1,z)}
    if(t.type==='landing'){add(new THREE.CylinderGeometry(.33,.33,.03,24),green,x,top+.015,z);add(new THREE.CylinderGeometry(.015,.015,.7,6),dark,x+.3,top+.35,z-.2);add(new THREE.BoxGeometry(.3,.19,.015),red,x+.46,top+.6,z-.2)}
    if(t.type==='vortex'){[[.4,green],[.3,mat('#2b9440')],[.2,mat('#1f7331')],[.1,dark]].forEach(([r,m],i)=>add(new THREE.CylinderGeometry(r,r,.02,28),m,x,top+.01+i*.006,z))}
    if(t.type==='free')add(new THREE.CylinderGeometry(.17,.17,.02,20),dark,x,top+.012,z);
    if(t.type==='catch'){const a=mod(t.paths[0].o+3);const w=new THREE.Mesh(new THREE.TorusGeometry(.22,.05,8,18,Math.PI),green);w.rotation.x=Math.PI/2;const q=new THREE.Group;q.add(w);q.position.set(x,top+.06,z);q.rotation.y=Math.atan2(VX[a],VZ[a]);w.castShadow=true;q.geometry={dispose(){}};group.add(q)}
    if(t.type==='cannon'){const b=add(new THREE.BoxGeometry(.5,.3,.2),red,x,top+.16,z);b.rotation.y=Math.atan2(VX[t.paths[0].o],VZ[t.paths[0].o]);for(let i=1;i<3;i++)add(G.ball,mat('#c9ccd3',{metalness:.7,roughness:.25}),x+VX[t.paths[0].o]*(.02+i*.2),top+.1,z+VZ[t.paths[0].o]*(.02+i*.2))}
    if(t.type==='zip'||t.type==='zipend'){const a=VX[t.paths[0].o],b=VZ[t.paths[0].o];for(const q of[-1,1])add(new THREE.BoxGeometry(.07,.26,.07),green,x-b*q*.2,top+.13,z+a*q*.2);add(G.ball,mat('#c9ccd3',{metalness:.7,roughness:.25}),x+a*.3,top+.1,z+b*.3)}
    if(t.type==='split'){const b=add(new THREE.BoxGeometry(.07,.12,.34),green,x,top+.09,z);b.rotation.y=Math.atan2(VX[t.paths[0].i],VZ[t.paths[0].i])+.35}}
  inst(G.tile,mat('#f7f6f2'),tl);inst(G.tile,mat('#ff6a5f',{emissive:'#7a1410',emissiveIntensity:.35}),now);inst(G.pile,mat('#b3b5bb'),P.l);inst(G.pile,dark,P.s);inst(G.pile,mat('#6fa37a'),P.pillar);inst(G.pile,mat('#f08a24'),P.printed);inst(G.pile,mat('#ff8a80'),P.now);
  for(const l of v.links)if(l.n>1){if(l.type==='zip'){tube(linkCurve(l),.03,ins&&s.links.includes(l)?red:green,0);continue}const c=linkCurve(l),m=ins&&s.links.includes(l)?red:grey;tube(c,.02,m,.085);tube(c,.02,m,-.085);ribbon(c,.17,m,.004,l.bend?10:1)}
  if(fit){const w=(T.C-1)*.866,h=T.R-.5;tgt.set(w/2,T.start.h*U*.2,h/2);scene.sun.position.set(w/2-6,13,h/2+4);scene.sun.target.position.copy(tgt);scene.sun.target.updateMatrixWorld();frame()}
  draw()}
let fitted=1;function frame(){if(!T)return;const r=Math.hypot((T.C-1)*.866+1,T.R+.5,T.start.h*U*1.3)/2,f=cam.fov*Math.PI/360,a=Math.min(1,cam.aspect);dist=fitted=r/Math.sin(Math.atan(Math.tan(f)*a))*(cam.aspect<1.2?1:.93)}
function size(){if(!R)return;const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();frame();draw()}
let queued=false;function draw(){if(!R||queued)return;queued=true;requestAnimationFrame(()=>{queued=false;paint()})}
function paint(){cam.position.set(tgt.x+dist*Math.sin(az)*Math.cos(el),tgt.y+dist*Math.sin(el),tgt.z+dist*Math.cos(az)*Math.cos(el));cam.lookAt(tgt);R.render(scene,cam)}
if(R){new ResizeObserver(size).observe(cv);const P=new Map;let gap=0;
  cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);P.set(e.pointerId,[e.clientX,e.clientY]);gap=0};
  cv.onpointermove=e=>{const p=P.get(e.pointerId);if(!p)return;const dx=e.clientX-p[0],dy=e.clientY-p[1];p[0]=e.clientX;p[1]=e.clientY;
    const pan=(x,y)=>{const k=dist/cv.clientHeight*.65,c=Math.cos(az),s=Math.sin(az);tgt.x-=(x*c+y*s)*k;tgt.z-=(-x*s+y*c)*k};
    if(P.size===2){const[a,b]=[...P.values()],g=Math.hypot(a[0]-b[0],a[1]-b[1]);if(gap)dist=Math.max(2.5,Math.min(40,dist*gap/g));gap=g;pan(dx/2,dy/2)}
    else if(e.shiftKey||e.buttons===2)pan(dx,dy);else{az-=dx*.008;el=Math.max(.12,Math.min(1.55,el+dy*.006))}draw()};
  cv.onpointerup=cv.onpointercancel=e=>{P.delete(e.pointerId);gap=0};cv.oncontextmenu=e=>e.preventDefault();
  cv.addEventListener('wheel',e=>{e.preventDefault();dist=Math.max(2.5,Math.min(40,dist*Math.exp(e.deltaY*.001)));draw()},{passive:false});
  $('c3').onclick=()=>{az=.5;el=.85;stage(true)};$('ctop').onclick=()=>{az=0;el=1.55;stage(true)}}
else{cv.hidden=true;$('cam').hidden=true;$('roll').hidden=true}

// ---------- rolling marbles
let run=null;const lever=new Map;
function stop(){cancelAnimationFrame(raf);if(run)run.balls.forEach(b=>scene.remove(b.m));run=null;$('roll').textContent='Roll marbles'}
function route(lane){const pts=[];let t=T.start,i=-1,time=0;const go=(p,v)=>{const q=pts[pts.length-1];if(q)time+=q.p.distanceTo(p)/v;pts.push({p,t:time})},sp=E=>1.35*Math.sqrt(Math.min(14,E)+.45);
  for(let g=0;g<200;g++){const c=mid(t);let p;if(t===T.start)p=t.paths[lane];else{const ps=t.paths.filter(p=>p.i===i);if(t.type==='split'){const n=lever.get(t.id)||0;lever.set(t.id,1-n);p=ps[n%ps.length]}else p=ps[0]}
    if(!p)break;const v=sp(t.E);
    if(t.type==='landing'){go(edge(t,i),v);go(c,v*.6);break}
    if(t.drop){go(edge(t,i),v);if(t.type==='vortex')for(let k=1;k<=30;k++){const a=k*.55,r=.36*(1-k/33);go(new THREE.Vector3(c.x+Math.cos(a)*r,c.y-.02,c.z+Math.sin(a)*r),1.7)}else go(c,v);const b=mid(t.drop);go(b,5);t=t.drop;i=-2;const o=t.paths[0].o;go(edge(t,o),.9);const l=t.out[o];linkCurve(l).getPoints(l.bend?8:3).forEach(q=>go(q,sp(l.b.E)*.6));t=l.b;i=l.bi;continue}
    if(p.i<0)go(c,1);else curve(edge(t,p.i),c,edge(t,p.o)).getPoints(8).forEach(q=>go(q,v));
    const l=t.out[p.o];if(!l)break;const v2=(v+sp(l.b.E))/2;go(edge(t,p.o),v);linkCurve(l).getPoints(l.bend?8:3).forEach(q=>go(q,v2));t=l.b;i=l.bi}
  return pts}
function roll(){if(run){stop();draw();return}setStep(steps.length-1);$('roll').textContent='Stop';lever.clear();let wave=()=>T.start.paths.map((_,k)=>{const m=new THREE.Mesh(G.ball,mat(['#e8352c','#2f78f0','#16b3a7'][k],{metalness:.55,roughness:.2}));m.castShadow=true;scene.add(m);return{m,r:route(k),i:0}});
  run={balls:wave(),t0:performance.now()};const tick=now=>{if(!run)return;const t=(now-run.t0)/1000;let end=true;
    for(const b of run.balls){const r=b.r;while(b.i<r.length-2&&r[b.i+1].t<t)b.i++;const a=r[b.i],c=r[b.i+1],f=Math.max(0,Math.min(1,(t-a.t)/((c.t-a.t)||1)));b.m.position.lerpVectors(a.p,c.p,f);b.m.position.y+=.11;if(t<r[r.length-1].t+1)end=false}
    if(end){run.balls.forEach(b=>scene.remove(b.m));run.balls=wave();run.t0=now}
    paint();raf=requestAnimationFrame(tick)};raf=requestAnimationFrame(tick)}
$('roll').onclick=()=>{if(T)roll()};

// ---------- start
const boot=d=>{try{adopt(JSON.parse(localStorage.getItem('marble-run-1')))}catch(e){}
  if(d&&d.st){adopt(d.st);foreign=d.foreign||null}drawSets();sync();size();// reloading your own track from before the two-marble rule: keep the new rule on
  const own0=Core.encode({...st.o,f:{...st.o.f,pairs:false}},mySets(),st.delta)===location.hash.slice(1);
  if(d&&d.st||own0||!(location.hash.length>20&&openCode(location.hash,true)))make()};
const hot=window.claude&&window.claude.hot;if(hot){try{hot.snapshot(()=>({st,foreign}))}catch(e){}}
if(hot&&hot.ready)hot.ready(boot);else boot((hot&&hot.data)||{});
window.__run={get T(){return T},get steps(){return steps}};
}
