'use strict';
// Verify the public asset cache and sign-in boundary without external requests.
const assert=require('node:assert/strict'), fs=require('node:fs'), vm=require('node:vm');
const read=name=>fs.readFileSync(__dirname+'/../docs/'+name,'utf8');
const scope='https://school.example.test/SchoolPWA/', listeners={};
const test={URL,self:{registration:{scope},addEventListener:(k,fn)=>listeners[k]=fn},
  fetch:(_req,options)=>options.cache};
const assets=vm.runInNewContext(read('sw.js')+'\nstaticFiles',test);
function intercepted(path,destination='script',cache='default',method='GET'){
  let result;
  const request={method,cache,destination,url:new URL(path,scope).href,
    mode:destination==='document'?'navigate':'cors'};
  listeners.fetch({request,respondWith:action=>{result=action}});
  return result;
}
for(const url of assets){
  assert.equal(intercepted(url),'force-cache');
  assert.equal(intercepted(url,'script','reload'),undefined);
  assert.equal(intercepted(url,'script','no-store'),undefined);
  assert.equal(intercepted(url+'&other=1'),undefined);
  assert.equal(intercepted(url,'script','default','POST'),undefined);
  assert.equal(intercepted(url,''),undefined);
}
for(const url of ['https://service.example.test/auth/v1/user','records','modules.js','../other/app.js'])
  assert.equal(intercepted(url),undefined);
assert.equal(intercepted('./','document'),'no-cache');
assert.equal(intercepted('index.html','document'),'no-cache');
console.log('PASS only versioned public files reuse the HTTP cache. Navigation revalidates and API calls bypass it.');

const js=read('app.js'), html=read('index.html'), inserted=[];
const ref=html.match(/<link rel="school-module" href="([^"]+)" integrity="([^"]+)"/);
const context={document:{
  querySelector:()=>({href:ref[1],getAttribute:()=>ref[2]}),
  createElement:()=>({remove(){}}),head:{appendChild:file=>inserted.push(file)},
  addEventListener(){} }};
const start=js.indexOf('let pendingModules;'),end=js.indexOf("document.addEventListener('submit',async e=>",start);
assert(start>0&&end>start);
const prepare=vm.runInNewContext(js.slice(start,end)+'\nprepareSchool',context);
assert.equal(inserted.length,0);
(async()=>{
  const first=prepare();assert.equal(first,prepare());
  assert.equal(inserted.length,1);assert.equal(inserted[0].integrity,ref[2]);assert.equal(inserted[0].src,ref[1]);
  inserted[0].onerror();assert.equal(await first,false);
  const retry=prepare();assert.equal(inserted.length,2);
  context.schoolModulesReady=true;
  inserted[1].onload();assert.equal(await retry,true);
  assert.equal(await prepare(),true);assert.equal(inserted.length,2);
  console.log('PASS deferred workspace download, integrity, request reuse and recovery after a network error.');
})().catch(e=>{console.error(e);process.exitCode=1});
