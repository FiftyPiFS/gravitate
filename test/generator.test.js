// Run with: node test/generator.test.js
const assert=require('node:assert'),C=require('../core.js');
const kits=[['Starter Set'],['Starter Set','Zipline, with 4 height tiles'],['PRO Giant Starter Set'],['Lite Starter Set']];
let made=0;
for(const kit of kits)for(let i=0;i<30;i++){
  const sets=C.SETS.map(s=>kit.includes(s[1])?1:0),inv=C.inventory(sets,{});
  const floor=C.FLOORS.map((f,j)=>j).filter(j=>{const[w,h]=C.FLOORS[j];return w?w*h<=inv.plate:h<=inv.hex}).pop();
  const o={seed:i*48271+1,lanes:1+i%3,floor,f:{zip:true,pairs:true}};
  C.SK.forEach((k,j)=>o[k]=1+(i+j*3)%10);C.FK.forEach(k=>o.f[k]=k!=='gentle');
  const T=C.generate(o,inv);assert(!T.error,T.error);assert.deepStrictEqual(C.check(T,inv),[]);
  const d=C.decode(C.encode(o,sets,{})),U=C.generate(d.o,C.inventory(d.sets,d.delta));
  assert.deepStrictEqual(U.used,T.used,'a code must rebuild the same track');made++}
console.log(made+' tracks made and checked');
