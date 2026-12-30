'use strict';
// Offline contract tests. The client runs with a simulated authenticator and a mock service.
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const src=fs.readFileSync(process.argv[2]||__dirname+'/../docs/app.js','utf8');
const start=src.indexOf('const Cloud ='), end=src.indexOf('\n})();',start);
assert(start>=0&&end>start,'Missing portal client');
const moduleText=src.slice(start,end+6)+'\nCloud';
const school=['https://offline-test.supabase.co','sb_publishable_offline_mock_only'];
const keyPath='/functions/v1/angeda-passkeys', rpc='/rest/v1/rpc/angeda_workspace';
const bytes=(...values)=>Uint8Array.from(values).buffer;
const encode=value=>Buffer.from(value).toString('base64url');
const challenge=bytes(0,251,255,9), rawId=bytes(255,254,0,11), handle=bytes(6,0,253,255);
const browserData=bytes(0,0,1,2), attestation=bytes(62,4,251), authenticator=bytes(50,80,160), signature=bytes(0,254,240,22);
const id=encode(rawId);
const saved={id,label:'My phone',created:'2026-12-30T10:00:00Z'};
const auth=token=>({access_token:token,refresh_token:'mock-refresh'});
function credential(register,withHandle=true){
  const response={clientDataJSON:browserData};
  if(register)Object.assign(response,{attestationObject:attestation,getTransports:()=>['internal']});
  else Object.assign(response,{authenticatorData:authenticator,signature,userHandle:withHandle?handle:null});
  return {id,rawId,type:'public-key',response,authenticatorAttachment:'platform',getClientExtensionResults:()=>({})};
}
function mock(flags={}){
  const requests=[],interactions=[],prompts=[];
  const fetch=async(url,options)=>{
    const path=new URL(url).pathname, bearer=options.headers.Authorization;
    const body=options.body?JSON.parse(options.body):{};
    requests.push({path,bearer,body,options});
    const reply=(data,status=200)=>({ok:status===200,status,text:async()=>JSON.stringify(data)});
    if(path==='/functions/v1/angeda-signin')return reply(auth('password'));
    if(path===rpc){
      if(body.p_action==='open-checkin')return reply({code:'ABC12345',expires:'2026-12-30T10:05:00Z'});
      if(body.p_action!=='load')return reply({message:'Unexpected action'},400);
      if(flags.deny)return reply({message:'Access denied'},403);
      if(flags.mfa&&bearer!=='Bearer verified')return reply({code:'PT428'},428);
      return reply({v:7,readable:[],writable:[],groups:{},tags:{},user:{id:'member',role:'teacher'}});
    }
    if(path==='/auth/v1/user')return reply({factors:[{id:'otp',factor_type:'totp',status:'verified'}]});
    if(path==='/auth/v1/factors/otp/challenge')return reply({id:'verification'});
    if(path==='/auth/v1/factors/otp/verify'&&body.code==='012345')return reply(auth('verified'));
    if(path==='/auth/v1/logout')return reply({});
    if(path===keyPath){
      const {action,stage}=body;
      if(action==='list')return reply({keys:[saved]});
      if(action==='remove')return reply({removed:true});
      if(stage==='begin'){
        if(flags.refused)return reply({message:'Request a new code.'},400);
        if(flags.incomplete)return reply({options:{}});
        const params={challenge:encode(challenge),userVerification:'required'};
        const entry={id,type:'public-key',transports:['internal']};
        if(action==='register')Object.assign(params,{user:{id:encode(handle),name:'member'},excludeCredentials:[entry]});
        if(action==='checkin')params.allowCredentials=[entry];
        return reply({options:params,ticket:'ticket-'+action});
      }
      if(stage==='finish'){
        if(flags.deniedFinish)return reply({message:'Unable to verify.'},400);
        if(action==='login')return reply(auth('passkey'));
        if(action==='register')return reply({added:true});
        if(action==='checkin')return reply({date:'2026-12-30',status:'Present',kind:'attendance'});
      }
    }
    return reply({message:'Unexpected request'},400);
  };
  async function prompt(method,options){
    interactions.push({method,publicKey:options.publicKey});
    if(flags.error)throw Object.assign(Error('Device prompt failed'),{name:flags.error});
    if(flags.empty)return null;
    if(flags.wrongType)return {type:'password'};
    if(flags.hold)await flags.hold;
    return credential(method==='create',!flags.noHandle);
  }
  const window={isSecureContext:!flags.insecure,PublicKeyCredential:flags.noSupport?undefined:class {},
    prompt:text=>{prompts.push(text);return flags.cancelMfa?null:'012-345';}};
  const navigator={credentials:flags.noCredentials?undefined:{get:p=>prompt('get',p),create:p=>prompt('create',p)}};
  const cloud=vm.runInNewContext(moduleText,{window,navigator,fetch,AbortController,TextEncoder,atob,btoa,setTimeout,clearTimeout});
  const login=()=>cloud.connect(...school,'','',true);
  const password=()=>cloud.connect(...school,'example','offline-password');
  const deviceRequests=()=>requests.filter(r=>r.path===keyPath);
  return {cloud,requests,interactions,prompts,login,password,deviceRequests};
}
function checkPrompt(item,method){
  assert.equal(item.method,method);
  assert.equal(encode(item.publicKey.challenge),encode(challenge));
  assert.equal(item.publicKey.userVerification,'required');
}
function checkFinish(call,action,register=false){
  const body=call.body, value=body.credential;
  assert.equal(body.action,action);
  assert.equal(body.stage,'finish');
  assert.equal(body.ticket,'ticket-'+action);
  assert.equal(value.id,id);
  assert.equal(value.type,'public-key');
  assert.equal(value.rawId,id);
  assert.equal(value.authenticatorAttachment,'platform');
  assert.deepEqual(value.clientExtensionResults,{});
  assert.equal(value.response.clientDataJSON,encode(browserData));
  if(register){
    assert.equal(value.response.attestationObject,encode(attestation));
    assert.deepEqual(value.response.transports,['internal']);
    assert(!('signature' in value.response));
  }else{
    assert.equal(value.response.signature,encode(signature));
    assert.equal(value.response.authenticatorData,encode(authenticator));
    assert(!('attestationObject' in value.response));
  }
}
(async()=>{
  {
    const m=mock();
    assert.equal((await m.login()).user.id,'member');
    assert.deepEqual(m.requests.map(r=>r.path),[keyPath,keyPath,rpc]);
    assert.deepEqual(m.requests[0].body,{action:'login',stage:'begin'});
    assert.equal(m.requests[0].bearer,undefined);
    assert.equal(m.requests[1].bearer,undefined);
    assert.equal(m.requests[2].bearer,'Bearer passkey');
    assert.equal(m.prompts.length,0);
    checkPrompt(m.interactions[0],'get');
    checkFinish(m.requests[1],'login');
    assert.equal(m.requests[1].body.credential.response.userHandle,encode(handle));
    for(const {options} of m.requests){
      assert.equal(options.cache,'no-store');
      assert.equal(options.credentials,'omit');
      assert.equal(options.redirect,'error');
      assert.equal(options.referrerPolicy,'no-referrer');
    }
  }
  console.log('PASS passkey sign-in loads the authorised workspace without requiring an optional second factor');
  {
    const m=mock();
    await assert.rejects(m.cloud.device('list'),/sign in/i);
    assert.equal(m.requests.length,0);
    await m.password();
    assert.equal((await m.cloud.device('list')).keys[0].label,saved.label);
    assert.equal(m.interactions.length,0);
    assert.equal((await m.cloud.device('register',{label:saved.label})).added,true);
    const create=m.interactions[0];
    checkPrompt(create,'create');
    assert.equal(encode(create.publicKey.user.id),encode(handle));
    assert.equal(encode(create.publicKey.excludeCredentials[0].id),id);
    const registration=m.deviceRequests()[2];
    checkFinish(registration,'register',true);
    assert.equal(registration.body.label,saved.label);
    assert.equal((await m.cloud.device('remove',{id})).removed,true);
    assert.deepEqual(m.deviceRequests().map(x=>x.body.action),['list','register','register','remove']);
    assert.deepEqual(m.deviceRequests().at(-1).body,{action:'remove',id});
    assert(m.deviceRequests().every(r=>r.bearer==='Bearer password'));
    assert.equal(m.interactions.length,1);
    await m.cloud.logout();
    await assert.rejects(m.cloud.device('checkin',{code:'ABC12345'}),/sign in/i);
  }
  console.log('PASS password sign-in, authenticated passkey management and signed-out checks');
  {
    const m=mock({noHandle:true});
    await m.password();
    const register={kind:'attendance',classId:'fictional-class'};
    const door=await m.cloud.secure('open-checkin',register);
    assert.deepEqual(m.requests.at(-1).body,{p_action:'open-checkin',p_changes:[register]});
    const result=await m.cloud.device('checkin',{code:door.code});
    assert.equal(result.status,'Present');
    const [begin,finish]=m.deviceRequests();
    assert.deepEqual(begin.body,{action:'checkin',stage:'begin',code:door.code});
    assert(m.deviceRequests().every(r=>r.bearer==='Bearer password'));
    checkPrompt(m.interactions[0],'get');
    assert.equal(encode(m.interactions[0].publicKey.allowCredentials[0].id),id);
    checkFinish(finish,'checkin');
    assert(!('userHandle' in finish.body.credential.response));
  }
  console.log('PASS register code, authenticated check-in and device responses without a user handle');
  for(const flags of [{insecure:true},{noCredentials:true},{noSupport:true}]){
    const m=mock(flags);
    await assert.rejects(m.login(),/HTTPS/);
    assert.equal(m.requests.length,0);
    await m.password();
    assert.equal((await m.cloud.device('list')).keys.length,1);
    await assert.rejects(m.cloud.device('register',{label:'Phone'}),/HTTPS/);
    assert.equal(m.interactions.length,0);
  }
  for(const [flags,pattern] of [
    [{empty:true},/No passkey/],[{wrongType:true},/No passkey/],
    [{error:'NotAllowedError'},/cancelled/],[{error:'AbortError'},/cancelled/],
    [{error:'SecurityError'},/directly/],[{incomplete:true},/request a new/i],
    [{deniedFinish:true},/Unable to verify/]
  ]){
    const m=mock(flags);
    await assert.rejects(m.login(),pattern);
    assert.equal(m.requests.length,flags.deniedFinish?2:1);
    assert(m.requests.every(r=>r.path===keyPath));
    await assert.rejects(m.cloud.load(),/sign in/i);
  }
  for(const [action,flags,pattern] of [
    ['register',{error:'InvalidStateError'},/already/],
    ['checkin',{error:'NotAllowedError'},/cancelled/],
    ['checkin',{refused:true},/new code/]
  ]){
    const m=mock(flags);
    await m.password();
    await assert.rejects(m.cloud.device(action,{label:'My phone',code:'ABC12345'}),pattern);
    assert.equal(m.deviceRequests().length,1);
    assert.equal(m.interactions.length,flags.refused?0:1);
  }
  console.log('PASS unavailable devices, missing credentials, cancellation, repeated registration and refused codes');
  {
    let release;
    const m=mock({hold:new Promise(resolve=>{release=resolve;})});
    await m.password();
    const pending=m.cloud.device('checkin',{code:'ABC12345'});
    await new Promise(resolve=>setImmediate(resolve));
    assert.equal(m.interactions.length,1);
    await m.cloud.logout();
    release();
    await assert.rejects(pending,/session ended/i);
    assert.equal(m.deviceRequests().length,1);
  }
  console.log('PASS an in-flight attendance prompt cannot submit after sign-out');
  {
    const m=mock({mfa:true});
    await m.login();
    assert.equal(m.prompts.length,1);
    assert.equal(m.requests.find(r=>r.path.endsWith('/verify')).body.code,'012345');
    assert.equal(m.requests.at(-1).bearer,'Bearer verified');
    await m.cloud.device('list');
    assert.equal(m.requests.at(-1).bearer,'Bearer verified');
  }
  for(const flags of [{mfa:true,cancelMfa:true},{deny:true}]){
    const m=mock(flags);
    await assert.rejects(m.login());
    assert.equal(m.requests.at(-1).path,'/auth/v1/logout');
    assert.equal(m.prompts.length,flags.deny?0:1);
    await assert.rejects(m.cloud.load(),/sign in/i);
  }
  console.log('PASS an enrolled second factor still runs after passkey sign-in and denied or cancelled sessions stay closed');
})().catch(e=>{console.error(e);process.exitCode=1;});
