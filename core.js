// Track generator. Heights are in half tiles (5 mm). Only + - * / is used on the
// random path so that a code makes the same track on every device.
const Core=(()=>{
const PARTS=[['L','Large height tile'],['S','Small height tile'],['p3','Printed 30 mm block'],['p4','Printed 40 mm block'],['p5','Printed 50 mm block'],['pillar','PRO pillar'],['deck','Large clear level'],['deckS','Small clear level'],
['curve','Curve tile'],['tc','Curved tunnel'],['junc','Junction tile'],['star','Star or I tile'],['st','Printed straight tile'],['ts','Straight tunnel'],['sw','Switch / 2-in-1 tile'],['m3','3-in-1 tile'],
['vortex','Vortex'],['free','Freefall insert'],['catch','Catcher insert'],['basic','Basic tile'],['cannon','Magnetic cannon'],['launch','Start tile'],['landing','Landing insert'],
['rs','Short rail'],['rm','Medium rail'],['rl','Long rail'],['rx','Extra-long rail'],['rc','Printed curved rail'],['bs','Short Bernoulli rail'],['bl','Left Bernoulli rail'],['br','Right Bernoulli rail'],['bb','Long Bernoulli rail'],
['plate','Square base plate'],['hex','Hexagonal base plate'],['marble','Marble'],['zip','Zipline']];
const SETS=[
['Starter and action sets','Starter Set','',{L:40,S:12,deck:2,curve:21,junc:3,cannon:1,plate:4,marble:6,sw:2,m3:1,vortex:1,free:1,catch:2,basic:4,launch:1,landing:1,rs:9,rm:6,rl:3},''],
['Starter and action sets','Starter Set XXL','',{L:80,S:24,deck:4,curve:42,junc:6,sw:4,m3:2,vortex:1,free:2,catch:4,basic:8,cannon:1,launch:2,landing:2,rs:18,rm:12,rl:6,plate:6,marble:10},''],
['Starter and action sets','Speed Starter Set','',{L:56,S:12,deck:2,deckS:2,curve:28,junc:4,tc:2,ts:1,cannon:2,rx:4,bb:2,bs:2,bl:3,br:3,plate:6,marble:7,sw:2,m3:1,vortex:1,free:1,catch:2,basic:4,launch:1,landing:1,rs:9,rm:6,rl:3},''],
['Starter and action sets','Race Starter Set','',{L:56,S:12,deck:1,deckS:1,curve:28,junc:4,tc:4,ts:2,cannon:1,rx:4,bb:2,plate:6,marble:9,sw:2,m3:1,vortex:1,free:1,catch:2,basic:4,launch:2,landing:1,rs:9,rm:6,rl:3},''],
['Starter and action sets','Obstacle Starter Set','',{L:56,S:12,deck:2,curve:21,junc:3,cannon:1,rx:2,plate:4,marble:6,sw:2,m3:1,vortex:1,free:1,catch:2,basic:4,launch:1,landing:1,rs:9,rm:6,rl:3,zip:1},''],
['Starter and action sets','Balance Starter Set','',{L:56,S:12,deck:1,deckS:1,curve:28,junc:4,rx:4,bs:2,bl:3,br:3,plate:6,marble:13,sw:2,m3:1,vortex:1,free:1,catch:2,basic:4,launch:1,landing:1,rs:9,rm:6,rl:3,zip:1},''],
['Starter and action sets','Lite Starter Set','Hexagonal base plates',{L:20,S:6,curve:14,junc:2,bs:2,bl:3,br:3,hex:6,marble:3,sw:2,m3:1,vortex:1,free:1,catch:2,basic:4,launch:1,landing:1,rs:9,rm:6,rl:3},''],
['Starter and action sets','Energy Action Set','Light tiles counted as height tiles',{L:52,S:18,deck:1,deckS:1,curve:21,junc:3,plate:4,marble:9,sw:2,m3:1,vortex:1,free:1,catch:2,basic:4,launch:1,landing:1,rs:9,rm:6,rl:3},''],
['Starter and action sets','Kinetic Blast','Light tiles counted as height tiles',{L:52,S:18,deck:1,deckS:1,curve:21,junc:3,plate:4,marble:9,sw:2,m3:1,vortex:1,free:1,catch:2,basic:4,launch:1,landing:1,rs:9,rm:6,rl:3},''],
['Starter and action sets','Twist Action Set (Bounce)','Hexagonal base plates',{L:20,S:12,curve:14,junc:2,hex:6,marble:3,sw:2,m3:1,vortex:1,free:1,catch:2,basic:4,launch:1,landing:1,rs:9,rm:6,rl:3},''],
['Starter and action sets','Flip n Dip Action Set','Hexagonal base plates',{L:28,S:10,deckS:1,curve:14,junc:2,bb:2,hex:6,marble:3,sw:2,m3:1,vortex:1,free:1,catch:2,basic:4,launch:1,landing:1,rs:9,rm:6,rl:3},''],
['Starter and action sets','Focus Action Set','Hexagonal base plates',{L:12,S:6,deckS:1,curve:7,junc:1,cannon:1,hex:3,marble:3,sw:2,m3:1,vortex:1,free:1,catch:2,basic:4,launch:1,landing:1,rs:6,rm:4,rl:2},''],
['Starter and action sets','PRO Vertical Starter Set','Walls and balconies not used',{L:20,S:9,pillar:12,deck:1,curve:28,junc:4,cannon:1,bs:2,bl:3,br:3,plate:4,marble:6,sw:2,m3:1,vortex:1,free:1,catch:2,basic:4,launch:1,landing:1,rs:9,rm:6,rl:3},''],
['Starter and action sets','PRO Extreme Starter Set','PRO action pieces not used',{L:56,S:12,deck:2,deckS:2,curve:35,junc:5,cannon:1,bs:2,bl:3,br:3,plate:6,marble:6,sw:2,m3:1,vortex:1,free:1,catch:2,basic:4,launch:1,landing:1,rs:15,rm:6,rl:3},''],
['Starter and action sets','PRO Giant Starter Set','Walls and balconies not used',{L:100,S:32,pillar:12,deck:2,deckS:2,curve:70,junc:10,sw:4,m3:2,tc:4,ts:2,vortex:2,free:2,catch:4,basic:8,cannon:2,launch:2,landing:2,rs:27,rm:18,rl:9,rx:4,bb:2,bs:2,bl:3,br:3,plate:8,marble:18},''],
['Starter and action sets','POWER Launch Starter Set','Dome starter as the start tile',{L:40,S:12,deck:1,curve:21,junc:3,plate:4,marble:7,sw:2,m3:1,vortex:1,free:1,catch:2,basic:4,launch:1,landing:1,rs:9,rm:6,rl:3},''],
['Starter and action sets','POWER Starter Set XXL','POWER pieces not used',{L:40,S:12,deck:1,curve:21,junc:3,plate:4,marble:7,sw:2,m3:1,vortex:1,free:1,catch:2,basic:4,launch:1,landing:1,rs:9,rm:6,rl:3},''],
['The Game puzzle sets','The Game: Course','Add curves from another set',{L:6,star:1,sw:1,m3:1,basic:1,launch:1,landing:1,rs:3,rm:2,rl:2,hex:4,marble:2},''],
['The Game puzzle sets','The Game: Impact','',{L:4,curve:7,junc:1,basic:1,launch:1,landing:1,rs:3,rm:2,rl:2,hex:3,marble:1},''],
['The Game puzzle sets','The Game: Flow','Its level is not counted',{L:11,S:1,curve:7,junc:1,vortex:1,catch:1,basic:2,launch:1,landing:1,rs:3,rm:2,rl:1,hex:2,marble:1},''],
['The Game puzzle sets','The Game: Multiform','Single-hole plates not counted',{L:10,S:2,curve:6,junc:1,basic:1,launch:1,landing:1,rs:4,rm:4,rl:2,marble:1},''],
['Extensions','Trax','',{L:16,S:8,curve:7,junc:1,rs:3,rm:2,rl:1,marble:6},''],
['Extensions','Building','',{L:8,S:4,deck:1,sw:2,m3:1,vortex:1,free:1,catch:2,basic:4,landing:1,plate:2},''],
['Extensions','Lift','The lift itself is not used',{L:8,S:4,deck:1,rs:3,rm:2,rl:1,marble:7},''],
['Extensions','Tunnels','Curved and straight tunnels',{tc:4,ts:2,bb:2,plate:2},''],
['Extensions','Bridges','The bridges are not used',{rs:3,rm:2,rl:1,rx:4,marble:6},''],
['Extensions','Twirl','Spirals and tubes not used',{m3:1,vortex:1,free:1,catch:2,basic:4,landing:1,sw:2,tc:4,ts:2,marble:3},''],
['Extensions','PRO Vertical extension','Pillars only',{pillar:12},''],
['Extensions','Impulse','Magnetic Cannon and marbles',{cannon:1,marble:3},''],
['Extensions','Push','Marbles only',{marble:3},''],
['Extensions','Triplex','Marbles only',{marble:3},''],
['Elements','Magnetic Cannon','',{cannon:1,marble:3},''],
['Elements','Hammer','Older box: its 6 rails only',{rs:3,rm:2,rl:1},''],
['Elements','Looping','Older box: its 6 rails only',{rs:3,rm:2,rl:1},''],
['Elements','Flip','Older box: its 6 rails only',{rs:3,rm:2,rl:1},''],
['Elements','Scoop (Cascade)','Older box: its 6 rails only',{rs:3,rm:2,rl:1},''],
['Elements','Tip Tube','Older box: its 6 rails only',{rs:3,rm:2,rl:1},''],
['Elements','Volcano','Older box: its 6 rails only',{rs:3,rm:2,rl:1},''],
['Elements','Catapult','Marbles only',{marble:4},''],
['Elements','Any newer element box','The kind with 4 height tiles',{L:4},''],
['3D printed','Height tile, 10 mm','Thingiverse',{L:1},'https://www.thingiverse.com/thing:6883430'],
['3D printed','Height tile, 5 mm','Thingiverse',{S:1},'https://www.thingiverse.com/thing:6883430'],
['3D printed','Tall block, 30 mm','MakerWorld',{p3:1},'https://makerworld.com/en/models/1774003-gravitrax-compatible-height-tiles-collection'],
['3D printed','Tall block, 40 mm','MakerWorld',{p4:1},'https://makerworld.com/en/models/1774003-gravitrax-compatible-height-tiles-collection'],
['3D printed','Tall block, 50 mm','MakerWorld',{p5:1},'https://makerworld.com/en/models/1774003-gravitrax-compatible-height-tiles-collection'],
['3D printed','Curve tile','MakerWorld',{curve:1},'https://makerworld.com/en/models/1339017-gravitrax-basic-tile'],
['3D printed','Straight tile','MakerWorld',{st:1},'https://makerworld.com/en/models/113176-gravitrax-straight-tile'],
['3D printed','Junction (crossing) tile','Cults',{junc:1},'https://cults3d.com/en/tags/gravitrax'],
['3D printed','Three-way merge tile','Cults',{m3:1},'https://cults3d.com/en/tags/gravitrax'],
['3D printed','Short rail, 73 mm','MakerWorld',{rs:1},'https://makerworld.com/en/models/455464-gravitrax-compatible-tracks'],
['3D printed','Medium rail, 134 mm','MakerWorld',{rm:1},'https://makerworld.com/en/models/455464-gravitrax-compatible-tracks'],
['3D printed','Long rail, 192 mm','MakerWorld',{rl:1},'https://makerworld.com/en/models/455464-gravitrax-compatible-tracks'],
['3D printed','Extra-long rail, 252 mm','MakerWorld',{rx:1},'https://makerworld.com/en/models/455464-gravitrax-compatible-tracks'],
['3D printed','Curved short rail','MakerWorld',{rc:1},'https://makerworld.com/models/1015390'],
['3D printed','Steep straight rail, 30 mm drop','Thingiverse',{bs:1},'https://www.thingiverse.com/thing:5363887'],
['3D printed','Steep rail, left bend, 30 mm drop','Thingiverse',{bl:1},'https://www.thingiverse.com/thing:5363887'],
['3D printed','Steep rail, right bend, 30 mm drop','Thingiverse',{br:1},'https://www.thingiverse.com/thing:5363887'],
['3D printed','Vortex tile','Cults',{vortex:1},'https://cults3d.com/en/tags/gravitrax'],
['3D printed','Freefall tile','Cults',{free:1,basic:1},'https://cults3d.com/en/tags/gravitrax'],
['3D printed','Catcher tile','Cults',{catch:1,basic:1},'https://cults3d.com/en/tags/gravitrax'],
['3D printed','Small level, 7 spaces','Printables',{deckS:1},'https://www.printables.com/@ManelTo/collections/410650'],
['Starter and action sets','Elevation Action Set','Turbo Lift and Transfers not used',{L:28,S:12,deckS:1,curve:10,junc:2,sw:1,m3:1,vortex:1,free:1,catch:2,basic:4,launch:1,landing:1,rs:8,rm:5,rl:2,hex:6,marble:3},''],
['Starter and action sets','Fusion Action Set','Dynamo, Mixer, Helix and slopes not used',{L:48,S:24,deckS:3,curve:21,junc:3,plate:4,marble:6,sw:2,m3:1,vortex:1,free:1,catch:2,basic:4,launch:1,landing:1,rs:15,rm:6,rl:3},''],
['Starter and action sets','Death Star Action Set','Its round base counted as 7 hexagonal plates',{L:48,S:16,pillar:6,curve:28,junc:4,cannon:1,rx:2,hex:7,marble:6,sw:2,m3:1,vortex:1,free:1,catch:2,basic:4,launch:1,landing:1,rs:9,rm:6,rl:3},''],
['Starter and action sets','PRO Drop n Roll','PRO action pieces not used',{L:40,S:12,pillar:12,deck:1,deckS:2,curve:21,junc:3,bb:2,plate:4,marble:7,sw:2,m3:1,vortex:1,free:1,catch:2,basic:4,launch:1,landing:1,rs:15,rm:6,rl:3},''],
['Starter and action sets','POWER Switch Starter Set','A finish arena is its landing',{L:40,S:12,deck:1,deckS:1,curve:28,junc:4,cannon:1,rx:2,bs:2,bl:3,br:3,plate:4,marble:6,sw:2,m3:1,vortex:1,free:1,catch:2,basic:4,launch:1,landing:1,rs:9,rm:6,rl:3},''],
['The Game puzzle sets','The Game: Splitter','The splitter is not used',{L:11,S:4,curve:6,junc:1,m3:1,basic:1,launch:1,landing:1,rs:5,rm:2,rl:2,bl:1,br:1,hex:3,marble:2},''],
['The Game puzzle sets','The Game: Switch','',{L:12,curve:7,junc:1,sw:3,m3:1,basic:1,launch:1,landing:1,rs:4,rm:2,rl:1,hex:4,marble:1},''],
['GO sets','GO Explosive','14 single plates, laid as 2 hexagons',{L:5,curve:4,sw:1,basic:1,launch:1,landing:1,rs:6,rm:1,hex:2,marble:3},''],
['GO sets','GO Flexible','14 single plates, laid as 2 hexagons',{L:7,S:1,curve:3,junc:1,basic:1,launch:1,landing:1,rs:3,rm:1,hex:2,marble:1},''],
['GO sets','GO Rotative','14 single plates, laid as 2 hexagons',{L:5,S:2,curve:4,sw:1,basic:1,launch:1,landing:1,rs:4,rm:1,hex:2,marble:3},''],
['GO sets','GO Impulsion','14 single plates, laid as 2 hexagons',{L:6,S:2,curve:6,m3:1,basic:1,launch:1,landing:1,rs:5,rm:1,hex:2,marble:3},''],
['Advent calendars','Advent Calendar 2021','Its special curves are not used',{L:4,deckS:1,tc:2,ts:1,vortex:1,launch:1,rx:2,bs:2,bl:3,br:3,marble:1},''],
['Advent calendars','Advent Calendar 2022','Most special curves are not used',{L:23,S:2,curve:3,star:2,m3:1,basic:1,launch:1,landing:1,rs:5,rm:1,bs:2,bl:3,br:3,plate:1,marble:3},''],
['Advent calendars','Advent Calendar 2025 (Slopes)','Its slope tiles are not used',{L:14,S:10,deckS:1,curve:5,sw:1,cannon:1,basic:1,launch:1,landing:1,rs:5,rm:2,plate:1,marble:3},''],
['Skytrax sets','Skytrax Action Set','Ordinary pieces only, not Skytrax blocks',{L:8,curve:7,junc:1,rs:9,rm:6,rl:3,plate:4,marble:3},''],
['Skytrax sets','Skytrax XXL Action Set','Ordinary pieces only, not Skytrax blocks',{L:12,S:9,deck:1,curve:10,junc:2,cannon:1,sw:2,m3:1,vortex:1,free:1,catch:2,basic:4,rs:9,rm:6,rl:6,plate:4,marble:6},''],
['Skytrax sets','Spider-Man Action Set','Ordinary pieces only, not Skytrax blocks',{L:6,curve:7,junc:1,rs:5,rm:3,rl:1,plate:2,marble:3},''],
['Skytrax sets','Spider-Man XXL Action Set','Ordinary pieces only, not Skytrax blocks. Box lists differ, so lowest counts used',{L:9,curve:6,junc:2,rs:9,rm:6,rl:2,plate:3,marble:6},''],
['Skytrax sets','Skytrax extension','Skytrax blocks only; not placed in tracks',{},''],
['Extensions','POWER Interaction','Dome starter only',{launch:1},''],
['Elements','Zipline, with 6 rails','Older box',{zip:1,rs:3,rm:2,rl:1},''],
['Elements','Zipline, with 4 height tiles','Newer box',{zip:1,L:4},''],
['Elements','Dipper','Its 4 height tiles only',{L:4},''],
['Elements','Jumper','Its 4 height tiles only',{L:4},''],
['Elements','Looping, newer box','Its 4 height tiles only',{L:4},''],
['Elements','Scoop, newer box','Its 4 height tiles only',{L:4},''],
['Elements','Balls and Spinner','',{launch:1,marble:6},''],
['Elements','Ball Box','12 marbles',{marble:12},''],
['Elements','Color Swap','Action piece only; not placed in tracks',{},''],
['Elements','FlexTube','Action piece only; not placed in tracks',{},''],
['Elements','Spiral','Action piece only; not placed in tracks',{},''],
['Elements','Trampoline','Action piece only; not placed in tracks',{},''],
['Elements','Transfer','Action piece only; not placed in tracks',{},''],
['Elements','Turbo Lift','Action piece only; not placed in tracks',{},''],
['Elements','Vertical Cannon','Action piece only; not placed in tracks',{},''],
['Elements','Skytrax Adapter Set','For joining Skytrax; not placed in tracks',{},''],
['PRO elements','Carousel','Action piece only; not placed in tracks',{},''],
['PRO elements','Helix','Action piece only; not placed in tracks',{},''],
['PRO elements','Mixer','Action piece only; not placed in tracks',{},''],
['PRO elements','Releaser','Action piece only; not placed in tracks',{},''],
['PRO elements','Splitter','Action piece only; not placed in tracks',{},''],
['PRO elements','Turntable','Action piece only; not placed in tracks',{},''],
['POWER elements','Light','Light tiles counted as height tiles',{L:12,S:6},''],
['POWER elements','Starter and Finish','Dome starter only',{launch:1},''],
['POWER elements','Color Detector','Powered piece; not placed in tracks',{},''],
['POWER elements','Connect','Powered piece; not placed in tracks',{},''],
['POWER elements','Controller','Powered piece; not placed in tracks',{},''],
['POWER elements','Dynamo','Powered piece; not placed in tracks',{},''],
['POWER elements','Electric Cannon','Powered piece; not placed in tracks',{},''],
['POWER elements','Elevator','Powered piece; not placed in tracks',{},''],
['POWER elements','Lever','Powered piece; not placed in tracks',{},''],
['POWER elements','Sound','Powered piece; not placed in tracks',{},''],
['POWER elements','Switch and Trigger','Powered piece; not placed in tracks',{},''],
['POWER elements','Trigger','Powered piece; not placed in tracks',{},'']];
const FLOORS=[[1,1],[2,1],[1,2],[3,1],[2,2],[4,1],[3,2],[2,3],[4,2],[3,3],[4,3],[4,4],[0,2],[0,3],[0,4],[0,5],[0,6],[0,7]];
// ways to join two tiles: [part, cells along, bends?, least drop, most drop]
const CONN=[[null,1,0,0,0],['rs',2,0,0,5],['rm',3,0,0,7],['rl',4,0,0,7],['rx',5,0,0,7],['rc',2,1,0,1],['rc',2,-1,0,1],['bs',2,0,5,7],['bl',2,-1,6,8],['br',2,1,6,8],['bb',4,0,13,14]];
// the zipline: two end tiles four cells apart, so three empty spaces between, the far one 4.5 height tiles lower (3.5 stalls on a real build)
const ZIPD=9,ZIPN=4,ZIPV=['zip',ZIPN,0,ZIPD,ZIPD];
const BLOCKS=[['pillar',14],['p5',10],['p4',8],['p3',6]];
const DX=[0,1,1,0,-1,-1],DR=[-1,-1,0,1,1,0],DN=['N','NE','SE','S','SW','NW'];
const SEP=4;
const mod=n=>((n%6)+6)%6;
const rng=a=>()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};

function inventory(sets,delta){const o={};for(const[k]of PARTS)o[k]=0;
  SETS.forEach((s,i)=>{for(const k in s[3])o[k]+=s[3][k]*(sets[i]||0)});
  for(const k in delta)o[k]=Math.max(0,(o[k]||0)+delta[k]);return o}

// how a pile of towers is made from the tiles in the box; null if it can't be
function stack(towers,inv){let L=inv.L,S=inv.S,need=0;const out=[],have=BLOCKS.map(b=>inv[b[0]]);
  const ord=towers.map((h,i)=>[h,i]).sort((a,b)=>b[0]-a[0]||a[1]-b[1]);
  for(const[h,i]of ord){let r=h;const b=[];BLOCKS.forEach(([k,u],n)=>{while(r>=u&&have[n]>0){b.push(k);have[n]--;r-=u}});
    const s=r%2;S-=s;if(S<0)return null;out[i]={b,l:(r-s)/2,s};need+=(r-s)/2}
  let short=need-L;
  if(short>0){if(short*2>S)return null;
    for(const[,i]of ord.slice().reverse())while(short>0&&out[i].l>0){out[i].l--;out[i].s+=2;short--}}
  return out}

function build(o,inv,rand,shrink){
  const[fw,fh]=FLOORS[o.floor],cells=[];let C=fw*6,R=fh*5,holes=null,mids=[];
  if(!fw){ // rings of seven-hole hexagons
    const pts=[];[[0,0],[2,1],[-1,3],[-3,2],[-2,-1],[1,-3],[3,-2]].slice(0,fh).forEach(([q,a])=>{mids.push([q,a]);[[0,0],[0,-1],[1,-1],[1,0],[0,1],[-1,1],[-1,0]].forEach(([x,y])=>pts.push([q+x,a+y]))});
    const q0=-4,rows=pts.map(([q,a])=>a+(q-(q&1))/2),r0=Math.min(...rows),cs=pts.map(p=>p[0]-q0),c0=Math.min(...cs)&~1;
    C=Math.max(...cs)-c0+1;R=Math.max(...rows)-r0+1;holes=new Set(pts.map((p,i)=>(cs[i]-c0)+','+(rows[i]-r0)));
    mids=mids.map(([q,a])=>[q-q0-c0,a+(q-(q&1))/2-r0])}
  const area=holes?holes.size:C*R;
  for(let c=0;c<C;c++)for(let r=0;r<R;r++)cells.push({i:c*R+r,c,r,q:c,a:r-(c-(c&1))/2,hole:holes?holes.has(c+','+r):!((c&1)&&r%5===4),deck:null,pillar:false,base:{tile:null,rails:[]},top:{tile:null,rails:[]}});
  const at=(q,a)=>{const r=a+(q-(q&1))/2;return q<0||q>=C||r<0||r>=R?null:cells[q*R+r]};
  const go=(c,d,n)=>at(c.q+DX[d]*n,c.a+DR[d]*n);
  const dist=(a,b)=>{const x=a.q-b.q,y=a.a-b.a;return(Math.abs(x)+Math.abs(y)+Math.abs(x+y))/2};
  const left={...inv},tiles=[],links=[],decks=[],towers=[];
  const pick=a=>a[Math.floor(rand()*a.length)],f=o.f;
  const nl=o.lanes,straights=inv.junc+inv.star+inv.st+(f.tunnel?inv.ts:0),pool=inv.curve+straights+(f.tunnel?inv.tc:0);
  const budget=2*inv.L+inv.S+BLOCKS.reduce((a,[k,u])=>a+u*Math.min(6,inv[k]),0);
  const share=nl===1?1:nl===2?1.75:2.35;
  const cap=Math.min(pool*.85,area*.34,budget/5+6)/share;
  const N=Math.max(3,Math.round((4+(o.len-1)/9*Math.max(0,cap-4))*shrink));
  let H=Math.round((4+(o.high-1)/9*Math.max(4,Math.min(26,budget/(N*share)*(f.level&&inv.deck+inv.deckS>0?3.6:2.6))-2))*(.6+.4*shrink));
  // clear levels
  if(f.level){const want=Math.min(inv.deck+inv.deckS,o.stunt>7?2:1,Math.max(1,Math.floor(area/30)-1));
    for(let k=0,t=0;k<want&&t<30;t++){const big=left.deck>0,rad=big?2:1;if(!big&&left.deckS<1)break;
      let P=6+2*Math.floor(rand()*Math.max(1,Math.min(4,(H-4)/3)));if(3*P>budget*.3)P=6;
      const m=pick(cells),foot=cells.filter(x=>dist(x,m)<=rad);
      if(foot.length!==(big?19:7)||foot.some(x=>x.deck)||decks.some(d=>dist(d.mid,m)<rad+d.rad+1))continue;
      const ring=rad,a=Math.floor(rand()*2),ps=[0,2,4].map(j=>go(m,j+a,ring));
      if(ps.some(x=>!x||!x.hole))continue;
      towers.push(P,P,P);if(!stack(towers,inv)){towers.length-=3;break}
      const d={id:decks.length,mid:m,rad,P,top:P+1,foot,pillars:ps,big};decks.push(d);
      foot.forEach(x=>x.deck=d);ps.forEach(x=>x.pillar=true);left[big?'deck':'deckS']--;k++}}
  if(decks.length){const t=decks[0].top;if(H<t+2)H=t+2+Math.floor(rand()*3)}
  const clear=t=>t==='launch'?8:SEP;
  const canTile=(c,h,type)=>{if(!c)return null;const d=c.deck;let z,b=0;
    if(d&&h>=d.top){z=c.top;b=d.top}else{if(!c.hole||c.pillar||d&&h>d.P-clear(type))return null;z=c.base}
    if(z.tile)return null;for(const y of z.rails)if(y<h+clear(type))return null;return{z,b}};
  const railZone=(c,y)=>{const d=c.deck;let z;if(d&&y>=d.top)z=c.top;else{if(d&&(y>d.P-SEP||c.pillar))return null;z=c.base}
    if(z.tile&&y<z.tile.h+clear(z.tile.type))return null;for(const k of z.rails)if(Math.abs(k-y)<SEP)return null;return z};
  const far=(c,d,v)=>{if(!v[2])return go(c,d,v[1]);const m=go(c,d,1);return m&&go(m,mod(d+v[2]),1)};
  const railPath=(c,d,v,h,dh)=>{const n=v[1],out=[];for(let k=1;k<n;k++){const x=go(c,d,k);if(!x)return null;const y=h-dh*k/n,z=railZone(x,y);if(!z)return null;out.push([z,y,x])}return out};
  const addTile=(c,h,type,slot,E,lane)=>{const t={id:tiles.length,c,h,type,base:slot.b,zone:slot.z===c.top?'top':'base',paths:[],out:{},inn:{},E,lane};
    slot.z.tile=t;tiles.push(t);towers.push(h-slot.b);return t};
  const popTile=()=>{const t=tiles.pop();t.c[t.zone].tile=null;towers.pop()};
  const addLink=(a,ao,b,bi,v,dh,path)=>{const l={a,ao,b,bi,n:v[1],bend:v[2],dh,type:v[0],path};if(l.type)left[l.type]--;for(const[z,y]of path)z.rails.push(y);a.out[ao]=l;b.inn[bi]=l;links.push(l);return l};
  const popLink=()=>{const l=links.pop();if(l.type)left[l.type]++;for(const[z]of l.path)z.rails.pop();delete l.a.out[l.ao];delete l.b.inn[l.bi]};
  let wide=0,tight=0,strt=0,crossN=0,nodes=0,limit=0,stunts=0;
  const wideOk=()=>wide+tight<inv.curve+(f.tunnel?inv.tc:0),tightOk=()=>!f.gentle&&wide+tight<inv.curve+(f.tunnel?inv.tc:0)&&tight<inv.curve;
  const strOk=()=>strt<straights;
  const maxStunt=Math.round(o.stunt*.6)+1;
  const loss={wide:.3,tight:.8,str:.1};
  const fast=(o.speed-1)/9,tw=(o.twist-1)/9,lo=(o.rail-1)/9;

  function grow(prev,d,h,E,depth,x){ // from tile prev, leaving by edge d
    if(++nodes>limit)return false;
    const boost=prev.type==='cannon',rest=prev.type==='catch';
    const reach=(v,dh)=>dh>=v[3]&&dh<=v[4]&&(!v[0]||left[v[0]]>0);
    const energy=(n,dh)=>(boost?9:E*.92)+dh-.22*n;
    if(x.main){ if(depth>=x.n){for(const v of CONN){const n=v[1],e=mod(d+v[2]+3),c=far(prev.c,d,v);if(!c||!reach(v,h))continue;if(energy(n,h)<.5||rest&&h<2)continue;
          const p=railPath(prev.c,d,v,h,h);if(!p)continue;const s=canTile(c,0,'landing');if(!s)continue;
          const t=addTile(c,0,'landing',s,energy(n,h),x.lane);if(!stack(towers,inv)){popTile();continue}
          addLink(prev,d,t,e,v,h,p);t.paths.push({i:e,o:-1});return true}
        if(depth>x.n+5)return false}
    }else{ if(depth>=x.min)for(const g of x.targets){
          for(const v of CONN){const n=v[1],e=mod(d+v[2]+3);if(g.edge!==e||far(prev.c,d,v)!==g.t.c)continue;const dh=h-g.t.h;if(!reach(v,dh)||energy(n,dh)<.6||rest&&dh<2)continue;
            const p=railPath(prev.c,d,v,h,dh);if(!p)continue;addLink(prev,d,g.t,e,v,dh,p);x.hit=g;return true}}
      if(depth>x.n)return false}
    const rem=Math.max(1,x.n-depth);
    const goal=x.main?0:x.low;
    const want=(h-goal)/(rem+ (x.main?0:0));
    const cand=[];
    for(const v of CONN){const n=v[1],c=far(prev.c,d,v);if(!c||v[0]&&left[v[0]]<1)continue;
      const dhs=new Set();
      if(boost){if(v[3]>0||v[2]||n>4)continue;if(n>2){dhs.add(-2);dhs.add(-4);dhs.add(-(3+Math.floor(rand()*4)))}else if(n===2)dhs.add(1)}
      else if(n===1)dhs.add(0);
      else if(v[3]>0)dhs.add(v[3]+Math.floor(rand()*(v[4]-v[3]+1)));
      else if(v[2]){dhs.add(0);dhs.add(1)}
      else{const b=Math.round(want);[b,b+1,b-1,Math.round(want*(1+fast*2)),Math.floor(rand()*(2+fast*5))].forEach(k=>{if(k>=0&&k<=v[4])dhs.add(k)})}
      for(const dh of dhs){const nh=h-dh;if(nh<goal||nh>H+4)continue;if(rest&&dh<2)continue;const en=energy(n,dh);if(en<.7)continue;
        if(x.main&&nh>6*Math.max(1,rem))continue;
        let w=1;w*=nh%2?.45:1;const off=Math.abs(dh-want);w/=1+off*(.5-.35*fast);
        if(c.deck&&nh>=c.deck.top)w*=nh<c.deck.top+3?3.2:1.8;if(v[3]>0)w*=1.5+3*fast;if(v[2])w*=2;
        w*=n===5?.2+1.1*lo:n===1?.35+.5*(1-lo):n===2?1.3-lo:n===3?.8+.4*lo:.3+1.3*lo;
        if(boost)w=dh<0?2:.3;
        if(!x.main){const near=Math.min(...x.targets.map(g=>dist(c,g.t.c)));w/=1+near*near*(rem<4?.5:.12)}
        cand.push({v,n,c,dh,nh,en,w,i:mod(d+v[2]+3)})}}
    const opts=[];
    for(const k of cand){const{c,nh,en,i}=k;
      const ahead=e=>go(c,e,1)&&go(c,e,2)?1:.03;
      const put=(type,o2,m,ex)=>opts.push({...k,type,o:o2,key:k.w*m*(ex?1:ahead(o2))*(.15+rand())});
      if(wideOk()){put('wide',mod(i+2),1.5-.7*tw);put('wide',mod(i+4),1.5-.7*tw)}
      if(tightOk()&&en<5.5){put('tight',mod(i+1),.1+1.2*tw);put('tight',mod(i+5),.1+1.2*tw)}
      if(strOk())put('str',mod(i+3),.9-.5*tw);
      const jt=(c.deck&&nh>=c.deck.top?c.top:c.base).tile;
      if(jt&&crossN<inv.junc+inv.star&&jt.type==='str'&&jt.h===nh&&jt.paths.length===1&&(mod(jt.paths[0].i-i)%3)!==0)opts.push({...k,type:'cross',o:mod(i+3),key:k.w*3*(.3+rand())});
      const sw=o.stunt/10;
      if(stunts<maxStunt){
        if(f.cannon&&left.cannon>0&&left.marble>=2+nl&&depth>1&&rem>3&&en<7)put('cannon',mod(i+3),3.5*sw);
        if(f.zip!==false&&left.zip>0&&left.marble>=2+nl&&rem>1&&nh-ZIPD>=goal&&(x.main||rem>2)){const e=mod(i+3),end=go(c,e,ZIPN);if(end&&go(end,e,1))put('zip',e,16*sw)}
        const dk=c.deck;
        if(dk&&nh===dk.top&&c.hole&&!c.pillar&&dk.P>=6&&left.catch>0&&left.basic>1&&rem>1&&goal<=dk.P-SEP-2){
          if(f.vortex&&left.vortex>0)put('vortex',0,9*sw,1);
          if(f.free&&left.free>0&&left.basic>2)put('free',0,6*sw,1)}}}
    opts.sort((a,b)=>b.key-a.key);
    let tried=0;
    for(const k of opts){if(tried>=5)break;const{c,nh,v,dh,type,i}=k;
      const p=railPath(prev.c,d,v,h,dh);if(!p)continue;
      if(type==='cross'){const t=c.deck&&nh>=c.deck.top?c.top.tile:c.base.tile;if(!t||t===prev)continue;tried++;
        addLink(prev,d,t,i,v,dh,p);t.paths.push({i,o:k.o});crossN++;
        if(grow(t,k.o,nh,k.en-.1,depth+1,x))return true;crossN--;t.paths.pop();popLink();continue}
      const s=canTile(c,nh,type);if(!s)continue;tried++;
      const t=addTile(c,nh,type,s,k.en,x.lane);
      if(!stack(towers,inv)){popTile();continue}
      addLink(prev,d,t,i,v,dh,p);
      if(type==='vortex'||type==='free'){stunts++;left.catch--;left.basic-=type==='free'?2:1;left[type]--;t.paths.push({i,o:-2});
        let ok=false;const top=c.deck.P-SEP;let hs=[Math.min(top,Math.max(goal+2,Math.round((h-goal)*(rem-1)/rem)+goal)),top];if(hs[0]===hs[1])hs.pop();
        for(const h2 of hs){const s2=canTile(c,h2,'catch');if(!s2)continue;const b=addTile(c,h2,'catch',s2,.6,x.lane);t.drop=b;
          if(stack(towers,inv)){const r0=Math.floor(rand()*6);for(let q=0;q<6&&!ok;q++){const e=mod(r0+q*5);if(!go(c,e,2))continue;b.paths=[{i:-2,o:e}];ok=grow(b,e,h2,.6,depth+1,x)}}
          if(ok)break;popTile();t.drop=null}
        if(ok)return true;stunts--;left.catch++;left.basic+=type==='free'?2:1;left[type]++}
      else if(type==='zip'){const o2=k.o,c2=go(c,o2,ZIPN),p2=railPath(c,o2,ZIPV,nh,ZIPD),s2=p2&&canTile(c2,nh-ZIPD,'zipend');t.paths.push({i,o:o2});
        if(s2){stunts++;left.marble-=2;const b=addTile(c2,nh-ZIPD,'zipend',s2,7,x.lane);addLink(t,o2,b,mod(o2+3),ZIPV,ZIPD,p2);b.paths.push({i:mod(o2+3),o:o2});
          if(stack(towers,inv)&&grow(b,o2,nh-ZIPD,6,depth+2,x))return true;
          popLink();popTile();left.marble+=2;stunts--}}
      else{t.paths.push({i,o:k.o});
        if(type==='wide')wide++;else if(type==='tight')tight++;else if(type==='str')strt++;else{stunts++;left.cannon--;left.marble-=2}
        const e2=type==='cannon'?9:Math.max(.3,k.en-loss[type]);
        if(grow(t,k.o,nh,e2,depth+1,x))return true;
        if(type==='wide')wide--;else if(type==='tight')tight--;else if(type==='str')strt--;else{stunts--;left.cannon++;left.marble+=2}}
      popLink();popTile()}
    return false}

  // launch pad
  left.basic--; // the landing sits in one
  let start=null;
  for(let t=0;t<12&&!start;t++){const c=decks.length?pick(decks[0].foot):pick(cells);
    const h0=decks.length?Math.max(H,decks[0].top+1):H;const s=canTile(c,h0,'launch');if(!s)continue;
    start=addTile(c,h0,'launch',s,1,0);if(!stack(towers,inv)){popTile();start=null;H=Math.max(4,H-2)}}
  if(!start)return null;
  const e0=Math.floor(rand()*6);let ok=false;
  for(let k=0;k<6&&!ok;k++){limit=nodes+500;ok=grow(start,mod(e0+k),start.h,1,1,{main:true,n:N,lane:0});if(ok)start.paths.push({i:-1,o:mod(e0+k)})}
  if(!ok)return null;
  const land=tiles.find(t=>t.type==='landing'),first=start.paths[0].o;
  // spare entrances: the landing has three, and a wide curve can become a 2-in-1 or 3-in-1
  const targets=(low,lane)=>{const g=[];const e=land.paths[0].i;for(const k of[2,4])if(!land.inn[mod(e+k)])g.push({t:land,edge:mod(e+k),kind:'land'});
    for(const t of tiles){if(t.h>=low||t.type==='launch')continue;
      if(t.type==='wide'&&t.paths.length===1&&t.E<20){const{i,o:u}=t.paths[0];if(left.sw>0&&f.merge)g.push({t,edge:mod(u+u-i),kind:'sw'});if(left.m3>0&&f.merge)g.push({t,edge:mod(u+3),kind:'m3'})}
      if(t.type==='m3'){const u=t.paths[0].o;for(const k of[2,3,4])if(!t.inn[mod(u+k)])g.push({t,edge:mod(u+k),kind:'more'})}}
    return g};
  const after=t=>{const s=new Set(),q=[t];while(q.length){const a=q.pop();for(const e in a.out){const b=a.out[e].b;if(!s.has(b)){s.add(b);q.push(b)}}if(a.drop&&!s.has(a.drop)){s.add(a.drop);q.push(a.drop)}}return s};
  const join=x=>{const g=x.hit,t=g.t;if(g.kind==='land'){t.paths.push({i:g.edge,o:-1});return}
    const u=t.paths[0].o;if(g.kind==='sw'){t.type='merge';left.sw--;wide--}if(g.kind==='m3'){t.type='m3';left.m3--;wide--}t.paths.push({i:g.edge,o:u})};
  let lanes=1;
  for(const k of[2,4]){if(lanes>=nl)break;const e=mod(first+k);
    for(let t=0;t<5;t++){let tg=targets(start.h,lanes);if(!tg.length)break;
      // a switch needs two marbles, so try to bring lanes together first
      if(f.pairs){tg=tg.filter(g=>![...after(g.t)].some(z=>z.type==='zip'));if(!tg.length)break; // a zipline carries one marble
        if(f.split&&left.sw>0&&t<4){const good=g=>g.kind!=='land'&&(g.kind!=='sw'||left.sw>1),m=tg.filter(g=>good(g)&&[...after(g.t)].some(z=>z.type==='wide'&&z.h>=3&&z.E<14)),m2=tg.filter(good);if(m.length)tg=m;else if(m2.length)tg=m2}}
      limit=nodes+700;
      const x={n:Math.max(3,N+2-t),min:f.pairs&&f.split?2:Math.max(2,Math.round(N*(.75-.15*t))),targets:tg,low:Math.min(...tg.map(g=>g.t.h)),lane:lanes};
      if(grow(start,e,start.h,1,1,x)){start.paths.push({i:-1,o:e});join(x);lanes++;break}}}
  let splits=0;
  if(f.split){const want=Math.min(left.sw,Math.ceil(o.stunt/4));
    for(let t=0;t<(f.pairs?24:10)&&splits<want;t++){const into=f.pairs?flows(tiles):null;
      const cs=tiles.filter(y=>y.type==='wide'&&y.h>=3&&y.E<14&&(!into||into(y)>=2&&![...after(y)].some(z=>z.type==='split')));if(!cs.length)break;
      const y=pick(cs),{i,o:u}=y.paths[0],e=mod(i+i-u);const aft=after(y);
      const tg=targets(y.h,0).filter(g=>aft.has(g.t)&&(g.kind!=='sw'||left.sw>1));if(!tg.length)continue;limit=nodes+500;
      left.sw--;const x={n:7,min:1,targets:tg,low:Math.min(...tg.map(g=>g.t.h)),lane:y.lane};
      if(grow(y,e,y.h,Math.max(.5,y.E-.4),1,x)){y.type='split';wide--;y.paths.push({i,o:e});join(x);splits++}else left.sw++}}
  // drop levels nobody used
  const used=decks.filter(d=>d.foot.some(c=>c.top.tile));
  for(const d of decks)if(!used.includes(d))d.foot.forEach(c=>c.deck=null);
  // tunnels go where marbles are fastest
  if(f.tunnel){const w=tiles.filter(t=>t.type==='wide').sort((a,b)=>b.E-a.E||a.id-b.id);let need=Math.max(wide+tight-inv.curve,Math.min(inv.tc,Math.ceil(o.stunt*.4)));
    for(const t of w){if(need--<=0)break;t.type='tc'}
  }
  {const rest={junc:inv.junc,star:inv.star,st:inv.st,ts:f.tunnel?inv.ts:0};
    for(const t of tiles.filter(t=>t.type==='str').sort((a,b)=>b.paths.length-a.paths.length||a.id-b.id)){const k=(t.paths.length>1?['junc','star']:['ts','st','junc','star']).find(k=>rest[k]>0);if(!k)return null;rest[k]--;t.type=k}}
  const piles=[];tiles.forEach(t=>piles.push(t.h-t.base));used.forEach(d=>d.pillars.forEach(()=>piles.push(d.P)));
  const st=stack(piles,inv);if(!st)return null;
  tiles.forEach((t,i)=>t.stack=st[i]);let j=tiles.length;used.forEach(d=>d.stacks=d.pillars.map(()=>st[j++]));
  const T={C,R,fw,fh,mids,cells,tiles,links,decks:used,start,land,lanes,splits,pairs:!!f.pairs,H:start.h};
  T.used=count(T);return T}

function count(T){const u={};for(const[k]of PARTS)u[k]=0;const pile=s=>{u.L+=s.l;u.S+=s.s;s.b.forEach(k=>u[k]++)};
  for(const t of T.tiles){pile(t.stack);({wide:()=>u.curve++,tight:()=>u.curve++,junc:()=>u.junc++,star:()=>u.star++,st:()=>u.st++,merge:()=>u.sw++,split:()=>u.sw++,m3:()=>u.m3++,tc:()=>u.tc++,ts:()=>u.ts++,vortex:()=>u.vortex++,
    free:()=>{u.free++;u.basic++},catch:()=>{u.catch++;u.basic++},cannon:()=>{u.cannon++;u.marble+=2},zip:()=>{u.marble+=2},zipend:()=>{},launch:()=>u.launch++,landing:()=>{u.landing++;u.basic++}})[t.type]()}
  for(const l of T.links)if(l.type)u[l.type]++;for(const d of T.decks){u[d.big?'deck':'deckS']++;d.stacks.forEach(pile)}
  if(T.fw)u.plate=T.fw*T.fh;else u.hex=T.fh;u.marble+=T.lanes;return u}

// fewest marbles sure to travel each link when every lane is started once.
// A switch sends marbles alternately, so each side is sure of half, rounded down; a zipline carries one.
function flows(tiles){const memo=new Map,from=new Map(tiles.filter(t=>t.drop).map(t=>[t.drop,t]));
  const into=t=>from.has(t)?into(from.get(t)):Object.values(t.inn).reduce((a,l)=>a+flow(l),0);
  const flow=l=>{if(memo.has(l))return memo.get(l);memo.set(l,0);const a=l.a;let n;
    if(a.type==='launch')n=1;else if(from.has(a))n=into(a);
    else n=a.paths.filter(p=>p.o===l.ao&&a.inn[p.i]).reduce((v,p)=>v+flow(a.inn[p.i]),0);
    if(a.type==='split')n=Math.floor(n/2);if(a.type==='zip')n=Math.min(1,n);memo.set(l,n);return n};
  return into}

// independent check of a finished track
function check(T,inv){const bad=[];const u=count(T);for(const k in u)if(u[k]>inv[k])bad.push('short of '+k);
  const ax=c=>[c.c,c.r-(c.c-(c.c&1))/2],key=(q,a)=>q+','+a,solid=new Map(),put=(q,a,z0,z1,w)=>{const k=key(q,a),L=solid.get(k)||[];for(const s of L)if(z0<s[1]-1e-9&&s[0]<z1-1e-9)bad.push('clash '+w+' / '+s[2]+' at '+k);L.push([z0,z1,w]);solid.set(k,L)};
  for(const d of T.decks){if(d.pillars.length<3)bad.push('pillars');for(const c of d.foot)put(...ax(c),d.P,d.P+1,'deck');for(const c of d.pillars){if(!c.hole)bad.push('pillar hole');put(...ax(c),0,d.P,'pillar')}}
  for(const t of T.tiles){const[q,a]=ax(t.c),d=T.decks.find(d=>d.foot.includes(t.c));const b=d&&t.h>d.P?d.P+1:0;if(!b&&!t.c.hole)bad.push('no hole');if(b!==t.base)bad.push('base');
    if(t.stack.b.reduce((a,k)=>a+BLOCKS.find(b=>b[0]===k)[1],0)+t.stack.l*2+t.stack.s!==t.h-b)bad.push('stack');put(q,a,b,t.h+SEP,t.type);
    if((t.type==='vortex'||t.type==='free')&&(t.h!==b||!b||!t.drop||t.drop.c!==t.c||t.drop.h+SEP>d.P))bad.push('drop');
    for(const p of t.paths){const g=mod(p.i-p.o),s={wide:[2,4],tc:[2,4],merge:[2,4],split:[2,4],tight:[1,5],junc:[3],star:[3],st:[3],ts:[3],cannon:[3],zip:[3],zipend:[3],m3:[2,3,4]}[t.type];if(s&&!s.includes(g))bad.push('shape '+t.type+g);
      if(p.i>=0&&!t.inn[p.i])bad.push('no way in');if(p.o>=0&&!t.out[p.o])bad.push('no way out '+t.type)}
    if(t.paths.length===2&&['st','ts','junc','star'].includes(t.type)&&(t.type==='st'||t.type==='ts'||mod(t.paths[0].i-t.paths[1].i)%3===0))bad.push('cross');
    if(t.type==='landing'){const e=t.paths.map(p=>p.i);if(e.some(v=>mod(v-e[0])%2))bad.push('landing')}}
  for(const l of T.links){const[q,a]=ax(l.a.c),[q2,a2]=ax(l.b.c),v=[...CONN,ZIPV].find(v=>v[0]===l.type&&v[2]===l.bend),e=mod(l.ao+l.bend),m=l.bend?1:l.n,m2=l.n-m;
    if(!v||v[1]!==l.n||q+DX[l.ao]*m+DX[e]*m2!==q2||a+DR[l.ao]*m+DR[e]*m2!==a2||mod(e+3)!==l.bi)bad.push('link');
    const dh=l.a.h-l.b.h;if(dh!==l.dh)bad.push('dh');if(l.a.type==='cannon'&&dh<0?-dh>v[4]:dh<v[3]||dh>v[4])bad.push('steep');
    for(let k=1;k<l.n;k++){const y=l.a.h-dh*k/l.n;put(q+DX[l.ao]*k,a+DR[l.ao]*k,y,y+SEP,'rail')}}
  // every marble gets to the landing
  const seen=new Set();const walk=(t,i,n)=>{if(n>300){bad.push('loop');return}if(t.type==='landing')return;const k=t.id+':'+i;if(seen.has(k))return;seen.add(k);
    if(t.drop){walk(t.drop,-2,n+1);return}const ps=t.paths.filter(p=>p.i===i);if(!ps.length)bad.push('lost');for(const p of ps){const l=t.out[p.o];if(l)walk(l.b,l.bi,n+1)}};
  walk(T.start,-1,0);if(T.start.paths.length!==T.lanes)bad.push('lanes');
  if(T.pairs){const into=flows(T.tiles);for(const t of T.tiles)if(t.type==='split'&&into(t)<2)bad.push('lonely switch')}return bad}

function generate(o,inv){const miss=[['launch','a launch pad'],['landing','a landing'],['basic','a basic tile'],['curve','curve tiles'],['marble','a marble']].filter(([k])=>!inv[k]).map(x=>x[1]);
  if(miss.length)return{error:'Add '+miss.join(', ')+' to make a track. Every starter set has them.'};
  const p={...o,lanes:Math.min(o.lanes,inv.marble)};
  const fits=([w,h])=>w?w*h<=inv.plate:h<=inv.hex;
  if(!fits(FLOORS[p.floor]))p.floor=FLOORS.findIndex(fits);
  if(p.floor<0)return{error:'Add a square base plate, or two hexagonal ones, to make a track.'};
  const rand=rng(o.seed);let best=null,bs=-1,got=0;
  for(let k=0;k<(p.f.pairs&&p.f.split&&p.lanes>1&&inv.sw?110:70)&&got<(p.f.pairs&&p.f.split&&p.lanes>1&&inv.sw?24:10);k++){const T=build(p,inv,rng(Math.floor(rand()*4294967296)),Math.max(.35,1-k*.013));if(!T||check(T,inv).length)continue;got++;
    const sp=T.tiles.filter(t=>t.drop||t.type==='cannon'||t.type==='zip').length;
    const s=T.lanes*(p.lanes>1?30:0)+Math.min(T.tiles.length,60)*(.5+o.len/10)+sp*o.stunt*.9+T.splits*o.stunt*(p.f.pairs?2.5:.8)+T.tiles.filter(t=>t.base>0).length*.7+T.H*o.high/8;if(s>bs){bs=s;best=T}}
  if(!best){const q={...p,lanes:1,stunt:1,high:Math.min(p.high,4),len:Math.min(p.len,3),f:{...p.f,level:false}};
    for(let k=0;k<90&&!best;k++){const T=build(q,inv,rng(Math.floor(rand()*4294967296)),Math.max(.3,1-k*.01));if(T&&!check(T,inv).length)best=T}}
  return best||{error:'No track fits those settings with these pieces. Try a shorter or lower track, or a bigger floor.'}}

// share codes
const AB='0123456789ABCDEFGHJKMNPQRSTVWXYZ',FK=['level','vortex','free','cannon','split','merge','tunnel','gentle'],SK=['len','high','speed','twist','rail','stunt'];
function encode(o,sets,delta){const b=[];const w=(v,n)=>{for(let i=n-1;i>=0;i--)b.push(Math.floor(v/2**i)%2)};
  w(o.seed,25);SK.forEach(k=>w(o[k],4));w(o.lanes,2);w(o.floor,5);FK.forEach(k=>w(o.f[k]?1:0,1));
  const ss=SETS.map((_,i)=>[i,Math.min(127,sets[i]||0)]).filter(x=>x[1]);w(ss.length,6);ss.forEach(([i,n])=>{w(i,7);if(n>1){w(1,1);w(n,7)}else w(0,1)});
  const ds=PARTS.map(([k],i)=>[i,delta[k]||0]).filter(x=>x[1]);w(ds.length,6);ds.forEach(([i,v])=>{w(i,6);w(v+128,8)});
  if(o.f.zip===false||o.f.pairs){w(o.f.zip===false?1:0,1);w(o.f.pairs?1:0,1)}
  while(b.length%5)b.push(0);const s=[];for(let i=0;i<b.length;i+=5)s.push(b.slice(i,i+5).reduce((a,v)=>a*2+v,0));
  let c=7;s.forEach(v=>c=(c*33+v)%1024);s.push(c>>5,c&31);return'GT1-'+s.map(v=>AB[v]).join('').replace(/(.{5})(?=.)/g,'$1-')}
function decode(t){t=String(t).toUpperCase().replace(/[^0-9A-Z]/g,'');const m=t.match(/GT1([0-9A-Z]{16,400})$/);if(!m)return null;
  const s=[...m[1].replace(/O/g,'0').replace(/[IL]/g,'1')].map(c=>AB.indexOf(c));if(s.includes(-1))return null;
  const d=s.splice(-2);let c=7;s.forEach(v=>c=(c*33+v)%1024);if(d[0]*32+d[1]!==c)return null;
  const b=s.flatMap(v=>[16,8,4,2,1].map(k=>v&k?1:0));let p=0;const r=n=>{let v=0;for(let i=0;i<n;i++)v=v*2+(b[p++]||0);return v};
  const o={seed:r(25),f:{}};SK.forEach(k=>o[k]=Math.min(10,Math.max(1,r(4))));o.lanes=Math.min(3,Math.max(1,r(2)));o.floor=Math.min(FLOORS.length-1,r(5));FK.forEach(k=>o.f[k]=!!r(1));
  const sets=SETS.map(()=>0),delta={};for(let n=r(6);n>0;n--){const i=r(7),k=r(1)?r(7):1;if(i<sets.length)sets[i]=k}for(let n=r(6);n>0;n--){const i=r(6),v=r(8)-128;if(PARTS[i])delta[PARTS[i][0]]=v}o.f.zip=!r(1);o.f.pairs=!!r(1);return{o,sets,delta}}
return{PARTS,SETS,FLOORS,CONN,BLOCKS,DX,DR,DN,FK,SK,mod,inventory,generate,check,encode,decode}})();
if(typeof module!=='undefined')module.exports=Core;
