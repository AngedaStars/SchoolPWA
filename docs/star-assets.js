'use strict';
// Isolated downloader. Messages can only select a predefined package or remove it.
// No question text, account, credential, preference or chat channel is provided.
const files={
 js:['https://cdn.jsdelivr.net/npm/@wllama/wllama@2.3.7/esm/index.js',273525,'GkwLAVeO6vaxCrKQA300+nJ7Niuye9amC/pXhsjRYPw='],
 wasm:['https://cdn.jsdelivr.net/npm/@wllama/wllama@2.3.7/esm/single-thread/wllama.wasm',2158740,'Upx4DUPLV8uax+9MQuFkY6+wst7E7Krppt+BecQ1/XE='],
 compact:['https://huggingface.co/bartowski/SmolLM2-360M-Instruct-GGUF/resolve/7be6f65f1db715fe5dc5a4634c0d459b4eed42ec/SmolLM2-360M-Instruct-Q4_K_M.gguf',270590880,'L6PwE9zde5n5sjdxf6CxLXW7uJmEzBJ0vhRxpGW6ycI='],
 plus:['https://huggingface.co/Qwen/Qwen2.5-0.5B-Instruct-GGUF/resolve/9217f5db79a29953eb74d5343926648285ec7e67/qwen2.5-0.5b-instruct-q4_k_m.gguf',491400032,'dKTajJ/bzRW9H20B1iFBDTHG/ACYb162h4JOe5PXqds=']
};
const bucket='starbot-model-v1',packages=['compact','plus'];
const key=name=>new URL('./.starbot/'+name+'-'+encodeURIComponent(files[name][2]),self.location.href).href;
async function load(cache,name,allow,report){
 const [url,size,signature]=files[name];
 const stored=await cache.match(key(name));
 if(!stored&&!allow)throw Error('missing');
 const response=stored||await fetch(url,{credentials:'omit',referrerPolicy:'no-referrer',mode:'cors',cache:'no-store'});
 if(!response.ok||!response.body)throw Error('network');
 const parts=[],reader=response.body.getReader();
 let count=0,buffered=0,group=[];
 while(true){
   const {done,value}=await reader.read();
   if(done)break;
   count+=value.byteLength;
   if(count>size){await reader.cancel();throw Error('size')}
   group.push(value);buffered+=value.byteLength;
   if(buffered>=4194304){parts.push(new Blob(group));group=[];buffered=0}
   report(count);
 }
 if(group.length)parts.push(new Blob(group));
 group=[];
 const blob=new Blob(parts,{type:name==='js'?'text/javascript':name==='wasm'?'application/wasm':'application/octet-stream'});
 parts.length=0;
 if(blob.size!==size||btoa(String.fromCharCode(...new Uint8Array(await crypto.subtle.digest('SHA-256',await blob.arrayBuffer()))))!==signature){
   if(stored)await cache.delete(key(name));
   throw Error('integrity');
 }
 if(!stored)await cache.put(key(name),new Response(blob));
 return blob;
}
async function act(command){
 if(command==='remove'){await caches.delete(bucket);return {state:'removed'}}
 const cache=await caches.open(bucket);
 if(command==='check'){
   const entries=new Set((await cache.keys()).map(k=>k.url));
   return {state:'saved',packs:packages.filter(p=>['js','wasm',p].every(k=>entries.has(key(k))))};
 }
 const [op,pack]=command.split(':');
 if(!packages.includes(pack)||!['install','open'].includes(op))throw Error();
 const names=['js','wasm',pack],allow=op==='install';
 const total=names.reduce((n,key)=>n+files[key][1],0);
 if(allow&&navigator.storage?.estimate){
   const {quota,usage}=await navigator.storage.estimate();
   const existing=new Set((await cache.keys()).map(k=>k.url));
   const needed=names.filter(k=>!existing.has(key(k))).reduce((n,k)=>n+files[k][1],0);
   if(quota&&quota-usage<needed)throw Error('storage');
 }
 const parts=[];
 let previous=-1,offset=0;
 for(const name of names){
   parts.push(await load(cache,name,allow,bytes=>{
     const percent=Math.floor(100*(offset+bytes)/total);
     if(previous!==percent){previous=percent;postMessage({state:'progress',percent})}
   }));
   // Check the runtime before the much larger model transfer.
   if(name==='wasm'&&!WebAssembly.validate(await parts[parts.length-1].arrayBuffer()))throw Error('unsupported');
   offset+=files[name][1];
 }
 return {state:'ready',parts};
}
self.onmessage=async e=>{
 self.onmessage=null;
 try{postMessage(await act(e.data))}
 catch(error){
   const reason=error.name==='QuotaExceededError'?'storage':error.message;
   postMessage({state:'error',reason:['storage','unsupported','integrity'].includes(reason)?reason:'unavailable'});
 }
};
