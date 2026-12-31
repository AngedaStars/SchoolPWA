'use strict';
// Exercise account merging and the per-record route offline with invented rows.
const fs=require('node:fs'), vm=require('node:vm'),assert=require('node:assert/strict');
const ui=fs.readFileSync(__dirname+'/../docs/modules.js','utf8');
const read=(a,b)=>{
 const i=ui.indexOf(a),j=ui.indexOf(b,i);
 assert(i>=0&&j>i);
 return ui.slice(i,j);
};
const api=vm.runInNewContext(read('const byName = (a,b) => String(a.name)', '  const reference = r =>')+
 read('  function combinedDirectory(', '  async function send(action, body=')+'\n({combinedDirectory,unlinkedParent})');
const normal={id:'school',name:'Z',role:'teacher',enabled:true};
const linked={id:'other',name:'A',role:'parent',enabled:true,classes:[],children:['Child'],revision:'1',email:'parent@example.test'};
const both=api.combinedDirectory([normal],[linked]);
assert.equal(both[0].linked,true);
assert.equal(both[1].linked,false);
assert.equal(api.unlinkedParent(both[0]),false);
assert.equal(api.unlinkedParent({...both[0],children:[]}),true);
assert.throws(()=>api.combinedDirectory([normal],[{...linked,id:'school'}]));
assert.throws(()=>api.combinedDirectory([],[{...linked,revision:null}]));
console.log('PASS unified directory, account boundaries, missing links and duplicate detection');
let administrator=true,calls=[];
const ctx={sampleRow:r=>!!r._sample,canSetMemberLogin:()=>administrator,can:()=>true,route:'students',
  byId:()=>({id:'one',_rev:8,_sample:true}),deleteSchoolUser:(r,page)=>calls.push([r,page])};
const forms=vm.runInNewContext(read('const isGraduateRow=', 'const graduateId=')+read('function campusCanEdit(', 'const CampusOps=')+
 read('function deleteRecord(', 'function facts(')+'\n({deleteRecord,linkedPerson,campusCanEdit})',ctx);
assert.equal(forms.campusCanEdit('students',{id:'past',status:'Graduated'}),false);
for(const kind of ['parents','students','teachers']){
 assert.equal(forms.linkedPerson(kind,{_sample:true}),true);
 assert.equal(forms.linkedPerson(kind,normal),false);
}
assert.equal(forms.linkedPerson('classes',{_sample:true}),false);
forms.deleteRecord('students','one');
assert.deepEqual(JSON.parse(JSON.stringify(calls)),[[{kind:'students',itemId:'one',revision:'8'},'students']]);
administrator=false;
forms.deleteRecord('students','one');
assert.equal(calls.length,1);
console.log('PASS only administrators can initiate linked user removal from the register');
