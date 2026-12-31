'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync(__dirname+'/../docs/modules.js','utf8');
function get(x,y){let i=src.indexOf(x),j=src.indexOf(y,i);assert(i>=0&&j>i);return src.slice(i,j)}
let checked,review,saveCalls,failSave,rows,dialogText,loading,lookup,cn;
const basePerson={name:'Person <view>',code:'AS-764',id:'record',status:'Active',email:'contact@example.test',classId:'blue',role:'Teacher',studentId:'child',relationship:'Father'};
const form={hidden:false,elements:{learnerEmail:{value:'pupil@example.test'},accessMfa:{checked:false},loginId:{value:''},loginPhone:{value:''}},querySelectorAll:q=>checked[q.includes('accessClass')?'classes':'subjects'].map(value=>({value})),querySelector(){return {focus(){}}},after(){}};
function setup(){
 cn={status:'',open:true};loading={isConnected:true};lookup={};
 dialogText='';saveCalls=0;failSave=false;rows=[];
 const db={classes:[{id:'blue',name:'Blue',subjects:'Reading, Art'},{id:'red',name:'Red',subjects:'Reading, Art'},{id:'sample',_sample:true}],parents:[],teachers:[],students:[{id:'child',classId:'blue',code:'AS-761',name:'Child'},{id:'fake',_sample:true}]};
 checked={classes:['blue'],subjects:['@blue/Reading']};
 const ctx={mode:'cloud',user:{role:'admin',id:'admin'},db,can:()=>true,sampleRow:r=>!!r?._sample,esc:t=>String(t).replaceAll('<','&lt;'),
  toast:m=>{dialogText=m},modal:(t,m)=>{dialogText=m},action:()=>'',memberLoginText:()=>'',byId:(k,id)=>db[k]?.find(x=>x.id===id),
  classNameOf:id=>db.classes.find(x=>x.id===id)?.name,document:{createElement:()=>({remove(){}})},$:(q)=>q==='#dialog'?cn:q==='#accountLookup'?loading:lookup,
  issuePassword:(root,member,c,s,content,back,done,flow)=>{review={member,content,back,done,flow}},
  Cloud:{members:async(action)=>{assert.equal(action,'list');return rows}},
  commit:async(changes,message,keep)=>{assert.equal(keep,true);saveCalls++;if(failSave)return false;for(const c of changes)db[c.kind].push(c.record);return true}};
 vm.createContext(ctx);
 vm.runInContext(get('const isGraduateRow=', 'const registerStatuses=')+get('const registrationRoles=', 'function editRecord(')+get('function canSetMemberLogin()', 'function canEditMemberLogin(')+get('function memberLoginFields(', 'function editMemberLogin('),ctx);
 return ctx;
}
const copy=x=>JSON.parse(JSON.stringify(x));
(async()=>{
 {
  const ctx=setup(),child=ctx.db.students[0];
  assert(ctx.registrationAllowed('parents',{studentId:child.id}));
  child.status='Graduated';
  assert(!ctx.registrationAllowed('parents',{studentId:child.id}));
  assert(!ctx.registrationAllowed('students',child));
 }
 for(const k of ['students','teachers','parents']){
  let ctx=setup(),person={...basePerson},changes=[{kind:k,record:person}];
  if(k==='teachers'){person.code='T523';form.elements.loginId.value='T523';form.elements.loginPhone.value='+12025550109'}
  if(k==='parents'){form.elements.loginId.value='';form.elements.loginPhone.value=''}
  ctx.registrationReview(form,k,person,changes);
  assert.equal(saveCalls,0);assert(!review.content.includes('<view>'));
  let m=copy(review.member);
  assert.equal(m.role,({teachers:'teacher',students:'learner',parents:'parent'})[k]);
  if(k==='teachers'){assert.deepEqual(m.classIds,['blue']);assert.deepEqual(m.subjects,['Reading']);assert.equal(m.loginPhone,'+12025550109');assert.equal(m.loginId,person.code)}
  if(k==='students'){assert.equal(m.email,'pupil@example.test');assert(!('loginId' in m));assert.deepEqual(m.studentIds,[person.id])}
  if(k==='parents')assert.deepEqual(m.studentIds,['child']);
  assert.equal(await review.flow.prepare(()=>true),true);assert.equal(saveCalls,1);assert.equal(review.flow.stage,'creating');
  rows=[m];
  await ctx.recordAccount(k,person.id);
  assert(dialogText.includes('already exists'));
  ctx.registrationReview(form,k,person,null);
  await assert.rejects(review.flow.prepare(()=>true),/already has/);assert.equal(saveCalls,1);
  console.log(k,'passed registration, links and existing account checks');
 }
 let ctx=setup();checked={classes:['blue','red'],subjects:['@blue/Art','@red/Reading']};
 assert.deepEqual(copy(ctx.registrationMember('teachers',basePerson,form)).subjects,checked.subjects);
 checked.subjects.push('@sample/Art');assert.throws(()=>ctx.registrationMember('teachers',basePerson,form),/subjects/);
 checked.classes=[];assert.throws(()=>ctx.registrationMember('teachers',basePerson,form),/at least one/);
 for(let k of ['students','teachers','parents']){
  assert(!ctx.registrationAllowed(k,{...basePerson,_sample:true}));
  for(let role of ['head','director','bursar','teacher','learner','parent']){
   ctx.user.role=role;assert(!ctx.registrationAllowed(k,basePerson));
  }ctx.user.role='admin';ctx.user.isSample=true;assert(!ctx.registrationAllowed(k,basePerson));ctx.user.isSample=false;
 }
 assert(!ctx.registrationAllowed('parents',{...basePerson,studentId:'fake'}));assert(!ctx.registrationAllowed('teachers',{...basePerson,role:'Bursar'}));
 assert.throws(()=>ctx.registrationMember('students',{...basePerson,email:'pupil@example.test'},form),/guardian email/);
 ctx.registrationReview(form,'students',basePerson,[{kind:'students',record:basePerson}]);failSave=true;
 assert.equal(await review.flow.prepare(()=>true),false);assert.equal(review.flow.stage,'saving');assert.equal(saveCalls,1);
 ctx=setup();ctx.registrationReview(form,'students',basePerson,[{kind:'students',record:basePerson}]);ctx.user={...ctx.user};
 await assert.rejects(review.flow.prepare(()=>true),/access/);assert.equal(saveCalls,0);
 ctx=setup();ctx.registrationReview(form,'students',basePerson,[{kind:'students',record:basePerson}]);rows=[{loginId:basePerson.code}];
 await assert.rejects(review.flow.prepare(()=>true),/already assigned/);assert.equal(saveCalls,0);
 console.log('Passed multi-class subjects, invalid assignments, identity isolation, admin restrictions, duplicate and interrupted registration checks.');
})().catch(e=>{console.error(e);process.exitCode=1});
