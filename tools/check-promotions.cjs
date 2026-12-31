'use strict';
// Exercise the enrolment planner offline. Nothing is sent to the school service.
const fs=require('node:fs'), vm=require('node:vm'), assert=require('node:assert/strict');
const source=fs.readFileSync(__dirname+'/../docs/modules.js','utf8');
const start=source.indexOf('const Promotions = (() => {');
const end=source.indexOf('// End of school promotions',start);
assert(start>=0 && end>start,'Cannot find the promotions module');
const script=new vm.Script(source.slice(start,end)+'\n;Promotions',{filename:'promotions.js'});

const rooms=['Baby Class','Middle Class','Top Class','Primary 1','P.2','P.3','P4','P.5A','P6','P7'];
const classId=n=>'room-'+n;
const pupil=(id,rank,extra={})=>({
  id,name:'Pupil '+id,code:'ID-'+id,_rev:83,classId:classId(rank),status:'Active',
  guardian:'private guardian',phone:'private phone',lin:'private identifier',...extra
});
const change=(record,to)=>({id:record.id,from:record.classId,rev:record._rev,to});
function fixture(){
  const classes=rooms.map((name,i)=>({id:classId(i),name,capacity:1,subjects:'Reading',_rev:45}));
  const students=[pupil('junior',7),pupil('middle',8),pupil('senior',9),pupil('early',2),
    pupil('former',9,{status:'Graduated'}),pupil('left',8,{status:'Transferred'}),
    pupil('inactive',7,{status:'Withdrawn'}),pupil('restricted',1,{_sample:true})];
  const db={classes,students,conduct:[],boarding:[],transport:[],marks:[],attendance:[],feeimports:[],payments:[]};
  const user={id:'operator',role:'admin',isSample:false};
  let serial=0;
  const byId=(kind,id)=>db[kind]?.find(r=>r.id===id);
  const ctx={db,user,byId,mode:'cloud',document:{addEventListener(){}},
    uid:()=> 'event-'+(++serial),today:()=> '2026-12-31',config:()=>({year:'2026',term:'Term 3'}),
    can:()=>true,sees:()=>true,isAdmin:()=>user.role==='admin',sampleRow:r=>!!r?._sample,
    classNameOf:id=>byId('classes',id)?.name,activeStudents:()=>db.students.filter(r=>r.status==='Active')};
  const api=script.runInNewContext(ctx);
  const moves=[change(students[0],classId(8)),change(students[1],classId(9)),
    change(students[2],'graduated'),change(students[3],classId(3))];
  const plan=(requested=moves,expand=false,year='2027',mode)=>{
    const before=JSON.stringify({db,requested});
    try{return api.plan(year,requested,expand,mode)}
    finally{assert.equal(JSON.stringify({db,requested}),before,'Planning must not mutate data or selection')}
  };
  return {ctx,db,api,classes,students,moves,plan,byId};
}
// Simulate the merge semantics of commit(), checking room capacity after every step.
function apply(f,changes){
  const seen=new Set();
  for(const {kind,record:r,remove} of changes){
    assert(['classes','students','conduct'].includes(kind)&&!remove,'Unexpected change');
    const key=kind+'/'+r.id;
    assert(r.id&&!seen.has(key),'Each record must be saved once');
    seen.add(key);
    if(kind==='conduct'){
      assert(!f.byId(kind,r.id));f.db.conduct.push({...r,_rev:1});
      continue;
    }
    const old=f.byId(kind,r.id);
    assert(old && r._rev===old._rev,'Stale or unidentified change');
    Object.assign(old,r,{_rev:old._rev+1});
    for(const c of f.classes){
      const used=f.students.filter(p=>!p._sample&&p.classId===c.id&&p.status==='Active').length;
      assert(used<=c.capacity,'Ordered commit overfills '+c.name);
    }
  }
}
{
  const f=fixture();
  f.classes.forEach((c,i)=>assert.equal(f.api.level(c),i,c.name));
  for(const [name,i] of [['C.1',0],['C.2',1],['C.3',2],['P.1',3],['P.7',9],['Unclassified',-1]]){
    assert.equal(f.api.level({name}),i,name);
  }
  const {changes,needs}=f.plan();
  assert.equal(needs.length,0);
  const updates=changes.filter(x=>x.kind==='students'),logs=changes.filter(x=>x.kind==='conduct');
  assert.deepEqual(Array.from(updates,x=>x.record.id),['senior','middle','junior','early']);
  assert.equal(logs.length,updates.length);
  assert.equal(changes.length,2*f.moves.length);
  for(const m of f.moves){
    const events=logs.filter(x=>x.record.studentId===m.id);
    assert.equal(events.length,1);
    const log=events[0].record;
    assert.equal(log.date,f.ctx.today());
    assert(log.details);
    assert.equal(log.type,'Status change');
    assert.equal(log.year,'2027');
    assert.equal(log.fromClassId,m.from);
    assert.equal(log.toClassId,m.to==='graduated'?'':m.to);
    assert(log.batch && log.batch===logs[0].record.batch);
    assert(!('guardian' in log||'phone' in log||'lin' in log||'photo' in log));
    assert.equal(log.transition,m.to==='graduated'?'Graduation':'Promotion');
    assert(!JSON.stringify(log).includes('private '),'No personal contact data in movement history');
  }
  apply(f,changes);
  assert.equal(f.students[2].status,'Graduated');
  assert.equal(f.students[2].completionYear,'2026');
  assert.equal(f.students[2].classId,classId(9));
  for(const i of [0,1,3]){
    assert.equal(f.students[i].classId,f.moves[i].to);
    assert.equal(f.students[i].status,'Active');
    assert.equal(f.students[i].promotionYear,'2027');
    assert.equal(f.students[i].guardian,'private guardian');
  }
  assert.throws(()=>f.plan(),'Old preview must expire');
  f.classes[9].capacity=2; // Spare seats must not mask a second promotion.
  assert.throws(()=>f.plan([change(f.students[0],classId(9))],true),'Do not advance twice in one school year');
}
console.log('PASS class sequence, graduation, capacity-safe order, private history, unchanged preview and repeat protection.');
{
  const f=fixture();
  const extra=pupil('another',7);f.students.push(extra);f.classes[7].capacity=2;
  f.moves.push(change(extra,classId(8)));
  assert.throws(()=>f.plan(f.moves,true),'A hard room limit must stand');
  f.classes[8].capacityBasis='Imported register count';
  const preview=f.plan();
  assert.equal(preview.needs.length,1);
  assert.equal(preview.needs[0].rev,f.classes[8]._rev);
  assert.equal(preview.needs[0].previous,1);
  assert.equal(preview.needs[0].required,2);
  assert.equal(preview.changes.length,0,'Require separate seat confirmation');
  const confirmed=f.plan(f.moves,true);
  const seats=confirmed.changes.filter(x=>x.kind==='classes');
  assert.equal(confirmed.changes[0].kind,'classes');
  assert.equal(seats.length,1);assert.equal(seats[0].record.id,classId(8));
  assert.equal(seats[0].record.capacity,2,'Expand only to the final cohort after departures');
  apply(f,confirmed.changes);
}
console.log('PASS confirmed provisional seat changes and protection of fixed room capacities.');
function reject(label,setup){
  const f=fixture();const requested=setup(f)||f.moves;
  assert.throws(()=>f.plan(requested,true),err=>err.name==='Error',label);
}
reject('Repeated learner',f=>[...f.moves,f.moves[0]]);
reject('Out-of-date record',f=>{f.students[0]._rev++});
reject('Different starting class',f=>{f.moves[0].from=classId(5)});
reject('No matching learner',f=>{f.moves[0].id='missing'});
reject('No destination',f=>{f.moves[0].to='missing'});
reject('Early graduation',f=>[change(f.students[0],'graduated')]);
reject('Same class',f=>[change(f.students[0],classId(7))]);
reject('Non-administrator',f=>{f.ctx.user.role='teacher'});
reject('No write access',f=>{f.ctx.can=()=>false});
reject('Restricted operator',f=>{f.ctx.user.isSample=true});
reject('Restricted class',f=>{f.classes[3]._sample=true});
reject('Restricted student',f=>[change(f.students[7],classId(2))]);
reject('In residence',f=>{f.db.boarding.push({studentId:'senior',status:'In residence'})});
for(const i of [4,5,6])reject('Inactive learner '+i,f=>[change(f.students[i],i===4?'graduated':classId(i===5?9:8))]);
console.log('PASS stale, invalid, duplicate, restricted, inactive and residential cases rejected.');
{
  const f=fixture();
  const down=(id,to)=>({...change(f.students[id],classId(to)),reason:'Placement review by the head teacher'});
  const demote=moves=>f.plan(moves,false,'2027','demote');
  const request=down(0,6);
  assert.throws(()=>demote([down(0,8)]),'Cannot move up via demotion');
  assert.throws(()=>demote([down(0,7)]),'Cannot demote into the current class');
  assert.throws(()=>demote([down(1,7)]),'A full lower class cannot accept another learner');
  assert.throws(()=>demote([request,down(3,1)]),'Demotions are reviewed individually');
  assert.throws(()=>demote([{...request,reason:'  '}]),'Require an explanation');
  const {changes,needs}=demote([request]);
  assert.equal(needs.length,0);
  assert.equal(changes.length,2);
  apply(f,changes);
  assert.equal(f.students[0].classId,request.to);
  assert.equal(f.students[0].status,'Active');
  assert.equal(f.db.conduct[0].transition,'Demotion');
  assert.equal(f.db.conduct[0].studentId,request.id);
  assert(f.db.conduct[0].details.includes(request.reason));
}
console.log('PASS individual demotion, lower class, capacity, reason and student history.');
reject('Active school vehicle allocation',f=>{f.db.transport.push({studentId:'senior',status:'Active'})});
reject('Student admitted in target year',f=>{f.students[0].date='2027-01-03'});
reject('Already promoted for target year',f=>{f.students[0].promotionYear='2027'});
reject('History rights missing',f=>{f.ctx.can=k=>k!=='conduct'});
reject('Approval restricted to admin',f=>{f.ctx.user.role='director'});
reject('No class update authority for expansion',f=>{
  f.classes[8].capacityBasis='Imported register count';
  f.ctx.can=k=>k!=='classes';return [f.moves[0]];
});
reject('Restricted starting class',f=>{f.classes[8]._sample=true});
reject('Pupil moved after preview',f=>{f.students[1].classId=classId(5)});
reject('Pupil missing after preview',f=>{f.students.splice(0,1)});
reject('Unrecognized source',f=>{f.classes[7].name='Unassigned'});
reject('Cannot skip grades',f=>[change(f.students[0],classId(9))]);
reject('Empty preview',()=>[]);
{
  const f=fixture();
  for(const year of ['2025','2028','20X7',''])assert.throws(()=>f.plan(f.moves,false,year));
  f.db.boarding.push({studentId:'senior',status:'Checked out'});
  f.db.transport.push({studentId:'senior',status:'Inactive'});
  const p=f.students[2];p.promotionYear='2026';
  const original=change(p,'graduated');
  const completion=f.plan([original]);
  apply(f,completion.changes);
  const restore=req=>f.plan(req,false,'2027','restore');
  const intended=change(p,p.classId);
  assert.throws(()=>restore([change(p,classId(8))]),'Cannot change the final class during a restoration');
  assert.throws(()=>restore([intended,intended]),'Restore individually');
  assert.throws(()=>restore([{...intended,rev:original.rev}]),'Require a fresh revision');
  assert.throws(()=>restore([change(f.students[0],classId(7))]),'Cannot restore an active learner');
  f.students.push(pupil('new-finalist',9));
  assert.throws(()=>restore([intended]),'Restoration cannot displace another learner');
  f.students.pop();
  const result=restore([intended]);
  apply(f,result.changes);
  assert.equal(p.status,'Active');assert.equal(p.classId,classId(9));
  assert.equal(p.completionYear,'');assert.equal(p.promotionYear,'2026');
  assert.deepEqual(f.db.conduct.map(x=>x.transition),['Graduation','Reinstatement']);
  assert.notEqual(f.db.conduct[0].batch,f.db.conduct[1].batch);
  assert.throws(()=>restore([intended]),'Never replay a restoration');
}
console.log('PASS year boundaries, stale revisions, transport, admission dates, role limits and audited P7 reinstatement.');
