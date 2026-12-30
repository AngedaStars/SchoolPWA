'use strict';
// Exercise the portal's mark calculations offline, with invented records only.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync(process.argv[2]||__dirname+'/../docs/modules.js','utf8');
const start=src.indexOf('const study ='), end=src.lastIndexOf('\n  return {',src.indexOf('\n})();',start));
assert.ok(start>=0&&end>start,'Study module location');
const per={year:'2026',term:'Term 1'}, classes=['a','b'].map(id=>({id,name:'Primary 6 '+id,subjects:'English, Maths, Science, Music'}));
const students=['a','a','a','b'].map((classId,i)=>({name:'Example '+i,id:'s'+i,code:'ID'+i,classId,status:'Active'}));
const marks=['English','Maths','Science','Music'].map((subject,i)=>({...per,id:'m'+i,studentId:'s0',classId:'a',subject,caParts:[80,90],ca:85,exam:80,comment:''}));
marks.push({...per,id:'m4',classId:'a',studentId:'s1',subject:'English',caParts:[0,null],ca:null,exam:null,comment:''},
  {...per,id:'m5',classId:'b',studentId:'s3',subject:'Maths',caParts:[99,99],ca:99,exam:99,comment:''},
  {...per,year:'2025',id:'old',classId:'a',studentId:'s3',subject:'Maths',ca:30,exam:40,comment:''});
const data={classes,students,marks,grading:[{...per,caTypes:['Test A','Test B'],weight:30,thresholds:[80,70,65,60,55,50,45,40,0]}]};
const user={role:'admin'};
const scope={classId:'a',academic:'matrix',term:'2026-Term 1',examSet:'final',subjects:['English'],subject:'English'};
let posted=[];
const context={db:data,user,config:()=>per,byId:(kind,id)=>data[kind].find(v=>v.id===id),document:{addEventListener(){}},
  esc:v=>String(v??'').replace(/</g,'&lt;'),sampleRow:()=>false,can:()=>true,uid:()=>'new-row',toast:msg=>msg,confirm:()=>true,
  commit:rows=>{posted=rows;return true;},scope,
  testStreams:()=>data.classes,testDivision:(sum,n)=>sum===4&&n===4?'I':'Unconfigured'};
// Supply the two selected streams and one illustrative band without touching school preferences.
const body=src.slice(start,end).replace(/function (examCohort|examSubjects)\(\)\{/g,'function $1(){ const streamClasses=testStreams, divisionFor=testDivision;');
const api=vm.runInNewContext(body+`
  s=scope;
  return {examCohort,examFilters,examPage,saveMarks,output:()=>output};
})();study`,context);
let group=api.examCohort();
assert.equal(group.list.length,4);
assert.equal(group.list[0].sum,326);
assert.equal(group.list[0].average,81.5);
assert.equal(group.list[0].division,'I');
assert.equal(group.list[1].aggregate,null);
assert.equal(group.list[1].items.get('English').missing,'Test B, Exam');
assert.equal(group.list[2].items.get('Science').missing,'Test A, Test B, Exam');
assert.equal(group.list[3].attempted,1);
scope.examSet='part0';group=api.examCohort();
assert.equal(group.list[1].items.get('English').grade.score,0);
assert.equal(group.list[1].items.get('English').grade.grade,'F9');
for(const tab of ['performance','subject','matrix','missing','divisions']){
  scope.academic=tab;api.examFilters();const html=api.examPage();
  assert.match(html,/<table/);assert.ok(api.output()?.printBody.includes('<table'));
  if(tab==='performance'){
    const english=api.output().rows[1];assert.equal(english[0],'English');
    assert.deepEqual([...english.slice(10)],[2,2,80,40,80,0]);
  }
}
scope.term='2025-Term 1';scope.examSet='final';group=api.examCohort();
assert.equal(group.list.length,1);assert.equal(group.list[0].pupil.id,'s3');assert.equal(group.list[0].cls.id,'a');
scope.term='2026-Term 1';Object.assign(user,{role:'teacher',name:'Example Teacher',classIds:['a','b'],subjects:['@a/English','@b/Maths']});
group=api.examCohort();
assert.equal(group.list[0].items.size,1);assert.equal(group.list[0].division,'Limited access');
assert.equal(group.list[3].items.get('Maths').grade.score,99);
assert.equal(group.list[3].items.has('English'),false);
console.log('PASS per-set grades, zero, missing marks, divisions, multi-stream summaries, exports, earlier periods and assignment scopes');
(async()=>{
  const fields={part0_0:'80',part1_0:'90',exam0:'80',comment0:'',part0_1:'0',part1_1:'',exam1:'',comment1:'',part0_2:'36.5',part1_2:'',exam2:'',comment2:''};
  assert.equal(await api.saveMarks(fields),true);assert.equal(posted.length,1);assert.equal(posted[0].record.initials,'ET');
  assert.deepEqual([...posted[0].record.caParts],[36.5,null]);assert.equal(posted[0].record.ca,null);assert.equal(posted[0].record.score,null);
  fields.part1_2='38';fields.exam2='40';await api.saveMarks(fields);
  assert.equal(posted[0].record.ca,37.3);assert.equal(posted[0].record.score,39.2);
  fields.part1_2='100.2';posted=[];assert.match(await api.saveMarks(fields),/0 to 100/);assert.equal(posted.length,0);
  scope.subject='Maths';assert.match(await api.saveMarks(fields),/cannot/);assert.equal(posted.length,0);
  console.log('PASS partial CA save, component average, weighted rounding, invalid and unassigned writes blocked');
})().catch(error=>{console.error(error);process.exitCode=1});
