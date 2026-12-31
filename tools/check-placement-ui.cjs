'use strict';
// Run the real placement UI handlers against a small, in-memory register.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const read=file=>fs.readFileSync(__dirname+'/../'+file,'utf8');
const start='const Promotions = (() => {',end='// End of school promotions';
const source=read('docs/modules.js');
const first=source.indexOf(start),last=source.indexOf(end,first);
assert(first>=0&&last>first,'Placement module not found');
const script=new vm.Script(source.slice(first,last)+'\n;Promotions',{filename:'placements.js'});
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const tags=html=>html.match(/<input\b[^>]*>/g)||[];
const attr=(tag,key)=>tag?.match(new RegExp('\\b'+key+'="([^"]*)"'))?.[1];
const checked=tag=>/\schecked(?:\s|=|>)/.test(tag);
function ui(){
  const room=(n,seats)=>({id:'c'+n,name:'P.'+n,capacity:seats,_rev:n});
  const pupil=(id,n,fields={})=>({id,name:'Pupil '+id,code:'No-'+id,status:'Active',classId:'c'+n,_rev:23,...fields});
  const db={classes:[room(5,3),room(6,1),{...room(7,1),capacityBasis:'Imported register count'}],
    students:[pupil('a',5),pupil('b',6,{gender:'Female',category:'Day'}),pupil('c',7,{category:'Boarding'}),
      pupil('d',7,{status:'Graduated',completionYear:'2025'}),pupil('e',5,{_sample:true}),pupil('f',5,{status:'Withdrawn'}),
      pupil('g',6,{gender:'Male',category:'Boarding'})],
    conduct:[],boarding:[],transport:[],feeimports:[]};
  db.classes[1].capacity=2;
  const events={},saves=[],messages=[],byId=(kind,id)=>db[kind].find(p=>p.id===id);
  let api,serial=0,html='',dialogHtml='',form;
  const counter={innerHTML:''},grid={scrollTop:0},panel={querySelector:()=>grid,innerHTML:''};
  const dialog={addEventListener(){},removeEventListener(){},querySelectorAll(){return []}};
  const context={db,byId,scopeVersion:3,route:'promotions',mode:'cloud',busy:false,
    user:{id:'staff',role:'admin'},can:()=>true,sees:()=>true,sampleRow:p=>!!p?._sample,
    today:()=> '2026-12-31',config:()=>({year:'2026',term:'Term 3'}),uid:()=> 'log-'+(++serial),
    esc,classNameOf:id=>byId('classes',id)?.name,action:(k,s)=>esc(s),badge:esc,
    pageHead:(h,p,b)=>h+p+b,options:items=>items.map(x=>esc(Array.isArray(x)?x[1]:x)).join(' '),
    document:{addEventListener:(k,fn)=>{events[k]=fn}},
    $:id=>({'#prCount':counter,'#prContent':panel,'#reviewMoves':form,'#dialog':dialog})[id],
    toast:m=>messages.push(m),enforceIdle:()=>false,confirmDo:(t,b,cb)=>cb(),
    go:(route,params)=>{assert.equal(route,'promotions');show(params)},render:()=>show(),
    modal(title,body){
      dialogHtml=body;
      const button={disabled:false},err={textContent:''},elements={};
      for(const tag of tags(body))if(attr(tag,'name'))elements[attr(tag,'name')]={checked:checked(tag)};
      form={isConnected:true,elements,err,querySelector:s=>s==='.pr-error'?err:button};
    },
    async commit(changes){saves.push(JSON.parse(JSON.stringify(changes)));return true}
  };
  api=script.runInNewContext(context);
  function show(params){html=api.page(params);panel.innerHTML=html;return html}
  function click(pr,pid=''){
    const b={dataset:{pr,pid}};
    events.click({target:{closest:s=>s==='[data-pr]'?b:null}});
  }
  const change=(dataset,value='',on=true)=>events.change({target:{dataset,value,checked:on,closest:s=>s==='#promotionPanel'}});
  const search=value=>events.input({target:{id:'prSearch',value}});
  function toggle(person,attribute,value,on=true){
    const tag=field(person,attribute,value);
    assert(tag&&attr(tag,'type')==='checkbox','Expected checkbox for '+[person,attribute,value]);
    assert.notEqual(checked(tag),on,'Toggle must represent a change');
    change({person,attribute},value,on);
  }
  function field(p,k,v){return tags(panel.innerHTML).find(t=>attr(t,'data-person')===p&&attr(t,'data-attribute')===k&&attr(t,'value')===v)}
  const picked=()=>tags(panel.innerHTML).filter(t=>attr(t,'data-pick')&&checked(t)).map(t=>attr(t,'data-pick')).sort();
  const approve=key=>{assert(form?.elements[key],'Missing approval '+key);form.elements[key].checked=true};
  const submit=async()=>{assert(form?.onsubmit,'Review form expected. '+messages.join(', '));await form.onsubmit({preventDefault(){}})};
  return {show,api,db,context,events,counter,click,change,search,toggle,field,picked,approve,submit,saves,messages,
    body:()=>panel.innerHTML,review:()=>dialogHtml,error:()=>form?.err.textContent};
}
async function run(){
  {
    const t=ui(),html=t.show();
    for(const id of ['move','past','details'])assert(html.includes('data-pid="'+id+'"'));
    assert(!/Pupil [def]/.test(html),'Only active official pupils should be shown');
    t.click('tab','past');
    assert.match(t.body(),/Pupil d/);assert.match(t.body(),/2025/);
    assert.doesNotMatch(t.body(),/Pupil [abcefg]/);
    t.click('tab','move');assert.deepEqual(t.picked(),[]);
    t.change({pick:'b'},'',true);assert.deepEqual(t.picked(),['b']);
    t.change({pick:'b'},'',false);assert.deepEqual(t.picked(),[]);
    t.click('promote','b');assert.deepEqual(t.picked(),['b'],'Individual action preselects exactly one learner');
    t.click('review');assert.match(t.review(),/Pupil b/);assert.doesNotMatch(t.review(),/Pupil [acg]/);
    assert.equal(t.saves.length,0);
  }
  {
    const t=ui();t.show();
    t.change({pref:'classId'},'c5');t.click('select');assert.deepEqual(t.picked(),['a']);
    t.change({pref:'classId'},'');assert.deepEqual(t.picked(),['a']);
    t.search('No-b');t.click('select');t.search('');assert.deepEqual(t.picked(),['a','b']);
    t.click('clear');assert.deepEqual(t.picked(),[]);
    t.click('select');assert.deepEqual(t.picked(),['a','b','g']);
    t.click('finish');assert.deepEqual(t.picked(),['a','b','c','g']);
    t.click('review');assert.match(t.review(),/2027/);assert.match(t.review(),/2026/);
    await t.submit();assert.equal(t.saves.length,0);
    t.approve('completers');await t.submit();assert.equal(t.saves.length,0);
    t.approve('expand');await t.submit();assert.equal(t.saves.length,1,t.error());
    const saved=t.saves[0];assert.equal(saved.length,9);
    assert.equal(saved[0].kind,'classes');assert.equal(saved[0].record.capacity,2);
    const updates=saved.filter(x=>x.kind==='students').map(x=>x.record);
    assert.deepEqual(updates.map(x=>x.id),['c','b','g','a']);
    assert.equal(updates[0].status,'Graduated');assert.equal(updates[0].completionYear,'2026');
    assert.equal(saved.filter(x=>x.kind==='conduct').length,4);
  }
  console.log('PASS tabs, single learner, visible selection, P7 confirmation and provisional seats.');
  {
    const t=ui();t.show();t.click('tab','details');
    assert.equal(tags(t.body()).filter(tag=>attr(tag,'data-person')==='a').length,4);
    assert(!checked(t.field('a','gender','Female'))&&!checked(t.field('a','gender','Male')));
    assert(checked(t.field('b','gender','Female'))&&checked(t.field('b','category','Day')));
    t.toggle('a','gender','Male');t.toggle('a','gender','Female');
    assert(!checked(t.field('a','gender','Male'))&&checked(t.field('a','gender','Female')));
    t.toggle('a','category','Boarding');t.toggle('a','category','Day');
    assert(!checked(t.field('a','category','Boarding'))&&checked(t.field('a','category','Day')));
    t.toggle('a','category','Day',false);
    assert(!checked(t.field('a','category','Day'))&&!checked(t.field('a','category','Boarding')));
    t.toggle('b','gender','Male');t.toggle('b','gender','Female');
    t.toggle('b','category','Day',false);t.toggle('c','gender','Female');t.toggle('c','gender','Female',false);
    t.click('confirmDetails');assert.match(t.review(),/Pupil a/);assert.match(t.review(),/Pupil b/);assert.doesNotMatch(t.review(),/Pupil [cg]/);
    await t.submit();assert.equal(t.saves.length,0);t.approve('verified');await t.submit();assert.equal(t.saves.length,1,t.error());
    assert.deepEqual(t.saves[0],[
      {kind:'students',record:{id:'a',_rev:23,gender:'Female'}},
      {kind:'students',record:{id:'b',_rev:23,category:''}}
    ]);
    assert.equal(t.db.students[0].gender,undefined,'Review must not mutate the in-memory record');
  }
  console.log('PASS exclusive pairs, clearing, restoring original details, approval and changed fields only.');
  {
    const t=ui();t.show();t.click('select');t.click('finish');t.click('review');
    t.approve('expand');t.approve('completers');t.db.classes[2]._rev++;
    await t.submit();assert.equal(t.saves.length,0);assert(t.error());
    const r=ui();r.context.user.role='director';const html=r.show();
    assert(html.includes('Pupil d'));assert(!html.includes('data-pick=')&&!html.includes('data-person='));
  }
  {
    const t=ui();t.show({tab:'details'});
    const pair=['Male','Female'].map(value=>({value,checked:false}));
    let marked=false;
    const row={querySelectorAll:s=>{assert.equal(s,'input[data-attribute="gender"]');return pair},
      classList:{toggle:(k,value)=>{assert.equal(k,'pr-selected');marked=value}}};
    const select=(n,on)=>t.events.change({target:{dataset:{person:'a',attribute:'gender'},
      closest:s=>s==='.pr-row'?row:s==='#promotionPanel',checked:on,value:pair[n].value}});
    select(0,true);assert.deepEqual(pair.map(x=>x.checked),[true,false]);
    select(1,true);assert.deepEqual(pair.map(x=>x.checked),[false,true]);
    assert(marked);assert.match(t.counter.innerHTML,/1 changed/);
    select(1,false);assert.deepEqual(pair.map(x=>x.checked),[false,false]);assert(!marked);
    assert.match(t.counter.innerHTML,/0 changed/);
    select(1,true);t.click('confirmDetails');t.approve('verified');
    t.db.students[0]._rev++;
    await t.submit();assert.equal(t.saves.length,0);assert(t.error());
  }
  {
    const t=ui();t.show({tab:'details'});
    t.toggle('c','category','Day');t.click('confirmDetails');t.approve('verified');
    t.db.boarding.push({status:'In residence',studentId:'c'});
    await t.submit();assert.equal(t.saves.length,0);assert(t.error());
  }
  console.log('PASS live row toggles, stale student and new residence checks at save.');
  console.log('PASS changed limits invalidate approval, read-only staff only see past learners.');
}
run().catch(err=>{console.error(err);process.exitCode=1});
