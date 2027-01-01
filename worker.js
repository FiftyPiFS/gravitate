importScripts('core.js');
onmessage=e=>{const{id,o,inv}=e.data;postMessage({id,T:Core.generate(o,inv)})};
