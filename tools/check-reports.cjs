'use strict';
// Offline report checks. Use invented records and simulate per-learner print decisions.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync(process.argv[2]||__dirname+'/../docs/modules.js','utf8');
const first=src.indexOf('const study ='),last=src.lastIndexOf('\n  return {',src.indexOf('\n})();',first));
assert.ok(first>=0&&last>first,'Cannot locate the study module.');
const per={year:'2026',term:'Term 1'},subjects=['Maths','English','Music','Science'];
const pupils=['Example One','Example Two'].map((name,i)=>({id:'p'+i,code:'ID'+i,name,classId:'c',status:'Active'}));
const cls={id:'c',name:'Example class',subjects:subjects.join(', ')};
const marks=pupils.flatMap((p,i)=>subjects.map((subject,j)=>({...per,studentId:p.id,classId:'c',subject,
  ca:i===1&&j===0?0:80,exam:i===1&&j===1?null:90,comment:'Check <units>',initials:'AB'})));
const db={students:pupils,classes:[cls],attendance:[],marks,grading:[{...per,weight:30,thresholds:[80,70,65,60,55,50,45,40,0],divisionBands:[12,23,29,34]}]};
const state={academic:'reports',classId:'c',studentId:'p0',term:'2026-Term 1'};
const user={role:'teacher',classIds:['c']};
let assigned=true,changed=false;
const prints=[],requested=[];
const panel={dataset:{},isConnected:true};
const tools={querySelector(q){return this.innerHTML.includes(q.slice(1,-1));}};
const html=v=>String(v??'').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const fakeCloud={
  reportNotes:async c=>({canClass:assigned,canHead:false,notes:[{studentId:'p0',classComment:c.mode+' comment <draft>'}]}),
  teacherCard:async c=>{
    if(c.print)requested.push(c.studentId);
    if(c.print&&changed&&c.studentId==='p1')throw Error('Assignment changed');
    return {...c,marks:marks.filter(x=>x.studentId===c.studentId),canPrint:assigned};
  }
};
const ctx={db,state,user,Cloud:fakeCloud,config:()=>per,byId:(key,id)=>db[key].find(r=>r.id===id),route:'academics',
  $:key=>key==='#teacherCard'?panel:key==='#teacherPrint'?tools:null,esc:html,badge:html,icon:()=>'',sampleRow:()=>false,
  sees:()=>true,can:()=>true,confirm:()=>true,enforceIdle:()=>false,document:{addEventListener(){}},CREST:'icon-192.png',
  recordName:p=>p.name,fmtDate:v=>v,today:()=>'2026-02-20',printDoc:(title,body)=>prints.push({title,body})};
const study=vm.runInNewContext(src.slice(first,last)+'\n  s=state;return {fetchTeacherCard,reportPage};\n})();study',ctx);
(async()=>{
  assert.match(study.reportPage(),/teacherCard/);
  await study.fetchTeacherCard();
  assert.match(panel.innerHTML,/87%/);
  assert.match(panel.innerHTML,/end comment &lt;draft&gt;/);
  assert.match(panel.innerHTML,/Check &lt;units&gt;/);
  assert.match(tools.innerHTML,/rc-batch/);
  state.academic='mini';
  await study.fetchTeacherCard();
  assert.match(panel.innerHTML,/Midterm report card/);
  assert.match(panel.innerHTML,/80%/);
  assert.match(panel.innerHTML,/mid comment/);
  state.academic='reports';assigned=false;
  await study.fetchTeacherCard();
  assert.doesNotMatch(tools.innerHTML,/rc-batch|rc-edit/);
  await study.fetchTeacherCard('class');
  assert.equal(requested.length,0);
  assigned=true;changed=true;
  await study.fetchTeacherCard();
  await study.fetchTeacherCard('class');
  assert.deepEqual(requested,['p0','p1']);
  assert.equal(prints.length,0);
  assert.match(panel.innerHTML,/Assignment changed/);
  changed=false;
  await study.fetchTeacherCard();
  await study.fetchTeacherCard('class');
  assert.deepEqual(requested,['p0','p1','p0','p1']);
  assert.equal(prints.length,1);
  assert.equal((prints[0].body.match(/class="st-card rc-card"/g)||[]).length,2);
  assert.match(prints[0].body,/Pending/);
  assert.match(prints[0].body,/<td>0<\/td>/);
  console.log('PASS end and midterm scores, separate comments, escaping, view-only access, complete and interrupted class printing, pending marks and zero.');
})().catch(e=>{console.error(e);process.exitCode=1;});
