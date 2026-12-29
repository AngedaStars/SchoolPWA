'use strict';
// Offline. Use only a mock service and the browser auth closure from this build.
const fs = require('node:fs'), vm = require('node:vm'), assert = require('node:assert/strict');
const source=fs.readFileSync(__dirname+'/../docs/app.js','utf8');
const start = source.indexOf('const Cloud ='), end=source.indexOf('\n})();',start);
assert(start>=0 && end>start);
const credentials=['https://offline-test.supabase.co','sb_publishable_offline_mock_only','school-user','test-password'];
const auth=elevated=>({access_token:elevated?'verified':'password',refresh_token:'refresh'});
function mock({role='admin',enrolled=false,required=false,code,answers=[code],deny=false}={}){
  const calls=[], prompts=[], factors=enrolled?[{id:'old',status:'verified',factor_type:'totp'}]:[];
  const fetch=async(url,options)=>{
    const path=new URL(url).pathname, token=options.headers.Authorization;
    const body=options.body?JSON.parse(options.body):{};
    calls.push({path,token,body,method:options.method});
    const reply=(data,status=200)=>({ok:status===200,status,text:async()=>JSON.stringify(data)});
    if(path==='/functions/v1/angeda-signin') return reply(auth(false));
    if(path==='/rest/v1/rpc/angeda_workspace'){
      if(deny)return reply({code:'rejected'},403);
      if((required||factors.some(f=>f.status==='verified'))&&token!=='Bearer verified')return reply({code:'PT428'},428);
      return reply({user:{id:'member',role,mfaRequired:required,passwordOnly:token!=='Bearer verified'},data:{}});
    }
    if(path==='/auth/v1/user')return reply({factors});
    if(path==='/auth/v1/factors'&&options.method==='POST') return reply({id:'new',totp:{secret:'SETUPKEY'}});
    if(path.endsWith('/challenge'))return reply({id:'issued'});
    if(path.endsWith('/verify')){
      if(body.code==='999999')return reply({error_code:'mfa_verification_failed'},429);
      if(body.code!=='012345'||body.challenge_id!=='issued')return reply({error_code:'mfa_verification_failed'},422);
      if(path.includes('/new/'))factors.push({id:'new',status:'verified',factor_type:'totp'});
      return reply(auth(true));
    }
    if(path==='/auth/v1/factors/old'&&options.method==='DELETE'){
      assert.equal(token,'Bearer verified');factors.splice(0,1);return reply({id:'old'});
    }
    if(path==='/auth/v1/logout'||options.method==='DELETE')return reply({});
    return reply({code:'unexpected'},500);
  };
  const window={prompt:msg=>{prompts.push(msg);return answers.shift()??null}};
  const cloud = vm.runInNewContext(source.slice(start,end+6)+'\nCloud', {window, fetch,AbortController,setTimeout,clearTimeout,TextEncoder});
  return {signin:()=>cloud.connect(...credentials),cloud,prompts,calls};
}
(async()=>{
  for (const role of ['admin','director','head','deputy','nurse','bursar','teacher','learner','parent']){
    const m=mock({role});assert.equal((await m.signin()).user.passwordOnly,true);
    assert.deepEqual(m.calls.map(c=>c.path),['/functions/v1/angeda-signin','/rest/v1/rpc/angeda_workspace']);
    assert.equal(m.prompts.length,0);
  }
  console.log('PASS password-only sign-in for all role examples when authorised by the server');
  {
    const m=mock({deny:true});
    await assert.rejects(m.signin(),err=>err.status===403);assert.equal(m.prompts.length,0);
    assert.equal(m.calls.at(-1).path,'/auth/v1/logout');
  }
  console.log('PASS other server denial signs out without attempting verification');
  for(const code of ['012345','012 345',' 012345 ','012-345','012\u00a0345']){
    const m=mock({enrolled:true,code});assert.equal((await m.signin()).user.passwordOnly,false);
    assert.equal(m.prompts.length,1);assert.equal(m.calls.filter(c=>c.path.endsWith('/verify')).length,1);
    assert.equal(m.calls.at(-1).token,'Bearer verified');assert(!m.calls.some(c=>c.method==='DELETE'));
  }
  console.log('PASS enrolled users require challenge and verified session, including leading zero');
  for (const code of [null,'0123456','01234567','01234','SETUPKEY','01234z5']){
    const m=mock({enrolled:true,code});await assert.rejects(m.signin());
    assert(!m.calls.some(c=>c.method==='DELETE'||c.path.endsWith('/verify')||c.path.endsWith('/challenge')));
    assert.equal(m.calls.at(-1).path,'/auth/v1/logout');
  }
  console.log('PASS cancelled or malformed codes cannot open a session, truncate, or remove an enrolled factor');
  {
    const m=mock({code:'012345'}); await m.signin();await m.cloud.enroll();
    assert(m.prompts[0].includes('SETUPKEY'));assert.equal(m.calls.at(-1).token,'Bearer verified');
  }
  console.log('PASS voluntary enrolment updates the session');
  {
    const m=mock({required:true,answers:['123456','012-345']});
    assert.equal((await m.signin()).user.passwordOnly,false);
    assert.equal(m.calls.filter(c=>c.path==='/auth/v1/factors').length,1);
    assert.equal(m.calls.filter(c=>c.path.endsWith('/challenge')).length,2);
    assert.equal(m.calls.at(-1).token,'Bearer verified');
  }
  console.log('PASS individual requirement and fresh-code retry use the same setup key');
  for (const [bad,count] of [['999999',1],['123456',3]]){
    const m=mock({enrolled:true,answers:[...Array(count).fill(bad),'012345']});
    await assert.rejects(m.signin());
    assert.equal(m.prompts.length,count);
    assert.equal(m.calls.at(-1).path,'/auth/v1/logout');
    assert(!m.calls.some(c=>c.method==='DELETE'));
  }
  console.log('PASS retry limit and server rate limits end the incomplete session');
  {
    const m=mock({enrolled:true,answers:['012345','012-345']});
    await m.signin();
    assert((await m.cloud.authenticatorStatus()).canRemove);
    await m.cloud.turnOffAuthenticator();
    assert.equal(m.calls.filter(c=>c.path.endsWith('/verify')).length,2);
    assert.equal(m.calls.filter(c=>c.method==='DELETE').length,1);
    assert.equal((await m.cloud.authenticatorStatus()).enabled,false);
    await m.cloud.logout();assert((await m.signin()).user.passwordOnly);
    assert.equal(m.prompts.length,2);
  }
  console.log('PASS voluntary removal requires verification and permits password-only sign-in afterwards');
  for(const test of [{answers:['012345',null]},{answers:['012345','012345'],required:true},{answers:['012345','999999']},{answers:['012345','234567','234567','234567']}]){
    const m=mock({...test,enrolled:true});
    await m.signin();
    await assert.rejects(m.cloud.turnOffAuthenticator());
    assert(!m.calls.some(c=>c.method==='DELETE'));assert((await m.cloud.authenticatorStatus()).enabled);
  }
  console.log('PASS cancellation, required flag, rate limits and invalid codes preserve existing verification');
})().catch(e=>{console.error(e);process.exitCode=1});
