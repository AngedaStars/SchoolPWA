'use strict';
// Offline tests for passkey setup, eligibility and device prompts. No real accounts or biometric data.
const fs=require('node:fs'), path=require('node:path'), vm=require('node:vm');
const assert=require('node:assert/strict');
const source=fs.readFileSync(path.resolve(__dirname,'../docs/app.js'),'utf8');
const modules=fs.readFileSync(path.resolve(__dirname,'../docs/modules.js'),'utf8');
function part(start,end){
  const a=source.indexOf(start), b=source.indexOf(end,a+1);
  assert(a>=0&&b>a,'Check the test boundaries for '+start);
  return source.slice(a,b);
}
const bytes=(...x)=>new Uint8Array(x).buffer;
const requests=[], prompts=[];
const client={session:{access_token:'synthetic'}};
const user={role:'learner',isSample:true};
const platform={isUserVerifyingPlatformAuthenticatorAvailable:async()=>true};
const window={isSecureContext:true,PublicKeyCredential:platform};
const key={type:'public-key',id:'BA',rawId:bytes(4),getClientExtensionResults:()=>({})};
const credentials={
  async create({publicKey}){
    prompts.push(publicKey);
    return {...key,response:{clientDataJSON:bytes(1),attestationObject:bytes(3)}};
  },
  async get({publicKey}){
    prompts.push(publicKey);
    return {...key,response:{clientDataJSON:bytes(1),authenticatorData:bytes(3),signature:bytes(7)}};
  }
};
const context={
  active:client,user,window,navigator:{credentials},mode:'cloud',atob,btoa,icon:name=>name,
  action:(id,label)=>id+' '+label, can:()=>true,today:()=>1,byId:(_,id)=>({id}),sampleRow:r=>r.id==='restricted',
  request:async(c,url,body)=>{
    assert.equal(c,client);assert.equal(url,'/functions/v1/angeda-passkeys');
    requests.push(JSON.parse(JSON.stringify(body)));
    if(body.stage==='begin')return {options:{challenge:'AQID',user:{id:'BQYH'}},ticket:'t'};
    return {ok:true};
  }
};
const ceremony=vm.runInNewContext(part('  // WebAuthn ceremonies','  async function schoolReports')+'\nuseDevice',context);
const ui=vm.runInNewContext(part('const DeviceUI=','  const alertText=')+
  '\nreturn {login,settings,shortcut,home,available,platformReady};})();DeviceUI',context);

(async()=>{
  assert.match(modules,/DeviceUI\.settings\(\)/);
  assert.match(modules,/DeviceUI\.shortcut\(\)/);
  assert.match(ui.login(),/formnovalidate/);
  assert.match(ui.login(),/Sign in with a passkey/);
  for(const role of ['learner','parent','teacher','admin']){
    user.role=role;
    for(const restricted of [true,false]){
      user.isSample=restricted;
      assert.match(ui.settings(),/Fingerprint/);
      assert.equal(ui.shortcut()[0][0],'devices');
      assert.equal(!!ui.home(),!restricted&&role!=='parent');
      assert.equal(!!ui.available('attendance','open',1),!restricted&&role!=='parent');
      assert.equal(!!ui.available('attendance','restricted',1),false);
    }
  }
  context.mode='offline';
  assert.equal(ui.settings(),'');assert.equal(ui.shortcut().length,0);
  context.mode='cloud';
  console.log('PASS all cloud accounts can manage passkeys. Attendance eligibility stays separate.');

  assert.equal(await ui.platformReady(),true);
  platform.isUserVerifyingPlatformAuthenticatorAvailable=async()=>false;
  assert.equal(await ui.platformReady(),false);
  assert(ui.login(),'Other passkeys stay available');
  delete platform.isUserVerifyingPlatformAuthenticatorAvailable;
  assert.equal(await ui.platformReady(),true);
  window.isSecureContext=false;
  assert.equal(await ui.platformReady(),false);assert.equal(ui.login(),'');
  await assert.rejects(ceremony(client,'register',{platform:true}),/HTTPS/);
  assert.equal(prompts.length,0);
  window.isSecureContext=true;
  console.log('PASS platform discovery, alternative devices and HTTPS enforcement.');

  for(const platform of [true,false]){
    await ceremony(client,'register',{platform,label:'My phone',ignored:'private'});
    const selection=prompts.at(-1).authenticatorSelection;
    assert.equal(selection.userVerification,'required');
    assert.equal(selection.residentKey,'required');
    assert.equal(selection.requireResidentKey,true);
    assert.equal(selection.authenticatorAttachment,platform?'platform':undefined);
    assert.deepEqual(requests.at(-2),{action:'register',stage:'begin'});
    assert.deepEqual(requests.at(-1),{action:'register',stage:'finish',ticket:'t',label:'My phone',
      credential:{id:'BA',rawId:'BA',type:'public-key',response:{clientDataJSON:'AQ',attestationObject:'Aw'},clientExtensionResults:{}}});
  }
  await ceremony(client,'login');
  assert.equal(prompts.at(-1).userVerification,'required');
  assert.equal(requests.at(-1).credential.response.signature,'Bw');
  credentials.create=async()=>{throw Object.assign(Error(),{name:'NotSupportedError'})};
  await assert.rejects(ceremony(client,'register',{platform:true}),/another passkey option/);
  assert.equal(requests.at(-1).stage,'begin');
  console.log('PASS verified platform enrollment, alternative authenticators, public credentials only and sign-in.');
})().catch(e=>{console.error(e);process.exitCode=1});
