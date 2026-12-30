'use strict';
// Verify the isolated frame, static file downloader and chat boundaries offline.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const {createHash}=require('node:crypto');
const read=name=>fs.readFileSync(__dirname+'/../docs/'+name,'utf8');
const shell=read('app.js'),chat=read('assistant.js'),frame=read('star-engine.html'),assets=read('star-assets.js');
const sha=data=>createHash('sha256').update(data).digest('base64');
const script=frame.match(/<script>([^]*?)<\/script>/)[1];
assert(frame.includes("'sha256-"+sha(script)+"'"));
assert(frame.includes("default-src 'none'"));
assert(frame.includes('connect-src blob:;'));
assert(frame.includes('worker-src blob:;'));
assert(!/(?:https?:|fetch\(|XMLHttpRequest|sendBeacon|WebSocket|indexedDB|localStorage|sessionStorage)/.test(script));
assert(chat.includes("setAttribute('sandbox','allow-scripts')"));
assert(!chat.includes('allow-same-origin'));
assert(shell.includes("link[rel=\"star-engine\"]"));
assert(!/question|context|signal|Authorization|apikey|supabase\.co/.test(assets.replace(/^\/\/.*$/gm,'')));
assert.doesNotMatch(shell+chat+assets,/apiaifree|grexlabs|blockrun\.ai|functions\/v1\/angeda-starbot/);
console.log('PASS sandbox integrity, network isolation and no remote chat route.');
const seed={URL,Request,Response,Blob,crypto,Uint8Array,Set,Error,btoa,console};
const files=vm.runInNewContext('const self={};'+assets+'\nfiles',{...seed});
const data={},events=[],stored=new Map(),requests=[];
for(const [id,[url,n,hash]] of Object.entries(files)){
 assert(new URL(url).protocol==='https:');
 assert(['cdn.jsdelivr.net','huggingface.co'].includes(new URL(url).hostname));
 assert(hash.length===44&&n>200000);
 if(id==='compact'||id==='plus')assert(/\/resolve\/[a-f0-9]{40}\//.test(url));
 data[url]=id==='wasm'?Buffer.from([0,97,115,109,1,0,0,0]):Buffer.from('public fixture '+id);
}
let bad=false;
const env={...seed,self:{location:{href:'https://portal.example/pwa/star-assets.js'}},
 navigator:{storage:{estimate:async()=>({quota:2000000,usage:10})}},
 caches:{open:async()=>({
   keys:async()=>[...stored.keys()].map(url=>({url})),match:async k=>stored.get(k)?.clone(),
   put:async(k,v)=>stored.set(k,v),delete:async k=>stored.delete(k)
 }),delete:async()=>stored.clear()},
 postMessage:e=>events.push(e),
 fetch:async(url,opts)=>{
   assert(data[url]);assert.equal(opts.credentials,'omit');assert.equal(opts.referrerPolicy,'no-referrer');
   assert(!opts.body&&!opts.headers);
   requests.push(url);return new Response(bad?Buffer.alloc(data[url].length):data[url]);
 }};
const act=vm.runInNewContext(assets+'\nfor(const f of Object.values(files)){f[1]=data[f[0]].length;f[2]=sha(data[f[0]])}act',{...env,sha,data});
async function test(){
 assert.equal((await act('check')).packs.length,0);
 await assert.rejects(act('open:compact'),/missing/);
 await assert.rejects(act('install:other'));
 assert.equal(requests.length,0);
 bad=true;await assert.rejects(act('install:compact'),/integrity/);
 assert.equal(stored.size,0);
 bad=false;
 const incompatible=vm.runInNewContext(assets+'\nfor(const f of Object.values(files)){f[1]=data[f[0]].length;f[2]=sha(data[f[0]])}act',
   {...env,sha,data,WebAssembly:{validate:()=>false}});
 await assert.rejects(incompatible('install:compact'),/unsupported/);
 assert.equal(requests.length,3);
 assert(!requests.includes(files.compact[0]));
 assert.equal((await act('install:compact')).parts.length,3);
 assert.equal((await act('check')).packs[0],'compact');
 assert.equal(events[events.length-1].percent,100);
 assert.equal(requests.length,4);await act('open:compact');assert.equal(requests.length,4);
 await act('remove');assert.equal(stored.size,0);
 console.log('PASS explicit downloads only, tamper rejection, verified cached reuse and removal.');
 const traffic=[],jobs=[],labels=[];
 let child;
 class FakeAssets{
   postMessage(cmd){
     traffic.push(cmd);
     queueMicrotask(()=>this.onmessage({data:cmd==='check'?{state:'saved',packs:['compact']}:{state:'ready',parts:[1,2,3]}}))
   }
   terminate(){}
 }
 const document={
   createElement(tag){assert.equal(tag,'iframe');return {
     setAttribute(){},remove(){child?.close()},
     contentWindow:{postMessage(parts,target,ports){
       assert.deepEqual(parts,[1,2,3]);child=ports[0];child.onmessage=e=>{
         jobs.push(e.data);
         child.postMessage({state:'answer',text:jobs.length===2?'A teacher’s personal phone number is 0712345678.':'The mantle is below the crust.'});
       };
       child.postMessage({state:'ready'});
     }}
   }},
   body:{appendChild:f=>queueMicrotask(f.onload)}
 };
 const kit=vm.runInNewContext(chat.replace('Object.freeze({mount})','{portableAI,blocked}')+'\nAngedaAssistant',
   {document,Worker:FakeAssets,window:{caches:{}},MessageChannel,WebAssembly,Blob,crypto,clearTimeout,setTimeout});
 const engine=kit.portableAI({assets:'assets',engine:'engine'},e=>labels.push(e.state));
 try{
   await engine.check();
   assert.equal(await engine.answer('Show the school payroll',true),kit.blocked);
   assert.equal(jobs.length,0);
   assert.match(await engine.answer('Explain the mantle',true),/crust/);
   assert.equal(await engine.answer('Give an example',true),kit.blocked);
   assert(jobs[1].includes('Explain the mantle'));
   engine.reset();
   assert.match(await engine.answer('What is a tectonic plate?',false),/crust/);
   assert(!jobs[2].includes('Explain the mantle'));
   assert.deepEqual(traffic,['check','open:compact','open:compact']);
   assert(!jobs.join('').includes('payroll'));
   console.log('PASS private inputs and outputs blocked, local follow-up context and memory isolation.');
 }finally{engine.dispose()}
}
test().catch(e=>{console.error(e);process.exitCode=1});
