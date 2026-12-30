'use strict';
// Run offline with "node tools/check-three-sets.cjs [path/to/modules.js]".
// Exercise the actual study module with an in-memory roster. No network or school records.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync(process.argv[2] || __dirname + '/../docs/modules.js', 'utf8');
const start = source.indexOf('const study =');
const end = source.indexOf('\n})();', start);
const exposed = source.lastIndexOf('\n  return {', end);
assert.ok(start >= 0 && exposed > start && end > exposed, 'Locate the study module');

const now = {year:'2026', term:'Term 1'};
const before = {year:'2025', term:'Term 1'};
const names = ['Assessment One', 'Assessment Two', 'End of Term'];
const oldRules = {...before, weight:30, caTypes:[], thresholds:[80,75,70,60,56,50,40,31,0]};
const cls = {id:'a', name:'Primary 5 A', subjects:'English, Maths'};
const pupil = {id:'p', classId:cls.id, code:'P001', name:'Test Learner', status:'Active'};
const db = {classes:[cls], students:[pupil], marks:[], grading:[oldRules]};
const user = {role:'teacher', name:'Test Teacher', classIds:['a'], subjects:['@a/English']};
const state = {classId:'a', subject:'English', subjects:['English'], academic:'marks', term:'2026-Term 1', examSet:'final'};
let posted = [], allowRemoval = false, modalHTML = '';
const context = {
  db, state, user, config:()=>now, byId:(kind,id)=>db[kind].find(r=>r.id===id),
  can:key=>key==='marks'||user.role==='admin', uid:()=>'new', sampleRow:r=>!!r?._sample,
  commit:changes=>{ posted.push(...changes); return true; }, toast:text=>text, confirm:()=>allowRemoval,
  document:{addEventListener(){}}, esc:value=>String(value??''), badge:text=>text,
  icon:()=>'', avatar:()=>'', sampleLabel:()=>'', modal:(title,html)=>{modalHTML=html;}
};
// Expose private functions only in this test copy. Leave the production exports intact.
const body = source.slice(start,exposed) + '\n  s=state;\n  return {' +
  'ruleSet,consideredSets,consideredScore,markSheet,examFilters,examGrade,examMissing,liveMark,' +
  'templateHeaders,parseTemplate,editRules,saveRules,saveMarks,exportRows:()=>output.rows,' +
  source.slice(exposed+'\n  return {'.length,end);
const api = vm.runInNewContext(body+'\n})();study', context);
const currentRules = api.ruleSet();
const mark = (one,two,exam)=>({...now, caParts:[one,two], exam});
const labels = mode=>Array.from(api.consideredSets(now,cls,mode), s=>s.label);
const grade = m=>api.examGrade(m,currentRules,now,cls);
const missing = m=>api.examMissing(m,currentRules,now,cls);
assert.equal(currentRules.calculation,'mean3');
for (const sample of [true,false]) {
  cls._sample = sample;
  assert.deepEqual(labels('mid'), names.slice(0,2));
  assert.deepEqual(labels('end'), names);
  assert.deepEqual(Array.from(api.templateHeaders()).slice(5,-1), names);
}
const fractional = mark(70,70.1,70);
assert.equal(api.consideredScore(fractional,now,cls,'mid'),70.1);
assert.equal(api.consideredScore(fractional,now,cls,'end'),70, 'Round once after all three marks');
assert.equal(api.score({...fractional,ca:99,score:99}),70, 'Ignore cached means and scores');
assert.equal(api.score(mark(0,0,0)),0);
assert.equal(api.score(mark(100,100,100)),100);
assert.equal(api.score(mark(80,null,70)),null);
assert.equal(api.score(mark(80,60,null)),null);
assert.equal(api.score({...now,ca:70,exam:80}),null);
assert.equal(api.score({...before,ca:70,exam:80}),77, 'Earlier terms keep their saved weighting');
assert.equal(grade(mark(80,70,90)).grade,'D1');
assert.equal(missing(mark(null,50,null)),'Assessment One, End of Term');
state.examSet='mid';
assert.equal(grade(mark(80,70,null)).score,75);
assert.equal(grade(mark(80,null,90)),null);
assert.equal(missing(mark(80,null,90)),'Assessment Two');
state.examSet='part0';
assert.equal(grade(mark(0,null,null)).grade,'F9');
state.examSet='final';
console.log('PASS three equally weighted marks, midterm, zero, rounding, missing sets and saved legacy policies');

const sheet = api.markSheet();
assert.deepEqual(Array.from(api.exportRows()[0]),['Learner',...names,'Average %','Grade','Comment']);
assert.equal((sheet.match(/class="st-mark"/g)||[]).length,3);
assert.doesNotMatch(sheet,/name="ca0"/);
for (const name of names) assert.ok(api.examFilters().includes(name));
const template = Array.from(api.templateHeaders()).join(',');
const line = 'P001,Test Learner,Primary 5 A,English,Term 1 2026,0,,70.1,"Nice, work"';
const [loaded] = api.parseTemplate(template+'\n'+line);
assert.deepEqual(Array.from(loaded.ca),['0','']);
assert.equal(loaded.exam,'70.1');
assert.equal(loaded.comment,'Nice, work');
assert.throws(()=>api.parseTemplate(template.replace('Assessment One','CA')+'\n'+line), /headings/);
assert.throws(()=>api.parseTemplate(template+'\n'+line.replace('70.1','100.1')), /0 to 100/);
function preview(...values){
  const score={},grade={};
  const row = {
    querySelectorAll:()=>values.map(v=>({value:v??'',valueAsNumber:v,validity:{valid:true}})),
    querySelector:selector=>({'.st-score':score,'.st-grade':grade})[selector]
  };
  api.liveMark({closest:()=>row});
  return [score.textContent,grade.innerHTML];
}
assert.deepEqual(preview(70,70.1,70),[70,'C3']);
assert.deepEqual(preview(0,null,60),['—','—']);
console.log('PASS entry labels, export headings, CSV parsing, live score and grade preview');

const fields = (one='',two='',exam='',comment='')=>({
  part0_0:String(one), part1_0:String(two), exam0:String(exam), comment0:comment
});
async function save(values){
  posted=[];
  assert.equal(await api.saveMarks(values),true);
  assert.equal(posted.length,1);
  assert.equal(posted[0].kind,'marks');
  assert.ok(!posted[0].remove);
  db.marks=[posted[0].record];
  return db.marks[0];
}
async function unchanged(values,message){
  posted=[];
  const notice=await api.saveMarks(values);
  if(message)assert.match(notice,message);
  assert.equal(posted.length,0);
}
(async()=>{
  const partial=await save(fields(0));
  assert.deepEqual(Array.from(partial.caParts),[0,null]);
  assert.equal(partial.ca,null);
  assert.equal(partial.score,null);
  assert.equal(partial.initials,'TT');
  await unchanged(fields(0),/No marks/);
  const mid=await save(fields(70,70.1));
  assert.equal(mid.ca,70.1);
  assert.equal(mid.score,null);
  const complete=await save(fields(70,70.1,70,' Good '));
  assert.equal(complete.score,70);
  assert.equal(complete.comment,'Good');
  assert.equal(complete.id,partial.id);
  for(const bad of [-1,101,71.25,'x'])await unchanged(fields(70,bad,70),/0 to 100/);
  state.subject='Maths';
  await unchanged(fields(70,75,70),/cannot/);
  state.subject='English';
  await unchanged(fields()); // Cancel removal.
  allowRemoval=true;
  assert.equal(await api.saveMarks(fields()),true);
  assert.equal(posted[0].remove,true);
  console.log('PASS partial and complete saves, validity, assignment and deletion confirmation');

  const old={...now,id:'old',classId:'a',studentId:'p',subject:'English',ca:0,exam:80,comment:''};
  db.marks=[old];
  assert.match(api.markSheet(),/Previous combined CA · 0/);
  assert.deepEqual(Array.from(api.exportRows()[1]).slice(1,6),['','',80,'','']);
  await unchanged(fields('','',80),/No marks/);
  await unchanged(fields(),/preserve/);
  const revised=await save(fields(50,'',80));
  assert.equal(revised.legacyCa,0);
  assert.equal(revised.score,null);
  const final=await save(fields(50,65,80));
  assert.equal(final.score,65);
  assert.deepEqual(Array.from(api.reportMarks(final)),[50,65,80,0]);
  await unchanged(fields(),/preserve/);
  console.log('PASS combined CA retained separately, never inferred or removed');

  user.role='admin';
  api.editRules();
  assert.doesNotMatch(modalHTML,/name="(?:caTypes|weight)"/);
  assert.match(modalHTML,/name="gradePolicy"/);
  const values={D1:80,D2:75,C3:70,C4:60,C5:56,C6:50,P7:40,P8:31,F9:0,
    weight:'90',caTypes:'Quiz',showRank:'on',band0:12,band1:23,band2:29,band3:34};
  assert.match(await api.saveRules(values),/approval|approving/);
  assert.equal(posted.length,0);
  assert.equal(await api.saveRules({...values,gradePolicy:'Test approval'}),true);
  assert.equal(posted.length,1,'Threshold changes must not rewrite marks');
  assert.equal(posted[0].kind,'grading');
  const policy=posted[0].record;
  assert.equal(policy.calculation,'mean3');
  assert.equal(policy.weight,200/3);
  assert.deepEqual(Array.from(policy.caTypes),names.slice(0,2));
  assert.deepEqual(Array.from(policy.midSets),['part0','part1']);
  assert.deepEqual(Array.from(policy.divisionBands),[12,23,29,34]);
  console.log('PASS fixed assessment policy, grading controls and approval checks');
})().catch(error=>{ console.error(error); process.exitCode=1; });
