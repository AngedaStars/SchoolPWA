"use strict";
// Class registers, marks, learning records and the weekly timetable
// Keep the teacher's own schedule in memory only. Opening a register never starts a new timer.
const TeacherPeriods=(()=>{
 let owner=null,schedule=[],last=0,requested=false,termKey='';
 const active=()=>user?.role==='teacher'&&!user.isSample&&mode==='cloud';
 function accept(who,data,term){
  if(!active()||who!==user||!Array.isArray(data.week))return;
  owner=who.id;last=Date.now();termKey=term;
  const names=new Map(data.classes.map(c=>[c.id,c.name]));
  schedule=data.mine?data.week.filter(x=>x.teacherId===data.mine).map(x=>({...x,group:x.group||names.get(x.classId)||''})):[];
  paint()
 }
 function next(rows,now,base){
  let result=null;
  for(const x of rows){
   const day=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'].indexOf(x.day);
   if(day<0)continue;
   const delta=(day-asDate(base).getUTCDay()+7)%7;
   let date=x.date||dateOffset(delta,base);
   let when=Date.parse(date+'T'+x.start+':00+03:00');
   if(!x.date&&when<=now){date=dateOffset(7,date);when+=604800000}
   if(date.slice(0,4)!==String(x.year)||!(when>now)||result&&result.when<=when)continue;
   result={...x,date,when}
  }
  return result
 }
 function paint(){
  if(!active()||owner!==user.id||termKey!==config().year+'/'+config().term)return;
  const now=Date.now(),x=next(schedule,now,today()),box=$('#nextLesson'),bar=$('#lessonReminder');
  const minutes=x?Math.ceil((x.when-now)/60000):0;
  const label=x?[x.subject,x.group,x.room&&x.room!==x.group?x.room:'',x.start].filter(Boolean).join(' · '):'';
  if(box)box.innerHTML=x?'<div class="nextPeriod"><b>Next period · '+esc(x.date===today()?'Today':fmtDate(x.date))+'</b><br>'+esc(label)+'</div>':'';
  if(bar){
   const key=x&&minutes<=15?x.when+'/'+minutes+'/'+label:'';
   if(bar.dataset.period!==key){
    bar.dataset.period=key;
    bar.innerHTML=key?'<div class="phonePrompt"><b>'+esc(label)+' · Starts in '+minutes+' min</b>'+action('go:timetable','Timetable','','btn small')+'</div>':''
   }
  }
 }
 async function tick(){
  if(!active()){owner=null;schedule=[];last=0;return}
  if(document.hidden)return;
  const who=user,term=config().year+'/'+config().term;
  if(!requested&&(owner!==who.id||term!==termKey||Date.now()-last>=60000)){
   requested=true;
   try{accept(who,await Cloud.secure('bells-read',{term,personal:true}),term)}catch{}finally{requested=false}
  }
  paint()
 }
 setInterval(tick,20000);
 document.addEventListener('visibilitychange',tick);
 return {accept,tick,paint,next}
})();

const study = (() => {
  const gradeNames = ['D1','D2','C3','C4','C5','C6','P7','P8','F9'];
  const thresholdDefaults = [80,75,70,60,56,50,40,31,0];
  const termDefaults = {calculation:'mean3',thresholds:thresholdDefaults,weight:200/3,
    caTypes:['Assessment One','Assessment Two'],midSets:['part0','part1']};
  const threeSets = (rules=ruleSet()) => rules.calculation==='mean3';
  // Older combined marks cannot identify either separate assessment.
  const oldCA = m=>m?.legacyCa??(m?.caParts==null?m?.ca:null);
  const weekdays = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
  const statuses = ['Present','Late','Absent','Excused'];
  const round = n => Math.round(n * 10) / 10;
  const total = arr => arr.reduce((a, b) => a + b, 0);
  const mean = arr => arr.length ? Math.round(total(arr.map(n=>Math.round(n*10)))/arr.length)/10 : null;
  const pct = (n,d) => d ? round(100*n/d)+'%' : '—';
  function gradeScore(score,rules){
    if(!Number.isFinite(score)||score<0||score>100)return null;
    const idx=rules.thresholds.findIndex(n=>score>=n);
    return {score,grade:gradeNames[idx],points:idx+1};
  }
  function result(mark, rules) {
    if(threeSets(rules)){
      // Round once, after all three raw marks have been counted.
      if(!Array.isArray(mark?.caParts)||mark.caParts.length!==2)return null;
      return gradeScore(caAverage([...mark.caParts,mark.exam]),rules);
    }
    const w = rules.weight;
    if (!mark || (w && mark.ca == null) || (w !== 100 && mark.exam == null)) return null;
    const ca=mark.ca||0,exam=mark.exam||0;
    const score = Number.isInteger(w)&&Number.isInteger(ca*10)&&Number.isInteger(exam*10)
      ?Math.round(((ca*10)*w+(exam*10)*(100-w))/100)/10
      :round((ca*w+exam*(100-w))/100);
    return gradeScore(score,rules);
  }
  function attendanceStats(entries) {
    const [present,late,absent,excused] = statuses.map(s => entries.filter(x=>x.status===s).length);
    return {present,late,absent,excused,rate:pct(present+late,entries.length),count:entries.length};
  }
  function overlaps(a,b) {
    return a.id !== b.id && a.year === b.year && a.term === b.term && a.day === b.day &&
      (!a.date || !b.date || a.date === b.date) && a.start < b.end && b.start < a.end &&
      (a.teacherId === b.teacherId || a.classId === b.classId ||
       a.room.trim().toLowerCase() === b.room.trim().toLowerCase());
  }
  const options = (items, value) => items.map(i=>{
    const [v, text] = typeof i === 'string' ? [i, i] : Array.isArray(i) ? i : [i.id, recordName(i)];
    return '<option value="'+esc(v)+'"'+(value === v?' selected':'')+'>'+esc(text)+'</option>';
  }).join('');
  const field = (label, body) => '<label>'+esc(label)+body+'</label>';
  const select = (name,label,items,val) => field(label,`<select name="${name}" required>${options(items,val)}</select>`);
  const input = (name,label,type,val,extra='required') => field(label,`<input type="${type}" name="${name}" value="${esc(val??'')}" ${extra}>`);
  const filter = (key,label,items) => field(label,`<select data-study-filter="${key}">${options(items,s[key])}</select>`);
  const action = (key,label,ico,cls='',id='')=>`<button type="button" class="btn ${cls}" data-study="${key}" data-item="${esc(id)}">${ico?icon(ico,16):''}${esc(label)}</button>`;
  const submit = label=>`<button type="submit" class="btn primary">${icon('Check',17)}${esc(label)}</button>`;
  const exports = () => action('export','Export CSV','Download') + action('workbook','Excel','Download') + action('print','Print','Printer');
  const tabs = (key,items) => `<div class="tabs">${items.map(([v,l])=>`<button class="${s[key]===v?'active':''}" type="button" data-study="tab" data-tab="${key}" data-item="${v}">${l}</button>`).join('')}</div>`;
  const empty = text=>`<div class="empty">${esc(text)}</div>`;
  const table = (head,rows) => `<div class="tablewrap"><table><thead><tr>${head.map(h=>`<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.join('')}</tbody></table></div>`;
  const row = (cols,labels=[]) => '<tr>'+cols.map((c,i)=>'<td'+(labels[i]?' data-heading="'+esc(labels[i])+'"':'')+'>'+c+'</td>').join('')+'</tr>';
  const plainTable = data => table(data[0], data.slice(1).map(r=>row(r.map(x=>esc(x??'—')))));
  const person = x=>`<div class="bar st-person">${avatar(x)}<div><strong>${esc(x.name)}</strong><div class="muted small">${esc(x.code||'')}</div></div></div>`;
  const section = (title,body,buttons='') => `<section class="panel"><div class="pad bar between"><h2>${esc(title)}</h2><div class="bar">${buttons}</div></div>${body}</section>`;
  const toolbar = content=>`<div class="st-controls panel pad">${content}</div>`;
  const head = (title,subtitle,buttons='')=>`<div class="pagehead"><div><h1>${esc(title)}</h1><p class="muted">${esc(subtitle)}</p></div><div class="bar">${buttons}</div></div>`;
  const countTiles = entries=>`<div class="st-tiles">${entries.map(([l,n,color])=>`<div class="panel"><span class="muted small">${esc(l)}</span><b style="color:var(--${color||'ink'})">${esc(n)}</b></div>`).join('')}</div>`;
  const submitForm = (name,title,fields,label,wide=false)=>modal(title,`<form class="stack" data-study-form="${name}">${fields}<div class="actions">${submit(label)}</div></form>`,wide);
  const current = () => ({term:config().term,year:String(config().year)});
  const sameTerm = (x,period=current())=>x.term===period.term && String(x.year)===String(period.year);
  const periodLabel = (p=current()) => p.term+' · '+p.year;
  const availableClasses = ()=>db.classes.filter(c=>user.role!=='teacher'||user.classIds?.includes(c.id));
  const subjectsFor = c=>[...new Set((c?.subjects||'').split(',').map(t=>t.trim()).filter(Boolean))];
  const allowedSubject = (subject,classId=s.classId)=>user.role!=='teacher'||(subject!=='*'&&user.classIds?.includes(classId)&&
    user.subjects?.some(a=>a==='@'+classId+'/'+subject||
      (user.classIds.length===1&&!a.startsWith('@')&&a.trim().toLowerCase()===subject.toLowerCase())));
  const className = id=>byId('classes',id)?.name||'—';
  const teacherName = id=>byId('teachers',id)?.name||'—';
  const ruleSet = (p=current()) => (db.grading||[]).find(x=>sameTerm(x,p))||termDefaults;
  const gradePill = val=>val?badge(val.grade, val.points<=2?'green':val.points<=6?'blue':val.points<=8?'amber':'red'):'—';
  const classFilter = ()=>filter('classId','Class',availableClasses());
  const subjectFilter = ()=>filter('subject','Subject',s.subjects);
  const activeRoster = () => db.students.filter(x=>x.classId===s.classId&&x.status==='Active').sort((a,b)=>a.name.localeCompare(b.name));
  const shiftedDate = (base,n)=>{const dt=new Date(base+'T12:00:00Z');dt.setUTCDate(dt.getUTCDate()+n);return dt.toISOString().slice(0,10)};
  let s={}, output=null;
  function page(route,params={}) {
    const key=user.id+'/'+user.role+'/'+periodLabel()+'/'+scopeVersion;
    if (s.key!==key) s={key, date:today(), roll:'attendance', attendance:'daily', range:'7', academic:'marks', timetable:'class',teacher:'',kind:'',term:''};
    s.route=route;
    output=null;
    const classes=availableClasses();
    const student=byId('students',params?.studentId);
    if (student) {s.studentId=student.id; s.academic='reports'; s.classId=student.classId; s.term=periodId(current()); s.allStreams='';}
    if(route==='attendance'&&user.role==='teacher'&&!params?.classId&&!canRegisterClass(s.classId)&&s.lastPage!=='attendance'){
      s.classId=classes.find(c=>canRegisterClass(c.id))?.id||s.classId;
    }
    s.lastPage=route;
    if (params?.classId) s.classId=params.classId;
    if (params?.date && route==='attendance') s.date=params.date;
    if (!classes.some(c=>c.id===s.classId)) s.classId=classes[0]?.id||'';
    s.subjects=subjectsFor(byId('classes',s.classId)).filter(name=>allowedSubject(name));
    if (!s.subjects.includes(s.subject)) s.subject=s.subjects[0]||'';
    const body = route==='attendance'?attendancePage():route==='academics'?academicsPage():timetablePage();
    return '<div class="st-page">'+body+'</div>';
  }
  function outputData(title,rows,subtitle='') {
    output={title,rows,subtitle};
  }
  function rollRoster(){
    if(s.roll==='staffattendance') return db.teachers.filter(x=>!sampleRow(x)&&x.status==='Active'&&(!x.date||x.date<=s.date)).sort((a,b)=>a.name.localeCompare(b.name));
    if(s.roll==='rollcall') return db.students.filter(x=>!sampleRow(x)&&x.status==='Active'&&x.category==='Boarding'&&(!x.date||x.date<=s.date)).sort((a,b)=>a.name.localeCompare(b.name));
    return activeRoster().filter(p=>!p.date||p.date<=s.date);
  }
  const rollId = x=>s.roll==='staffattendance'?x.teacherId:x.studentId;
  const dayIndex = ()=>new Map((db[s.roll]||[]).filter(x=>x.date===s.date).map(x=>[rollId(x),x]));
  const writableRegister=()=>can(s.roll)&&(s.roll!=='attendance'||canRegisterClass(s.classId));
  function attendancePage() {
    const rolls=[['attendance','Class register'],['rollcall','Boarding roll call'],['staffattendance','Staff attendance']].filter(([k])=>k==='attendance'?sees(k):can(k));
    if(!rolls.length) rolls.push(['attendance','Class register']);
    if(!rolls.some(([k])=>s.roll===k))s.roll=rolls[0][0];
    const daily=s.attendance==='daily';
    const range= s.range==='term'?periodLabel():fmtDate(shiftedDate(s.date,1-Number(s.range)))+' – '+fmtDate(s.date);
    const filters=toolbar((rolls.length>1?filter('roll','Register',rolls):'')+
      (s.roll==='attendance'?classFilter():'')+
      (daily?'':filter('range','Period',[['7','Last 7 days'],['30','Last 30 days'],['term','Current term']]))+
      (daily||s.range!=='term'?field(daily?'Date':'Ending on',`<input type="date" data-study-filter="date" max="${today()}" value="${esc(s.date)}" required>`):''));
    const title=rolls.find(([k])=>s.roll===k)[1]+(s.roll==='attendance'?' · '+className(s.classId):'');
    const people=rollRoster();
    let content;
    if(!s.classId&&s.roll==='attendance')content=empty('No classes are available for this account.');
    else if(daily) content=people.length?dailyRegister(people,title):empty('No active names on this register.');
    else content=attendanceReport(title,range);
    return head('Attendance',periodLabel(),output?exports():'')+'<div class="stack">'+tabs('attendance',[['daily','Daily register'],['report','Attendance report']])+filters+content+'</div>';
  }
  function attendanceTiles(records,count) {
    const st=attendanceStats(records);
    return countTiles([['Attendance',st.rate,'blue'],['Present',st.present,'green'],['Late',st.late],['Absent',st.absent,'red'],['Excused',st.excused],...(count!=null?[['Unmarked',count-st.count]]:[])]);
  }
  function dailyRegister(people,title) {
    const map=dayIndex(), writable=writableRegister();
    const records=people.map(p=>map.get(p.id)).filter(Boolean);
    outputData(title,[['Name','ID','Date','Status','Reason'],...people.map(x=>[x.name,x.code,s.date,map.get(x.id)?.status||'Unmarked',map.get(x.id)?.reason||''])],fmtDate(s.date));
    const lines=people.map((x,i)=>{
      const r=map.get(x.id);
      const status= r?.status||'';
      if (!writable) return row([person(x),esc(status||'Unmarked'),esc(r?.reason||'—')]);
      return row([person(x),`<select class="st-status" aria-label="Attendance for ${esc(x.name)}" name="status${i}" data-value="${esc(status)}" required>${options([['','Unmarked'],...statuses],status)}</select>`,
      `<input aria-label="Reason for ${esc(x.name)}" class="st-reason" name="reason${i}" value="${esc(r?.reason||'')}" maxlength="140" ${status==='Excused'?'required':''} placeholder="${status==='Excused'?'Required':'Optional'}">`]);
    });
    const saveBtn=writable?submit('Save attendance'):'';
    const open=writable&&DeviceUI.available(s.roll,s.classId,s.date)?action('open-checkin','Open check-in','CalendarCheck'):'';
    const buttons=writable?open+(people.length>records.length?action('mark','Mark remaining present','CheckCheck'):'')+saveBtn:'';
    if(!writable)return '<div class="panel pad muted">View only. Only the administrator or the assigned class teacher can mark learner attendance.</div>'+attendanceTiles(records,people.length)+section(title,table(['Name','Status','Reason or note'],lines));
    return `<form data-study-form="daily" class="stack"><div id="st-counts">${attendanceTiles(records,people.length)}</div>
     ${section(title,table(['Name','Status','Reason or note'],lines)+(writable?'<div class="pad bar between"><span class="muted small">Late arrivals count towards attendance. Excused absences need a reason.</span>'+saveBtn+'</div>':''),buttons)}</form>`;
  }
  function updateRegister(form) {
    const fields=Array.from(form.querySelectorAll('.st-status'));
    fields.forEach(f=>{
      f.dataset.value=f.value;
      const note=form.elements.namedItem(f.name.replace('status','reason'));
      note.required=f.value==='Excused';
      note.placeholder=note.required?'Required':'Optional';
    });
    $('#st-counts').innerHTML=attendanceTiles(fields.filter(f=>f.value).map(f=>({status:f.value})),fields.length);
  }
  async function saveRegister(values) {
    if(!writableRegister())return toast('This register is read-only.');
    if (s.date>today()) return toast('Attendance dates cannot be in the future.');
    const map=dayIndex(), changes=[];
    for (const [i,p] of rollRoster().entries()){
      const prior=map.get(p.id), status=values['status'+i], reason=values['reason'+i]?.trim()||'';
      if (!statuses.includes(status)||(!reason&&status==='Excused')) return toast('Mark everyone and include reasons for excused absences.');
      if (status===prior?.status && reason===(prior.reason||''))continue;
      changes.push({kind:s.roll,record:{...current(),id:uid(),...prior,status,reason,date:s.date,...(s.roll==='staffattendance'?{teacherId:p.id}:{studentId:p.id,classId:p.classId})}});
    }
    return changes.length?commit(changes,'Attendance saved'):toast('This register is already up to date.');
  }
  function attendanceReport(title,range) {
    const start = shiftedDate(s.date,1-Number(s.range==='term'?1:s.range));
    const p=current();
    const live=s.range==='term'||s.date===today();
    const entries=(db[s.roll]||[]).filter(x=>(!live||s.roll==='staffattendance'||!graduateId(x.studentId))&&(s.range==='term'?sameTerm(x,p):x.date>=start&&x.date<=s.date)&&(s.roll!=='attendance'||x.classId===s.classId));
    if(!entries.length)return empty('No saved entries for this period.');
    const byPerson=new Map();
    for(const r of entries){
      if(!byPerson.has(rollId(r)))byPerson.set(rollId(r),[]);
      byPerson.get(rollId(r)).push(r);
    }
    const lookup=id=>byId(s.roll==='staffattendance'?'teachers':'students',id);
    const data=[['Name','Present','Late','Absent','Excused','Attendance'],...[...byPerson].map(([id,items])=>{
      const st=attendanceStats(items);
      return [lookup(id)?.name||id,st.present,st.late,st.absent,st.excused,st.rate];
    }).sort((a,b)=>a[0].localeCompare(b[0]))];
    const missing=entries.filter(r=>r.status==='Absent'&&!r.reason).sort((a,b)=>b.date.localeCompare(a.date));
    outputData(title,data,range);
    return attendanceTiles(entries)+ (missing.length?section('Unexplained absences',table(['Name','Date','Contact',''],missing.map(r=>{
      const p=lookup(rollId(r));
      return row([esc(p?.name||'—'),esc(fmtDate(r.date)),esc(p?.phone||'—'),s.roll!=='staffattendance'&&p&&!isGraduateRow(p)?action('alert','Prepare alert','MessageCircle','small',r.id):'']);
    }))):'')+section(range,plainTable(data));
  }
  function canPostAbsence(r) {
    return r && !graduateId(r.studentId) && can('messages') && !family() && ['attendance','rollcall'].includes(s.roll) &&
      r.status==='Absent' && !r.reason && !db.messages.some(x=>x.absenceRef===r.id&&x.absenceKind===s.roll);
  }
  async function postAbsence(id){
    const r=byId(s.roll,id), draft=$('#dialog .st-note');
    if(!canPostAbsence(r)||!draft||!byId('students',r.studentId))return toast('Check this absence or open the family inbox for earlier alerts.');
    if(!confirm('Post this alert to the family inbox for this pupil? All linked parent accounts can read it.'))return;
    return save('messages',{id:uid(),studentId:r.studentId,absenceRef:id,absenceKind:s.roll,absenceRevision:String(r._rev),from:'School',date:today(),details:draft.textContent},'Posted to the linked family inbox.');
  }
  function alertDraft(id) {
    const r=byId(s.roll,id), p=byId('students',r?.studentId);
    if (!p)return;
    const msg='Dear '+(p.guardian||'parent or guardian')+', '+p.name+' was marked absent at '+(s.roll==='rollcall'?'boarding roll call':'school')+' on '+fmtDate(r.date)+'. Please contact '+config().name+' to confirm the reason. Thank you.';
    const phone=String(p.phone||'').replace(/[^0-9+]/g,'');
    modal('Absence alert',`<div class="stack"><p>${esc(p.guardian||'Parent or guardian')} · ${esc(p.phone||'No phone recorded')}</p><p class="st-note">${esc(msg)}</p><p class="muted small">Review the text before sending it in your messaging app.</p>
      ${canPostAbsence(r)?'<p>The family inbox is available to linked parent accounts only. Confirm the guardian link before posting. This does not send an SMS.</p>':db.messages.some(x=>x.absenceRef===r.id&&x.absenceKind===s.roll)?'<p>This absence already has an inbox alert.</p>':''}
      <div class="actions">${canPostAbsence(r)?action('post-absence','Post to family inbox','Mail','primary',r.id):''}${action('copy','Copy text','Copy')}${phone?'<a class="btn primary" href="sms:'+phone+'?body='+esc(encodeURIComponent(msg))+'">Open SMS</a>':''}</div></div>`);
  }
  // Marks are percentages. Rounding occurs once, after weighting.
  const periodId = p=>p.year+'-'+p.term;
  // Keep the original mark inputs and names when a teacher changes the visible set,
  // learner or row order. A blank field and an actual zero have different meanings.
  function examFilters(){
    if(s.academic==='marks'){
      const fixed=threeSets(), parts=assessments().map((t,i)=>[String(i+1),fixed?t:'CA · '+t]);
      const cols=[['','All sets'],...(parts.length?parts:[['1','Continuous assessment']]),fixed?['3','End of Term']:[String(parts.length+2),'Exam']];
      return field('Exam set','<select data-exam-column>'+options(cols,'')+'</select>')+
        field('Find learner','<input type="search" data-exam-query autocomplete="off" placeholder="Name or student ID">')+
        field('Order by','<select data-exam-order>'+options([['name','Name A–Z'],['code','Student ID'],['pending','Incomplete first']],'name')+'</select>');
    }
    const sets=examSets();
    if(!sets.some(([key])=>s.examSet===key))s.examSet='final';
    let html=filter('examSet','Exam set',sets);
    if(['missing','subject'].includes(s.academic)){
      const subjects=examSubjects(), single=s.academic==='subject', key=single?'examSubject':'gapSubject';
      if(!subjects.includes(s[key]))s[key]=single?subjects[0]||'':'';
      html+=filter(key,'Subject',single?subjects:[['','All subjects'],...subjects]);
    }
    return html;
  }
  function examAdjustEntry(reset=false){
    const form=$('[data-study-form="marks"]'), picker=$('[data-exam-column]'), search=$('[data-exam-query]'), order=$('[data-exam-order]');
    if(!form||!picker||!search||!order)return;
    if(reset){picker.value='';search.value='';order.value='name';}
    const table=form.querySelector('table'), body=table.tBodies[0], rows=Array.from(body.rows);
    const query=search.value.trim().toLowerCase(), column=Number(picker.value), last=threeSets()?3:assessments().length+2;
    // Filtering keeps marks in the form and leaves the final score and comment visible.
    for(const tr of table.rows)for(let i=1;i<=last;i++)tr.cells[i].hidden=!!column&&i!==column;
    const read=(tr,selector)=>tr.cells[0].querySelector(selector)?.textContent||'';
    const keys=rows.map(tr=>{
      const name=read(tr,'strong'), code=read(tr,'.small');
      tr.hidden=!(name+' '+code).toLowerCase().includes(query);
      const target=column&&tr.cells[column].querySelector('input');
      const pending=target?target.value==='':tr.querySelector('.st-score').textContent==='—';
      return {tr,name,code,pending};
    });
    keys.sort((a,b)=>(order.value==='pending'?Number(b.pending)-Number(a.pending):order.value==='code'?a.code.localeCompare(b.code,'en',{numeric:true}):0)||a.name.localeCompare(b.name));
    keys.forEach(({tr},i)=>{if(tr!==body.rows[i])body.insertBefore(tr,body.rows[i]);});
    const shown=rows.filter(tr=>!tr.hidden).length;
    form.querySelector('[data-exam-count]').textContent=(shown?shown+' of '+rows.length+' learners shown.':'No matching learners.')+' Save applies to all edited rows and sets. Exports use saved marks.';
  }
  document.addEventListener('input',e=>{if(e.target.matches('[data-exam-query]'))examAdjustEntry();});
  document.addEventListener('change',e=>{if(e.target.matches('[data-exam-column],[data-exam-order]'))examAdjustEntry();});
  document.addEventListener('invalid',e=>{
    if(e.target.closest('[data-study-form="marks"]')&&e.target.closest('[hidden]'))examAdjustEntry(true);
  },true);

  function examSets(){
    const rules=ruleSet(period()), types=assessments(rules);
    return threeSets(rules)?
      [['final','Final average'],['mid','Midterm average'],...types.map((t,i)=>['part'+i,t]),['exam','End of Term']]:
      [['final','End of term · weighted'],['mid','Midterm report'],['ca','Continuous assessment'],...types.map((t,i)=>['part'+i,'CA · '+t]),['exam','Exam']];
  }
  function examGrade(mark,rules,per,cls){
    if(s.examSet==='final')return result(mark,rules);
    if(s.examSet==='mid'){
      const score=mark?consideredScore(mark,per,cls,'mid'):null;
      return gradeScore(score,rules);
    }
    const score=s.examSet.startsWith('part')?mark?.caParts?.[Number(s.examSet.slice(4))]:mark?.[s.examSet];
    return gradeScore(score,rules);
  }
  function examMissing(m,rules,per,cls){
    if(s.examSet==='exam')return threeSets(rules)?'End of Term':'Exam';
    if(s.examSet==='mid'){
      const sets=consideredSets(per,cls,'mid');
      return sets.filter(t=>!m||!Number.isFinite(t.read(m))).map(t=>t.label).join(', ')||'Check considered sets';
    }
    const types=assessments(rules);
    if(s.examSet.startsWith('part'))return types[Number(s.examSet.slice(4))];
    if(threeSets(rules)){
      const missing=types.filter((_,i)=>m?.caParts?.[i]==null);
      if(m?.exam==null)missing.push('End of Term');
      return missing.join(', ')||'Check mark';
    }
    const labels=[];
    if((s.examSet==='ca'||rules.weight>0)&&m?.ca==null){
      if(!types.length)labels.push('CA');
      else labels.push(...types.filter((_,i)=>m?.caParts?.[i]==null));
    }
    if(s.examSet==='final'&&rules.weight!==100&&m?.exam==null)labels.push('Exam');
    return labels.join(', ')||'Check mark';
  }
  function examClassSubjects(cls,per){
    const names=subjectsFor(cls);
    if(!sameTerm(per))for(const m of classMarks(cls.id))if(sameTerm(m,per)&&!names.includes(m.subject))names.push(m.subject);
    return names.filter(name=>allowedSubject(name,cls.id));
  }
  function examSubjects(){
    return [...new Set(streamClasses().flatMap(c=>examClassSubjects(c,period())))];
  }
  // Only include active pupils in the current register. Older classes use saved marks
  // for that period, so pupils who moved class aren't assigned to their new stream.
  function examCohort(){
    const per=period(), rules=ruleSet(per), classes=streamClasses(), people=new Map(db.students.map(p=>[p.id,p]));
    const visible=examSubjects(), list=[];
    for(const cls of classes){
      const subjects=examClassSubjects(cls,per);
      if(!subjects.length)continue;
      const restricted=subjectsFor(cls).some(name=>!subjects.includes(name));
      const entries=new Map();
      for(const m of classMarks(cls.id)){
        if(!sameTerm(m,per)||!subjects.includes(m.subject))continue;
        if(!entries.has(m.studentId))entries.set(m.studentId,new Map());
        entries.get(m.studentId).set(m.subject,m);
      }
      const roster=sameTerm(per)?db.students.filter(p=>p.classId===cls.id&&p.status==='Active'):
        Array.from(entries.keys(),id=>people.get(id)).filter(Boolean);
      for(const pupil of roster.sort((a,b)=>a.name.localeCompare(b.name))){
        const a=subjects.map(name=>{
          const m=entries.get(pupil.id)?.get(name), grade=examGrade(m,rules,per,cls);
          return {name,m,grade,missing:grade?'':examMissing(m,rules,per,cls)};
        });
        const good=a.filter(r=>r.grade), sum=round(total(good.map(r=>r.grade.score)));
        const complete=good.length===subjects.length, aggregate=complete&&!restricted?total(good.map(r=>r.grade.points)):null;
        const division=restricted?'Limited access':!complete?'Pending':divisionFor(aggregate,subjects.length,per);
        list.push({pupil,cls,items:new Map(a.map(r=>[r.name,r])),complete,aggregate,division,sum:good.length?sum:null,
          average:mean(good.map(r=>r.grade.score)),attempted:good.length,restricted});
      }
    }
    const name=classes.length===1?className(classes[0].id):classes.map(c=>className(c.id)).join(', ');
    const set=examSets().find(([key])=>key===s.examSet)?.[1]||'';
    const scope=[name,periodLabel(per),set].join(' · ');
    const note=[sameTerm(per)?'Active learners.':'Only learners with saved marks in this period are shown. Subject lists include current class subjects.',
      user.role==='teacher'?'Figures cover your assigned subjects only.':''].filter(Boolean).join(' ');
    return {list,rules,visible,scope,note,classes};
  }
  const examPercent=n=>n==null?'—':n+'%';
  const examInfo=text=>'<p class="st-help small muted">'+esc(text)+'</p>';
  function examOutput(title,c,blocks,extra=''){
    const sections=blocks.filter(b=>b&&b[1]?.length>1);
    if(!sections.length)return;
    const rows=sections.flatMap(([label,data],i)=>i?[[],[label],...data]:data);
    outputData(title+' · '+c.scope,rows,c.note);
    output.printBody='<div class="examPrint"><p>'+esc(c.note)+' '+esc(extra)+'</p>'+
      sections.map(([label,data])=>'<h2>'+esc(label)+'</h2>'+plainTable(data)).join('')+'</div>';
  }
  function examMatrix(c){
    const headers=['Learner','Student ID','Class',...c.visible,'Entered','Total','Mean %','Aggregate','Division'];
    const data=[headers,...c.list.map(r=>[r.pupil.name,r.pupil.code,r.cls.name,
      ...c.visible.map(subject=>{
        const entry=r.items.get(subject);
        return !entry?'N/A':entry.grade?entry.grade.score+' · '+entry.grade.grade:'—';
      }),r.attempted+' / '+r.items.size,r.sum,r.average,r.aggregate,r.division])];
    const details='Total and mean use entered marks. A dash means a mark is missing. N/A means the subject does not apply. Aggregates require all subjects.';
    examOutput('Class marksheet',c,[['Marks and grades',data]],details);
    const ready=c.list.filter(r=>r.complete).length;
    return countTiles([['Learners',c.list.length],['Complete',ready,'green'],['Incomplete',c.list.length-ready,'red'],['Subjects',c.visible.length]])+
      section('Class marksheet · '+c.scope,examInfo(c.note+' '+details)+plainTable(data));
  }
  function examGaps(c){
    const data=[['Learner','Student ID','Class','Subject','Missing marks']];
    let expected=0,affected=0;
    for(const r of c.list){
      let missing=false;
      for(const entry of r.items.values()){
        if(s.gapSubject&&entry.name!==s.gapSubject)continue;
        expected++;
        if(!entry.grade){
          data.push([r.pupil.name,r.pupil.code,r.cls.name,entry.name,entry.missing]);
          missing=true;
        }
      }
      if(missing)affected++;
    }
    const n=data.length-1;
    examOutput('Missing marks',c,[['Missing marks',data]]);
    return countTiles([['Expected marks',expected],['Entered',expected-n,'green'],['Missing',n,'red'],['Affected learners',affected]])+
      section('Missing marks · '+c.scope,examInfo(c.note+' A zero is a recorded mark. Blank scores still need attention.')+
        (n?plainTable(data):empty(expected?'All expected marks have been entered.':'No matching learners in this subject.')));
  }
  function examStats(records){
    const graded=records.filter(r=>r.grade), scores=graded.map(r=>r.grade.score);
    const counts=gradeNames.map(g=>graded.filter(r=>r.grade.grade===g).length);
    return {counts,scores,total:round(total(scores)),low:scores.length?Math.min(...scores):null,high:scores.length?Math.max(...scores):null,
      avg:mean(scores),missing:records.length-scores.length};
  }
  function examBars(items){
    return '<div class="examBars">'+items.map(([label,value])=>'<div><span>'+esc(label)+'</span><div aria-hidden="true"><i style="width:'+
      (value??0)+'%"></i></div><b>'+esc(examPercent(value))+'</b></div>').join('')+'</div>';
  }
  function examRing(entries,unit){
    const colours=['#832043','#247365','#cb8437','#8663a0','#d05e69','#536a82','#8299ac','#ac835f','#d08ca7'];
    const sum=total(entries.map(x=>x[1]));
    if(!sum)return empty('No recorded results yet.');
    let cursor=0;
    const arcs=entries.map(([,n],i)=>{
      if(!n)return '';
      const start=cursor, width=100*n/sum;cursor+=width;
      return '<circle cx="60" cy="60" r="48" fill="none" stroke="'+colours[i]+'" stroke-width="18" pathLength="100" stroke-dasharray="'+width+' 100" stroke-dashoffset="-'+start+'"/>';
    }).join('');
    return '<div class="examRing"><div class="donut"><svg viewBox="0 0 120 120" aria-hidden="true">'+arcs+'</svg><span><b>'+sum+'</b>'+esc(unit)+'</span></div><div class="examLegend">'+
      entries.map(([key,n],i)=>'<div><i style="background:'+colours[i]+'"></i>'+esc(key)+'<b>'+n+'</b><span>'+pct(n,sum)+'</span></div>').join('')+'</div></div>';
  }
  const examGradeChart=stats=>examRing([['Distinctions',total(stats.counts.slice(0,2))],['Credits',total(stats.counts.slice(2,6))],['Passes',total(stats.counts.slice(6,8))],['F9',stats.counts[8]]],'results');
  function examSubjectSheet(c){
    const list=c.list.filter(r=>r.items.has(s.examSubject));
    if(!list.length)return empty('No learners in this subject for the chosen period.');
    const parts=assessments(c.rules), entries=list.map(r=>r.items.get(s.examSubject)), stats=examStats(entries);
    const fixed=threeSets(c.rules), columns=fixed?[...parts,'End of Term']:[...parts.map(x=>'CA · '+x),'CA','Exam'];
    const data=[['Learner','Student ID','Class',...columns,'Selected %','Grade','Missing marks','Comment'],
      ...list.map((r,i)=>{const {m,grade,missing}=entries[i]; return [r.pupil.name,r.pupil.code,r.cls.name,...parts.map((_,j)=>m?.caParts?.[j]??''),...(fixed?[]:[m?.ca]),m?.exam,grade?.score,grade?.grade,missing,m?.comment||''];})];
    const grades=[['Grade','Count'],...gradeNames.map((g,i)=>[g,stats.counts[i]])];
    const title=s.examSubject+' marksheet';
    examOutput(title,c,[[title,data],['Grade counts',grades]]);
    return countTiles([['Attempted',stats.scores.length],['Missing',stats.missing,'red'],['Mean',examPercent(stats.avg)],['Highest',examPercent(stats.high),'green'],['Lowest',examPercent(stats.low)]])+
      section(title+' · '+c.scope,examInfo(c.note+' The selected percentage and grade reflect the exam set filter.')+plainTable(data))+
      '<div class="grid2">'+section('Grade distribution',examGradeChart(stats))+section('Grade counts',plainTable([gradeNames,stats.counts]))+'</div>';
  }
  function examPerformance(c){
    const records=c.list.flatMap(r=>[...r.items.values()]), all=examStats(records);
    const stats=c.visible.map(name=>[name,examStats(c.list.map(r=>r.items.get(name)).filter(Boolean))]);
    const data=[['Subject',...gradeNames,'Missed','Attempted','Total','Mean %','Highest','Lowest'],
      ...stats.map(([name,a])=>[name,...a.counts,a.missing,a.scores.length,a.scores.length?a.total:null,a.avg,a.high,a.low])];
    const streams=[['Class','Learners','Entered','Missing','Mean %'],...c.classes.map(cls=>{
      const group=c.list.filter(r=>r.cls===cls), x=examStats(group.flatMap(r=>[...r.items.values()]));
      return [cls.name,group.length,x.scores.length,x.missing,x.avg];
    })];
    const details='Means use entered scores only. Missed counts blank marks for this set.';
    examOutput('Class performance',c,[['Subject analysis',data],['Class comparison',streams]],details);
    return countTiles([['Learners',c.list.length],['Entered',all.scores.length],['Missing',all.missing,'red'],['Mean',examPercent(all.avg)]])+
      '<div class="grid2">'+section('Subject means',examBars(stats.map(([name,a])=>[name,a.avg])))+
      section('Grade distribution',examGradeChart(all))+'</div>'+
      section('Subject analysis · '+c.scope,examInfo(c.note+' '+details)+plainTable(data))+
      (c.classes.length>1?section('Class comparison',examBars(streams.slice(1).map(r=>[r[0],r[4]]))+plainTable(streams)):'');
  }
  function examDivisions(c){
    const values=['I','II','III','IV','U','Pending','Unconfigured','Limited access'];
    const count=list=>values.map(v=>list.filter(r=>r.division===v).length);
    const counts=count(c.list), classified=total(counts.slice(0,5));
    const data=[['Class',...values,'Learners'],...c.classes.map(cls=>{
      const group=c.list.filter(r=>r.cls===cls);
      return [cls.name,...count(group),group.length];
    })];
    if(c.classes.length>1)data.push(['All selected',...counts,c.list.length]);
    const roster=[['Learner','Student ID','Class','Aggregate','Division'],...c.list.map(r=>[r.pupil.name,r.pupil.code,r.cls.name,r.aggregate,r.division])];
    const help='Pending means marks are missing. Unconfigured means this subject count or grading policy has no division bands. Limited access means some subjects are outside your assignment.';
    examOutput('Division analysis',c,[['By class',data],['By learner',roster]],help);
    return countTiles([['Learners',c.list.length],['Classified',classified,'green'],['Pending',counts[5]],['Outside scope',counts[6]+counts[7]]])+
      section('Division distribution · '+c.scope,examInfo(c.note+' '+help)+examRing(values.map((v,i)=>[v,counts[i]]).filter(e=>e[1]),'learners')+plainTable(data))+
      section('Learner results',plainTable(roster));
  }
  function examPage(){
    const cohort=examCohort();
    if(!cohort.visible.length)return empty('No subjects are available for this class and assignment.');
    if(!cohort.list.length)return empty(sameTerm(period())?'No active learners in this class.':'No saved results for this class and period.');
    const renderView={matrix:examMatrix,missing:examGaps,subject:examSubjectSheet,performance:examPerformance,divisions:examDivisions}[s.academic];
    return '<div class="stack examResults">'+renderView(cohort)+'</div>';
  }

  // Academic records use the school year, not the calendar year on the device.
  const reportViews=['reports','mini','comments'];
  const nurseryViews=['nursery','evaluation','nurseryReports'];
  const analysisViews=['matrix','missing','subject','performance','divisions'];
  const studyGroups=[
    ['Marks',[['marks','Enter marks'],['matrix','View marks'],['missing','Missing marks'],['subject','Subject marksheet'],['sets','Considered sets']]],
    ['Report cards',[['reports','End of term'],['mini','Midterm'],['comments','Report comments']]],
    ['Performance',[['performance','Class performance'],['divisions','Division analysis'],['trends','Trends & support']]],
    ['Nursery',[['nursery','Assessment'],['evaluation','Evaluation'],['nurseryReports','Nursery reports']]],
    ['Teaching',[['plans','Teaching & learning'],['syllabus','Syllabus'],['classTeachers','Class teachers']]]
  ];
  function academicNav(){
    const currentGroup=studyGroups.find(([,items])=>items.some(([key])=>key===s.academic))||studyGroups[0];
    const button=(key,label,chosen)=>'<button type="button" class="'+(chosen?'active':'')+'" aria-pressed="'+chosen+'" data-study="tab" data-tab="academic" data-item="'+key+'">'+esc(label)+'</button>';
    return '<div class="academicNav"><div class="tabs" role="group" aria-label="Academic areas">'+
      studyGroups.map(group=>button(group===currentGroup?s.academic:group[1][0][0],group[0],group===currentGroup)).join('')+
      '</div><div class="academicTools" role="group" aria-label="'+esc(currentGroup[0])+'">'+
      currentGroup[1].map(([key,label])=>button(key,label,s.academic===key)).join('')+'</div></div>';
  }
  const recordsByPupil=new WeakMap(), marksByClass=new WeakMap(), yearsByRegister=new WeakMap();
  function indexedRows(cache,rows,field,key){
    let groups=cache.get(rows);
    if(!groups){
      groups=new Map();
      for(const row of rows){
        const id=row[field];
        if(!groups.has(id))groups.set(id,[]);
        groups.get(id).push(row);
      }
      cache.set(rows,groups);
    }
    return groups.get(key)||[];
  }
  const pupilRows=(rows,id)=>indexedRows(recordsByPupil,rows,'studentId',id);
  const classMarks=id=>indexedRows(marksByClass,db.marks,'classId',id);
  function recordedYears(rows){
    if(!yearsByRegister.has(rows)){
      const years=new Set();
      for(const item of rows)if(/^\d{4}$/.test(item?.year))years.add(Number(item.year));
      yearsByRegister.set(rows,years);
    }
    return yearsByRegister.get(rows);
  }
  function academicPeriods(){
    const extra=user.role==='teacher'&&reportViews.includes(s.academic)&&s.reportOwner===s.studentId&&s.reportClass===s.classId?s.reportPeriods||[]:[];
    const year=Number(current().year),years=new Set([year,year-1,year-2]);
    for(const list of [db.marks,db.grading,extra])if(list?.length){
      for(const value of recordedYears(list))years.add(value);
    }
    return [...years].sort((a,b)=>b-a).flatMap(y=>[3,2,1].map(i=>({year:String(y),term:'Term '+i})));
  }
  const period=()=>academicPeriods().find(p=>periodId(p)===s.term)||current();
  const yearOptions=()=>[...new Set(academicPeriods().map(x=>x.year))];
  const termOptions=()=>academicPeriods().filter(p=>p.year===s.studyYear).map(p=>[periodId(p),p.term]);
  function studyPeriodFilters(){
    s.studyYear=period().year;
    return filter('studyYear','Year',yearOptions())+filter('term','Term',termOptions());
  }
  // Each stream is a separate class. Only explicitly linked levels can be combined.
  const levelKey=c=>c?.levelName?.trim()?JSON.stringify([sampleRow(c),c.levelName.trim().toLowerCase()]):'single/'+c?.id;
  const streamMembers=cls=>availableClasses().filter(c=>levelKey(c)===levelKey(cls));
  function streamClasses(){
    const cls=availableClasses().find(c=>c.id===s.classId);
    if(!cls)return [];
    return s.allStreams===levelKey(cls)&&analysisViews.includes(s.academic)?streamMembers(cls):[cls];
  }
  function streamFilter(combine=false){
    const classes=availableClasses(), currentClass=classes.find(c=>c.id===s.classId), groups=new Map();
    if(!currentClass)return classFilter();
    for(const cls of classes)if(!groups.has(levelKey(cls)))groups.set(levelKey(cls),cls);
    const key=levelKey(currentClass), members=streamMembers(currentClass);
    s.studyClass=groups.get(key).id;
    s.studyStream=combine&&s.allStreams===key?'':s.classId;
    const choices=[...groups.values()].map(c=>[c.id,c.levelName?c.levelName:recordName(c)]);
    const streams=members.map(c=>[c.id,c.stream||recordName(c)]);
    if(combine&&members.length>1)streams.unshift(['','All streams']);
    return filter('studyClass','Class',choices)+(members.length>1||currentClass.stream?filter('studyStream','Stream',streams):'');
  }
  function studyFilterChanged(key,value){
    if(key==='studyClass'&&availableClasses().some(c=>c.id===value)){
      s.classId=value;s.allStreams='';
    }else if(key==='studyStream'){
      const cls=byId('classes',s.classId), members=streamMembers(cls);
      if(value===''&&members.length>1&&analysisViews.includes(s.academic))s.allStreams=levelKey(cls);
      else if(members.some(c=>c.id===value)){s.classId=value;s.allStreams='';}
    }else if(key==='studyYear'){
      if(yearOptions().includes(value))s.term=periodId({term:period().term,year:value});
    }else s[key]=value;
    if((key==='term'||key==='studyYear')&&s.examSet?.startsWith('part'))s.examSet='final';
  }
  function divisionFor(points,subjectCount,per=period()){
    if(!Number.isFinite(points))return 'Pending';
    const limits=ruleSet(per).divisionBands;
    if(subjectCount!==4||!Array.isArray(limits)||limits.length!==4||
      limits.some((n,i)=>!Number.isInteger(n)||n<4||n>36||(i>0&&n<=limits[i-1])))return 'Unconfigured';
    const i=limits.findIndex(n=>points<=n);
    return i<0?'U':['I','II','III','IV'][i];
  }
  function assessmentSets(rules,cls){
    const parts=threeSets(rules)?termDefaults.caTypes:!sampleRow(cls)&&Array.isArray(rules.caTypes)?rules.caTypes:[];
    const sets=parts.length?parts.map((label,i)=>({key:'part'+i,label,read:m=>m?.caParts?.[i]??null})):
      [{key:'ca',label:'CA',read:m=>m?.ca??null}];
    return [...sets,{key:'exam',label:threeSets(rules)?'End of Term':'Exam',read:m=>m?.exam??null}];
  }
  function consideredSets(per,cls,mode){
    const rules=ruleSet(per),sets=assessmentSets(rules,cls);
    if(threeSets(rules))return mode==='end'?sets:sets.slice(0,2);
    if(mode==='end')return sets.filter(t=>t.key==='exam'?rules.weight!==100:rules.weight>0);
    const ca=sets.slice(0,-1), keys=rules.midSets;
    if(!Array.isArray(keys)||!keys.length)return ca;
    return sets.filter(t=>keys.includes(t.key)||(t.key==='ca'&&sampleRow(cls)&&keys.some(k=>k.startsWith('part'))));
  }
  function consideredScore(m,per,cls,mode){
    if(mode==='end')return result(m,ruleSet(per))?.score??null;
    return caAverage(consideredSets(per,cls,mode).map(t=>t.read(m)));
  }
  function fixedAssessmentTable(){
    return plainTable([['Assessment','Midterm average','Final average'],['Assessment One','½','⅓'],['Assessment Two','½','⅓'],['End of Term','—','⅓']]);
  }
  function consideredPage(){
    const cls=byId('classes',s.classId), rules=ruleSet(), bands=rules.divisionBands;
    const bandNote=Array.isArray(bands)&&bands.length===4?'Upper limits for four subjects · '+bands.map((n,i)=>['I','II','III','IV'][i]+' up to '+n).join(' · ')+'. Higher aggregates are U.':
      'Division bands are unset. An administrator or director can enter approved limits in Grading rules.';
    const scale=section('Grading scale',examInfo(bandNote)+plainTable([['Grade',...gradeNames],['Minimum %',...rules.thresholds]]));
    if(threeSets(rules)){
      return section('Considered sets · '+periodLabel(),
        examInfo('The midterm report averages Assessment One and Assessment Two. The final report averages those two marks and End of Term. Each assessment is out of 100.')+
        fixedAssessmentTable()+'<p class="pad small muted">A missing mark leaves its report average pending. A recorded zero counts in the average.</p>')+scale;
    }
    const mid=consideredSets(current(),cls,'mid'),sets=assessmentSets(rules,cls);
    return section('Midterm report',examInfo('These sets count equally. The score is pending until every mark is entered.')+
      plainTable([['Assessment','Included in midterm'],...sets.map(t=>[t.label,mid.some(x=>x.key===t.key)?'Yes':'No'])]))+
      section('End of term report',examInfo('The CA mean counts for '+rules.weight+'% and the exam counts for '+(100-rules.weight)+'%.')+
      plainTable([['Set','Share of the result'],...sets.map(t=>[t.label,t.key==='exam'?(100-rules.weight)+'%':rules.weight+'% across '+(sets.length-1)+' CA set(s)'])]))+scale;
  }
  function classTeachersPage(){
    const classes=availableClasses().sort((a,b)=>a.name.localeCompare(b.name,'en',{numeric:true}));
    const edit=canAssignTeacher();
    const headers=['Class','Level','Stream','Class teacher','Active learners'];
    const rows=classes.map(c=>[recordName(c),c.levelName||'—',c.stream||'—',
      c.teacherId?teacherName(c.teacherId):'Unassigned',db.students.filter(p=>p.classId===c.id&&p.status==='Active').length]);
    outputData('Class teachers',[headers,...rows],periodLabel());
    const grid=table(headers,rows.map((fields,i)=>{
      const c=classes[i],cells=fields.map(esc);
      if(edit)cells[3]='<div class="assignment"><select aria-label="Class teacher for '+esc(c.name)+'" data-class-teacher="'+esc(c.id)+'">'+teacherOptions(c)+'</select><small role="status"></small></div>';
      if(edit||c.teacherId)cells[3]='<div class="bar"><span data-assigned-face>'+teacherChip(c.teacherId)+'</span>'+cells[3]+'</div>';
      return row(cells);
    }));
    return section('Class teachers',examInfo('The assigned class teacher can mark learner attendance and print class reports. Subject permissions are managed separately under Settings.')+
      (edit?'<form class="stack" id="assignmentForm">'+grid+'<div class="pad bar between"><span role="status" id="assignmentStatus"></span><button type="submit" class="btn primary" disabled>Save assignments</button></div></form>':grid));
  }
  function academicsPage(){
    const key=s.academic, report=reportViews.includes(key), analysis=analysisViews.includes(key), nursery=nurseryViews.includes(key);
    const timed=report||analysis||nursery||key==='trends', entry=key==='marks';
    if(!academicPeriods().some(p=>periodId(p)===s.term))s.term=periodId(current());
    const controls=key==='classTeachers'?'':toolbar(streamFilter(analysis)+
      (entry||key==='syllabus'?subjectFilter():'')+(timed?studyPeriodFilters():'')+
      (entry||analysis?examFilters():'')+(key==='plans'?filter('kind','Record type',[['','All types'],...planTypes]):''));
    let content;
    if(!s.classId)content=empty('No classes are available for this account.');
    else if(['marks','plans','syllabus'].includes(key)&&!s.subject)content=empty('No subjects available. Check the class subjects and teaching permissions.');
    else if(entry)content=markSheet();
    else if(report)content=reportPage();
    else if(nursery)content=nurseryPage();
    else if(analysis)content=examPage();
    else if(key==='trends')content=performancePage();
    else if(key==='sets')content=consideredPage();
    else if(key==='classTeachers')content=classTeachersPage();
    else if(key==='syllabus')content=syllabusPage();
    else content=planPage();
    const rulesButton=(entry||key==='sets')&&can('grading')?action('rules','Grading rules','SlidersHorizontal'):'';
    return head('Academics',periodLabel(timed?period():current()),rulesButton+(output?exports():''))+
      '<div class="stack">'+academicNav()+controls+content+'</div>';
  }
  const markEntries = (p=current())=>new Map(classMarks(s.classId).filter(x=>x.subject===s.subject&&sameTerm(x,p)).map(x=>[x.studentId,x]));
  function assessments(rules=ruleSet()){
    if(threeSets(rules))return termDefaults.caTypes;
    return sampleRow(byId('classes',s.classId))||!Array.isArray(rules.caTypes)?[]:rules.caTypes;
  }
  const caKeys=()=>assessments().length?assessments().map((_,i)=>'part'+i+'_'):['ca'];
  function caAverage(parts){
    if(!parts.length||parts.some(n=>n==null||!Number.isFinite(n)))return null;
    // Work in tenths to match the server when means end in 0.05.
    return Math.round(total(parts.map(n=>Math.round(n*10)))/parts.length)/10;
  }
  function markSheet(){
    const roster=activeRoster();
    if(!roster.length)return empty('No active learners in this class.');
    const map=markEntries(), rules=ruleSet(), write=can('marks')&&allowedSubject(s.subject);
    const list=roster.map(x=>map.get(x.id));
    const scores=list.map(x=>result(x,rules)).filter(Boolean).map(t=>t.score);
    const title=s.subject+' · '+className(s.classId);
    const types=assessments(rules), fixed=threeSets(rules);
    const headings=fixed?['Learner',...types,'End of Term','Average %','Grade','Comment']:
      ['Learner',...types.map(t=>'CA · '+t),'CA ('+rules.weight+'%)','Exam ('+(100-rules.weight)+'%)','Final %','Grade','Comment'];
    const out=[headings];
    const rows=roster.map((p,i)=>{
      const m=list[i], r=result(m,rules);
      const markCell=(key,label,value=m?.[key])=>write?`<input name="${key}${i}" type="number" step="0.1" min="0" max="100" class="st-mark" aria-label="${esc(p.name+' '+label)}" value="${esc(value??'')}" placeholder="–">`:esc(value??'—');
      out.push([p.name,...types.map((_,j)=>m?.caParts?.[j]??''),...(fixed?[]:[m?.ca??'']),m?.exam??'',r?.score??'',r?.grade??'',m?.comment||'']);
      const previous=fixed&&oldCA(m)!=null?'<div class="muted small">Previous combined CA · '+esc(oldCA(m))+' (reference only)</div>':'';
      return row([person(p)+previous,...types.map((t,j)=>markCell('part'+j+'_',t,m?.caParts?.[j])),
        ...(fixed?[]:[types.length?'<span class="caTotal">'+esc(m?.ca??'—')+'</span>':markCell('ca','continuous assessment')]),markCell('exam',fixed?'End of Term':'exam'),
        `<b class="st-score">${esc(r?.score??'—')}</b>`,`<span class="st-grade">${gradePill(r)}</span>`,write?`<input type="text" class="st-reason" name="comment${i}" aria-label="Comment for ${esc(p.name)}" value="${esc(m?.comment||'')}" placeholder="Optional" maxlength="160">`:esc(m?.comment||'—')],headings);
    });
    outputData(title,out,periodLabel());
    const guidance=fixed?'Enter each mark out of 100. You can save one assessment at a time. The final average and grade appear when all three marks are present. Leave missing marks blank.':
      'Continuous assessment (CA) and exam marks are each out of 100. '+(types.length?'The CA score is the mean of all '+types.length+' components. Save each set as it is marked. The CA mean appears when all components are filled.':'Leave missing marks blank.');
    const btn=write?submit('Save marks'):'';
    return countTiles([['Learners',roster.length],['Graded',scores.length,'green'],['Mean score',scores.length?mean(scores)+'%':'—','blue'],['Below '+rules.thresholds[5]+'%',scores.filter(n=>n<rules.thresholds[5]).length,'red']])+
      `<form data-study-form="marks">${section(title,examInfo(guidance)+'<p class="st-help muted small" aria-live="polite" data-exam-count>Showing all learners. Save applies to all edited rows and sets. Exports use saved marks.</p>'+table(headings,rows)+(write?'<div class="pad bar between"><span class="muted small">Summaries and exports use saved marks.</span>'+btn+'</div>':''),(write?action('sheet','Import marks','Upload'):'')+btn)}</form>`;
  }
  function templateHeaders(){
    const types=assessments();
    const sets=threeSets()?[...types,'End of Term']:[...(types.length?types.map(t=>'CA · '+t):['CA']),'Exam'];
    return ['Student ID','Learner','Class','Subject','Term',...sets,'Comment'];
  }
  const contextCols=()=>[className(s.classId),s.subject,current().term+' '+current().year];
  function uploadSheet(){
    submitForm('import','Import marks',
      '<strong>'+esc(contextCols().join(' · '))+'</strong>'+
      '<p>Download the class list. Enter marks out of 100 for '+(threeSets()?'Assessment One, Assessment Two and End of Term':'CA and Exam')+'. Leave missing marks blank. Comments are optional. Save as a CSV file.</p>'+
      action('template','Download blank template','Download')+
      field('Completed template','<input type="file" name="file" accept=".csv,text/csv" required>')+
      '<p class="muted small">Only filled cells replace existing values. Review the updated sheet before selecting Save marks.</p>','Load into sheet');
  }
  function parseTemplate(text){
    // CSV with UTF-8 BOM, quoted commas, escaped quotes and embedded line breaks.
    const list=[], header=templateHeaders();
    let quoted=false,closed=false,cells=[],value='';
    text=text.replace(/^\uFEFF/,'').replace(/\r\n?/g,'\n')+'\n';
    for(let i=0;i<text.length;i++){
      const ch=text[i];
      if(quoted){
        if(ch!=='"')value+=ch;
        else if(text[i+1]==='"'){value+='"';i++;}
        else{quoted=false;closed=true;}
      } else if(ch===','||ch==='\n'){
        cells.push(value.trim());value='';closed=false;
        if(cells.length>header.length)throw Error('Keep the original columns in the downloaded template.');
        if(ch==='\n'){if(cells.some(Boolean))list.push(cells);cells=[];}
      } else if(!closed&&ch==='"'&&!value)quoted=true;
      else if(closed||ch==='"')throw Error('Check quotation marks in the CSV file.');
      else value+=ch;
    }
    if(quoted||!list.length||list[0].length!==header.length||header.some((h,i)=>list[0][i]!==h))throw Error('Download the current template and keep its column headings.');
    const p=activeRoster(), indices=new Map(p.map((x,i)=>[x.code,i])),seen=new Set(),changes=[];
    const ctx=contextCols();
    const normalized=v=>v.replace(/^'(?=[=+@-])/,'');
    for(const [n,fields] of list.slice(1).entries()){
      const err='Row '+(n+2)+' · ';
      if(fields.length!==header.length||ctx.some((v,i)=>v!==normalized(fields[i+2])))throw Error(err+'Check the class, subject and term.');
      const i=indices.get(normalized(fields[0]));
      if(i==null||p[i].name!==normalized(fields[1]))throw Error(err+'Student ID and name must match a learner on the class list.');
      if(seen.has(i))throw Error(err+'Duplicate student ID.');
      seen.add(i);
      const ca=fields.slice(5,-2), [exam,comment]=fields.slice(-2);
      if([...ca,exam].some(v=>v&&(!/^\d+(?:\.\d)?$/.test(v)||Number(v)>100)))throw Error(err+'Use 0 to 100 with at most one decimal place.');
      if(comment.length>160)throw Error(err+'Keep comments to 160 characters.');
      if(ca.some(Boolean)||exam||comment)changes.push({i,ca,exam,comment:normalized(comment).replace(/\n/g,' ')});
    }
    if(!changes.length)throw Error('Fill in some marks before importing the template.');
    return changes;
  }
  async function importMarks({file}){
    const form=$('[data-study-form="marks"]');
    if(!form||!can('marks')||!allowedSubject(s.subject))return;
    if(!file?.size||file.size>1000000)return toast('Choose a filled CSV template up to 1 MB.');
    try{
      const text=await file.text();
      if(!form.isConnected||!$('#dialog [data-study-form="import"]'))return;
      const changes=parseTemplate(text);
      for(const {i,ca,exam,comment} of changes){
        ca.forEach((v,j)=>{if(v)form.elements.namedItem(caKeys()[j]+i).value=v});
        if(exam)form.elements.namedItem('exam'+i).value=exam;
        if(comment)form.elements.namedItem('comment'+i).value=comment;
        liveMark(form.elements.namedItem('exam'+i));
      }
      form.dataset.edited='1';
      closeModal();
      examAdjustEntry(true);
      toast('Loaded '+changes.length+' row(s). Review and save to confirm.');
    }catch(e){toast(e.message);}
  }
  function liveMark(input){
    const tr=input.closest('tr'), parts=Array.from(tr.querySelectorAll('input.st-mark'),n=>n.value!==''&&n.validity.valid?n.valueAsNumber:null);
    const exam=parts.pop(),ca=caAverage(parts);
    const aggregate=tr.querySelector('.caTotal');
    if(aggregate)aggregate.textContent=ca??'—';
    const r=result({ca,caParts:parts,exam},ruleSet());
    tr.querySelector('.st-score').textContent=r?.score??'—';
    tr.querySelector('.st-grade').innerHTML=gradePill(r);
  }
  async function saveMarks(values){
    const map=markEntries(), rules=ruleSet(), changes=[];
    if(!can('marks') || !allowedSubject(s.subject) || !s.subjects.includes(s.subject))return toast('You cannot mark this subject.');
    for(const [i,p] of activeRoster().entries()){
      const prior=map.get(p.id),parts=caKeys().map(key=>values[key+i]===''?null:Number(values[key+i])),
        exam=values['exam'+i]===''?null:Number(values['exam'+i]), comment=values['comment'+i].trim();
      if ([...parts,exam].some(v=>v!==null&&(!Number.isFinite(v)||v<0||v>100||Math.abs(10*v-Math.round(10*v))>1e-7)))return toast('Use marks from 0 to 100 with one decimal place.');
      const ca=caAverage(parts);
      const caParts=assessments(rules).length&&parts.some(x=>x!==null)?parts:null;
      const legacy=threeSets(rules)?oldCA(prior):null;
      if(legacy!=null&&!caParts&&!prior.caParts&&exam===(prior.exam??null)&&comment===(prior.comment||''))continue;
      if(ca===null&&exam===null&&!caParts){
        if(legacy!=null)return toast('Keep at least one mark for '+p.name+' to preserve the earlier combined assessment.');
        if(comment)return toast('Enter a mark for '+p.name+' before adding a comment.');
        if(prior) changes.push({kind:'marks',record:prior,remove:true});
        continue;
      }
      if(ca===prior?.ca&&exam===prior?.exam&&comment===(prior.comment||'')&&JSON.stringify(caParts)===JSON.stringify(prior.caParts||null))continue;
      const score=result({ca,caParts,exam},rules)?.score??null;
      const initials=user.role==='teacher'?String(user.name||'').trim().split(/\s+/).slice(0,4).map(n=>[...n][0]||'').join('').toUpperCase():'';
      changes.push({kind:'marks',record:{id:uid(),...prior,...current(),studentId:p.id,classId:p.classId,subject:s.subject,ca,exam,score,comment,initials,...(legacy!=null?{legacyCa:legacy}:{}),...(assessments(rules).length?{caParts}:{})}});
    }
    const deletions=changes.filter(x=>x.remove).length;
    if(deletions&&!confirm('Clearing all marks removes '+deletions+' saved result(s). Continue?'))return;
    return changes.length?commit(changes,'Marks saved'):toast('No marks have changed.');
  }
  function editRules() {
    if(!can('grading'))return;
    const rules=ruleSet();
    const locked=db.marks.some(m=>!sampleRow(m)&&sameTerm(m)&&(m.ca!=null||m.caParts?.some(v=>v!=null))), manager=['admin','director'].includes(user.role);
    submitForm('rules','Grading rules',
      '<p class="muted">Changes apply across the school for '+esc(periodLabel())+'.</p>'+
      (threeSets(rules)?'<p class="small">Midterm uses the mean of the first two marks. The final average uses all three marks equally.</p>'+fixedAssessmentTable():
      '<p class="muted small">The exam carries the remaining weight.</p>'+
      input('weight','Continuous assessment weight (%)','number',rules.weight,'required min="0" max="100"')+
      input('caTypes','CA assessment types, separated by commas','text',(rules.caTypes||[]).join(', '),'maxlength="280" placeholder="Quiz, Project, Midterm" '+(locked?'readonly':''))+
      '<p class="muted small">'+(locked?'Types are locked because this term already contains real CA marks.':'Optional. Choose up to six assessment types before the first real CA mark. All types count equally towards CA. Leave blank for a single score.')+'</p>')+
      (manager?field('Grading approval reference (internal)', '<input type="text" name="gradePolicy" maxlength="120" placeholder="e.g. Academic committee minute 12" value="'+esc(rules.gradePolicy||'')+'">')+
      select('showRank','Class ranking for academic leaders',[['off','Off'],['on','Permitted by approved policy']],rules.showRank===true?'on':'off'):'<p>Class ranking is '+(rules.showRank===true?'on':'off')+'. Only the administrator or director can change the ranking policy.</p>')+
      '<p class="muted small">Ranking requires approval and appears under Trends &amp; support for leaders. Only complete results for the current class roster count.</p>'+
      (manager?'<fieldset class="acDivision"><legend>Division limits</legend><p class="muted small">For classes with four subjects, enter the highest aggregate for each division. Above IV is U. Leave all four empty to turn off divisions.</p>'+
        '<div class="grid2">'+['I','II','III','IV'].map((v,i)=>input('band'+i,'Division '+v,'number',rules.divisionBands?.[i]??'','min="4" max="36" step="1"')).join('')+'</div></fieldset>':'')+
      '<h3>Minimum percentage by grade</h3><div class="grid3">'+gradeNames.map((g,i)=>input(g,g,'number',rules.thresholds[i],i===8?'readonly':'required min="1" max="100"')).join('')+'</div>','Apply rules');
  }
  async function saveRules(values) {
    const thresholds=gradeNames.map(g=>Number(values[g]));
    if(thresholds.some((v,i)=>i&&v>=thresholds[i-1]))return toast('Minimum scores must decrease from D1 to F9.');
    if(!can('grading'))return;
    const previous=ruleSet(), fixed=threeSets(previous);
    const caTypes=fixed?['Assessment One','Assessment Two']:(values.caTypes||'').split(',').map(x=>x.trim()).filter(Boolean);
    if(caTypes.length>6||caTypes.some(x=>x.length>40)||new Set(caTypes.map(x=>x.toLowerCase())).size!==caTypes.length)return toast('Use up to six different assessment names of 40 characters each.');
    const manager=['admin','director'].includes(user.role);
    const gradePolicy=manager?(values.gradePolicy||'').trim():(ruleSet().gradePolicy||''),showRank=manager?values.showRank==='on':ruleSet().showRank===true;
    if(showRank&&!gradePolicy)return toast('Enter the approving school policy or keep ranking off.');
    const newTypes=!fixed&&JSON.stringify(previous.caTypes||[])!==JSON.stringify(caTypes);
    const rules={id:uid(),...previous,...current(),thresholds,weight:fixed?2*100/3:Number(values.weight),caTypes,gradePolicy,showRank};
    if(fixed)Object.assign(rules,{calculation:'mean3',midSets:['part0','part1']});
    if(manager){
      const raw=[0,1,2,3].map(i=>values['band'+i]??'');
      const bands=raw.every(n=>n==='')?[]:raw.map(Number);
      if(bands.some((v,i)=>!Number.isInteger(v)||v<4||v>36||(i>0&&v<=bands[i-1])))return toast('Enter four increasing division limits from 4 to 36, or clear all four.');
      if(bands.length&&!gradePolicy)return toast('Enter the school approval reference for these division limits.');
      rules.divisionBands=bands;
    }
    if(newTypes){
      if(db.marks.some(m=>!sampleRow(m)&&sameTerm(m)&&(m.ca!=null||m.caParts?.some(v=>v!=null))))return toast('Assessment types are locked after CA entry starts.');
      if(previous.midSets?.length&&!confirm('Changing assessment types resets midterm reports to all CA sets. Continue?'))return;
      rules.midSets=[];
    }
    const changes=[{kind:'grading',record:rules}];
    // Thresholds and division limits do not change scores under the three-set policy.
    if(!fixed)for(const m of db.marks.filter(x=>sameTerm(x,rules))) {
      const score=result(m,rules)?.score??null;
      if(m.score!==score)changes.push({kind:'marks',record:{...m,score}});
    }
    if(changes.length>1&&!confirm('Recalculate '+(changes.length-1)+' affected marks for '+periodLabel()+'?'))return;
    return commit(changes,'Grading rules updated');
  }
  // A report belongs to one learner, class, term and reporting period.
  const reportMode=()=>s.academic==='mini'||(s.academic==='comments'&&s.noteMode==='mid')?'mid':'end';
  const reportTitle=mode=>mode==='mid'?'Midterm report card':'End of term report card';
  const reportContext=(per,classId,mode)=>({classId,term:per.term,year:String(per.year),mode});
  const reportDateKey=c=>JSON.stringify([c.classId,c.term,c.year]);
  function reportRoster(per){
    if(sameTerm(per))return activeRoster();
    const teacher=user.role==='teacher',enrolled=teacher?null:new Set(classMarks(s.classId).filter(m=>sameTerm(m,per)).map(m=>m.studentId));
    return db.students.filter(p=>teacher?p.classId===s.classId:
      enrolled.has(p.id)||p.classId===s.classId&&p.status==='Active').sort((a,b)=>a.name.localeCompare(b.name));
  }
  function learnerCard(p,ctx,card,notes,dates={}){
    const cls=byId('classes',ctx.classId),mode=ctx.mode;
    const entries=card?card.marks:pupilRows(db.marks,p.id).filter(m=>m.classId===ctx.classId&&sameTerm(m,ctx));
    if(user.role==='teacher'&&!card)throw Error('Choose a learner in your assigned class.');
    const subjects=[...new Set([...subjectsFor(cls),...entries.map(m=>m.subject)])];
    const rules=ruleSet(ctx),sets=consideredSets(ctx,cls,mode);
    const stats=attendanceStats(pupilRows(db.attendance,p.id).filter(a=>sameTerm(a,ctx)&&(!a.classId||a.classId===ctx.classId)));
    const note=notes.notes.find(n=>n.studentId===p.id)||{};
    const school=config(),domain='angedastars.com';
    const contacts=[school.phone||'+256 704 577 287 / +256 705 600 544',school.email||'info@'+domain,school.website||'www.'+domain];
    const classLabel=[cls?.levelName||cls?.name,cls?.stream].filter(Boolean).join(' · ');
    const pair=([label,value])=>'<div><dt>'+esc(label)+'</dt><dd>'+esc(value==null||value===''?'—':value)+'</dd></div>';
    const identity=[['Name',p.name],['ID No.',p.code],['Class and stream',classLabel],
      ['Term and year',periodLabel(ctx)],['Pay code',p.payCode],['LIN',p.lin]];
    const heading='<header class="rc-school"><img src="'+CREST+'" width="84" height="84" alt=""><div>'+
      '<h2>'+esc(school.name)+'</h2><p>'+esc(school.location)+'</p>'+
      '<p class="rc-contact">'+contacts.map(t=>'<span>'+esc(t)+'</span>').join('')+'</p></div></header>'+
      '<div class="rc-band"><h1 class="rc-title">'+esc(reportTitle(mode))+'</h1>'+
      '<strong>'+esc(p.category||'')+'</strong></div>'+
      '<dl class="rc-identity">'+identity.map(pair).join('')+'</dl>';
    const completed=[],totals=sets.map(()=>[]),subjectTotals=[];
    const rows=subjects.map(subject=>{
      const m=entries.find(x=>x.subject===subject),marks=sets.map(set=>m?set.read(m):null);
      const columns=marks.map((score,i)=>{
        if(!Number.isFinite(score))return '—';
        totals[i].push(score);
        return esc(score);
      });
      const hasTotal=marks.length>0&&marks.every(Number.isFinite);
      const subjectTotal=hasTotal?round(total(marks)):null;
      if(hasTotal)subjectTotals.push(subjectTotal);
      const score=m?consideredScore(m,ctx,cls,mode):null;
      const grade=gradeScore(score,rules);
      if(grade)completed.push(grade);
      return row(['<b>'+esc(subject)+'</b>',...columns,esc(subjectTotal??'—'),
        grade?'<strong>'+esc(grade.score)+'</strong>':'—',gradePill(grade),
        '<div class="rc-comment">'+esc(m?.comment||'—')+'</div>',esc(m?.initials||'—')]);
    });
    const ready=completed.length>0&&completed.length===subjects.length;
    const points=ready?total(completed.map(g=>g.points)):null;
    const division=ready?divisionFor(points,subjects.length,ctx):'Pending';
    // Use the same rounded scores as the individual grades, including historic weighted terms.
    const scoreTenths=total(completed.map(g=>Math.round(g.score*10)));
    const averageTotal=ready?scoreTenths/10:'Pending';
    const averageScore=ready?Math.round(scoreTenths*10/subjects.length)/100+'%':'Pending';
    const sum=values=>values.length===subjects.length&&values.length?esc(round(total(values))):'—';
    const headings=['Subject',...sets.map(t=>t.label),'Total','Average %','Grade','Comment','Initials'];
    rows.push('<tr class="rc-total"><th scope="row">Totals</th>'+[...totals.map(sum),sum(subjectTotals),ready?esc(averageTotal):'—'].map(x=>'<td>'+x+'</td>').join('')+
      '<td colspan="3">'+esc(completed.length+' of '+subjects.length+' graded')+'</td></tr>');
    const matrix='<div class="tablewrap" tabindex="0" role="region" aria-label="Subject marks"><table><thead><tr>'+
      headings.map(h=>'<th scope="col">'+esc(h)+'</th>').join('')+'</tr></thead><tbody>'+rows.join('')+'</tbody></table></div>';
    const summary=[['Average total',averageTotal],['Average score',averageScore],['Aggregate',points??'Pending'],
      ['Division',division==='Unconfigured'?'—':division],['Attendance',stats.count?(stats.present+stats.late)+' / '+stats.count:'—']];
    const scale=gradeNames.map((name,i)=>{
      const floor=rules.thresholds[i],ceiling=i?round(rules.thresholds[i-1]-0.1):100;
      return '<div><dt>'+esc(name)+'</dt><dd>'+esc(floor+'–'+ceiling)+'</dd></div>';
    }).join('');
    const comments=[['Class teacher’s comment',note.classComment],['Headteacher’s comment',note.headComment]];
    const termDates=[['This term ends',dates.end?fmtDate(dates.end):''],['Next term begins',dates.next?fmtDate(dates.next):''],['Print date',fmtDate(today())]];
    return '<article class="st-card rc-card">'+heading+
      (entries.length?matrix:empty('No marks have been recorded for this term.'))+
      '<dl class="rc-summary">'+summary.map(pair).join('')+'</dl>'+
      (!ready&&entries.length?'<p class="rc-incomplete">Incomplete results are pending. A dash indicates a missing mark or total.</p>':'')+
      '<div class="rc-grade"><h3>Grading scale (%)</h3><dl class="rc-scale">'+scale+'</dl></div>'+
      '<dl class="rc-comments">'+comments.map(pair).join('')+'</dl>'+
      '<div class="rc-closing"><dl class="rc-dates">'+termDates.map(pair).join('')+'</dl>'+
      '<div class="st-signatures"><div>Class teacher</div><div>Director of studies</div><div>Headteacher and stamp</div></div>'+
      '<footer class="rc-footer"><strong>This report is invalid without the school stamp.</strong><i>'+esc(school.motto)+'</i></footer></div></article>';
  }
  async function readReportNotes(ctx){
    const notes=await Cloud.reportNotes(ctx);
    if(!Array.isArray(notes?.notes))throw Error('The report comments could not be verified. Reload this report.');
    return notes;
  }
  async function readStaffCard(person,ctx,print){
    if(user.role!=='teacher')return null;
    if(person.classId!==ctx.classId||!user.classIds?.includes(ctx.classId))throw Error('Select a learner in your assigned class.');
    const {classId,term,year}=ctx;
    const card=await Cloud.teacherCard({studentId:person.id,classId,term,year,print});
    if(!card||card.studentId!==person.id||card.classId!==classId||!sameTerm(card,ctx)||
      !Array.isArray(card.marks)||typeof card.canPrint!=='boolean')throw Error('Unable to verify the report card. Refresh and try again.');
    if(print&&!card.canPrint)throw Error('Only the assigned class teacher can print these reports.');
    return card;
  }
  // Profile and family shortcuts always open the current end of term card.
  async function printReport(studentId,per=current()){
    const p=byId('students',studentId);
    if(!p||!sees('marks')||(sameTerm(per)&&p.status!=='Active'))return toast('Learner not available for this term.');
    if(route==='academics'&&['reports','mini'].includes(s.academic)&&studentId===s.studentId&&$('#teacherCard'))return fetchTeacherCard(true);
    if(user.role==='teacher')return go('academics',{studentId});
    const owner=user,place=route,ctx=reportContext(per,p.classId,'end');
    try{
      const notes=await readReportNotes(ctx);
      if(owner===user&&place===route&&byId('students',studentId)===p&&!enforceIdle()){
        printDoc(reportTitle('end'),'<div class="rc-print">'+learnerCard(p,ctx,null,notes)+'</div>');
      }
    }catch(e){if(owner===user)toast(e.message);}
  }
  function reportPage(){
    const people=reportRoster(period());
    if(!people.length)return empty('No learners for this term.');
    const commenting=s.academic==='comments';
    if(!people.some(x=>x.id===s.studentId))s.studentId=people[0].id;
    if(!s.noteMode)s.noteMode='end';
    const chooser=commenting?filter('noteMode','Report',[['end','End of term'],['mid','Midterm']]):
      filter('studentId','Learner',people.map(x=>[x.id,recordName(x)+' · '+x.code+(x.status&&x.status!=='Active'?' · '+x.status:'')]));
    return '<section class="panel"><div class="bar between pad rc-actions">'+chooser+
      '<div id="teacherPrint" class="bar"></div></div><div id="teacherCard" aria-live="polite">'+
      empty(commenting?'Loading comments…':'Loading report card…')+'</div></section>';
  }
  function reportCommentList(people,notes){
    const indexed=new Map(notes.notes.map(n=>[n.studentId,n]));
    const rows=people.map(p=>{
      const n=indexed.get(p.id)||{},editable=p.classId===s.classId&&(notes.canClass||notes.canHead);
      const text=v=>'<div class="rc-preview">'+(v?esc(v):'<span class="muted">Pending</span>')+'</div>';
      return row([person(p),text(n.classComment),text(n.headComment),'<div class="bar st-buttons">'+
        (editable?action('rc-edit',n.classComment||n.headComment?'Edit':'Add','Pencil','small',p.id):'')+
        action('rc-view','View card','BookOpen','small',p.id)+'</div>']);
    });
    const count=k=>people.filter(p=>indexed.get(p.id)?.[k]).length;
    return '<p class="st-help muted small">'+esc(people.length+' learners · '+count('classComment')+' class teacher comments · '+count('headComment')+' headteacher comments')+'</p>'+
      table(['Learner','Class teacher','Headteacher','Report'],rows);
  }
  function editReportComment(ctx,p,notes,active){
    if(!active()||p.classId!==ctx.classId||!(notes.canClass||notes.canHead))return;
    const n=notes.notes.find(x=>x.studentId===p.id)||{};
    const editor=(label,key,allowed)=>field(label,'<textarea name="'+key+'" rows="3" maxlength="600" '+(allowed?'':'readonly')+'>'+esc(n[key])+'</textarea>');
    modal('Report comments','<form id="rc-comments" class="stack"><div><h3>'+esc(p.name)+'</h3><p class="muted small">'+
      esc([className(ctx.classId),reportTitle(ctx.mode),periodLabel(ctx)].join(' · '))+'</p></div>'+
      editor('Class teacher','classComment',notes.canClass)+editor('Headteacher','headComment',notes.canHead)+footer('Save comments')+'</form>');
    const form=$('#rc-comments');
    form.onsubmit=async e=>{
      e.preventDefault();
      if(!active()||form.dataset.saving||enforceIdle())return;
      const update={...ctx,studentId:p.id,revision:n.revision??0};
      for(const [key,allowed] of [['classComment',notes.canClass],['headComment',notes.canHead]]){
        const text=form.elements[key].value.trim();
        if(allowed&&text!==(n[key]||''))update[key]=text;
      }
      if(update.classComment===undefined&&update.headComment===undefined)return closeModal();
      form.dataset.saving='1';
      const button=form.querySelector('[type="submit"]');
      button.disabled=true;
      try{
        await Cloud.saveReportNote(update);
        if(!active())return;
        if(form.isConnected)closeModal();
        toast('Report comments saved.');
        await fetchTeacherCard();
      }catch(e){if(active())toast(e.message||'Unable to save comments. Reload the report and try again.');}
      finally{delete form.dataset.saving;button.disabled=false;}
    };
  }
  function editReportDates(ctx,active){
    const key=reportDateKey(ctx),dates=s.reportDates?.[key]||{};
    modal('Report dates','<form id="rc-dates" class="stack"><p>'+esc(className(ctx.classId)+' · '+periodLabel(ctx))+'</p>'+
      input('end','Term ends','date',dates.end,'min="1901-01-01" max="9998-12-31"')+
      input('next','Next term begins','date',dates.next,'min="1901-01-01" max="9998-12-31"')+
      '<p class="muted small">These dates appear on all midterm and end of term cards for this class and term during this session. Leave a date blank to show a dash.</p>'+footer('Apply dates')+'</form>');
    $('#rc-dates').onsubmit=e=>{
      e.preventDefault();
      if(!active())return;
      const {end,next}=Object.fromEntries(new FormData(e.currentTarget));
      if(end&&next&&next<=end)return toast('Next term must start after the end of this term.');
      if(!s.reportDates)s.reportDates={};
      s.reportDates[key]={end,next};
      closeModal();
      render();
    };
  }
  // Every teacher print, including each individual in a batch, is authorised again.
  async function fetchTeacherCard(print=false){
    if(!user||route!=='academics'||!['reports','mini','comments'].includes(s.academic))return;
    const panel=$('#teacherCard'),tools=$('#teacherPrint');
    if(!panel?.isConnected||!tools||panel.dataset.loading)return;
    const owner=user,view=s.academic,ctx=reportContext(period(),s.classId,reportMode()),people=reportRoster(ctx);
    const student=people.find(p=>p.id===s.studentId);
    if(!student)return;
    const active=()=>owner===user&&panel.isConnected&&route==='academics'&&s.academic===view&&
      student.id===s.studentId&&ctx.classId===s.classId&&periodId(ctx)===s.term&&ctx.mode===reportMode();
    const list=view==='comments',batch=print==='class';
    if(print&&(list||!tools.querySelector(batch?'[data-study="rc-batch"]':'[data-study="card"]')))return;
    const targets=batch?people.filter(p=>p.status==='Active'&&sampleRow(p)===sampleRow(student)):[student];
    if(batch&&(!targets.length||!confirm('Print '+targets.length+' report cards for active learners in '+className(ctx.classId)+'?')))return;
    panel.dataset.loading='1';
    tools.textContent=print?'Checking print access…':'';
    try{
      if(!active()||enforceIdle())return;
      const [notes,single]=await Promise.all([
        readReportNotes(ctx), !batch&&!list?readStaffCard(student,ctx,!!print):null
      ]);
      if(!active()||enforceIdle())return;
      const dates=s.reportDates?.[reportDateKey(ctx)];
      const bindActions=(canPrint=false)=>{
        tools.innerHTML=list?action('reload-card','Refresh','RefreshCw'):
          ((student.classId===ctx.classId&&(notes.canClass||notes.canHead)?action('rc-edit','Comments','Pencil','',student.id):'')+
          (canPrint?action('rc-dates','Dates','CalendarDays')+action('rc-batch','Print class','Printer')+
            action('card','Print report card','Printer','primary'):'<span class="muted small">View only · Class teacher prints</span>'));
        const interact=e=>{
          const btn=e.target.closest('[data-study]');
          if(!btn||!active()||panel.dataset.loading)return;
          const key=btn.dataset.study,p=people.find(x=>x.id===btn.dataset.item);
          if(key==='rc-edit'&&p)editReportComment(ctx,p,notes,active);
          if(key==='rc-dates'&&canPrint)editReportDates(ctx,active);
          if(key==='rc-batch'&&canPrint)void fetchTeacherCard('class');
          if(key==='rc-view'&&p){s.studentId=p.id;s.academic=ctx.mode==='mid'?'mini':'reports';render();}
        };
        panel.onclick=tools.onclick=interact;
      };
      if(list){
        panel.innerHTML=reportCommentList(people,notes);
        bindActions();
        return;
      }
      if(batch){
        const teacher=owner.role==='teacher',cards=[];
        if(!teacher&&!(leaders()&&sees('marks')))throw Error('This account cannot print class reports.');
        // Wait for the entire group before issuing another one, even on error.
        for(let i=0;i<targets.length;i+=3){
          if(!active()||enforceIdle())return;
          const group=targets.slice(i,i+3);
          tools.textContent='Checking reports '+(i+1)+'–'+(i+group.length)+' of '+targets.length+'…';
          const responses=teacher?await Promise.allSettled(group.map(p=>readStaffCard(p,ctx,true))):null;
          if(!active()||enforceIdle())return;
          for(const [index,p] of group.entries()){
            const response=responses?.[index];
            if(response?.status==='rejected')throw response.reason;
            cards.push(learnerCard(p,ctx,response?.value||null,notes,dates));
          }
        }
        if(!active()||enforceIdle())return;
        bindActions(true);
        printDoc(reportTitle(ctx.mode),'<div class="rc-print">'+cards.join('')+'</div>');
        return;
      }
      if(single){
        s.reportPeriods=Array.isArray(single.periods)?single.periods:[];
        s.reportOwner=student.id;s.reportClass=ctx.classId;
        const menu=$('[data-study-filter="term"]');
        const years=$('[data-study-filter="studyYear"]');
        if(years)years.innerHTML=options(yearOptions(),s.studyYear);
        if(menu)menu.innerHTML=options(termOptions(),s.term);
      }
      const canPrint=single?single.canPrint:leaders()&&sees('marks');
      if(print&&!canPrint)throw Error('This account cannot print class reports.');
      const html=learnerCard(student,ctx,single,notes,dates);
      panel.innerHTML=html;
      bindActions(canPrint);
      if(print&&active()&&!enforceIdle())printDoc(reportTitle(ctx.mode),'<div class="rc-print">'+html+'</div>');
    }catch(e){
      if(!active())return;
      tools.innerHTML=action('reload-card','Reload report','RefreshCw');
      panel.innerHTML=empty(e.message||'Could not load the report. Please try again.');
    }finally{delete panel.dataset.loading;}
  }
  // Nursery progress is descriptive. It does not feed scores, aggregates or ranks.
  function nurseryPage(){
    const owner=user, tab=s.academic, classId=s.classId, per=period(), now=sameTerm(per);
    const areas=subjectsFor(byId('classes',classId)), selected=tab==='nursery';
    const request={classId,mode:'nursery',term:per.term,year:String(per.year)};
    const levels=['Emerging','Developing','Secure','Extending'];
    const colours=['amber','blue','green','purple'];
    const stages=[['','Not assessed'],...levels];
    const notes=[['evaluation','Overall evaluation','Describe progress, strengths and the next step.'],
      ['classComment','Class teacher’s comment','Suggest an activity to practise at home.'],
      ['headComment','Headteacher’s comment','Add the headteacher’s feedback.']];
    const title='Nursery progress report', id='nursery-'+uid();
    let panel, data, students, subjects, rows, pupil, area, locked=false;
    const currentView=()=>panel?.isConnected&&route==='academics'&&owner===user&&tab===s.academic&&classId===s.classId&&sameTerm(per,period());
    const itemKey=(studentId,field='nursery',subject='')=>JSON.stringify([studentId,field,subject]);
    const get=(...args)=>rows.get(itemKey(...args))||{};
    const hasReport=p=>notes.some(([key])=>get(p.id,key).text)||subjects.some(a=>get(p.id,'nursery',a).level);
    const canAssess=subject=>now&&areas.includes(subject)&&allowedSubject(subject)&&(data.canEdit===true||can('marks'));
    const canNote=field=>now&&(field==='headComment'?data.canHeadComment:data.canClassComment)===true;
    const trigger=(key,label,name,cls='')=>'<button type="button" class="btn '+cls+'" data-nursery="'+key+'">'+icon(name,16)+esc(label)+'</button>';
    const refresh=()=>trigger('reload','Refresh','RefreshCw','small');
    const browse=(label,items,value)=>field(label,'<select data-nursery-choice>'+options(items,value)+'</select>');
    function read(response){
      if(!Array.isArray(response?.items))throw Error('The nursery register could not be read. Try refreshing it.');
      data=response;
      rows=new Map(data.items.map(r=>[itemKey(r.studentId,r.field,r.subject||''),r]));
      const recorded=new Set(data.items.filter(r=>r.text||r.level).map(r=>r.studentId));
      students=now?activeRoster():db.students.filter(p=>recorded.has(p.id)).sort((a,b)=>a.name.localeCompare(b.name));
      subjects=[...new Set([...areas,...data.items.filter(r=>r.field==='nursery'&&r.level).map(r=>r.subject)])];
      pupil=students.find(p=>p.id===s.nurseryId)||students[0];
      area=subjects.includes(s.nurseryArea)?s.nurseryArea:subjects.find(canAssess)||subjects[0];
    }
    function summary(){
      const counts=[...levels,''].map(level=>students.filter(p=>(get(p.id,'nursery',area).level||'')===level).length);
      const key=counts.map((n,i)=>'<span><i aria-hidden="true"></i>'+esc(levels[i]||'Not assessed')+' <b>'+n+'</b></span>').join('');
      return '<div class="nr-scale"><div class="nr-track" aria-hidden="true">'+counts.map(n=>'<i style="flex:'+n+'"></i>').join('')+
        '</div><div class="nr-legend">'+key+'</div><details><summary>What the levels mean</summary>'+
        '<p class="muted small">Emerging — needs help. Developing — works with prompts. Secure — works independently. Extending — applies the skill in new situations.</p></details></div>';
    }
    function assessment(){
      if(!area)return empty('Add the nursery learning areas as subjects in Classes first.');
      const edit=canAssess(area), labels=['Learner','Progress','Observation'];
      const lines=students.map((p,i)=>{
        const r=get(p.id,'nursery',area);
        const rating=edit?'<select name="level'+i+'" aria-label="Progress for '+esc(p.name)+'">'+options(stages,r.level||'')+'</select>':esc(r.level||'Not assessed');
        const note=edit?'<textarea name="note'+i+'" maxlength="600" rows="2" aria-label="Observation for '+esc(p.name)+'" placeholder="A skill you observed">'+esc(r.text)+'</textarea>':esc(r.text||'—');
        return row([person(p),rating,note],labels);
      });
      return '<form data-study-form="nursery">'+section('Nursery assessment',summary()+table(labels,lines)+
        (edit?'<div class="pad bar between"><small class="muted">The chart shows saved assessments.</small>'+submit('Save assessments')+'</div>':''),
        browse('Learning area',subjects,area)+refresh()+(edit?submit('Save assessments'):badge('View only','gray')))+'</form>';
    }
    function observations(p){
      return table(['Learning area','Progress','Observation'],subjects.map(a=>{
        const r=get(p.id,'nursery',a), i=levels.indexOf(r.level);
        return row([esc(a),i<0?'Not assessed':badge(r.level,colours[i]),esc(r.text)]);
      }));
    }
    function evaluation(){
      const editable=notes.some(([key])=>canNote(key));
      const inputs=notes.map(([key,label,hint])=>{
        const value=get(pupil.id,key).text;
        return canNote(key)?field(label,'<textarea maxlength="600" name="'+key+'" placeholder="'+esc(hint)+'">'+esc(value)+'</textarea>'):
          '<div><h3>'+esc(label)+'</h3><p class="nr-note">'+esc(value||'Awaiting feedback')+'</p></div>';
      });
      return '<div class="nr-notes">'+observations(pupil)+'<form data-study-form="nursery" class="stack pad">'+inputs.join('')+
        (editable?'<div class="bar">'+submit('Save evaluation')+'</div>':badge('View only','gray'))+'</form></div>';
    }
    function report(p){
      const attendance=attendanceStats(pupilRows(db.attendance,p.id).filter(r=>sameTerm(r,per)));
      const summary=subjects.filter(a=>get(p.id,'nursery',a).level).length+' of '+subjects.length+' areas assessed';
      return '<article class="st-card nr-report"><div class="bar between"><div><h2>'+esc(recordName(p))+'</h2><p>'+esc(p.code)+' · '+esc(className(classId))+
        '</p></div><strong>'+esc(periodLabel(per))+'</strong></div><p class="small muted">'+summary+(attendance.count?' · Attended '+(attendance.present+attendance.late)+' of '+attendance.count+' recorded days':'')+'</p>'+
        observations(p)+notes.map(([key,label])=>'<div class="nr-note"><strong>'+esc(label)+'</strong><p>'+esc(get(p.id,key).text||'—')+'</p></div>').join('')+
        '<div class="st-signatures"><div>Class teacher</div><div>Headteacher</div><div>School stamp</div></div></article>';
    }
    function draw(){
      if(!students.length){panel.innerHTML=empty(now?'No active learners in this class.':'No saved nursery records for this term.');return;}
      if(selected){panel.innerHTML=assessment();return;}
      const chooser=browse('Learner',students.map(p=>[p.id,recordName(p)+' · '+p.code+(hasReport(p)?'':' · No entry')]),pupil.id);
      if(tab==='evaluation'){panel.innerHTML=section('Nursery evaluation',evaluation(),chooser+refresh());return;}
      const ready=students.filter(hasReport);
      const buttons=data.canPrint===true?(hasReport(pupil)?trigger('print','Print report','Printer','primary'):'')+
        (ready.length?trigger('class','Print class ('+ready.length+')','Printer'):''):badge('View only','gray');
      panel.innerHTML=section(title,'<p class="st-help muted small">'+ready.length+' of '+students.length+
        ' learners have saved entries. Class printing skips blank reports.</p>'+
        (hasReport(pupil)?report(pupil):empty('No nursery records for this learner yet.')),chooser+refresh()+buttons);
    }
    function collect(form){
      const changes=[];
      function add(studentId,field,text,subject='',level=''){
        const prior=get(studentId,field,subject);
        text=text.trim();
        if((prior.text||'')!==text||(prior.level||'')!==level)
          changes.push({studentId,field,subject,text,level,revision:prior.revision||0});
      }
      if(selected&&canAssess(area)){
        for(const [i,p] of students.entries()){
          const level=form.elements['level'+i], note=form.elements['note'+i].value;
          if(!level.value&&note.trim()){level.focus();return toast('Choose a progress level for '+p.name+' or clear the observation.');}
          add(p.id,'nursery',note,area,level.value);
        }
      }else if(tab==='evaluation'){
        for(const [key] of notes)if(canNote(key))add(pupil.id,key,form.elements[key].value);
      }
      if(!changes.length){delete form.dataset.edited;return toast('No changes to save.');}
      const clears=changes.filter(c=>!c.text&&!c.level).length;
      if(clears&&!confirm('Clear '+clears+' saved nursery entries?'))return;
      return changes;
    }
    function printCards(whole){
      if(data.canPrint!==true){draw();return toast('Print access is unavailable. Check the class teacher assignment.');}
      const chosen=(whole?students:[pupil]).filter(hasReport);
      if(!chosen.length)return toast('There are no saved nursery reports to print.');
      const school=config();
      const separator='<div class="printfoot">'+esc(school.motto)+' · '+fmtDate(today())+'</div>'+
        '<div class="printheader nr-page"><img src="'+CREST+'" width="78" height="78" alt=""><div><h2>'+esc(school.name)+'</h2><p>'+esc(school.location)+'</p>'+
        '<p>'+esc([school.phone,school.email].filter(Boolean).join(' · '))+'</p></div></div><h1>'+title+'</h1>';
      printDoc(title,chosen.map(report).join(separator));
    }
    async function sync(changes,print){
      if(locked||!currentView()||enforceIdle())return;
      const lockedInputs=Array.from(panel.querySelectorAll('select,textarea,button')).filter(el=>!el.disabled);
      locked=true;
      panel.setAttribute('aria-busy','true');
      lockedInputs.forEach(el=>el.disabled=true);
      const learner=pupil?.id;
      try{
        const response=await Cloud.schoolReports({...request,...(changes?{changes}:{}),...(print?{print:true}:{})});
        if(!currentView())return;
        read(response);
        draw();
        if(changes)toast(selected?'Nursery assessments saved.':'Nursery evaluation saved.');
        if(print&&(print==='class'||learner===pupil?.id))printCards(print==='class');
      }catch(error){
        if(!currentView())return;
        const msg=error.message||'Could not reach the school register.';
        if(data)toast(msg);
        else panel.innerHTML=section('Nursery records','<p class="pad" role="alert">'+esc(msg)+'</p>',refresh());
      }finally{
        locked=false;panel.removeAttribute('aria-busy');
        lockedInputs.forEach(el=>el.disabled=false);
      }
    }
    queueMicrotask(()=>{
      panel=document.getElementById(id);
      if(!currentView())return;
      panel.oninput=e=>{if(e.target.form&&e.target.name)e.target.form.dataset.edited='1';};
      panel.onchange=e=>{
        if(!e.target.matches('[data-nursery-choice]'))return;
        if(locked||!mayLeave()){e.target.value=selected?area:pupil.id;return;}
        if(selected)s.nurseryArea=area=e.target.value;
        else{s.nurseryId=e.target.value;pupil=students.find(p=>p.id===s.nurseryId);}
        draw();
      };
      panel.onsubmit=e=>{
        e.preventDefault();
        if(!currentView()||locked)return;
        const changes=collect(e.target);
        if(changes)void sync(changes);
      };
      panel.onclick=e=>{
        const key=e.target.closest('[data-nursery]')?.dataset.nursery;
        if(key==='reload'&&mayLeave())void sync();
        if(['print','class'].includes(key)&&data?.canPrint===true)void sync(null,key);
      };
      void sync();
    });
    return '<div id="'+id+'" class="nr-panel"><p class="panel pad" role="status">Loading nursery records…</p></div>';
  }
  function performancePage(){
    const per=period(), rules=ruleSet(per);
    const all=classMarks(s.classId).filter(m=>sameTerm(m,per)&&(!sameTerm(per)||!graduateId(m.studentId))).map(m=>({...m,final:result(m,rules)})).filter(m=>m.final);
    if(!all.length)return empty('Save completed marks to see class performance.');
    const subjects=[...new Set(all.map(m=>m.subject))];
    const rows=subjects.map(subject=>{
      const scores=all.filter(m=>m.subject===subject).map(m=>m.final.score);
      return [subject,scores.length,mean(scores)+'%',Math.max(...scores)+'%',scores.filter(n=>n<rules.thresholds[5]).length];
    });
    const data=[['Subject','Graded','Mean','Highest','Below '+rules.thresholds[5]+'%'],...rows];
    let rankings='';
    if(rules.showRank===true&&rules.gradePolicy&&leaders()){
      const subjects=subjectsFor(byId('classes',s.classId));
      const roster=activeRoster(),eligible=[];
      const scoresByPupil=new Map();
      for(const mark of all){
        if(!scoresByPupil.has(mark.studentId))scoresByPupil.set(mark.studentId,new Map());
        const scores=scoresByPupil.get(mark.studentId);
        if(!scores.has(mark.subject))scores.set(mark.subject,mark.final.score);
      }
      for(const p of roster){
        const values=subjects.map(subject=>scoresByPupil.get(p.id)?.get(subject));
        if(values.length&&values.every(Number.isFinite))eligible.push({p,average:mean(values)});
      }
      eligible.sort((a,b)=>b.average-a.average||a.p.name.localeCompare(b.p.name));
      let rank=0;
      const ordered=[['Rank','Student ID','Learner','Mean score'],...eligible.map(({p,average},i)=>{
        if(!i||eligible[i-1].average!==average)rank=i+1;
        return [rank,p.code,p.name,average+'%'];
      })];
      const explanatory='Current roster · '+eligible.length+' of '+roster.length+' pupils have all class subjects graded. Tied means share a rank.';
      rankings=section('Class ranking','<p class="pad small">'+esc(explanatory)+'</p>'+plainTable(ordered));
      data.push(['Class ranking'],[explanatory],...ordered);
    }
    outputData('Class performance · '+className(s.classId),data,periodLabel(per));
    const support=all.filter(m=>m.final.points>6).sort((a,b)=>a.final.score-b.final.score).map(m=>[byId('students',m.studentId)?.name||'—',m.subject,m.final.score+'%',m.final.grade]);
    const trends=academicPeriods().map(p=>{
      const set=ruleSet(p), scores=classMarks(s.classId).filter(x=>sameTerm(x,p)&&(!sameTerm(p)||!graduateId(x.studentId))).map(x=>result(x,set)?.score).filter(n=>n!=null);
      return scores.length?[periodLabel(p),scores.length,mean(scores)+'%']:null;
    }).filter(Boolean);
    return section('Subject performance',plainTable(data.slice(0,rows.length+1)))+rankings+section('Class trend',plainTable([['Term','Graded results','Mean score'],...trends]))+
      section('Learners to support',support.length?plainTable([['Learner','Subject','Mark','Grade'],...support]):empty('No results below the credit threshold.'));
  }
  const planTypes=['Assignment','Scheme of work','Lesson plan'];
  const editBtns=(key,id)=>`<div class="bar st-buttons">${action(key,'Edit','Pencil','small',id)}${action('remove-'+key,'Delete','','small danger',id)}</div>`;
  const topicKind='Syllabus topic';
  const leaders=()=>['admin','director','head','deputy','studies'].includes(user?.role);
  const syllabus=(sub)=>db.lessons.filter(x=>sameTerm(x)&&x.classId===s.classId&&x.type===topicKind&&(!sub||x.subject===sub)).sort((a,b)=>String(a.date).localeCompare(String(b.date)));
  function syllabusPage(){
    const topics=syllabus(s.subject);
    const plans=db.lessons.filter(x=>x.classId===s.classId&&sameTerm(x)&&x.subject===s.subject&&x.type==='Lesson plan');
    const data=[['Topic','Due','Lesson plans','Completed','Coverage']];
    let done=0;
    const rows=topics.map(t=>{
      const list=plans.filter(x=>x.targetId===t.id);
      const count=list.filter(x=>x.status==='Complete').length;
      const covered=count>0;
      if(covered)done++;
      const status=covered?'Covered':t.date<today()?'Overdue':list.length?'Planned':'Unplanned';
      data.push([t.topic,t.date,list.length,count,status]);
      const buttons=(can('lessons')?action('teach','Link new lesson','Plus','small',t.id):'')+
         (can('lessons')&&leaders()?action('topic','Edit','Pencil','small',t.id)+(!list.length?action('remove-topic','Delete','','small danger',t.id):''):'');
      return row(['<div class="st-wide">'+esc(t.topic)+'</div>',esc(fmtDate(t.date)),String(list.length),String(count),badge(status,covered?'green':status==='Overdue'?'red':'amber'),'<div class="bar">'+buttons+'</div>']);
    });
    const name='Syllabus · '+className(s.classId)+' · '+s.subject;
    if(topics.length)outputData(name,data,periodLabel());
    return countTiles([['Targets',topics.length],['Covered',done,'green'],['Remaining',topics.length-done],['Coverage',pct(done,topics.length)]])+
      section(name,'<p class="pad small muted">Coverage counts each target once when a linked lesson plan is complete. Assignments and duplicate lessons do not increase the percentage.</p>'+
       (rows.length?table([...data[0],''],rows):empty('Academic leaders can add the approved syllabus for this class, subject and term.')),
       can('lessons')&&leaders()?action('topic','Add topics','Plus','primary'):'')
  }
  function topicEditor(id){
    if(!leaders()||!can('lessons'))return;
    const old=syllabus(s.subject).find(t=>t.id===id);
    if(id&&!old)return;
    submitForm('target',old?'Edit topic':'Add syllabus topics','<p>'+esc(contextCols().join(' · '))+'</p>'+
      '<input type="hidden" name="id" value="'+esc(id)+'">'+input('date','Target date','date',old?.date||today())+
      field(old?'Topic':'Topics, one per line (up to 60)','<textarea rows="6" name="topics" required maxlength="8500">'+esc(old?.topic||'')+'</textarea>'),'Save syllabus')
  }
  function saveTargets({id,date,topics}){
    const old=syllabus(s.subject).find(t=>t.id===id);
    if(!leaders()||!can('lessons')||!s.subjects.includes(s.subject)||(id&&!old))return;
    const names=topics.split(/\r?\n/).map(t=>t.trim()).filter(Boolean);
    if(namedInvalid())return toast('Use a separate line per topic, up to 140 characters each, without duplicates.');
    function namedInvalid(){
      const normalized=names.map(t=>t.toLowerCase());
      return !names.length||names.length>(old?1:60)||names.some(n=>n.length>140)||new Set(normalized).size!==names.length||syllabus(s.subject).some(x=>x.id!==id&&normalized.includes(x.topic.toLowerCase()));
    }
    return commit(names.map(topic=>({kind:'lessons',record:{...old,id:old?.id||uid(),...current(),classId:s.classId,subject:s.subject,type:topicKind,topic,date,status:'Planned',details:''}})),'Syllabus saved');
  }
  function targetSelect(sub,id){
    return options([['','No syllabus link'],...syllabus(sub).map(t=>[t.id,t.topic])],id)
  }
  function planPage(){
    const p=current();
    const list=db.lessons.filter(x=>x.type!==topicKind&&sameTerm(x,p)&&x.classId===s.classId&&(!s.kind||x.type===s.kind)).sort((a,b)=>a.date.localeCompare(b.date));
    const done=list.filter(x=>x.status==='Complete').length;
    const writable=can('lessons');
    if(list.length)outputData('Teaching & learning · '+className(s.classId),[['Date','Type','Subject','Topic','Details','Status'],...list.map(x=>[x.date,x.type,x.subject,x.topic,x.details,x.status])],periodLabel());
    const bySubject=s.subjects.map(sub=>{
      const items=list.filter(x=>x.subject===sub);
      const count=items.filter(x=>x.status==='Complete').length;
      return items.length?`<div class="st-progress"><div class="bar between"><strong>${esc(sub)}</strong><span>${count} / ${items.length}</span></div><progress max="${items.length}" value="${count}"></progress></div>`:'';
    }).join('');
    const rows=list.map(x=>row([
      esc(fmtDate(x.date)),`<strong>${esc(x.subject)}</strong><div class="muted small">${esc(x.type)}</div>`,
      `<div class="st-wide"><b>${esc(x.topic)}</b><div class="muted small">${esc(x.details)}</div></div>`,
      badge(x.status,x.status==='Complete'?'green':x.status==='In progress'?'blue':'gray'),
      writable&&allowedSubject(x.subject)?editBtns('plan',x.id):''
    ]));
    return (list.length?section('Learning records · '+pct(done,list.length)+' complete','<div class="st-coverage">'+bySubject+'</div>'):'')+
      section('Learning records',rows.length?table(['Target date','Subject','Topic and work','Progress',''],rows):empty('No learning records for this selection.'),writable?action('plan','Add record','Plus','primary'):'');
  }
  function editPlan(id,target=''){
    const x=byId('lessons',id);
    const goal=syllabus(s.subject).find(t=>t.id===target);
    if((target&&!goal)||x?.type===topicKind)return;
    submitForm('plan',x?'Edit learning record':'New learning record',
      `<input type="hidden" name="id" value="${esc(id)}"><p class="muted">${esc(className(s.classId))} · ${esc(periodLabel())}</p><div class="grid2">`+
      select('type','Record type',planTypes,goal?'Lesson plan':x?.type||s.kind)+select('subject','Subject',s.subjects,x?.subject||s.subject)+
      input('date','Target date','date',x?.date||today())+select('status','Progress',['Planned','In progress','Complete'],x?.status)+'</div>'+
      '<label class="syllabusLink" '+((goal?'Lesson plan':x?.type||s.kind)==='Lesson plan'?'':'hidden')+'>Syllabus target<select name="targetId">'+targetSelect(x?.subject||s.subject,goal?.id||x?.targetId)+'</select></label>'+
      input('topic','Topic','text',x?.topic||goal?.topic||'','required maxlength="140"')+
      field('Details or instructions',`<textarea rows="5" required name="details" maxlength="3000">${esc(x?.details||'')}</textarea>`)+
      '<p class="muted small">Assignments are visible to families in this class.</p>','Save record');
  }
  function savePlan(values){
    const {id,topic,details,...rest}=values;
    if(!planTypes.includes(rest.type))return;
    if(rest.type!=='Lesson plan')rest.targetId='';
    if(rest.targetId&&!syllabus(rest.subject).some(t=>t.id===rest.targetId))return toast('Choose a matching syllabus topic.');
    if (!topic.trim()||!details.trim())return toast('Enter a topic and instructions.');
    if(!s.subjects.includes(rest.subject)||!can('lessons'))return toast('You cannot edit this subject.');
    return save('lessons',{...byId('lessons',id),id:id||uid(),...rest,...current(),classId:s.classId,topic:topic.trim(),details:details.trim()},'Learning record saved');
  }
  const teachers=()=>db.teachers.filter(x=>x.role==='Teacher'&&x.status==='Active');
  const timetableAdmin=()=>user.role==='admin'&&can('timetable');
  function codeOf(value){
   const v=String(value||'').toUpperCase().replace(/[^A-Z]/g,'');
   return /^(MATHEMATICS|MATHS?|NUMERACY)$/.test(v)?'MATH':/^ENGLISH(LANGUAGE)?$|^ENG$/.test(v)?'ENG':/^(SCI|SCIENCE|INTEGRATEDSCIENCE)$/.test(v)?'SCI':/^(SST|SOCIALSTUDIES)$/.test(v)?'SST':String(value||'').trim().toUpperCase();
  }
  const schoolDays=weekdays.slice(0,5);
  const upperClasses=(all)=>all.filter(c=>!sampleRow(c)&&Promotions.level(c)>=6).sort((a,b)=>Promotions.level(a)-Promotions.level(b));
  function initialBells(){
   const times='07:30 08:30 09:30 10:30 11:00 12:00 13:00 14:00 15:00 16:00 17:00'.split(' ');
   return times.slice(1).map((end,i)=>({start:times[i],end,kind:({0:'Activity',3:'Break',6:'Lunch',9:'Activity'})[i]||'Lesson',
    labels:i===0?['Assembly','Aerobics','Assembly','Prep','Assembly']:i===9?['English prep','Maths prep','SST prep','Science prep','All']:schoolDays.map(()=>'Prep')}));
  }
  function allocateWeek(classes,staff,layout,existing,skills){
   const added=[],load={},counts={},daily={},last={},gaps=[];
   const bump=x=>{
    if(x.date)return;
    load[x.teacherId]=(load[x.teacherId]||0)+1;
    const key=x.classId+'/'+codeOf(x.subject);
    counts[key]=(counts[key]||0)+1;daily[key+x.day]=(daily[key+x.day]||0)+1;
   };
   existing.forEach(bump);
   for(const day of schoolDays)for(const {start,end,kind} of layout){
    if(kind!=='Lesson')continue;
    const busy=existing.filter(x=>x.day===day&&x.start<end&&start<x.end);
    const jobs=classes.filter(c=>!busy.some(x=>x.classId===c.id&&!x.date&&x.start===start&&x.end===end)).map(c=>{
     const choices=[];
     for(const subject of subjectsFor(c)){
      const code=codeOf(subject);if(!code)continue;
      for(const t of staff){
       if(!skills[t.id]?.includes(code))continue;
       const row={...current(),classId:c.id,room:c.name,day,start,end,date:'',subject,teacherId:t.id};
       if(busy.some(x=>overlaps(row,x)))continue;
       const key=c.id+'/'+code;
       const score=(counts[key]||0)*100+(daily[key+day]||0)*8+(last[c.id]===code?4:0)+(load[t.id]||0)*5;
       choices.push({row,score})
      }
     }
     return {c,choices:choices.sort((a,b)=>a.score-b.score)}
    }).sort((a,b)=>a.choices.length-b.choices.length);
    // Minimum-cost matching per period. Each teacher can take just one class.
    let best=[],cost=Infinity,steps=0;
    function choose(i,set,sum){
     if(++steps>35000||set.length+jobs.length-i<best.length||best.length===jobs.length&&sum>=cost)return;
     if(i===jobs.length){
      if(set.length>best.length||set.length===best.length&&sum<cost){best=set.slice();cost=sum}
      return
     }
     for(const {row,score} of jobs[i].choices){
      if(set.some(x=>x.teacherId===row.teacherId||x.room.toLowerCase()===row.room.toLowerCase()))continue;
      choose(i+1,[...set,row],sum+score)
     }
     if(best.length<jobs.length)choose(i+1,set,sum)
    }
    choose(0,[],0);
    for(const x of best){x.id=uid();added.push(x);bump(x);last[x.classId]=codeOf(x.subject)}
    for(const j of jobs)if(!best.some(x=>x.classId===j.c.id))gaps.push(j.c.name+' '+day+' '+start)
   }
   const missing=classes.flatMap(c=>subjectsFor(c).filter(sub=>!counts[c.id+'/'+codeOf(sub)]).map(sub=>c.name+' · '+sub));
   return {added,gaps,missing}
  }
  async function upperBoard(){
   const box=$('#upperBoard'),owner=user,teacher=user.role==='teacher';
   if(!box||owner.isSample||!sees("teachers")){if(box)box.remove();return}
   const write=timetableAdmin(),term=current().year+'/'+current().term,staff=teachers().filter(t=>!sampleRow(t));
   let existing=db.timetable.filter(x=>sameTerm(x)&&!sampleRow(x));
   let saved;
   try{saved=await Cloud.secure('bells-read',{term})}catch(e){box.textContent=e.message;return}
   if(!box.isConnected||owner!==user)return;
   const all=teacher?saved.classes:availableClasses();
   if(!all||teacher&&!saved.week){box.textContent='Weekly timetable unavailable. Refresh to try again.';return}
   if(teacher){existing=saved.week;TeacherPeriods.accept(owner,saved,term)}
   const classes=upperClasses(all),core=[...new Set(classes.flatMap(c=>subjectsFor(c).map(codeOf)))];
   if(!classes.length&&!teacher){box.remove();return}
   const name=id=>all.find(c=>c.id===id)?.name||'—';
   let mine=teacher&&!!saved.mine;
   let view='Weekly',anchor=today();
   const dateLabel=(d,opts)=>fmtDate(d,opts);
   const monday=d=>shiftedDate(d,-((new Date(d+'T12:00:00Z').getUTCDay()+6)%7));
   const monthStart=d=>d.slice(0,7)+'-01';
   function moveMonth(d,n){
    const dt=new Date(monthStart(d)+'T12:00:00Z');dt.setUTCMonth(dt.getUTCMonth()+n);
    return dt.toISOString().slice(0,10)
   }
   const dayName=d=>weekdays[(new Date(d+'T12:00:00Z').getUTCDay()+6)%7];
   const onDate=(x,d)=>x.date?x.date===d:x.day===dayName(d)&&String(x.year)===d.slice(0,4);
   const span=()=>view==='Monthly'?dateLabel(anchor,{month:'long',year:'numeric'}):view==='Daily'?dateLabel(anchor,{weekday:'long',day:'numeric',month:'long',year:'numeric'}):dateLabel(monday(anchor))+' – '+dateLabel(shiftedDate(monday(anchor),6));
   const lesson=x=>'<div><b>'+esc(x.start+' – '+x.end)+'</b><br>'+esc(name(x.classId)+' · '+x.subject)+'<br><small>'+esc([x.room,x.date?'Exam':'',mine?'':teacherName(x.teacherId)].filter(Boolean).join(' · '))+'</small></div>';
   function calendar(interactive){
    if(mine&&!saved.mine)return empty('Ask the administrator to link your sign-in email to one active teacher record.');
    const scope=existing.filter(x=>!mine||x.teacherId===saved.mine).sort((a,b)=>a.start.localeCompare(b.start));
    const items=d=>scope.filter(x=>onDate(x,d));
    const title='<h3>'+esc(span())+'</h3>';
    if(view==='Monthly'){
     const first=monthStart(anchor),end=moveMonth(first,1),start=monday(first);
     let cells='',count=0;
     for(let i=0;i<42;i++){
      const day=shiftedDate(start,i);
      if(day>=end&&i%7===0)break;
      if(day<first||day>=end){cells+='<span></span>';continue}
      const entries=items(day);count+=entries.length;
      const tag=interactive?'button':'div';
      cells+='<'+tag+' class="calendarDay'+(day===today()?' isToday':'')+'" data-date-open="'+day+'" aria-label="'+esc(dateLabel(day))+' · '+entries.length+' periods"><b>'+Number(day.slice(-2))+'</b>'+(entries.length?'<span>'+entries.length+'<em> period'+(entries.length===1?'':'s')+'</em></span><small>'+esc(entries[0].start)+'</small>':'')+'</'+tag+'>'
     }
     return title+'<p class="muted small">'+count+' periods'+(interactive?' · Select a date for the full day.':'')+'</p><div class="periodMonth">'+weekdays.map(d=>'<strong>'+d.slice(0,3)+'</strong>').join('')+cells+'</div>'
    }
    const days=view==='Daily'?[anchor]:Array.from({length:7},(_,i)=>shiftedDate(monday(anchor),i));
    const total=days.reduce((n,d)=>n+items(d).length,0);
    return title+'<p class="muted small">'+total+(total===1?' period':' periods')+'</p>'+table(['Day','Periods and classes'],days.map(d=>row(['<strong>'+dayName(d)+'</strong><br>'+dateLabel(d,{day:'numeric',month:'short'}),'<div class="myWeek">'+(items(d).map(lesson).join('')||'No lessons')+'</div>'])));
   }
   function tools(){
    return '<div class="bar between"><div class="tabs">'+['Daily','Weekly','Monthly'].map(v=>'<button data-range-view="'+v+'" aria-pressed="'+(v===view)+'" class="'+(v===view?'active':'')+'">'+v+'</button>').join('')+'</div><div class="bar"><button class="btn small" data-step="-1" aria-label="Previous">‹</button><input id="periodDate" type="date" aria-label="Timetable date" value="'+anchor+'"><button class="btn small" data-step="1" aria-label="Next">›</button><button class="btn small" data-step="0">Today</button></div></div><p class="muted small">Kampala time · Recurring lessons follow the selected school term.</p><div id="nextLesson"></div><div class="bar" id="periodAlerts">'+PhoneAlerts.periodControls()+'</div>'
   }
   function bindCalendar(){
    box.querySelectorAll('[data-range-view]').forEach(btn=>btn.onclick=()=>{view=btn.dataset.rangeView;draw()});
    box.querySelectorAll('[data-step]').forEach(btn=>btn.onclick=()=>{
     const n=Number(btn.dataset.step);
     anchor=!n?today():view==='Monthly'?moveMonth(anchor,n):shiftedDate(anchor,n*(view==='Weekly'?7:1));draw()
    });
    $('#periodDate').onchange=e=>{if(e.target.value){anchor=e.target.value;draw()}};
    box.querySelectorAll('[data-date-open]').forEach(btn=>btn.onclick=()=>{anchor=btn.dataset.dateOpen;view='Daily';draw()});
    $('#printWeek').textContent='Print '+({Daily:'day',Weekly:'week',Monthly:'month'})[view];
    TeacherPeriods.paint();
   }
   let layout=saved.layout||initialBells(),draft=null;
   function grid(rows,interactive){
    if(teacher&&(mine||view!=='Weekly'))return calendar(interactive);
    if(teacher)rows=rows.filter(x=>x.date?monday(x.date)===monday(anchor):onDate(x,shiftedDate(monday(anchor),weekdays.indexOf(x.day))));
    const weekly=rows.filter(x=>!x.date&&classes.some(c=>c.id===x.classId));
    const matches=(x,b)=>b.kind==='Lesson'&&b.start===x.start&&b.end===x.end;
    const extra=rows.filter(x=>!classes.some(c=>c.id===x.classId)||(x.date||!schoolDays.includes(x.day)||!layout.some(b=>matches(x,b))));
    const staffView=sees('teachers');
    const cell=x=>esc(codeOf(x.subject)||x.subject)+(staffView?'<small>'+esc(teacherName(x.teacherId))+'</small>':'');
    const edit=x=>interactive&&write&&!draft?'<button type="button" data-study="slot" data-item="'+esc(x.id)+'">'+cell(x)+'</button>':cell(x);
    return (teacher?'<h3>'+esc(span())+'</h3>':'')+'<div style="overflow:auto"><table class="upperGrid"><thead><tr><th>Day</th><th>Class</th>'+layout.map(b=>'<th>'+esc(b.start)+'<br>'+esc(b.end)+'</th>').join('')+'</tr></thead><tbody>'+
    schoolDays.map((day,d)=>classes.map((c,i)=>'<tr>'+(!i?'<th rowspan="'+classes.length+'">'+day.slice(0,3).toUpperCase()+'</th>':'')+'<th>'+esc(c.name)+'</th>'+layout.map(b=>{
     if(['Break','Lunch'].includes(b.kind))return i||d?'':'<td rowspan="'+5*classes.length+'" class="recess"><b>'+b.kind.toUpperCase()+' TIME</b></td>';
     if(b.kind==='Activity')return i?'':'<td rowspan="'+classes.length+'">'+esc(b.labels[d])+'</td>';
     const x=weekly.find(x=>x.day===day&&x.classId===c.id&&matches(x,b));
     return '<td>'+(x?edit(x):interactive&&write&&!draft?'<button type="button" data-fill="'+i+','+d+','+layout.indexOf(b)+'" aria-label="Add '+esc(c.name)+' '+day+' '+b.start+'">+ Add</button>':'—')+'</td>'
    }).join('')+'</tr>').join('')).join('')+'</tbody></table></div><h3>Subject periods per week</h3>'+
    classes.map(c=>'<div><strong>'+esc(c.name)+'</strong> &nbsp; '+subjectsFor(c).map(codeOf).map(k=>esc(k)+' ('+weekly.filter(x=>x.classId===c.id&&codeOf(x.subject)===k).length+')').join(' · ')+'</div>').join('')+
    (staffView?'<h3>Teacher periods per week · all classes</h3><div>'+staff.map(t=>(interactive?teacherChip(t.id):'')+esc(t.name)+' ('+rows.filter(x=>!x.date&&x.teacherId===t.id).length+')').join(' · ')+'</div>':'')+
    (extra.length?'<h3>Other times and exams</h3>'+extra.map(x=>'<div>'+esc([name(x.classId),x.date||x.day,x.start+'–'+x.end].join(' · '))+' '+edit(x)+'</div>').join(''):'')
   }
   function draw(){
    box.innerHTML='<div class="bar between"><h2>'+(teacher?(mine?'My lessons':'General timetable'):draft?'Allocation preview':'Weekly timetable · P4–P7')+'</h2><div class="bar">'+(teacher?'<button id="switchWeek" class="btn primary">'+(mine?'General timetable':'My lessons')+'</button>':'')+(write?(draft?'<button class="btn primary" id="applyWeek">Save '+draft.added.length+' periods</button><button class="btn" id="discardWeek">Discard</button>':'<button class="btn" id="bells">Change periods</button><button class="btn primary" id="balanceWeek">Generate week</button>'):'')+'<button class="btn" id="printWeek">Print week</button></div></div>'+
    (draft?'<p>Existing bookings stay in place. '+(draft.gaps.length?draft.gaps.length+' unfilled slots. Check teacher availability, subject assignments and other times. '+esc(draft.gaps.slice(0,8).join(', ')):'All lesson slots filled.')+(draft.missing.length?' No lessons for '+esc(draft.missing.join(', '))+'. Check teacher assignments.':'')+'</p>':'')+(teacher?tools():'')+grid([...existing,...(draft?.added||[])],true);
    if(teacher)bindCalendar();
    if(teacher)$('#switchWeek').onclick=()=>{mine=!mine;draw()};
    box.querySelectorAll('[data-fill]').forEach(btn=>btn.onclick=()=>{
     const [i,d,j]=btn.dataset.fill.split(',').map(Number);
     editSlot('',{classId:classes[i].id,day:schoolDays[d],start:layout[j].start,end:layout[j].end})
    });
    $('#printWeek').onclick=()=>printDoc((draft?'Preview · ':'')+(mine?'My lessons · ':teacher?'General timetable · ':'Weekly timetable · ')+term,'<style>@page{size:landscape;margin:8mm}</style>'+grid([...existing,...(draft?.added||[])],false));
    if(!write)return;
    if(draft){
     $('#discardWeek').onclick=()=>{draft=null;draw()};
     $('#applyWeek').disabled=!draft.added.length;
     $('#applyWeek').onclick=async()=>{
      if(user!==owner||busy)return;
      try{if((await Cloud.secure('bells-read',{term})).rev!==saved.rev)return toast('Period times changed. Refresh first.')}catch(e){return toast(e.message)}
      if(box.isConnected&&user===owner)await commit(draft.added.map(record=>({kind:'timetable',record})),'Weekly periods saved')
     };
     return
    }
    $('#balanceWeek').onclick=()=>{
     if(!staff.length)return toast('Add active teachers first.');
     if(!core.length)return toast('Set the subjects for upper primary classes first.');
     modal('Generate week','<form id="staffWeek" class="stack"><p>Tick each subject a teacher can teach. The preview fills open lessons and keeps existing periods and exams.</p>'+staff.map((t,i)=>'<div class="stack"><strong>'+esc(t.name)+'</strong><div class="bar">'+core.map(k=>'<label><input type="checkbox" name="t'+i+'" value="'+esc(k)+'" '+(String(t.subject||'').split(/[,/&;+]/).map(codeOf).includes(k)?'checked':'')+'> '+esc(k)+'</label>').join('')+'</div></div>').join('')+footer('Preview allocation')+'</form>',true);
     $('#staffWeek').onsubmit=e=>{
      e.preventDefault();if(!box.isConnected||owner!==user)return;
      const data=new FormData(e.target);
      draft=allocateWeek(classes,staff,layout,existing,Object.fromEntries(staff.map((t,i)=>[t.id,data.getAll('t'+i)])));
      closeModal();draw()
     }
    };
    $('#bells').onclick=()=>{
     const copy=structuredClone(layout);
     modal('Change periods','<form id="bellEditor" class="stack"><p>Use 24-hour times. Activities follow Monday to Friday. Changes apply to this term. Saved lessons keep their times until you edit them.</p><div id="bellRows" class="stack"></div><button type="button" class="btn" id="moreBell">Add period</button>'+footer('Save times')+'</form>',true);
     const f=$('#bellEditor'),rows=$('#bellRows');
     function fields(){
      rows.innerHTML=copy.map((b,i)=>'<div class="stack"><div class="bar"><input style="width:115px" aria-label="Start" type="time" required value="'+esc(b.start)+'"><input style="width:115px" aria-label="End" type="time" required value="'+esc(b.end)+'"><select style="width:125px" aria-label="Period type">'+options(['Lesson','Break','Lunch','Activity'],b.kind)+'</select><button type="button" class="btn small" data-drop="'+i+'">Remove</button></div>'+(b.kind==='Activity'?'<div class="bar">'+schoolDays.map((d,j)=>'<label>'+d.slice(0,3)+'<input required maxlength="24" style="width:110px" value="'+esc(b.labels[j])+'"></label>').join('')+'</div>':'')+'</div>').join('');
     }
     function collect(){
      Array.from(rows.children).forEach((el,i)=>{
       const [start,end,...labels]=el.querySelectorAll('input');
       Object.assign(copy[i],{start:start.value,end:end.value,kind:el.querySelector('select').value,...(labels.length?{labels:labels.map(x=>x.value)}:{})})
      })
     }
     fields();rows.onchange=e=>{if(e.target.matches('select')){collect();fields()}};
     rows.onclick=e=>{if(e.target.hasAttribute('data-drop')){collect();copy.splice(+e.target.dataset.drop,1);fields()}};
     $('#moreBell').onclick=()=>{if(copy.length>=16)return toast('Up to 16 periods.');collect();copy.push({start:'',end:'',kind:'Lesson',labels:schoolDays.map(()=>'Prep')});fields()};
     f.onsubmit=async e=>{
      e.preventDefault();collect();copy.sort((a,b)=>a.start.localeCompare(b.start));
      if(!copy.length||copy.some((b,i)=>b.start>=b.end||i&&b.start<copy[i-1].end)){fields();return toast('Enter non-overlapping periods with end after start.')}
      if(!box.isConnected||owner!==user)return;
      try{await Cloud.secure('bells-save',{term,layout:copy,rev:saved.rev||0});if(f.isConnected){closeModal();render()}}catch(e){fields();toast(e.message)}
     }
    }
   }
   draw()
  }
  function timetablePage(){
    const staff=teachers();
    if(!staff.some(x=>x.id===s.teacher))s.teacher=staff[0]?.id||'';
    const withStaff=sees('teachers'), byTeacher=withStaff&&s.timetable==='teacher';
    const p=current();
    const list=db.timetable.filter(x=>sameTerm(x,p)&&(byTeacher?x.teacherId===s.teacher:x.classId===s.classId))
      .sort((a,b)=>weekdays.indexOf(a.day)-weekdays.indexOf(b.day)||a.start.localeCompare(b.start));
    const title=byTeacher?teacherName(s.teacher):className(s.classId);
    const filters=toolbar((byTeacher?filter('teacher','Teacher',staff):classFilter()) + filter('day','Day',[['','All days'],...weekdays]));
    const entries=list.filter(x=>!s.day||x.day===s.day),write=timetableAdmin();
    if (entries.length)outputData('Timetable · '+title,[['Day','Exam date','Start','End','Subject','Class',...(withStaff?['Teacher']:[]),'Room'],...entries.map(x=>[x.day,x.date||'',x.start,x.end,x.subject,className(x.classId),...(withStaff?[teacherName(x.teacherId)]:[]),x.room])],periodLabel());
    const rows=entries.map(x=>row([
      '<b>'+esc(x.day)+'</b>'+(x.date?'<div class="muted small">'+esc(fmtDate(x.date))+'</div>':''),
      esc(x.start+' – '+x.end),`<div class="bar">${badge(x.subject,x.date?'amber':'blue')}${x.date?'Exam':''}</div>`,
      esc(className(x.classId)),...(withStaff?[teacherChip(x.teacherId)+esc(teacherName(x.teacherId))]:[]),esc(x.room),write?editBtns('slot',x.id):''
    ]));
    const buttons=(output?exports():'')+(write?action('slot','Add period','Plus','primary'):'');
    const message=!write?'No periods for this selection.':!availableClasses().length?'Add a class to create a schedule.':!staff.length?'Add an active teacher to create a schedule.':'No periods for this selection.';
    if(user.role==='teacher'&&!user.isSample)return head('Timetable',periodLabel())+'<section class="panel pad stack" id="upperBoard">Loading weekly timetable…</section>';
    return head('Timetable',periodLabel(),buttons)+'<section class="panel pad stack" id="upperBoard" style="margin-bottom:18px;min-width:0">Loading weekly timetable…</section><div class="stack">'+(withStaff?tabs('timetable',[['class','By class'],['teacher','By teacher']]):'')+filters+
      section(title,rows.length?table(['Day','Time','Subject','Class',...(withStaff?['Teacher']:[]),'Room',''],rows):empty(message))+'</div>';
  }
  function editSlot(id,preset){
    if(!timetableAdmin())return;
    const x=byId('timetable',id)||preset, cls=byId('classes',x?.classId||s.classId);
    if(!cls||!teachers().length)return toast('Add classes and teachers first.');
    submitForm('slot',id?'Edit period':'Add period',
      `<input type="hidden" name="id" value="${esc(id)}"><div class="grid2">`+
      select('classId','Class',availableClasses(),cls.id)+select('subject','Subject',subjectsFor(cls),x?.subject)+
      select('teacherId','Teacher',teachers(),x?.teacherId||(s.timetable==='teacher'?s.teacher:cls.teacherId))+
      input('room','Room','text',x?.room||cls.name,'required maxlength="80"')+
      select('type','Repeats',['Weekly lesson','One-time exam'],x?.date?'One-time exam':'Weekly lesson')+
      '<div><div data-st-week '+(x?.date?'hidden':'')+'>'+select('day','Day',weekdays,x?.day||s.day)+'</div>'+
      '<div data-st-date '+(x?.date?'':'hidden')+'>'+input('date','Exam date','date',x?.date||today(),x?.date?'required':'')+'</div></div>'+
      input('start','Start time','time',x?.start||'08:00')+input('end','End time','time',x?.end||'08:40')+'</div>'+
      '<p class="muted small">Class, teacher and room must all be available for the entire period.</p>','Save period');
  }
  function saveSlot(values){
    if(!timetableAdmin())return;
    const {id,type,...rest}=values;
    const record={...byId('timetable',id),...rest,...current(),id:id||uid(),room:values.room.trim()};
    if(!record.room)return toast('Enter the room name.');
    const cls=byId('classes',record.classId),teacher=byId('teachers',record.teacherId);
    if(!cls||!teacher||sampleRow(cls)!==sampleRow(teacher))return toast('Select a class and teacher from the same calendar.');
    if(!subjectsFor(cls).includes(record.subject))return toast('Add subjects to this class before scheduling.');
    if(record.start>=record.end)return toast('Choose an end time after the start time.');
    if(type==='One-time exam')record.day=weekdays[(new Date(record.date+'T12:00:00Z').getUTCDay()+6)%7];
    else record.date='';
    const other=db.timetable.find(x=>sampleRow(x)===sampleRow(cls)&&overlaps(record,x));
    if(other){
      const who=record.classId===other.classId?className(record.classId):record.teacherId===other.teacherId?teacherName(record.teacherId):record.room;
      return toast(who+' is already booked for '+other.subject+' on '+other.day+' from '+other.start+' to '+other.end+'.');
    }
    s.teacher=record.teacherId;
    s.classId=record.classId;
    if(s.day)s.day=record.day;
    return save('timetable',record,'Period saved');
  }
  function mayLeave(){
    return !document.querySelector('[data-study-form][data-edited]')||confirm('Leave this sheet and discard unsaved changes?');
  }
  const formHandlers={target:saveTargets,daily:saveRegister,marks:saveMarks,plan:savePlan,slot:saveSlot,rules:saveRules,import:importMarks};
  document.addEventListener('submit',async e=>{
    const f=e.target, method=f.dataset.studyForm;
    if(!Object.prototype.hasOwnProperty.call(formHandlers,method))return;
    e.preventDefault();
    if(f.dataset.saving)return;
    f.dataset.saving='1';
    try{await formHandlers[method](Object.fromEntries(new FormData(f)));}
    finally{delete f.dataset.saving;}
  });
  document.addEventListener('input',e=>{
    const el=e.target;
    if(el.matches('input.st-mark'))liveMark(el);
    const f=el.closest('[data-study-form="daily"],[data-study-form="marks"]');
    if(f)f.dataset.edited='1';
  });
  document.addEventListener('change',e=>{
    const el=e.target, key=el.dataset.studyFilter;
    if (key){
      if((key==='date'&&(!el.value||!el.validity.valid))||!mayLeave()){el.value=s[key]; return;}
      studyFilterChanged(key,el.value);
      return render();
    }
    if(el.matches('.st-status'))updateRegister(el.form);
    const plan=el.closest('[data-study-form="plan"]');
    if(plan){
      if(el.name==='subject')plan.elements.targetId.innerHTML=targetSelect(el.value);
      if(el.name==='type')plan.querySelector('.syllabusLink').hidden=el.value!=='Lesson plan';
    }
    const slot=el.closest('[data-study-form="slot"]');
    if(!slot)return;
    if(el.name==='classId'){
      const cls=byId('classes',el.value);
      slot.elements.subject.innerHTML=options(subjectsFor(cls));
      if(teachers().some(x=>x.id===cls?.teacherId))slot.elements.teacherId.value=cls.teacherId;
      slot.elements.room.value=cls?.name||'';
    }
    if(el.name==='type'){
      const exam=el.value==='One-time exam';
      slot.querySelector('[data-st-week]').hidden=exam;
      slot.querySelector('[data-st-date]').hidden=!exam;
      slot.elements.date.required=exam;
    }
  });
  document.addEventListener('click',async e=>{
    const el=e.target.closest('[data-study]');
    if(!el)return;
    const {study:key,item:id,tab}=el.dataset;
    if(key==='tab'&&s[tab]===id)return;
    if(key==='tab'&&mayLeave()){
      s[tab]=id;
      if(tab==='academic'&&!analysisViews.includes(id))s.allStreams='';
      render();
      if(tab==='academic')$('.academicTools .active')?.focus({preventScroll:true});
      return;
    }

    if((key==='open-checkin'||key==='mark')&&!writableRegister())return;
    if(key==='open-checkin'&&route==='attendance'&&s.attendance==='daily'){
      const {roll,classId,date}=s, account=user.id, version=scopeVersion;
      return DeviceUI.share(roll,classId,date,async()=>{
        await dispatch('sync');
        if(route!=='attendance'||user?.id!==account||version===scopeVersion)return;
        Object.assign(s,{roll,classId,date,attendance:'daily'});render();
      });
    }
    if(key==='mark'){
      const f=el.form;
      f.querySelectorAll('.st-status').forEach(n=>{if(!n.value)n.value='Present'});
      f.dataset.edited='1';
      el.hidden=true;
      return updateRegister(f);
    }
    if(key==='alert')return alertDraft(id);
    if(key==='post-absence')return postAbsence(id);
    if(key==='copy'){
      const p=$('#dialog .st-note');
      try{await navigator.clipboard.writeText(p.textContent);toast('Alert copied');}
      catch {const range=document.createRange(); range.selectNodeContents(p); const sel=window.getSelection(); sel.removeAllRanges(); sel.addRange(range);toast('Text selected. Use Copy on your device.');}
      return;
    }
    if(key==='plan')return editPlan(id);
    if(key==='topic')return topicEditor(id);
    if(key==='teach')return editPlan('',id);
    if(key==='remove-topic'&&(!leaders()||!can('lessons')||!syllabus(s.subject).some(t=>t.id===id)))return;
    if(key==='sheet')return uploadSheet();
    if(key==='template')return csv('Angeda-marks-'+className(s.classId)+'-'+s.subject+'.csv',[templateHeaders(),...activeRoster().map(p=>[p.code,p.name,...contextCols(),...caKeys().map(()=>''),'',''])]);
    if(key==='remove-slot'&&!timetableAdmin())return;
    if(key==='slot')return editSlot(id);
    if(key.startsWith('remove-')){
      const kind=key==='remove-slot'?'timetable':'lessons';
      if(confirm(kind==='timetable'?'Delete this period?':'Delete this learning record?'))return removeRecord(kind,id,'Record removed');
    }
    if(key==='rules'&&mayLeave())return editRules();
    if(key==='reload-card')return fetchTeacherCard();
    if(key==='card')return printReport(s.studentId,period());
    if(!output)return;
    if(['print','export','workbook'].includes(key)&&document.querySelector('[data-study-form][data-edited]')&&!confirm('This includes saved entries only. Continue?'))return;
    if(key==='workbook')return exportXlsx('Angeda-'+s.route+'-'+today(),output.rows);
    if(key==='export')return csv('Angeda-'+s.route+'-'+today()+'.csv',output.rows);
    if(key==='print')return printDoc(output.title,output.printBody||`<h3>${esc(output.subtitle)}</h3>`+plainTable(output.rows));
  });
  return {page,upperBoard,printReport,fetchTeacherCard,score:m=>result(m,ruleSet(m))?.score??null,
    reportMarks:m=>threeSets(ruleSet(m))?[m.caParts?.[0],m.caParts?.[1],m.exam,oldCA(m)]:[null,null,m.exam,m.ca]};
})();
function studyPage(page,params){return study.page(page,params);}
function studyReport(studentId){
 if(user?.role==='teacher'){
   const p=byId('students',studentId);
   if(!p||p.status!=='Active'||!user.classIds?.includes(p.classId)||!byId('classes',p.classId))return toast('Student not available in your assigned classes.');
   return go('academics',{studentId});
 }
 return study.printReport(studentId);
}
/* Angeda Stars • financial records
   All monetary values are whole UGX. Receipts, adjustments and payroll keep
   separate records. Balances are derived from posted entries at read time. */
const Finance = (() => {
  const methods = ['Cash','Bank','Mobile money'];
  const departments = ['Nursery','Primary','Boarding','Transport','Administration','Catering'];
  const categories = ['Tuition','Boarding','Transport','Scholastic materials','Uniform','Admission','Registration','Meals','Other'];
  const types = ['Bursary','Discount','Waiver','Write-off'];
  const money = n => Number(n || 0).toLocaleString('en-US');
  const sum = (arr,key='amount') => arr.reduce((n,r) => n + Number(r[key] || 0), 0);
  const byDate = (a,b) => String(b.date || '').localeCompare(String(a.date || ''));
  const clean = s => String(s || '').trim().toLowerCase();

  const positive = (n,zero=false) => {
    const v = Number(n);
    if (!Number.isSafeInteger(v) || v < (zero?0:1) || v>999999999999)
      throw Error('Enter a valid amount in whole shillings.');
    return v;
  };
  const s = { page:'finance', tab:'invoices', term:'', year:'', classId:'', method:'', status:'', month:'', q:'', studentId:'', pageNo:0 };
  const feeTabs = {invoices:'Invoices',payments:'Payments',instalments:'Instalments',arrears:'Arrears',bursaries:'Bursaries & adjustments',awards:'Sponsor report',fees:'Fee structure'};
  const accountTabs = {entries:'General ledger',cash:'Cashbook',trial:'Trial balance',reports:'Statements',budgets:'Budgets',accounts:'Accounts'};
  const schoolTerms = ['Term 1','Term 2','Term 3'];
  const get = (kind,id) => byId(kind,id) || {};
  const learner = id => get('students',id);
  const label = id => [learner(id).name,learner(id).code].filter(Boolean).join(' · ') || 'Archived learner';
  const classLabel = id => get('classes',id).name || 'Unassigned';
  const termOf = r => [r.term,r.year].join(' ');
  const current = () => ({year:String(config().year),term:config().term});
  const inPeriod = (r,t) => (!t.term || r.term===t.term) && (!t.year || r.year===t.year);
  const ok = r => r.status==='Approved';
  const clearFilters = () => Object.assign(s,current(),{q:'',classId:'',month:'',status:'',method:'',studentId:'',pageNo:0});
  const txt = value => esc(value ?? '');
  const dateText = d => d ? txt(fmtDate(d)) : '—';
  const schoolUser = () => !['parent','learner'].includes(user.role);
  const canPost = kind => schoolUser() && can(kind);
  const canReview = item => user.role==='director' && item.status==='Pending' && (user.id!==item.creator);
  const numId = (prefix,id) => prefix + '-' + id.replace(/-/g,'').slice(0,10).toUpperCase();
  const hasReversal = id => db.bursaries.some(b=>b.paymentId===id && b.type==='Reversal' && ok(b));
  const dash = v => v ? money(v) : '—';
  // A posted invoice has immutable dates. Relief and money received clear the earliest dues first.
  const planFields=()=>'<details><summary>Split into instalments</summary>'+note('Use the due date above for the first instalment. Payments and approved relief cover the oldest dues first.')+
    split(input('portions','Number of instalments',1,'number','min="1" max="12" step="1" required'),input('spacing','Days between payments',30,'number','min="1" max="365" step="1" required'))+'</details>';
  function plan(v,total) {
    const portions=positive(v.portions),spacing=positive(v.spacing);
    if(portions>Math.min(12,total)||spacing>365)throw Error('Choose 1–12 payments and 1–365 days. Each payment must be at least one shilling.');
    return portions===1?{}:{portions,spacing};
  }
  function schedule(r){
    const count=Number.isInteger(r.portions)&&r.portions>1&&r.portions<=12?r.portions:1;
    const amount=Math.floor(r.amount/count), extra=r.amount%count;
    let credit=r.adjusted+r.paid;
    const list=[];
    for(let j=0;j<count;j++){
      const charge=amount+(j<extra?1:0),applied=Math.min(charge,credit);
      const due=j===0?r.due:dateOffset(j*r.spacing,r.due);
      list.push({charge,due,applied,out:charge-applied});
      credit-=applied;
    }
    return list;
  }
  function balanceRows(scope=db) {
    const rows = new Map(scope.invoices.map(i=>[i.id,{...i,paid:0,adjusted:0}]));
    for (const p of scope.payments) {
      const r=rows.get(p.invoiceId);
      if (r) r.paid+=p.amount;
    }
    for (const b of scope.bursaries) {
      const r=rows.get(b.invoiceId);
      if (!r || !ok(b)) continue;
      if (b.type==='Reversal') r.paid-=b.amount;
      else r.adjusted+=b.amount;
    }
    const now=today();
    return [...rows.values()].map(r=>{
      const net=r.amount-r.adjusted, balance=net-r.paid;
      const portions=schedule(r);
      const late=sum(portions.filter(x=>x.due&&x.due<now),'out');
      return {...r,net,balance,late,nextDue:portions.find(x=>x.out>0)?.due||r.due,status:balance===0?'Settled':balance<0?'Credit':late?'Overdue':r.paid?'Part paid':'Unpaid'};
    });
  }
  function totals(rows) {
    const billed=sum(rows,'net'), collected=sum(rows,'paid');
    return {billed,collected,outstanding:billed-collected,adjusted:sum(rows,'adjusted'),gross:sum(rows),arrears:sum(rows,'late')};
  }
  function stats(term=current()) {
    const invoices=db.invoices.filter(i=>inPeriod(i,term));
    return totals(balanceRows({invoices,payments:db.payments,bursaries:db.bursaries}));
  }
  const btn = (act,title,ic='',id='',cls='btn') => '<button type="button" class="'+cls+'" data-fin="'+act+'" data-fi-id="'+txt(id)+'">'+(ic?icon(ic,16):'')+txt(title)+'</button>';
  const link = (act,title,id) => btn(act,title,'',id,'fin-link');
  const cta = (act,title,ic,id) => btn(act,title,ic,id,'btn primary');
  const small = txtVal => '<small>'+txt(txtVal)+'</small>';
  const note = v => '<p class="fin-muted">'+txt(v)+'</p>';
  const nameCell = r => link('statement',learner(r.studentId).name || 'Archived learner',r.studentId)+small([learner(r.studentId).code,classLabel(r.classId || learner(r.studentId).classId)].filter(Boolean).join(' · '));
  const color = v => ['Settled','Paid','Approved','Received'].includes(v)?'green':['Overdue','Reversed','Rejected'].includes(v)?'red':v==='Part paid'?'blue':'amber';
  const status = v => badge(v,color(v));
  const metric = (ic,title,value,meta='UGX') => '<div class="panel fin-kpi"><div>'+icon(ic,18)+txt(title)+'</div><strong>'+money(value)+'</strong><span>'+txt(meta)+'</span></div>';
  const kpis = (...values) => '<div class="fin-kpis">'+values.map(x=>metric(...x)).join('')+'</div>';
  const options = (values,selected) => values.map(x=>{const [k,v]=Array.isArray(x)?x:[x,x];return '<option value="'+txt(k)+'"'+(k===selected?' selected':'')+'>'+txt(v)+'</option>'}).join('');
  const dropdown = (key,title,opts) => '<select aria-label="'+txt(title)+'" data-fi-filter="'+key+'">'+options([['',title],...opts],s[key])+'</select>';
  const switcher = obj => '<div class="fin-nav" aria-label="Finance views">'+Object.entries(obj).map(([k,v])=>'<button type="button" data-fin="tab" data-fi-id="'+k+'" aria-pressed="'+(s.tab===k)+'">'+txt(v)+'</button>').join('')+'</div>';
  const input = (key,title,value='',type='text',atts='required') => '<label>'+txt(title)+'<input name="'+key+'" type="'+type+'" value="'+txt(value)+'" '+atts+'></label>';
  const chooser = (key,title,opts,val='',req=true) => '<label>'+txt(title)+'<select name="'+key+'"'+(req?' required':'')+'>'+options(opts,val)+'</select></label>';
  const cost = (key='amount',title='Amount (UGX)',val='',min=1) => input(key,title,val,'number','required min="'+min+'" max="999999999999" step="1" inputmode="numeric"');
  const split = (...items) => '<div class="grid2">'+items.join('')+'</div>';
  const formDate = (title='Date') => input('date',title,today(),'date','required max="'+txt(today())+'"');
  const promptTitle = (title,explanation) => '<div><h1>'+txt(title)+'</h1><p>'+txt(explanation)+'</p></div>';
  const summary = (title,amount) => '<div class="fin-total"><span>'+txt(title)+'</span><span>UGX '+money(amount)+'</span></div>';
  const details = items => '<div class="fin-detail">'+items.map(([a,b])=>'<div><strong>'+txt(a)+'</strong>'+txt(b || '—')+'</div>').join('')+'</div>';
  const htmlTable = (heads,rows,records=false) => '<div class="fin-table'+(records?' fin-records':'')+'"><table><thead><tr>'+heads.map(h=>'<th scope="col"'+(h[0]==='#'?' class="fin-num"':'')+'>'+txt(h.replace(/^#/,''))+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map((c,i)=>'<td data-fi-label="'+txt(heads[i].replace(/^#/,''))+'"'+(heads[i][0]==='#'?' class="fin-num"':'')+'><div>'+c+'</div></td>').join('')+'</tr>').join('')+'</tbody></table></div>';
  function titleRow(title,actions='') {return '<div class="fin-row fin-pad"><h3>'+txt(title)+'</h3><div class="fin-btns">'+actions+'</div></div>'}
  const searches = (values,q) => !q || clean(values.join(' ')).includes(clean(q));
  const pageSize=12;
  let report=null, paper=null;
  function table(title,heads,items,custom='',filter=true,empty='No records match this view.',exportHeads=heads) {
    const list=filter ? items.filter(r=>searches(r.values,s.q)) : items;
    const pages=Math.max(1,Math.ceil(list.length/pageSize));
    s.pageNo=Math.min(Math.max(0,s.pageNo),pages-1);
    const start=s.pageNo*pageSize;
    const shown=list.slice(start,start+pageSize);
    const count=list.length;
    report={title,heads:exportHeads.map(h=>h.replace(/^#/,'')),rows:list.map(r=>r.values)};
    const paging=pages>1 ? '<div class="fin-btns">'+(start?btn('prev','Previous','','','btn small'):'')+note('Page '+(s.pageNo+1)+' of '+pages)+(start+pageSize<count?btn('next','Next','','','btn small'):'')+'</div>' : '';
    const withActions=items.some(r=>r.actions);
    const hasTools=count>0?btn('csv','CSV','Download','','btn small')+btn('excel','Excel','Download','','btn small')+btn('print','Print','Printer','','btn small'):'';
    const search=filter?'<input type="search" id="fiSearch" data-fi-filter="q" placeholder="Search records…" aria-label="Search records" value="'+txt(s.q)+'">':'';
    return '<section class="panel fin-card">'+titleRow(title,hasTools)+(search||custom?'<div class="fin-filters">'+search+custom+'</div>':'')+
       (count?htmlTable(withActions?[...heads,'Actions']:heads,shown.map(r=>withActions?[...r.cells,r.actions || '']:r.cells),true):'<div class="fin-empty">'+txt(empty)+'</div>')+
       (count?'<div class="fin-row fin-pad">'+note((start+1)+'–'+(start+shown.length)+' of '+count+' records')+paging+'</div>':'')+'</section>';
  }
  function exportReport(print) {
    if(!report) return;
    const {title,heads,rows}=report;
    const period=[s.term,s.year,s.month,s.classId?classLabel(s.classId):'',s.method,s.status].filter(Boolean).join(' · ');
    if (print) {
      printDoc(title,'<div class="fin">'+note([period,'Amounts in UGX',s.q?'Search “'+s.q+'”':''].filter(Boolean).join(' · '))+htmlTable(heads,rows.map(r=>r.map(v=>typeof v==='number'?money(v):txt(v))))+'</div>');
    } else csv('Angeda-'+s.tab+'-'+today()+'.csv',[heads,...rows]);
  }
  function filters(monthly=false) {
    const years=Array.from(new Set([current().year,...db.invoices.map(i=>i.year),...db.entries.map(i=>i.year),...db.budgets.map(i=>i.year),...db.payroll.map(i=>i.year),...db.fees.map(i=>i.year),...importRows().map(i=>i.year),...termPlans().map(i=>i.year)])).filter(Boolean).sort().reverse();
    return dropdown('term','All terms',schoolTerms)+dropdown('year','All years',years)+(monthly?'<input aria-label="Calendar month" type="month" data-fi-filter="month" value="'+txt(s.month)+'">':'');
  }
  const classFilter = () => dropdown('classId','All classes',db.classes.filter(c=>!c._sample||user?.isSample).map(c=>[c.id,c.name]));
  function studentFilters() {
    if(s.studentId) return btn('all','All learners','X','','btn small');
    return schoolUser()?classFilter():'';
  }
  const matchStudent = r => (!s.classId || r.classId===s.classId) && (!s.studentId || r.studentId===s.studentId);
  const periodLabel = () => (s.term || 'All terms')+' · '+(s.year || 'All years');
  // Historical collection reports are read-only and never post to the ledger.
  const importRows = () => sees('feeimports') && ['admin','director','bursar'].includes(user?.role) && !user.isSample
    ? (db.feeimports||[]).filter(r=>!r._sample) : [];
  const sourceClass = r => r.sourceClass || r.sheet;
  const amountShown = v => v==null ? '—' : money(v);
  function historyStatus(r) {
    if(r.payable==null || r.balance==null || (!r.payable && r.t1==null && r.t2==null && r.t3==null))return 'Missing amounts';
    if(r.balance<0)return 'Credit';
    if(r.balance>0)return 'Balance due';
    return r.payable?'Settled':'Zero payable';
  }
  function historyView(tabs) {
    const all=importRows().filter(r=>inPeriod(r,s)&&matchStudent(r));
    const rows=all.filter(r=>(!s.status||historyStatus(r)===s.status)&&searches([label(r.studentId),sourceClass(r),r.sheet,termOf(r)],s.q));
    const heading='<div class="pagehead">'+promptTitle('Fee history',periodLabel()+' · Imported collection reports')+'</div>';
    const due=sum(rows.filter(r=>r.balance>0),'balance'),credit=-sum(rows.filter(r=>r.balance<0),'balance');
    const counters=kpis(['FileText','Reported payable',sum(rows,'payable')],['Wallet','Reported paid',sum(rows,'paid'),'UGX · Terms 2 and 3'],
      ['Clock','Net balance',sum(rows,'balance')],['Wallet','Credit included',credit]);
    const fields=filters()+studentFilters()+dropdown('status','All balances',['Balance due','Settled','Credit','Zero payable','Missing amounts'])+
      '<input type="search" id="fiSearch" data-fi-filter="q" placeholder="Name, ID or class" aria-label="Search fee history" value="'+txt(s.q)+'">';
    const info=note('Amounts in UGX. Payments cover Terms 2 and 3 together. A dash means the source cell was blank. These figures stay separate from posted invoices, receipts and cash balances.')+
      note(rows.length+(rows.length===1?' record.':' records.')+' Positive balances total UGX '+money(due)+'. Credits reduce the net balance. Open a learner to check the original row.');
    const list=rows.map(r=>{
      const state=historyStatus(r);
      return {values:[label(r.studentId),sourceClass(r),termOf(r),r.t1??'',r.t2??'',r.t3??'',r.payable??'',r.paid??'',r.balance??'',state,r.sheet,r.row],
        cells:[link('historyDetail',learner(r.studentId).name||'Learner',r.id)+small([learner(r.studentId).code,sourceClass(r)].join(' · ')),
          amountShown(r.t1),amountShown(r.t2),amountShown(r.t3),amountShown(r.payable),amountShown(r.paid),'<strong>'+amountShown(r.balance)+'</strong>',status(state)]};
    });
    return heading+counters+switcher(tabs)+info+table('Learner fee history',['Learner','#T1 arrears','#T2 fees','#T3 fees','#Payable','#Paid T2 + T3','#Balance','Status'],list,fields,false,'No imported learners match these filters.',
      ['Learner','Source class','Report period','#Term 1 arrears','#Term 2 fees','#Term 3 fees','#Payable','#Paid Terms 2 and 3','#Balance','Status','Sheet','Row']);
  }
  function historyDetail(id) {
    const r=importRows().find(x=>x.id===id);
    if(!r)return;
    const title=details([['Learner',label(r.studentId)],['Source class',r.sourceClass||r.sheet+' (from sheet)'],['Report',termOf(r)],['Source',r.sheet+' · row '+r.row],['Status',historyStatus(r)]]);
    const amounts=[['Term 1 arrears',r.t1],['Term 2 fees',r.t2],['Term 3 fees',r.t3],['Total payable',r.payable],['Paid in Terms 2 and 3',r.paid],['Reported balance',r.balance]];
    const breakdown=htmlTable(['Reported amount','#UGX'],amounts.map(([key,v])=>[key,amountShown(v)]));
    const context=note('Read-only report. A dash marks an empty cell. Later transactions do not change this history.')+
      (r.matched?note('This learner already had a school record. Check the posted invoices separately before collecting or carrying forward a balance.'):'');
    const extra=Object.entries(r.sourceExpressions||{}).map(([k,v])=>[txt(({D:'Term 1 arrears',E:'Term 2 fees',F:'Term 3 fees',H:'Combined payments'})[k]||k),txt(v)]);
    const calculations=extra.length?'<details><summary>Workbook calculations</summary>'+htmlTable(['Field','Source calculation'],extra)+'</details>':'';
    const entry=user.role==='admin'&&sees('feeannotations')&&(db.feeannotations||[]).find(n=>!n._sample&&n.importId===id&&n.studentId===r.studentId);
    const notes=entry?'<details><summary>Private source notes</summary>'+note('Unverified comments from the workbook. Visible to the administrator only.')+
      htmlTable(['Cell','Source note'],Object.entries(entry.notes).map(([k,v])=>[txt(k+r.row),txt(v)]),true)+'</details>':'';
    modal('Learner fee history','<div class="fin stack">'+title+breakdown+context+calculations+notes+'</div>',true);
  }
  function financeView() {
    const canBill=canPost('invoices'), canPay=canPost('payments');
    const allRows=balanceRows(), rows=allRows.filter(r=>inPeriod(r,s)&&matchStudent(r)).reverse().sort(byDate);
    const ids=new Set(rows.map(r=>r.id));
    const t=totals(rows);
    const tabs=schoolUser()?(importRows().length?{...feeTabs,feeHistory:'Fee history'}:feeTabs):{invoices:'Invoices',payments:'Payments',arrears:'Arrears'};
    if(!tabs[s.tab]) s.tab='invoices';
    if(s.tab==='feeHistory')return historyView(tabs);
    const extra=s.tab==='fees'?btn('rate','New fee item','Plus'):s.tab==='bursaries'?btn('adjust','Request adjustment','Plus'):btn('invoice','New invoice','Plus',s.studentId);
    const heading=promptTitle('Fees & payments',periodLabel()+(s.studentId?' · '+label(s.studentId):' · Ugandan shillings'));
    const actions=(canBill?extra:'')+(canPay?cta('pay','Record payment','Wallet',s.studentId):'');
    let html='<div class="pagehead">'+heading+'<div class="fin-btns">'+actions+'</div></div>';
    if(s.tab!=='fees') html+=kpis(['FileText','Net billed',t.billed,'UGX · '+rows.length+' invoices'],['Wallet','Collected',t.collected],['Clock','Outstanding',t.outstanding],['CalendarClock','Overdue',t.arrears]);
    html+=switcher(tabs);
    if(tabs.feeHistory&&s.tab==='invoices')html+=note('Invoice totals cover posted transactions only. Open Fee history to see the imported school report.');
    const fields=filters()+studentFilters();
    if(s.tab==='instalments'){
      const list=rows.filter(r=>r.portions>1).flatMap(r=>schedule(r).map((x,j)=>{
        const state=x.out===0?'Settled':x.due<today()?'Overdue':'Scheduled';
        return {values:[label(r.studentId),r.number,j+1,x.due,x.charge,x.applied,x.out,state],
          cells:[nameCell(r),link('bill',r.number,r.id),txt(j+1),dateText(x.due),money(x.charge),money(x.applied),money(x.out),status(state)]};
      }));
      return html+table('Instalment schedule',['Learner','Invoice','No.','Due','#Charge','#Covered','#Balance','Status'],list,fields,true,'No split invoices. Use Split into instalments when creating an invoice.');
    }
    if(s.tab==='invoices'||s.tab==='arrears') {
      const arrears=s.tab==='arrears';
      const set=rows.filter(r=>arrears?r.status==='Overdue':!s.status||s.status===r.status);
      const list=set.map(r=>({
        values:[label(r.studentId),r.number,r.item,termOf(r),r.nextDue,r.net,r.paid,arrears?r.late:r.balance,r.status],
        cells:[nameCell(r),link('bill',r.number,r.id)+small(r.item),dateText(r.nextDue)+small(termOf(r)),money(r.net),money(r.paid),'<strong>'+money(arrears?r.late:r.balance)+'</strong>',status(r.status)],
        actions:canPay&&r.balance>0?link('payInvoice','Pay',r.id):link('bill','View',r.id)
      }));
      return html+table(arrears?'Overdue invoices':'Learner invoices',['Learner','Invoice','Due date','#Net billed','#Paid',arrears?'#Overdue':'#Balance','Status'],list,fields+(arrears?'':dropdown('status','All statuses',['Settled','Overdue','Part paid','Unpaid','Credit'])),true,arrears?'No overdue invoices in this view.':'No invoices in this view.',['Learner','Invoice','Item','Term','Due date','#Net billed','#Paid',arrears?'#Overdue':'#Balance','Status']);
    }
    if(s.tab==='payments') {
      const items=db.payments.filter(p=>ids.has(p.invoiceId)&&(!s.method||p.method===s.method)).reverse().sort(byDate);
      const reversed=new Set(db.bursaries.filter(a=>a.type==='Reversal'&&ok(a)).map(a=>a.paymentId));
      const list=items.map(p=>{
        const state=reversed.has(p.id)?'Reversed':'Received';
        return {values:[p.date,label(p.studentId),p.number,p.method,p.reference,p.amount,state],cells:[dateText(p.date),nameCell(p),link('receipt',p.number,p.id),txt(p.method),txt(p.reference || '—'),money(p.amount),status(state)],actions:link('receipt','View receipt',p.id)};
      });
      return html+table('Payments & receipts',['Date','Learner','Receipt','Method','Reference','#Amount','Status'],list,fields+dropdown('method','All methods',methods));
    }
    if(s.tab==='awards'){
      const selected=db.bursaries.filter(a=>a.type==='Bursary'&&ids.has(a.invoiceId)&&(!s.status||a.status===s.status));
      const booked=awardTotals();
      const list=selected.sort(byDate).map(a=>{
        const source=get('invoices',a.invoiceId),applied=ok(a)?a.amount:0;
        const ref=a.awardRef||'Legacy',who=a.sponsor||a.reason||'Unspecified';
        const limit=a.limit||'',remaining=limit===''?'':limit-(booked.get(a.awardRef)||0);
        const state=a.status==='Approved'?'Beneficiary':a.status;
        return {values:[who,ref,label(a.studentId),source.item,source.number,a.amount,applied,limit,remaining,state],
           cells:[txt(who),link('review',ref,a.id),nameCell(a),txt(source.item),link('bill',source.number,source.id),money(a.amount),money(applied),limit?money(limit):'—',limit?money(remaining):'—',status(state)]};
      });
      return html+note('Search by sponsor or application reference. Applied is per invoice. The award limit and remaining funds repeat across linked invoices and include all terms. Legacy requests may not have a limit.')+
        table('Sponsor & beneficiary report',['Sponsor','Award','Learner','Item','Invoice','#Requested','#Applied','#Limit','#Remaining','Status'],list,fields+dropdown('status','All statuses',['Pending','Approved','Rejected']));
    }
    if(s.tab==='bursaries') {
      const list=db.bursaries.filter(a=>ids.has(a.invoiceId)&&(!s.status||s.status===a.status)).sort(byDate).map(a=>({
        values:[a.date,label(a.studentId),get('invoices',a.invoiceId).number,a.type,a.reason,a.amount,a.status],
        cells:[dateText(a.date),nameCell(a),link('bill',get('invoices',a.invoiceId).number,a.invoiceId),txt(a.type),txt(a.reason),money(a.amount),status(a.status)],
        actions:link('review',canReview(a)?'Review':'Details',a.id)
      }));
      return html+table('Bursaries & adjustments',['Date','Learner','Invoice','Type','Sponsor or reason','#Amount','Status'],list,fields+dropdown('status','All statuses',['Pending','Approved','Rejected']));
    }
    const list=db.fees.filter(f=>inPeriod(f,s)&&(!s.classId||f.classId===s.classId)).map(f=>({
      values:[f.item,classLabel(f.classId),f.category,termOf(f),f.amount],
      cells:[txt(f.item),txt(classLabel(f.classId)),txt(f.category),txt(termOf(f)),money(f.amount)],
      actions:canBill?link('batch','Bill class',f.id)+' '+link('rate','Edit',f.id):''
    }));
    return html+table('Fee structure',['Fee item','Class','Learners','Term','#Rate (UGX)'],list,filters()+classFilter());
  }
  // Printable financial records. A reprint never issues another payment.
  function documentView(title,html,actions='',wide=false,printTitle=title) {
    paper={owner:user,title:printTitle,html:'<div class="fin fin-paper">'+html+'</div>'};
    modal(title,paper.html+'<div class="actions">'+actions+cta('docPrint','Print','Printer')+'</div>',wide);
  }
  function statement(id) {
    if(!learner(id).id) return toast('Choose a learner to view a fee statement.');
    const rows=balanceRows().filter(r=>r.studentId===id).sort(byDate);
    const t=totals(rows);
    const detailsHtml=details([['Learner',label(id)],['Class',classLabel(learner(id).classId)],['Statement date',fmtDate(today())],['Period','All terms']]);
    const bills=rows.map(r=>[link('bill',r.number,r.id),txt(termOf(r)),txt(r.item),money(r.amount),money(r.adjusted),money(r.paid),money(r.balance)]);
    const receipts=db.payments.filter(p=>p.studentId===id).sort(byDate).map(p=>[dateText(p.date),link('receipt',p.number,p.id),txt(p.method),txt(p.reference),hasReversal(p.id)?'Reversed':money(p.amount)]);
    const html=detailsHtml+(bills.length?htmlTable(['Invoice','Term','Item','#Billed','#Relief','#Paid','#Due'],bills)+summary('Total due',t.outstanding):note('This learner has no invoices.'))+(receipts.length?'<h3>Receipts</h3>'+htmlTable(['Date','Receipt','Method','Reference','#UGX'],receipts):'');
    const historical=importRows().filter(r=>r.studentId===id);
    const actions=historical.map(r=>btn('historyDetail','Fee history · '+termOf(r),'FileText',r.id)).join('');
    documentView('Fee statement',html+(historical.length?note('This statement covers posted transactions only. Imported fee history is kept separately.'):''),actions+(canPost('invoices')&&learner(id).status==='Active'?btn('invoice','New invoice','Plus',id):'')+(canPost('payments')&&t.outstanding>0?btn('pay','Record payment','Wallet',id):''),true);
  }
  function bill(id) {
    const r=balanceRows().find(i=>i.id===id);
    if(!r) return toast('Invoice unavailable.');
    const related=db.payments.filter(p=>p.invoiceId===id).sort(byDate);
    const records=related.map(p=>[dateText(p.date),link('receipt',p.number,p.id),txt(p.method),hasReversal(p.id)?'Reversed':money(p.amount)]);
    const html=details([['Learner',label(r.studentId)],['Class',classLabel(r.classId)],['Invoice',r.number],['Term',termOf(r)],['Issue date',fmtDate(r.date)],[r.portions>1?'First due date':'Due date',fmtDate(r.due)]])+
      htmlTable(['Item','#Gross','#Relief','#Paid'],[[txt(r.item),money(r.amount),money(r.adjusted),money(r.paid)]])+summary('Balance due',r.balance)+
      (r.portions>1?'<h3>Instalments</h3>'+htmlTable(['Due date','#Charge','#Covered','#Balance'],schedule(r).map(x=>[dateText(x.due),money(x.charge),money(x.applied),money(x.out)]))+note('Amounts covered include approved relief and payments.'):'')+
      (records.length?htmlTable(['Date','Receipt','Method','#UGX'],records):'');
    documentView('Fee invoice',html,btn('statement','Statement','',r.studentId)+(r.balance>0&&canPost('bursaries')?btn('adjust','Adjust','',id):'')+(r.balance>0&&canPost('payments')?btn('payInvoice','Record payment','Wallet',id):''));
  }
  function receipt(id,first=false) {
    const p=get('payments',id), i=get('invoices',p.invoiceId);
    if(!p.id) return toast('Receipt unavailable.');
    const reversed=hasReversal(id), requested=db.bursaries.some(a=>a.paymentId===id&&a.status==='Pending');
    const title=reversed?'Reversed receipt':first?'Payment receipt':'Payment receipt · Copy';
    let html=details([['Receipt number',p.number],['Payment date',fmtDate(p.date)],['Learner',label(p.studentId)],['Class',classLabel(i.classId)],['Fee item',i.item],['Invoice',i.number],['Payment method',p.method],['Transaction reference',p.reference],['Term',termOf(p)],['Status',reversed?'Reversed':requested?'Reversal requested':'Received']])+summary(reversed?'Reversed amount':'Amount received',p.amount);
    html+=note(reversed?'This payment has been reversed. It no longer counts towards the learner’s fees.':'Quote the receipt number when making an enquiry.');
    documentView(title,html,btn('statement','Statement','',p.studentId)+(!reversed&&!requested&&canPost('bursaries')?btn('reverse','Request reversal','',p.id):''));
  }
  let submitter=null;
  function ask(title,fields,submitLabel,apply,wide=false) {
    const owner=user;
    submitter=async data=>{
      if(owner!==user||!owner||mode!=='cloud')throw Error('Reopen this action from your current account.');
      return apply(data);
    };
    modal(title,'<form id="finForm" class="stack fin">'+fields+'<p class="fin-error" role="alert" hidden></p><div class="actions">'+btn('cancel','Cancel')+'<button class="btn primary" type="submit">'+txt(submitLabel)+'</button></div></form>',wide);
  }
  function rate(id) {
    if(!canPost('fees')) return;
    const f=id?get('fees',id):{...current(),category:'All'};
    if(!db.classes.some(c=>!c._sample)) return toast('Add a class before setting a fee.');
    ask(id?'Edit fee item':'New fee item',note('A rate applies to one class and term. Changing it keeps issued invoices intact.')+
      split(chooser('classId','Class',db.classes.filter(c=>!c._sample||user?.isSample).map(c=>[c.id,c.name]),f.classId),chooser('category','Learners',['All','Day','Boarding'],f.category))+
      split(chooser('term','Term',schoolTerms,f.term),input('year','Year',f.year,'number','required min="2000" max="2200"'))+
      input('item','Fee item',f.item || 'Tuition','text','required maxlength="70" list="fi-items"')+'<datalist id="fi-items">'+options(categories)+'</datalist>'+cost('amount','Rate per learner (UGX)',f.amount),
      'Save rate',async v=>{
        if(!v.item) throw Error('Enter a fee item.');
        if(db.fees.some(g=>g.id!==id&&inPeriod(g,v)&&g.classId===v.classId&&clean(v.item)===clean(g.item)&&(v.category===g.category||v.category==='All'||g.category==='All'))) throw Error('This fee is already configured for the selected learners.');
        await save('fees',{...f,...v,amount:positive(v.amount)},'Fee rate saved.');
      });
  }
  const studentsSorted = () => db.students.filter(x=>(!x._sample||user?.isSample)&&x.status==='Active').sort((a,b)=>a.name.localeCompare(b.name));
  const invoiceRecord = (r,item,amount,date,due,period) => {
    const id=uid();
    return {id,studentId:r.id,classId:r.classId,year:period.year,term:period.term,date,due,item,amount,number:numId('INV',id)};
  };
  const alreadyBilled = (r,item,t) => db.invoices.some(i=>i.studentId===r.id && inPeriod(i,t) && clean(i.item)===clean(item));
  const candidates = f => studentsSorted().filter(x=>x.classId===f.classId&&(f.category==='All'||x.category===f.category)&&!alreadyBilled(x,f.item,f));
  function batch(id) {
    if(!canPost('invoices')) return;
    const f=get('fees',id), eligible=candidates(f);
    if(!eligible.length) return toast('No unbilled learners match this rate.');
    const count=eligible.length, preview=eligible.map(r=>r.id).join(',');
    ask('Bill a class','<div class="fin-paper">'+details([['Class',classLabel(f.classId)],['Fee item',f.item],['Term',termOf(f)],['Category',f.category],['Learners',count],['Per learner','UGX '+money(f.amount)]])+summary('Total to bill',count*f.amount)+note('Active learners who already have this fee item for the selected term are excluded.')+'</div>'+
      input('due','First payment due',today(),'date','required min="'+txt(today())+'"')+planFields(),
      'Issue '+count+' invoices',async v=>{
        const selected=candidates(f);
        if(selected.map(r=>r.id).join(',')!==preview) throw Error('The roster changed. Reopen this form.');
        await commit(selected.map(r=>({kind:'invoices',record:{...invoiceRecord(r,f.item,f.amount,today(),v.due,f),...plan(v,f.amount)}})),count+' invoices issued.');
      });
  }
  function quickLookup(kind,rows,toPair) {
    const field=$('#finForm [name="'+kind+'"]'), query=$('#finForm [name="lookup"]');
    query.addEventListener('input',()=>{
      const filtered=rows.filter(row=>{
       const p=kind==='studentId'?row:learner(row.studentId);
       return searches([toPair(row)[1],p.payCode,p.code,classLabel(p.classId)],query.value)
      }).map(toPair);
      field.innerHTML=options([['',filtered.length?'Select a match':'No matches'],...filtered],filtered.length===1?filtered[0][0]:'');
      field.dispatchEvent(new Event('change'));
    });
  }
  const searchField = () => input('lookup','Find learner','','search','placeholder="Name, student ID, pay code or class" autocomplete="off"');
  function invoice(id='') {
    if(!canPost('invoices')) return toast('Issuing invoices requires finance access.');
    if(id&&learner(id).status!=='Active')return toast('Select an active learner for a new invoice.');
    const list=studentsSorted(), term=current(), toPair=r=>[r.id,label(r.id)+' · '+classLabel(r.classId)];
    if(!list.length) return toast('Register an active learner first.');
    ask('New invoice',note('Billing period · '+termOf(term))+searchField()+chooser('studentId','Learner',[['','Select a learner'],...list.map(toPair)],id)+
      chooser('rate','Fee structure',[['','Custom charge']],'',false)+input('item','Fee item','Tuition','text','required maxlength="70" list="fi-items"')+'<datalist id="fi-items">'+options(categories)+'</datalist>'+cost()+split(formDate('Issue date'),input('due','First payment due',today(),'date'))+planFields(),
      'Issue invoice',async v=>{
        const r=learner(v.studentId);
        if(r.status!=='Active'||!v.item) throw Error('Select an active learner and enter a fee item.');
        if(v.date>v.due) throw Error('The due date must fall on or after the issue date.');
        if(alreadyBilled(r,v.item,term)) throw Error('This learner already has an invoice for this item and term. Choose another fee item or request an adjustment.');
        const rec={...invoiceRecord(r,v.item,positive(v.amount),v.date,v.due,term),...plan(v,positive(v.amount))};
        if(await save('invoices',rec,'Invoice issued.')) bill(rec.id);
      });
    const f=$('#finForm').elements;
    function setRate() {
      const item=get('fees',f.rate.value);
      f.namedItem('item').value=item.item || 'Tuition'; f.amount.value=item.amount || '';
    }
    function eligibleRates() {
      const r=learner(f.studentId.value);
      const rates=db.fees.filter(x=>inPeriod(x,term)&&x.classId===r.classId&&(x.category==='All'||r.category===x.category)&&!alreadyBilled(r,x.item,term));
      f.rate.innerHTML=options([['','Custom charge'],...rates.map(x=>[x.id,x.item+' · UGX '+money(x.amount)])],rates[0]?.id);
      setRate();
    }
    f.studentId.addEventListener('change',eligibleRates);f.rate.addEventListener('change',setRate);eligibleRates();
    quickLookup('studentId',list,toPair);
  }
  function awardTotals(){
    const map=new Map();
    for(const a of db.bursaries)if(ok(a)&&a.type==='Bursary'&&a.awardRef)map.set(a.awardRef,(map.get(a.awardRef)||0)+a.amount);
    return map;
  }
  function awardFields(){
    return '<div class="stack" id="awardFields">'+note('Apply to the selected invoice. Reuse one award reference for all covered fee items of the same pupil. The director reviews each request.')+
      split(input('sponsor','Sponsor or funding source','','text','maxlength="90"'),input('awardRef','Application / award reference','','text','maxlength="48"'))+
      cost('limit','Total award limit (UGX)')+input('support','Supporting evidence or file reference','','text','maxlength="240"')+
      note('Reference the approved school file. Do not enter sensitive medical or family details.')+'</div>';
  }
  function collectForm(studentId='',id='',adjust=false) {
    if(!canPost(adjust?'bursaries':'payments')) return toast('This action requires finance access.');
    const list=balanceRows().filter(i=>i.balance>0&&(!studentId||i.studentId===studentId)&&(!id||i.id===id)).sort((a,b)=>String(a.due).localeCompare(String(b.due)));
    if(!list.length) return modal('No outstanding invoices','<div class="stack fin">'+note('Issue a fee invoice before recording a payment or requesting an adjustment.')+'<div class="actions">'+btn('cancel','Close')+(canPost('invoices')?cta('invoice','New invoice','Plus',studentId):'')+'</div></div>');
    const pair=i=>[i.id,label(i.studentId)+' · '+i.item+' · '+termOf(i)+' · '+i.number];
    const selected=id || (list.length===1?list[0].id:'');
    ask(adjust?'Request adjustment':'Record payment',(studentId||id?'':searchField())+
      chooser('invoiceId','Unpaid invoice',[['','Select an invoice'],...list.map(pair)],selected)+
      '<div class="fin-paper" id="fiDue"></div>'+cost()+
      (adjust?chooser('type','Adjustment type',types)+input('reason','Reason for application','','text','required maxlength="160"')+awardFields()+note('A different director must approve the adjustment. If there is one director, ask an administrator or bursar to submit the request.'):
       split(formDate('Payment date'),chooser('method','Method',methods))+input('reference','Transaction reference','','text','maxlength="100" placeholder="Required for bank or mobile money"')+note('Record funds already received. This form does not initiate a transfer.')),
      adjust?'Submit for review':'Save payment',async v=>{
        const i=balanceRows().find(r=>r.id===v.invoiceId), amount=positive(v.amount);
        if(!i||amount>i.balance) throw Error('The amount exceeds the current invoice balance.');
        if(adjust) {
          if(!v.reason) throw Error('Enter the sponsor or a reason.');
          if(v.type!=='Bursary')return requestAdjustment(i,v.type,v.reason,amount);
          const awardRef=v.awardRef.toUpperCase(),limit=positive(v.limit);
          if(!v.sponsor||!v.support||!/^[-A-Z0-9_./]{1,48}$/.test(awardRef))throw Error('Enter the sponsor, evidence and an award reference using letters, digits, dots, underscores, hyphens or slashes.');
          const existing=db.bursaries.filter(a=>a.awardRef===awardRef&&a.status!=='Rejected');
          if(existing.some(a=>a.studentId!==i.studentId||a.sponsor!==v.sponsor||a.limit!==limit))throw Error('That reference already belongs to a different learner, sponsor or award limit.');
          if(amount+(awardTotals().get(awardRef)||0)>limit)throw Error('The requested amount exceeds available award funds.');
          return requestAdjustment(i,v.type,v.reason,amount,'',{awardRef,sponsor:v.sponsor,limit,support:v.support});
        }
        if(v.date<i.date) throw Error('The payment date cannot be earlier than the invoice.');
        if(v.method!=='Cash'&&!v.reference) throw Error('Enter the bank or mobile money reference.');
        if(v.method!=='Cash'&&db.payments.some(p=>p.method!=='Cash'&&clean(p.reference)===clean(v.reference))) throw Error('This transaction reference has already been recorded.');
        const id=uid();
        const p={id,number:numId('RCT',id),invoiceId:i.id,studentId:i.studentId,year:i.year,term:i.term,amount,date:v.date,method:v.method,reference:v.reference};
        if(await save('payments',p,'Payment recorded.')) receipt(id,true);
      });
    const f=$('#finForm').elements;
    function showDue() {
      const row=list.find(i=>i.id===f.invoiceId.value);
      $('#fiDue').innerHTML=row?summary('Balance due',row.balance)+note('Invoice dated '+fmtDate(row.date)+' · '+row.number):note('Choose the invoice to see its balance.');
      f.amount.max=row?row.balance:999999999999;f.amount.value='';
      if(f.date) f.date.min=row?.date || '';
    }
    f.invoiceId.addEventListener('change',showDue);showDue();
    if(adjust){
      const group=$('#awardFields'),type=f.namedItem('type');
      const update=()=>{group.hidden=type.value!=='Bursary';group.style.display=group.hidden?'none':'';group.querySelectorAll('input').forEach(el=>{el.disabled=group.hidden;el.required=!group.hidden})};
      type.addEventListener('change',update);update();
    }
    if(f.method) f.method.addEventListener('change',()=>{f.reference.required=f.method.value!=='Cash'});
    if(!studentId&&!id) quickLookup('invoiceId',list,pair);
  }
  async function requestAdjustment(i,type,reason,amount,paymentId='',award={}) {
    await save('bursaries',{id:uid(),studentId:i.studentId,invoiceId:i.id,year:i.year,term:i.term,date:today(),paymentId,type,...award,reason,amount,status:'Pending',creator:user.id},'Request submitted for review.');
  }
  function reverse(id) {
    if(!canPost('bursaries')) return;
    const p=get('payments',id), i=get('invoices',p.invoiceId);
    ask('Request payment reversal',note(label(p.studentId)+' · '+p.number+' · UGX '+money(p.amount))+input('reason','Reason for reversal','','text','required maxlength="160"')+note('A different director must approve the reversal. If there is one director, ask an administrator or bursar to submit it. Approval restores the balance and preserves the receipt.'),
      'Submit for review',async v=>{
        if(!v.reason) throw Error('Enter the reason for this reversal.');
        if(db.bursaries.some(r=>r.paymentId===id&&r.status!=='Rejected')) throw Error('There is already a request for this payment.');
        await requestAdjustment(i,'Reversal',v.reason,p.amount,id);
      });
  }
  function review(id) {
    const a=get('bursaries',id), i=get('invoices',a.invoiceId);
    const html=details([['Learner',label(a.studentId)],['Invoice',i.number],['Type',a.type],['Status',a.status],['Requested',fmtDate(a.date)],['Reason',a.reason],...(a.awardRef?[['Award reference',a.awardRef],['Sponsor',a.sponsor],['Fee item',i.item],['Evidence',a.support],['Limit',money(a.limit)],['Unspent after approvals',money(a.limit-(awardTotals().get(a.awardRef)||0))]]:[]),...(a.paymentId?[['Receipt',get('payments',a.paymentId).number]]:[])])+summary('Amount',a.amount);
    documentView('Adjustment request',html+(a.status==='Pending'&&!canReview(a)?note('A different authorised reviewer must approve this request.'):''),
      canReview(a)?btn('reject','Reject','',id,'btn danger')+btn('approve','Approve','Check',id):'');
  }
  // Every ledger row carries one debit and one credit of equal value.
  const baseAccounts=[
    ['1000','Cash','Asset',true],['1010','Bank','Asset',true],['1020','Mobile money','Asset',true],
    ['1100','Learner receivables','Asset'],['1200','Equipment','Asset'],['2000','Supplier payables','Liability'],
    ['2100','Salaries payable','Liability'],['2110','PAYE payable','Liability'],['2120','Pension payable','Liability'],
    ['2130','Other deductions','Liability'],['3000','Opening equity','Equity'],['4000','School fees','Income'],
    ['4100','Other income','Income'],['5000','Operations','Expense'],['5100','Payroll','Expense'],
    ['5200','Fee relief','Expense'],['5300','Supplies','Expense'],['5400','Utilities','Expense']
  ];
  const chart = () => [...baseAccounts.map(([code,name,type,cash=false])=>({code,name,type,cash})),...db.accounts];
  const cashCode = m => ({'Cash':'1000','Bank':'1010','Mobile money':'1020'}[m] || '1010');
  const isCash = c => chart().some(a=>a.code===c&&a.cash);
  const describe = c => {const a=chart().find(a=>a.code===c);return a?c+' · '+a.name:c};
  const classify = c => chart().find(a=>a.code===c)?.type;
  function ledger(scope=db) {
    const list=[...scope.entries];
    function post(r,date,debit,credit,amount,description,reference,department='Administration') {
      if(amount>0) list.push({date,debit,credit,amount,description,reference,year:r.year,term:r.term,department});
    }
    const invoiceIndex=new Map(scope.invoices.map(i=>[i.id,i]));
    const paymentIndex=new Map(scope.payments.map(p=>[p.id,p]));
    for(const i of scope.invoices) post(i,i.date,'1100','4000',i.amount,i.item,i.number);
    for(const p of scope.payments) post(p,p.date,cashCode(p.method),'1100',p.amount,'Fee payment',p.number);
    for(const a of scope.bursaries.filter(ok)) {
      const p=paymentIndex.get(a.paymentId), reversal=a.type==='Reversal';
      post(a,a.approvedDate,reversal?'1100':'5200',reversal?cashCode(p?.method):'1100',a.amount,a.type,reversal?p?.number:invoiceIndex.get(a.invoiceId)?.number);
    }
    for(const r of scope.payroll.filter(a=>ok(a)||a.status==='Paid')) {
      const reference=numId('PAY',r.id), desc='Payroll · '+r.month;
      for(const [key,code] of [['amount','2100'],['paye','2110'],['pension','2120'],['other','2130']]) post(r,r.approvedDate,'5100',code,r[key],desc,reference,r.department);
      if(r.status==='Paid') post(r,r.paidDate,'2100',cashCode(r.method),r.amount,'Salary payment',reference,r.department);
    }
    return list.sort(byDate);
  }
  const cashMove = e => Number(isCash(e.debit))-Number(isCash(e.credit));
  function trialBalance(rows) {
    return chart().map(a=>{
      const debit=sum(rows.filter(r=>r.debit===a.code)),credit=sum(rows.filter(r=>r.credit===a.code));
      return {...a,debit,credit,net:['Asset','Expense'].includes(a.type)?debit-credit:credit-debit};
    });
  }
  const line = (name,n) => ({values:[name,n],cells:[txt(name),money(n)]});
  // Imported forecasts stay separate from department limits and all ledger postings.
  const canSeeTermPlans = () => sees('termplans') && ['admin','director','bursar'].includes(user?.role) && !user.isSample;
  const termPlans = () => canSeeTermPlans() && Array.isArray(db.termplans)
    ? db.termplans.filter(p=>!p._sample) : [];
  function termPlanView() {
    const plans=termPlans().filter(p=>inPeriod(p,s))
      .sort((a,b)=>String(b.year).localeCompare(String(a.year)) || b.term.localeCompare(a.term));
    const heading='<section class="panel fin-card">'+titleRow('School term budget',badge('Read only','blue'))+
      '<div class="fin-filters">'+filters()+'</div><div class="fin-pad">'+
      note('The period applies to the school plan and departmental budgets. These forecasts are separate from departmental limits and do not change the ledger or cashbook.')+'</div></section>';
    if(!plans.length) return heading+note('No school plan has been imported for this period.');
    return heading+plans.map(plan=>{
      const groups=plan.groups.map(g=>{
        const label=(g.direction==='income'?'Income':'Expenditure')+' · '+g.category;
        const rows=g.items.map(item=>[txt(item.row),txt(item.label),money(item.amount)]);
        return '<details><summary><strong>'+txt(label)+'</strong> · UGX '+money(g.amount)+'</summary>'+
          htmlTable(['Source row','Item','#UGX'],rows,true)+'</details>';
      }).join('');
      return '<section class="panel fin-card">'+titleRow('Itemised plan · '+termOf(plan))+
        '<div class="fin-pad stack">'+details([['Projected income','UGX '+money(plan.income)],
          ['Planned expenditure','UGX '+money(plan.expenditure)],
          [plan.surplus<0?'Projected deficit':'Projected surplus','UGX '+money(Math.abs(plan.surplus))]])+
        note('Open a category to see each item and its row in the budget workbook.')+groups+'</div></section>';
    }).join('');
  }
  function accountView() {
    if(!accountTabs[s.tab])s.tab='entries';
    const allEntries=ledger();
    const rows=allEntries.filter(r=>inPeriod(r,s)&&(!s.month||r.date.slice(0,7)===s.month));
    const tb=trialBalance(rows);
    const total=t=>sum(tb.filter(a=>a.type===t),'net');
    const income=total('Income'), expense=total('Expense'), cash=sum(tb.filter(a=>a.cash),'net');
    const entryAction=canPost('entries')?cta('entry','New entry','Plus'):'';
    const extraTools=btn('yearly','Financial year','CalendarDays');
    const buttons=s.tab==='budgets'&&canPost('budgets')?btn('budget','Set budget','Plus'):s.tab==='accounts'&&canPost('accounts')?btn('account','Add account','Plus'):s.tab==='cash'?btn('reconcile','Reconcile','Landmark'):'';
    let html='<div class="pagehead">'+promptTitle('Accounting',periodLabel()+' · Ugandan shillings')+'<div class="fin-btns">'+extraTools+buttons+entryAction+'</div></div>';
    const f=filters(true);
    html+=kpis(['Wallet','Income',income],['Receipt','Expenditure',expense],['ChartColumn','Surplus',income-expense],['Landmark','Net cash flow',cash])+switcher(accountTabs);
    if(s.tab==='entries') {
      const items=rows.map(r=>({
        values:[r.date,r.description,r.reference,describe(r.debit),describe(r.credit),r.department,r.amount],
        cells:[dateText(r.date),txt(r.description),txt(r.reference),txt(describe(r.debit)),txt(describe(r.credit)),txt(r.department),money(r.amount)]
      }));
      return html+table('General ledger',['Date','Description','Reference','Debit','Credit','Department','#UGX'],items,f);
    }
    if(s.tab==='cash') {
      const items=rows.filter(r=>isCash(r.debit)||isCash(r.credit)).map(r=>{
        const d=isCash(r.debit)?r.amount:0,c=isCash(r.credit)?r.amount:0;
        return {values:[r.date,r.description,r.reference,d?describe(r.debit):'',c?describe(r.credit):'',d,c],cells:[dateText(r.date),txt(r.description),txt(r.reference),d?txt(describe(r.debit)):'—',c?txt(describe(r.credit)):'—',dash(d),dash(c)]};
      });
      return html+table('Cashbook',['Date','Description','Reference','To','From','#In','#Out'],items,f);
    }
    if(s.tab==='trial') {
      const items=tb.filter(r=>r.debit||r.credit).map(r=>{
        const d=Math.max(0,r.debit-r.credit),c=Math.max(0,r.credit-r.debit);
        return {values:[r.code,r.name,r.type,d,c],cells:[txt(r.code),txt(r.name),txt(r.type),dash(d),dash(c)]};
      });
      const d=items.reduce((n,x)=>n+x.values[3],0), c=items.reduce((n,x)=>n+x.values[4],0);
      items.push({values:['','Total','',d,c],cells:['','<strong>Total</strong>','',money(d),money(c)]});
      return html+table('Trial balance · period movements',['Code','Account','Type','#Debit','#Credit'],items,f,false);
    }
    if(s.tab==='reports') {
      const toDate=s.month?allEntries.filter(r=>r.date.slice(0,7)<=s.month):allEntries;
      const balances=trialBalance(toDate), cumulative=t=>sum(balances.filter(a=>a.type===t),'net');
      const statements=[line('Income',income),line('Expenditure',expense),line('Surplus / deficit',income-expense),line('Cash inflow',sum(rows.filter(r=>cashMove(r)>0))),line('Cash outflow',sum(rows.filter(r=>cashMove(r)<0))),line('Net cash flow',cash)];
      const asOf=s.month?'through '+s.month:'all recorded dates';
      statements.push({values:['Balance sheet · '+asOf,''],cells:['<strong>Balance sheet · '+txt(asOf)+'</strong>','']});
      for(const item of balances.filter(a=>a.net&&['Asset','Liability','Equity'].includes(a.type))) statements.push(line(item.name,item.net));
      const surplus=cumulative('Income')-cumulative('Expense');
      statements.push(line('Accumulated surplus',surplus),line('Total assets',cumulative('Asset')),line('Liabilities and equity',cumulative('Liability')+cumulative('Equity')+surplus));
      return html+table('Income, expenditure & cash flow',['Measure','#UGX'],statements,f,false)+note('Income and cash flow use the selected period. The balance sheet includes all postings through the selected month, across terms and years.');
    }
    if(s.tab==='budgets') {
      const grouped=new Map();
      const bucket=r=>{
        const key=[r.department,r.term,r.year].join('|');
        if(!grouped.has(key)) grouped.set(key,{department:r.department,term:r.term,year:r.year,budget:0,spent:0});
        return grouped.get(key);
      };
      for(const r of db.budgets.filter(b=>inPeriod(b,s))) Object.assign(bucket(r),{budget:r.amount,id:r.id});
      for(const e of rows) {
        let v=Number(classify(e.debit)==='Expense')-Number(classify(e.credit)==='Expense');
        if(v) bucket(e).spent+=v*e.amount;
      }
      const items=[...grouped.values()].map(r=>({
        values:[r.department,termOf(r),r.budget,r.spent,r.budget-r.spent],
        cells:[txt(r.department),txt(termOf(r)),money(r.budget),money(r.spent),money(r.budget-r.spent)],
        actions:r.id&&canPost('budgets')?link('budget','Edit',r.id):''
      }));
      const showPlan=canSeeTermPlans();
      if(showPlan) html+=termPlanView();
      return html+table('Departmental budget performance',['Department','Term','#Budget','#Actual','#Remaining'],items,showPlan?'':filters(),true,'No departmental budgets or spending match this view.');
    }
    const items=tb.map(a=>({values:[a.code,a.name,a.type,a.net],cells:[txt(a.code),txt(a.name),txt(a.type),money(a.net)]}));
    return html+table('Chart of accounts',['Code','Account','Type','#Net movement'],items,f);
  }
  function account() {
    if(!canPost('accounts')) return;
    ask('Add account',input('code','Account code','','text','required pattern="[0-9]{4,8}" placeholder="4 to 8 digits"')+input('name','Account name','','text','required maxlength="75"')+
      chooser('type','Type',['Asset','Bank account','Liability','Equity','Income','Expense']),'Add account',async v=>{
        if(!v.name||chart().some(a=>a.code===v.code||clean(a.name)===clean(v.name))) throw Error('Enter a unique name and account code.');
        await save('accounts',{...v,type:v.type==='Bank account'?'Asset':v.type,cash:v.type==='Bank account'},'Account added.');
      });
  }
  function budget(id) {
    if(!canPost('budgets')) return;
    const b=id?get('budgets',id):current();
    ask('Department budget',note(termOf(b))+(id?note(b.department):chooser('department','Department',departments))+cost('amount','Term budget (UGX)',b.amount),'Save budget',async v=>{
      const existing=db.budgets.find(a=>a.department===v.department&&inPeriod(a,b));
      if(!id&&existing) throw Error('This budget already exists. Open it to change the amount.');
      await save('budgets',{...b,...v,amount:positive(v.amount)},'Budget saved.');
    });
  }
  function entry() {
    if(!canPost('entries')) return;
    const accounts=chart().filter(a=>!['1100','2100','4000'].includes(a.code)).map(a=>[a.code,describe(a.code)]);
    ask('Post journal entry',note(termOf(current())+' · Fees and payroll post automatically. To correct a journal, enter an opposite posting with a new reference.')+
      split(formDate(),chooser('department','Department',departments))+
      split(chooser('debit','Debit account',accounts,'5000'),chooser('credit','Credit account',accounts,'1010'))+
      cost()+input('reference','Unique reference','','text','required maxlength="80"')+input('description','Description','','text','required maxlength="100"')+
      note('For a cash expense, debit the expense account and credit Cash. To enter opening funds, debit the bank or cash account and credit Opening equity.'),
      'Post entry',async v=>{
        if(!v.reference||!v.description||v.debit===v.credit) throw Error('Enter a reference and description, and choose different accounts.');
        if(ledger().some(e=>clean(e.reference)===clean(v.reference)))throw Error('That reference is already in use.');
        await save('entries',{...current(),...v,amount:positive(v.amount)},'Entry posted.');
      },true);
  }
  function reportPaper(title,about,headers,rows,end=''){
    const display=rows.map(r=>r.map(x=>typeof x==='number'?money(x):txt(x)));
    documentView(title,about+htmlTable(headers,display)+end,btn('paperCsv','Export CSV','Download')+btn('paperExcel','Excel','Download'),true);
    paper.data=[headers.map(x=>x.replace(/^#/,'')),...rows];
    paper.owner=user;
  }
  function yearly(){
    const year=today().slice(0,4);
    ask('Financial year',note('Choose the first month of a 12-month period. Earlier postings form the opening balances. The report includes all school terms.')+
      input('start','First month',year+'-01','month','required min="1901-01" max="2199-12"'),'Generate statement',v=>{
        if(!/^(19|20|21)\d{2}-(0[1-9]|1[0-2])$/.test(v.start))throw Error('Enter a valid starting month.');
        const start=v.start+'-01',next=(Number(start.slice(0,4))+1)+start.slice(4),end=dateOffset(-1,next);
        const all=ledger(),currentYear=all.filter(r=>r.date>=start&&r.date<next);
        const prev=trialBalance(all.filter(r=>r.date<start)),during=trialBalance(currentYear),last=trialBalance(all.filter(r=>r.date<next));
        const netRoll=(r)=>r.debit-r.credit;
        const rows=during.map((r,j)=>[r.code,r.name,netRoll(prev[j]),r.debit,r.credit,netRoll(last[j])]);
        const netType=t=>sum(during.filter(a=>a.type===t),'net');
        const debit=sum(during,'debit'),credit=sum(during,'credit');
        const ok=rows.every(r=>r[2]+r[3]-r[4]===r[5])&&debit===credit&&sum(prev,'debit')===sum(prev,'credit');
        rows.push(['','Total',sum(prev,'debit')-sum(prev,'credit'),debit,credit,sum(last,'debit')-sum(last,'credit')]);
        reportPaper('Financial year · '+v.start,details([['Start',fmtDate(start)],['End',fmtDate(end)],['Journal lines',String(currentYear.length)],['Reconciliation',ok?'Balanced':'Review required']])+
          note('Signed account values are debits less credits in UGX. Verify the opening figures against the school’s approved accounts.'),
          ['Code','Account','#Opening','#Debits','#Credits','#Closing'],rows,
          summary('Annual income',netType('Income'))+summary('Annual expenditure',netType('Expense'))+summary('Annual surplus or deficit',netType('Income')-netType('Expense')));
      });
  }
  function statementLines(text,date){
    const rows=text?text.split(/\r?\n/).map(x=>x.trim()).filter(Boolean):[];
    if(rows.length>3000)throw Error('Compare a maximum of 3,000 rows at a time.');
    return rows.map((line,i)=>{
      const fields=line.split(/[,\t]/).map(x=>x.trim()),[day,ref,signed]=fields;
      if(fields.length!==3||!/^\d{4}-\d{2}-\d{2}$/.test(day)||!Number.isFinite(+asDate(day))||dateOffset(0,day)!==day||day>date||
         !ref||ref.length>160||!/^[-+]?[1-9]\d{0,11}$/.test(signed))
        throw Error('Check statement row '+(i+1)+'. Use YYYY-MM-DD, reference, signed whole UGX without thousands separators.');
      return {day,ref,value:Number(signed)};
    });
  }
  function reconcile() {
    const bank=chart().filter(a=>a.cash).map(a=>[a.code,describe(a.code)]);
    ask('Reconcile a closing balance',note('Compare all postings up to the statement date. For individual matching, paste statement rows below, one line per transaction without a heading.')+
      chooser('code','Account',bank,'1010')+formDate('Statement date')+cost('amount','Statement balance (UGX)','',-999999999999)+
      '<label>Statement transactions (optional)<textarea name="statement" rows="5" maxlength="500000" placeholder="YYYY-MM-DD,reference,signed UGX"></textarea></label>'+
      note('Use commas or tabs. Receipts are positive and withdrawals negative. A match needs the same date, amount and receipt or transaction reference. Statement rows stay in this comparison only.'),
      'Compare balances',v=>{
        const items=ledger().filter(e=>e.date<=v.date&&(e.debit===v.code||e.credit===v.code));
        const recorded=sum(items.filter(e=>e.debit===v.code))-sum(items.filter(e=>e.credit===v.code));
        const diff=Number(v.amount)-recorded;
        const lines=statementLines(v.statement,v.date), first=lines.map(r=>r.day).sort()[0]||'';
        const refMap=new Map(db.payments.map(p=>[p.number,p.reference]));
        const ledgerRows=items.filter(r=>!first||r.date>=first).map(e=>({
          day:e.date,ref:e.reference,other:refMap.get(e.reference),value:e.debit===v.code?e.amount:-e.amount,matched:false}));
        const buckets=new Map();
        const key=(d,r,n)=>JSON.stringify([d,clean(r),n]);
        for(const row of ledgerRows)for(const ref of new Set([row.ref,row.other].filter(Boolean))){
          const k=key(row.day,ref,row.value);
          if(!buckets.has(k))buckets.set(k,[]);
          buckets.get(k).push(row);
        }
        const rows=lines.map(x=>{
          const block=buckets.get(key(x.day,x.ref,x.value)), match=block?.find(y=>!y.matched);
          if(match)match.matched=true;
          return [x.day,x.ref,match?.ref||'',x.value,match?'Matched':'Statement only'];
        });
        for(const r of ledgerRows)if(!r.matched)rows.push([r.day,'',r.ref,r.value,first?'Cashbook only':'Recorded']);
        const pending=rows.filter(r=>r[4]!=='Matched').length;
        const message=first?'Compared from '+fmtDate(first)+' through '+fmtDate(v.date)+'. '+pending+' unmatched entries. Check dates and references before making adjustments.':'No statement rows were pasted. Only closing balances were compared.';
        reportPaper('Bank reconciliation',details([['Account',describe(v.code)],['Date',fmtDate(v.date)],['Statement','UGX '+money(v.amount)],['Records','UGX '+money(recorded)]])+summary('Difference',diff)+note(message),
          ['Date','Statement ref.','Cashbook ref.','#Signed UGX','Result'],rows);
      },true);
  }
  const prepares=()=>canPost('payroll')&&['admin','bursar'].includes(user.role);
  const dutyText='Three separate officers are required. An administrator or bursar prepares the payslip, the director approves it and a different bursar records the transfer.';
  function salarySchedule(){
    if(!sees('payroll'))return;
    ask('Salary payment schedule',input('month','Pay month',s.month||today().slice(0,7),'month')+
      chooser('scope','Include',[['Approved','Approved and unpaid'],['Paid','Paid'],['All','Approved and paid']])+note('This list covers the whole pay month. Pending and rejected slips are excluded.'),
      'View schedule',v=>{
        const rows=db.payroll.filter(r=>r.month===v.month&&['Approved','Paid'].includes(r.status)&&(v.scope==='All'||v.scope===r.status)).sort((a,b)=>a.department.localeCompare(b.department));
        if(!rows.length)throw Error('No matching payslips for the selected month.');
        const data=rows.map(r=>{
          const person=get('teachers',r.teacherId);
          return [numId('PAY',r.id),person.code,person.name,r.department,r.amount,r.status,r.method||'',r.paidDate||''];
        });
        reportPaper('Salary schedule · '+v.month,note('Financial record for authorised staff. This document does not transfer funds.'),
          ['Reference','Staff ID','Name','Department','#Net pay','Status','Method','Paid on'],data,
          summary('Approved and unpaid',sum(rows.filter(ok)))+summary('Already paid',sum(rows.filter(r=>r.status==='Paid'))));
      });
  }
  const bp=(value,rate)=>Math.floor(value/10000)*rate+Math.floor(((value%10000)*rate+5000)/10000);
  function calculateDeductions(raw){
    const asRate=s=>{
      if(!/^\d{1,3}(\.\d{1,2})?$/.test(s)||Number(s)>100)throw Error('Use a percentage from 0 to 100 with up to two decimal places.');
      return Math.round(Number(s)*100);
    };
    const gross=positive(raw.basic)+positive(raw.allowance,true);
    const taxable=positive(raw.taxable,true),floor=positive(raw.floor,true),fixed=positive(raw.fixed,true);
    const rate=asRate(raw.taxRate), pensionable=positive(raw.pensionable,true), pensionRate=asRate(raw.pensionRate);
    if(taxable<floor||taxable>gross||pensionable>gross)throw Error('Check the band threshold, taxable pay and pensionable pay against the gross salary.');
    const paye=fixed+bp(taxable-floor,rate),pension=bp(pensionable,pensionRate);
    if(paye>taxable)throw Error('The calculated PAYE exceeds the taxable pay.');
    return {paye,pension,calculation:{taxable,floor,fixed,rate,pensionable,pensionRate,source:raw.source.trim()}};
  }
  function formulaInputs(){
    const rate=(name,label)=>input(name,label,'','number','required min="0" max="100" step="0.01"');
    return chooser('calcMethod','How to determine deductions',[['manual','Enter verified amounts'],['band','Calculate from approved band']])+
      '<div class="stack" id="payRules">'+note('Use the approved band for this employee and month. PAYE equals fixed tax plus the percentage on pay above the threshold. Pension uses the pensionable amount. Each rounds to the nearest whole shilling.')+
      input('source','Approved schedule reference and effective date','','text','maxlength="100" required')+
      split(cost('taxable','Taxable pay','',0),cost('floor','Band threshold','',0))+
      split(cost('fixed','Fixed tax at threshold','',0),rate('taxRate','Marginal tax rate (%)'))+
      split(cost('pensionable','Pensionable pay','',0),rate('pensionRate','Employee pension rate (%)'))+'</div>';
  }
  function payrollView() {
    const rows=db.payroll.filter(r=>inPeriod(r,s)&&(!s.month||r.month===s.month)&&(!s.status||s.status===r.status)).sort((a,b)=>b.month.localeCompare(a.month));
    const running=rows.filter(r=>r.status!=='Rejected');
    const html='<div class="pagehead">'+promptTitle('Payroll',periodLabel()+' · Ugandan shillings')+'<div class="fin-btns">'+btn('salarySchedule','Payment schedule','CalendarDays')+(prepares()?cta('prepare','Prepare payslip','Plus'):'')+'</div></div>'+note(dutyText)+
      kpis(['Briefcase','Gross pay',sum(running,'basic')+sum(running,'allowance')],['Clock','Pending review',sum(running.filter(r=>r.status==='Pending'))],['Check','Approved net pay',sum(running.filter(r=>ok(r)))],['Wallet','Paid',sum(running.filter(r=>r.status==='Paid'))]);
    const items=rows.map(r=>{
      const employee=get('teachers',r.teacherId);
      const gross=r.basic+r.allowance, net=r.amount;
      return {values:[r.month,employee.name,r.department,gross,gross-net,net,r.status],cells:[txt(r.month),link('slip',employee.name||'Staff record',r.id)+small(employee.code),txt(r.department),money(gross),money(gross-net),money(net),status(r.status)],actions:link('slip',canReview(r)?'Review':canPaySalary(r)?'Pay':'Payslip',r.id)};
    });
    return html+table('Payroll records',['Month','Staff member','Department','#Gross','#Deductions','#Net pay','Status'],items,filters(true)+dropdown('status','All statuses',['Pending','Approved','Paid','Rejected']));
  }
  const canPaySalary = r => canPost('payroll') && user.role==='bursar' && ok(r) && r.creator && r.approver && r.approver!==user.id && r.creator!==user.id;
  function prepare() {
    if(!prepares()) return;
    const staff=db.teachers.filter(r=>!r._sample&&r.status==='Active').sort((a,b)=>a.name.localeCompare(b.name));
    if(!staff.length) return toast('Add an active staff member first.');
    ask('Prepare payslip',note('Use payroll amounts and deductions verified by the school. All amounts are in UGX.')+
      chooser('teacherId','Staff member',[['','Choose staff member'],...staff.map(r=>[r.id,r.name+' · '+r.code])])+
      split(input('month','Pay month',today().slice(0,7),'month'),chooser('department','Department',departments))+
      split(cost('basic','Basic salary'),cost('allowance','Allowances',0,0))+
      formulaInputs()+split(cost('paye','PAYE',0,0),cost('pension','Employee pension / NSSF',0,0))+
      cost('other','Other deductions',0,0)+'<div class="fin-paper" id="fiNet"></div>',
      'Submit for review',async v=>{
        if(!/^\d{4}-\d{2}$/.test(v.month)) throw Error('Enter a valid pay month.');
        if(db.payroll.some(r=>r.teacherId===v.teacherId&&r.month===v.month&&r.status!=='Rejected')) throw Error('A payslip already exists for this employee and month.');
        const raw=v;
        v={teacherId:raw.teacherId,month:raw.month,department:raw.department};
        for(const k of ['basic','allowance','other']) v[k]=positive(raw[k],k!=='basic');
        if(raw.calcMethod==='band'){
          if(!raw.source)throw Error('Enter the approved schedule reference and date.');
          Object.assign(v,calculateDeductions(raw));
        }else{
          v.paye=positive(raw.paye,true);v.pension=positive(raw.pension,true);
        }
        const amount=v.basic+v.allowance-v.paye-v.pension-v.other;
        if(amount<=0) throw Error('Deductions must be less than gross pay.');
        await save('payroll',{...current(),...v,amount:positive(amount),creator:user.id,status:'Pending',date:today()},'Payslip submitted for review.');
      });
    const f=$('#finForm');
    function preview() {
      const use=f.elements.namedItem('calcMethod').value==='band',group=$('#payRules');
      group.style.display=use?'':'none';
      group.querySelectorAll('input').forEach(el=>{el.disabled=!use});
      const tax=f.elements.namedItem('paye'),pension=f.elements.namedItem('pension');
      tax.readOnly=pension.readOnly=use;
      const data=Object.fromEntries(new FormData(f));
      if(use){
        try{
          const calc=calculateDeductions(data);
          tax.value=data.paye=calc.paye;pension.value=data.pension=calc.pension;
        }catch(e){tax.value=pension.value='';$('#fiNet').innerHTML=note(e.message);return}
      }
      const v=k=>Number(data[k]||0);
      $('#fiNet').innerHTML=summary('Net pay',v('basic')+v('allowance')-v('paye')-v('pension')-v('other'));
    }
    f.addEventListener('input',preview);f.addEventListener('change',preview);preview();
  }
  function payslip(id) {
    const r=get('payroll',id), staff=get('teachers',r.teacherId);
    if(!r.id) return toast('Payslip unavailable.');
    const parts=[['Basic salary',r.basic],['Allowances',r.allowance],['Gross pay',r.basic+r.allowance],['PAYE',r.paye],['Employee pension / NSSF',r.pension],['Other deductions',r.other]];
    const calc=r.calculation;
    const breakdown=calc?details([['Schedule',calc.source],['Taxable pay',money(calc.taxable)],['Threshold',money(calc.floor)],['Fixed tax',money(calc.fixed)],['Marginal rate',calc.rate/100+'%'],['Pensionable pay',money(calc.pensionable)],['Pension rate',calc.pensionRate/100+'%']]):note('Deductions entered manually.');
    const html=details([['Staff member',staff.name],['Staff number',staff.code],['Pay month',r.month],['Department',r.department],['Reference',numId('PAY',r.id)],['Status',r.status],...(r.status==='Paid'?[['Paid on',fmtDate(r.paidDate)],['Method',r.method]]:[])])+htmlTable(['Component','#UGX'],parts.map(([k,v])=>[txt(k),money(v)]))+summary('Net pay',r.amount)+breakdown+
      (r.status==='Pending'&&!canReview(r)?note('A separate authorised reviewer must approve this payslip.'):ok(r)&&!canPaySalary(r)?note('Another authorised user must record the payment.'):'');
    const actions=canReview(r)?btn('rejectSalary','Reject','',id,'btn danger')+btn('approveSalary','Approve','Check',id):canPaySalary(r)?btn('paySalary','Record salary payment','Wallet',id):'';
    documentView('Payslip',html,actions);
  }
  function paySalary(id) {
    const r=get('payroll',id);
    if(!canPaySalary(r)) return toast('A different authorised user must record payment.');
    ask('Record salary payment',note(get('teachers',r.teacherId).name+' · '+r.month+' · UGX '+money(r.amount))+
      formDate('Payment date')+chooser('method','Payment method',methods)+note('Confirm only after funds have been transferred.'),'Mark paid',async v=>{
        if(v.date<r.approvedDate) throw Error('The payment date precedes approval.');
        await save('payroll',{...r,status:'Paid',method:v.method,paidDate:v.date},'Salary payment recorded.');
      });
  }
  async function decide(kind,id,approve) {
    const r=get(kind,id);
    if(!canReview(r)||!canPost(kind)) return toast('A different authorised reviewer must decide this request.');
    if(kind==='bursaries'&&approve) {
      const invoice=balanceRows().find(i=>i.id===r.invoiceId);
      if(!invoice || (r.type==='Reversal'?hasReversal(r.paymentId):r.amount>invoice.balance)) return toast('The balance changed. Reject this request and submit an updated amount.');
    }
    const updated=approve?{...r,status:'Approved',approvedDate:today(),approver:user.id}:{...r,status:'Rejected'};
    await save(kind,updated,approve?'Request approved.':'Request rejected.');
  }
  function page(route,params={}) {
    const signature=[mode,user?.id,user?.role,config().year,config().term].join('/');
    if(s.page!==route||s.session!==signature||params?.studentId) {
      s.page=route;s.session=signature;s.tab=route==='finance'?'invoices':route==='accounts'?'entries':'payroll';
      clearFilters();s.studentId=params?.studentId||'';
    }
    const finder=route==='finance'&&canPost('payments')?'<div class="panel pad stack" style="margin-bottom:16px"><label>Find a learner for payment<input id="feeFinder" type="search" autocomplete="off" placeholder="Name, student ID, pay code or class"></label><div id="feeMatches" aria-live="polite"></div></div>':'';
    const html=route==='finance'?finder+financeView():route==='accounts'?accountView():payrollView();
    return '<div class="fin">'+html+'</div>';
  }
  document.addEventListener('input',e=>{
    if(e.target.id!=='feeFinder'||!canPost('payments'))return;
    const q=e.target.value.trim(),box=$('#feeMatches');
    if(!q){box.innerHTML='';return}
    const matches=db.students.filter(p=>!isGraduateRow(p)&&searches([p.name,p.code,p.payCode,classLabel(p.classId)],q));
    const unpaid=new Set(balanceRows().filter(x=>x.balance>0).map(x=>x.studentId));
    box.innerHTML=(matches.length?matches.length+' found'+(matches.length>10?' · Showing first 10':''):'No learners found')+matches.slice(0,10).map(p=>'<div class="bar between" style="padding:8px 0"><b>'+txt(label(p.id)+' · '+classLabel(p.classId))+'</b><div class="bar">'+btn('focusLearner','Fees','',p.id)+(unpaid.has(p.id)?cta('pay','Record payment','Wallet',p.id):canPost('invoices')?btn('invoice','New invoice','Plus',p.id):'')+'</div></div>').join('')
  });
  const actions={
    focusLearner:studentId=>go('finance',{studentId}),
    tab:id=>{s.tab=id;s.pageNo=0;s.status='';s.method='';s.q='';if(['fees','budgets','accounts'].includes(id))s.month='';if(id==='fees')s.studentId='';render()},
    all:()=>{s.studentId='';s.pageNo=0;render()},
    prev:()=>{s.pageNo--;render()},next:()=>{s.pageNo++;render()},
    cancel:()=>closeModal(),csv:()=>exportReport(false),excel:()=>{if(report)exportXlsx(report.title,[report.heads,...report.rows])},print:()=>exportReport(true),docPrint:()=>{if(paper&&paper.owner===user) printDoc(paper.title,paper.html)},
    historyDetail,bill,statement,receipt:id=>receipt(id),review,reverse,invoice,rate,batch,
    pay:id=>collectForm(id),payInvoice:id=>collectForm('',id),adjust:id=>collectForm('',id,true),
    account,entry,budget,reconcile,yearly,prepare,slip:payslip,paySalary,salarySchedule,
    paperExcel:()=>{if(paper?.owner===user&&paper.data)exportXlsx(paper.title,paper.data)},paperCsv:()=>{if(paper?.owner===user&&paper.data)csv('Angeda-'+paper.title+'.csv',paper.data)},
    approve:id=>decide('bursaries',id,true),reject:id=>decide('bursaries',id,false),
    approveSalary:id=>decide('payroll',id,true),rejectSalary:id=>decide('payroll',id,false)
  };
  document.addEventListener('click',async e=>{
    const b=e.target.closest('[data-fin]'); if(!b) return;
    e.preventDefault();if(b.disabled) return;
    b.disabled=true;
    try {await actions[b.dataset.fin]?.(b.dataset.fiId)} catch(err) {toast(err.message)} finally {b.disabled=false}
  });
  document.addEventListener('change',e=>{
    const key=e.target.dataset.fiFilter;
    if(!key||key==='q') return;
    s[key]=e.target.value;s.pageNo=0;render();
  });
  document.addEventListener('input',e=>{
    if(e.target.id!=='fiSearch') return;
    const pos=e.target.selectionStart;
    s.q=e.target.value;s.pageNo=0;render();
    const input=$('#fiSearch');
    if(input){input.focus({preventScroll:true});input.setSelectionRange(pos,pos)}
  });
  document.addEventListener('submit',async e=>{
    const form=e.target;
    if(form.id!=='finForm') return;
    e.preventDefault();
    const b=form.querySelector('[type="submit"]'), message=form.querySelector('.fin-error');
    if(b.disabled) return;
    b.disabled=true;message.hidden=true;
    try {
      const values=Object.fromEntries([...new FormData(form)].map(([key,v])=>[key,String(v).trim()]));
      await submitter(values);
    } catch(err) {message.textContent=err.message;message.hidden=false}
    finally {b.disabled=false}
  });
  return {stats,page,invoice,payment:(id='')=>collectForm(id),statement,receipt,ledger,balanceRows,chart,classify};
})();
function financePage(page,params){return Finance.page(page,params)}
// Shared report centre. Build the on-screen page, complete CSV and print view
// from the same filtered rows. Role restrictions apply before data is queried.
// The directory projection omits admission dates, appointment dates and staff contacts for these other roles.
function fullDirectory(){return ['admin','director','head','deputy'].includes(user?.role)}
const reports = (() => {
  const definitions = [
    ['Students','enrolment','Enrolment by class','students','classId category'],
    ['Students','register','Student register','students','classId category status'],
    ['Students','registrations','Admissions by date','students','classId category dates'],
    ['Students','departures','Withdrawals & graduates','students','classId category'],
    ['Students','trend','Enrolment by admission month','students','classId category dates'],
    ['Students','applications','Applications','admissions','classId dates'],
    ['Academics','attendance','Class attendance','attendance','period classId dates'],
    ['Academics','absences','Absences & late arrivals','attendance','period classId dates'],
    ['Academics','performance','Performance by subject','marks','period classId subject'],
    ['Academics','marks','Individual marks','marks','period classId subject'],
    ['Academics','teaching','Teaching coverage','lessons','period classId subject dates'],
    ['Staff','staff','Staff register','teachers','role'],
    ['Staff','staffattendance','Staff attendance','staffattendance','period dates'],
    ['Staff','stafflogs','Staff activity','stafflogs','dates'],
    ['Staff','payroll','Monthly payroll','payroll','period month department'],
    ['Finance','fees','Fee collection by class','invoices','period classId'],
    ['Finance','balances','Outstanding fees','invoices','period classId'],
    ['Finance','methods','Payments by method','payments','period classId dates'],
    ['Finance','assistance','Bursaries & adjustments','bursaries','period classId dates'],
    ['Campus','occupancy','Dormitory occupancy','dorms',''],
    ['Campus','boarding','Boarding register','boarding','classId'],
    ['Campus','rollcall','Boarding attendance','rollcall','period classId dates'],
    ['Campus','assets','Asset register','assets',''],
    ['Campus','stock','Stock & reorder levels','stock',''],
    ['Campus','transport','Transport register','transport','classId'],
    ['Campus','medical','Clinic visits by month','medical','dates']
  ];
  const unique = list=>[...new Set(list.filter(Boolean))];
  const sum = (rows,field)=>rows.reduce((n,x)=>n+Number(x[field]||0),0);
  const count = (rows,field,value)=>rows.filter(x=>x[field]===value).length;
  const asPercent = (x,n)=>n?num(x*100/n)+'%':'—';
  const group = (rows,key)=>{
    const groups=new Map();
    for(const x of rows) {
      const k=key(x);
      if(!groups.has(k))groups.set(k,[]);
      groups.get(k).push(x);
    }
    return [...groups.entries()];
  };
  const showName = (kind,id)=>byId(kind,id)?.name||'—';
  const student = id=>byId('students',id)||{};
  const periodOf = x=>[x.term,x.year].filter(Boolean).join(' ');
  const byDate=(a,b)=>String(b.date||'').localeCompare(String(a.date||''));
  const byName=(a,b)=>String(a.name||'').localeCompare(String(b.name||''));
  const moneyTotal = (rows,key='amount')=>'UGX '+num(sum(rows,key));
  const size=12;
  let state={}, sheet=null;
  function selectReport(key){
    const spec=available().find(item=>item[1]===key);if(!spec)return;
    state={owner:user.id+'|'+user.role+'|'+periodOf(config())+'|'+scopeVersion,key,group:spec[0],page:0,
      period:spec[4].includes('period')?periodOf(config()):'',classId:'',from:'',to:'',category:'',department:'',subject:'',month:'',role:'',status:key==='register'?'Active':''};
  }
  function where(r){
    const st=state;
    return (!st.classId||r.classId===st.classId) && (!st.from||r.date>=st.from) &&
      (!st.to||r.date<=st.to) && (!st.category||st.category===r.category) &&
      (!st.period||periodOf(r)===st.period) && (!st.department||st.department===r.department) &&
      (!st.subject||st.subject===r.subject) && (!st.role||st.role===r.role) &&
      (!st.month||st.month===r.month) && (!st.status||st.status===r.status);
  }
  // In raw tables, numeric values remain numbers for spreadsheet calculations.
  function dataFor(kind){
    const key=state.key;
    const result=(columns,rows,stats=[],note='')=>({columns,rows,stats,note});
    const registrations = ['register','registrations','departures','enrolment','trend'];
    const currentEntry=r=>where(r)&&(state.period!==periodOf(config())||!graduateId(r.studentId));
    if(registrations.includes(key)){
      let list=db.students.filter(where);
      if(key==='register')list=list.filter(p=>!isGraduateRow(p));
      if(key==='departures')list=list.filter(x=>x.status==='Withdrawn'||x.status==='Graduated');
      if(key==='enrolment')list=list.filter(x=>x.status==='Active');
      const totals=[['Students',list.length],['Day scholars',count(list,'category','Day')],['Boarding',count(list,'category','Boarding')]];
      if(key==='enrolment') {
        const rows=db.classes.filter(c=>!state.classId||state.classId===c.id).map(c=>{
          const a=list.filter(x=>x.classId===c.id);
          return [c.name,count(a,'gender','Male'),count(a,'gender','Female'),count(a,'category','Day'),count(a,'category','Boarding'),a.length,c.capacity??'—'];
        });
        return result(['Class','Boys','Girls','Day','Boarding','Enrolled','Capacity'],rows,totals,user.role==='matron'?'Active boarders by current class.':'Active students by current class.');
      }
      if(key==='trend')return result(['Admission month','Day','Boarding','Still active','Admitted'],
        group(list,x=>x.date?.slice(0,7)||'Unknown').sort((a,b)=>b[0].localeCompare(a[0])).map(([m,rows])=>[m,count(rows,'category','Day'),count(rows,'category','Boarding'),count(rows,'status','Active'),rows.length]),totals,'Grouped by admission month. Class and section are current.');
      return result(['Student ID','Student','Class','Gender','Section',...(fullDirectory()?['Admitted']:[]),'Status'],
        list.sort(key==='registrations'?byDate:byName).map(x=>[x.code,x.name,classNameOf(x.classId),x.gender,x.category,...(fullDirectory()?[x.date]:[]),x.status]),totals);
    }
    if(key==='applications'){
      const list=db.admissions.filter(where).sort(byDate);
      return result(['Date','Applicant','Class','Guardian','Status'],list.map(x=>[x.date,x.name,classNameOf(x.classId),x.guardian,x.status]));
    }
    if(['attendance','staffattendance','rollcall','absences'].includes(key)){
      const list=db[kind].filter(key==='staffattendance'?where:currentEntry).sort(byDate);
      if(key==='absences'){
        const subset=list.filter(x=>x.status!=='Present');
        return result(['Date','Student','Class','Status','Reason'],subset.map(x=>[x.date,student(x.studentId).name,classNameOf(x.classId),x.status,x.reason]),
          [['Absent',count(list,'status','Absent')],['Excused',count(list,'status','Excused')],['Late',count(list,'status','Late')]]);
      }
      const staff=key==='staffattendance';
      const groups=group(list,x=>staff?x.teacherId:x.classId);
      const rows=groups.map(([id,items])=>{
        const [present,late,absent,excused]=['Present','Late','Absent','Excused'].map(k=>count(items,'status',k));
        return [staff?showName('teachers',id):classNameOf(id),present,late,absent,excused,items.length,asPercent(present+late,items.length)];
      });
      const attended=count(list,'status','Present')+count(list,'status','Late');
      return result([staff?'Staff member':'Class','Present','Late','Absent','Excused','Entries','Attended'],rows,
        [['Register entries',list.length],['Attended',attended],['Attendance',asPercent(attended,list.length)]],
        'Late arrivals count as attended. Each entry represents one recorded day for one person.');
    }
    if(key==='marks'||key==='performance'){
      const items=db.marks.filter(currentEntry);
      const marks=items.map(m=>({...m,score:study.score(m)}));
      const completed=marks.filter(m=>m.score!=null);
      const average=list=>list.length?num(sum(list,'score')/list.length)+'%':'—';
      const totals=[['Graded',completed.length],['Incomplete',marks.length-completed.length],['Mean score',average(completed)]];
      if(key==='marks')return result(['Term','Student','Class','Subject','Assessment One','Assessment Two','End of Term','Previous CA','Final %'],
        marks.map(m=>[periodOf(m),student(m.studentId).name,classNameOf(m.classId),m.subject,...study.reportMarks(m),m.score]),totals,
        'The final average needs all three marks. A previous combined CA is shown for reference. Terms with earlier grading rules retain their original calculation.');
      return result(['Term','Class','Subject','Graded','Mean','Lowest %','Highest %'],group(completed,x=>JSON.stringify([x.term,x.year,x.classId,x.subject])).map(([,list])=>{
        const m=list[0],scores=list.map(r=>r.score);
        return [periodOf(m),classNameOf(m.classId),m.subject,list.length,average(list),Math.min(...scores),Math.max(...scores)];
      }),totals,'Only completed results contribute to the mean.');
    }
    if(key==='teaching'){
      const list=db.lessons.filter(x=>x.type!=='Syllabus topic'&&where(x));
      const rows=group(list,x=>JSON.stringify([x.term,x.year,x.classId,x.subject])).map(([,a])=>{
        const done=count(a,'status','Complete');
        return [periodOf(a[0]),classNameOf(a[0].classId),a[0].subject,a.length,done,asPercent(done,a.length)];
      });
      return result(['Term','Class','Subject','Records','Completed','Coverage'],rows,[],'Includes schemes of work, lesson plans and assignments by target date.');
    }
    if(key==='staff'){
      const list=db.teachers.filter(where).sort(byName);
      return result(['Staff ID','Staff member','Role','Subject',...(fullDirectory()?['Appointed']:[]),'Status'],list.map(x=>[x.code,x.name,x.role,x.subject,...(fullDirectory()?[x.date]:[]),x.status]),
        [['Staff members',list.length],['Teachers',count(list,'role','Teacher')],['Active',count(list,'status','Active')]]);
    }
    if(key==='stafflogs'){
      const list=db.stafflogs.filter(where).sort(byDate);
      return result(['Date','Staff member','Type','Status'],list.map(x=>[x.date,showName('teachers',x.teacherId),x.type,x.status]));
    }
    if(key==='payroll'){
      const list=db.payroll.filter(where).sort((a,b)=>b.month.localeCompare(a.month));
      const rows=list.map(x=>{
        const deductions=Number(x.paye||0)+Number(x.pension||0)+Number(x.other||0);
        return [x.month,showName('teachers',x.teacherId),x.department,x.amount+deductions,deductions,x.amount,x.status];
      });
      return result(['Month','Staff member','Department','Gross','Deductions','Net','Status'],rows,
        ['Pending','Approved','Paid'].map(label=>[label+' net',moneyTotal(list.filter(r=>r.status===label))]),'All amounts in UGX. The approval status is shown for each payslip.');
    }
    if(key==='fees'||key==='balances'){
      const list=Finance.balanceRows().filter(where).filter(x=>key==='fees'||x.balance>0);
      const totals=[['Net billed',moneyTotal(list,'net')],['Collected',moneyTotal(list,'paid')],['Outstanding',moneyTotal(list,'balance')]];
      if(key==='balances')return result(['Student','Class','Invoice','Due','Balance','Status'],list.sort((a,b)=>b.balance-a.balance).map(x=>[student(x.studentId).name,classNameOf(x.classId),x.number,x.nextDue,x.balance,x.status]),totals,'Amounts in UGX for invoices with an outstanding balance.');
      const rows=group(list,x=>JSON.stringify([x.term,x.year,x.classId])).map(([,a])=>[periodOf(a[0]),classNameOf(a[0].classId),a.length,sum(a,'net'),sum(a,'paid'),sum(a,'balance'),asPercent(sum(a,'paid'),sum(a,'net'))]);
      return result(['Term','Class','Invoices','Net billed','Collected','Balance','Collected %'],rows,totals,'Amounts in UGX after approved reversals and adjustments.');
    }
    if(key==='methods'||key==='assistance'){
      const list=db[kind].filter(x=>where({...x,classId:byId('invoices',x.invoiceId)?.classId})).sort(byDate);
      if(key==='assistance')return result(['Date','Student','Type','Sponsor or reason','Amount','Status'],list.map(x=>[x.date,student(x.studentId).name,x.type,x.reason,x.amount,x.status]),[],'Amounts in UGX.');
      const reversals=new Set(db.bursaries.filter(x=>x.type==='Reversal'&&x.status==='Approved').map(x=>x.paymentId));
      const net=list.filter(x=>!reversals.has(x.id));
      return result(['Method','Receipts','Received','Reversed','Net collected'],group(list,x=>x.method).map(([method,a])=>{
        const reversed=sum(a.filter(x=>reversals.has(x.id)),'amount');
        return [method,a.length,sum(a,'amount'),reversed,sum(a,'amount')-reversed];
      }),[['Receipts',list.length],['Reversed',list.length-net.length],['Net collected',moneyTotal(net)]],'UGX by original receipt date, including subsequent approved reversals.');
    }
    if(key==='occupancy'){
      const rows=db.dorms.map(x=>{
        const used=db.boarding.filter(b=>b.dormId===x.id&&b.status==='In residence').length;
        return [x.name,x.capacity,used,Math.max(0,x.capacity-used),asPercent(used,x.capacity)];
      });
      return result(['Dormitory','Capacity','Occupied','Vacant','Occupancy'],rows);
    }
    if(key==='boarding'||key==='transport'){
      const list=db[kind].filter(x=>where({classId:student(x.studentId).classId}));
      const isBoarding=key==='boarding';
      return result(['Student','Class',isBoarding?'Dormitory':'Route',isBoarding?'Bed':'Amount (UGX)',isBoarding?'Status':'Date'],list.map(x=>{
        const p=student(x.studentId);
        return [p.name,classNameOf(p.classId),isBoarding?showName('dorms',x.dormId):showName('routes',x.routeId),isBoarding?x.bed:x.amount,isBoarding?x.status:x.date];
      }));
    }
    if(key==='assets')return result(['Asset','Location','Quantity','Condition','Cost (UGX)','Acquired'],db.assets.slice().sort(byName).map(x=>[x.name,x.location,x.quantity,x.condition,x.amount,x.date]));
    if(key==='stock'){
      const low=db.stock.filter(x=>x.quantity<=x.minimum);
      return result(['Item','Unit','In stock','Minimum','Status'],db.stock.slice().sort(byName).map(x=>[x.name,x.unit,x.quantity,x.minimum,x.quantity<=x.minimum?'Reorder':'In stock']),
        [['Stock items',db.stock.length],['Reorder',low.length],['Out of stock',count(db.stock,'quantity',0)]]);
    }
    if(key==='medical')return result(['Month','Visits','Students seen'],group(db.medical.filter(where).sort(byDate),x=>x.date?.slice(0,7)).map(([k,rows])=>[k,rows.length,unique(rows.map(x=>x.studentId)).length]),[],'Only visit counts are included.');
    return result([],[]);
  }
  const control=(key,text,ic='',cls='btn',disabled=false)=>`<button class="${cls}" type="button" data-report="${esc(key)}" ${disabled?'disabled':''}>${ic?icon(ic,16):''}${esc(text)}</button>`;
  const select=(key,label,items)=>`<label>${esc(label)}<select data-rfilter="${key}">${items.map(i=>{
    const [v,t]=Array.isArray(i)?i:[i,i];
    return `<option value="${esc(v)}" ${v===state[key]?'selected':''}>${esc(t)}</option>`;
  }).join('')}</select></label>`;
  const date=(key,label,type='date')=>`<label>${label}<input data-rfilter="${key}" value="${esc(state[key])}" type="${type}"></label>`;
  function filters(specs,kind,options){
    const keys=options.split(' ');
    const list=db[kind];
    let html=select('key','Report',specs.filter(a=>a[0]===state.group).map(a=>[a[1],a[2]]));
    if(keys.includes('period'))html+=select('period','Term',[['','All terms'],...unique([periodOf(config()),...list.map(periodOf)])]);
    if(keys.includes('classId'))html+=select('classId','Class',[['','All classes'],...db.classes.map(c=>[c.id,recordName(c)])]);
    if(keys.includes('category'))html+=select('category','Section',[['','All sections'],'Day','Boarding']);
    if(keys.includes('dates'))html+=date('from','From')+date('to','Through');
    if(keys.includes('month'))html+=date('month','Pay month','month');
    for (const [k,label] of [['role','Role'],['subject','Subject'],['department','Department'],['status','Status']]) {
      if(keys.includes(k))html+=select(k,label,[['','All '+(k==='status'?'statuses':k+'s')],...(state.key==='register'&&k==='status'?registerStatuses():unique(list.map(r=>r[k])).sort())]);
    }
    return '<div class="panel pad rp-filters">'+html+control('reset','Reset','','link')+'</div>';
  }
  const tags={
    Active:'green',Approved:'green',Paid:'green',Admitted:'green','In stock':'green','In residence':'green',Present:'green',
    Overdue:'red',Reorder:'red',Declined:'red',Absent:'red',Withdrawn:'gray',Inactive:'gray',Graduated:'blue',Pending:'amber',Late:'amber'
  };
  const showCell=(v,title)=>{
    if(v==null||v==='')return '—';
    if(typeof v==='number')return num(v);
    if(title==='Status'&&Object.prototype.hasOwnProperty.call(tags,v))return badge(v,tags[v]);
    if(typeof v==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(v))return esc(fmtDate(v));
    return esc(v);
  };
  function asTable(rows,printing=false){
    const {columns}=sheet;
    const right=columns.map((_,i)=>rows.some(r=>typeof r[i]==='number'));
    const cell=(tag,text,i)=>'<'+tag+(right[i]?' class="rp-num"':'')+'>'+text+'</'+tag+'>';
    return '<div class="tablewrap"><table><thead><tr>'+columns.map((h,i)=>cell('th',esc(h),i)).join('')+'</tr></thead><tbody>'+
      rows.map(r=>'<tr>'+r.map((v,i)=>cell('td',printing?(typeof v==='number'?num(v):esc(v??'—')):showCell(v,columns[i]),i)).join('')+'</tr>').join('')+'</tbody></table></div>';
  }
  const available=()=>family()?[]:definitions.filter(spec=>sees(spec[3])&&(fullDirectory()||!['registrations','trend'].includes(spec[1])));
  function view(){
    const items=available();
    if(!items.length)return '<div class="empty">No reports available for this account.</div>';
    if(state.owner!==user.id+'|'+user.role+'|'+periodOf(config())+'|'+scopeVersion||!items.some(x=>x[1]===state.key))selectReport(items[0][1]);
    const [,key,title,kind,opts]=items.find(x=>x[1]===state.key);
    const tabs=unique(items.map(x=>x[0])).map(label=>control('group-'+label,label,'',state.group===label?'active':'')).join('');
    const invalid=state.from&&state.to&&state.to<state.from;
    sheet={...dataFor(kind),title};
    const {rows,note,stats}=sheet,n=rows.length;
    const buttons=control('csv','Export CSV','Download','btn',!n)+control('excel','Excel','Download','btn',!n)+control('print','Print report','Printer','btn primary',!n);
    const tiles=stats.length?'<div class="rp-metrics">'+stats.map(([name,val],i)=>
      `<div class="panel"><span class="muted">${esc(name)}</span><b class="rp-n${i}">${esc(val)}</b></div>`).join('')+'</div>':'';
    const end=Math.max(0,Math.ceil(n/size)-1);
    state.page=Math.max(0,Math.min(end,state.page));
    const skip=state.page*size;
    const count=n>size?(skip+1)+'–'+Math.min(n,skip+size)+' of '+num(n):num(n)+(n===1?' row':' rows');
    const pages=end?`<div class="rp-pages bar between"><span class="muted small">Page ${state.page+1} of ${end+1}</span><div class="bar">${control('prev','Previous','','btn small',state.page===0)}${control('next','Next','','btn small',state.page===end)}</div></div>`:'';
    const body=n?asTable(rows.slice(skip,skip+size))+pages:'<div class="empty">'+(invalid?'The end date must be on or after the start date.':'No matching records.')+'</div>';
    return `<div class="rp-page">${pageHead('Reports','Print or download all rows that match your filters.',buttons)}
      <div class="tabs">${tabs}</div><div class="stack">${filters(items,kind,opts)}${tiles}
      <section class="panel"><div class="panelhead"><div><h2>${esc(title)}</h2>${note?'<p class="muted small">'+esc(note)+'</p>':''}</div><span class="muted small">${count}</span></div>${body}</section></div></div>`;
  }
  document.addEventListener('change',e=>{
    const key=e.target.dataset.rfilter;
    if(!key||route!=='reports')return;
    if(key==='key')selectReport(e.target.value);
    else state[key]=e.target.value;
    state.page=0;render();
  });
  document.addEventListener('click',e=>{
    const button=e.target.closest('[data-report]');
    if(!button||!sheet||route!=='reports'||!available().some(a=>a[1]===state.key))return;
    const code=button.dataset.report;
    if(code==='excel')return exportXlsx('Angeda-'+state.key+'-'+today(),[sheet.columns,...sheet.rows]);
    if(code==='csv')return csv('Angeda-'+state.key+'-'+today()+'.csv',[sheet.columns,...sheet.rows]);
    if(code==='print'){
      const context=[state.period,state.classId?classNameOf(state.classId):'',state.role,state.subject,state.category,state.status,
        state.department,state.month,state.from?'From '+fmtDate(state.from):'',state.to?'Through '+fmtDate(state.to):''].filter(Boolean);
      const summary=sheet.stats.map(([k,v])=>k+' '+v).join(' · ');
      return printDoc(sheet.title,`<div class="rp-print"><p>${esc(context.join(' · '))}</p><p>${esc(sheet.note)}</p><p><b>${esc(summary)}</b></p>${asTable(sheet.rows,true)}</div>`);
    }
    if(code==='reset')selectReport(state.key);
    if(code.startsWith('group-'))selectReport(available().find(a=>a[0]===code.slice(6))[1]);
    if(code==='prev')state.page--;
    if(code==='next')state.page++;
    render();
  });
  return view;
})();
// Leadership reports use the already authorised workspace without downloading additional records.
function leadership14(){return leadershipView14()}
const leadershipView14=(()=>{
  const keys=new WeakMap();
  const permitted=()=>mode==='cloud'&&user&&!user.isSample&&['director','admin'].includes(user.role)&&
    ['students','teachers','entries','invoices','payroll','marks'].every(sees);
  const clean=xs=>(xs||[]).filter(r=>!r._sample);
  const choices=values=>[...new Set(values.filter(Boolean))].sort((a,b)=>String(a).localeCompare(String(b)));
  const pick=(key,label,items,selected='')=>'<label>'+esc(label)+'<select name="'+key+'"><option value="">All</option>'+
    items.map(v=>{const [id,t]=Array.isArray(v)?v:[v,v];return '<option value="'+esc(id)+'"'+(id===selected?' selected':'')+'>'+esc(t)+'</option>'}).join('')+'</select></label>';
  const trigger=(code,iconName,title,primary=false)=>'<button class="btn'+(primary?' primary':'')+'" type="button" data-lead="'+code+'">'+icon(iconName,16)+esc(title)+'</button>';
  const n=(x)=>Number.isFinite(+x)?Number(x):0;
  const total=(xs,key='amount')=>xs.reduce((sum,r)=>sum+n(r[key]),0);
  const pct=(x,all)=>all?Math.round(x/all*1000)/10+'%':'—';
  const count=(xs,key,val)=>xs.reduce((t,r)=>t+Number(r[key]===val),0);
  const presence=xs=>pct(count(xs,'status','Present')+count(xs,'status','Late'),xs.length);
  const mean=xs=>xs.length?Math.round(total(xs,'score')/xs.length*10)/10+'%':'—';
  const summarise=(xs,key,row)=>{
    const groups=new Map();
    for(const x of xs){const k=key(x);if(!groups.has(k))groups.set(k,[]);groups.get(k).push(x)}
    return [...groups.entries()].sort((a,b)=>a[0].localeCompare(b[0])).map(([k,v])=>row(v,k));
  };
  const hcell=(x,paper)=>{
    const str=String(x??''), value=/^[0-9]+(\.[0-9]+)?%$/.test(str)?parseFloat(str):NaN;
    return !paper&&value>=0&&value<=100?'<span class="leadRate"><progress max="100" value="'+value+'" aria-hidden="true"></progress>'+esc(str)+'</span>':esc(typeof x==='number'?num(x):x);
  };
  function results(f){
    const raw=Object.fromEntries(Object.entries(db).map(([k,v])=>[k,clean(v)]));
    const classNames=new Map(raw.classes.map(c=>[c.id,c.name]));
    const byPupil=new Map(raw.students.map(r=>[r.id,r]));
    const classLabel=id=>classNames.get(id)||'Unassigned';
    const sectionLabel=f.classId?classLabel(f.classId):'All classes';
    const start=f.from||'',end=f.to||'';
    const period=r=>(!f.term||f.term===r.term)&&(!f.year||f.year===String(r.year));
    const dateOK=d=>(!start||d&&d>=start)&&(!end||d&&d<=end);
    const dated=r=>dateOK(r.date)&&(!f.year||String(r.date||'').slice(0,4)===f.year);
    const cohort=(p,classId)=>p&&(!f.classId||(classId||p.classId)===f.classId)&&(!f.category||p.category===f.category);
    const relevant=r=>cohort(byPupil.get(r.studentId),r.classId);
    const currentLearner=r=>relevant(r)&&(!(f.year===String(config().year)&&f.term===config().term)||byPupil.get(r.studentId)?.status!=='Graduated');
    const dept=r=>!f.department||r.department===f.department;
    const named=raw.students.filter(p=>cohort(p));
    const active=named.filter(p=>p.status==='Active');
    const admit=named.filter(dated);
    const exits=raw.conduct.filter(r=>r.type==='Withdrawal'&&relevant(r)&&dated(r));
    const registeredOut=count(named,'status','Withdrawn');
    const grouped=list=>{
      const map=new Map();for(const r of list){const k=r.classId||'';if(!map.has(k))map.set(k,[]);map.get(k).push(r)}return map;
    };
    const activeBy=grouped(active),admittedBy=grouped(admit),outBy=grouped(named.filter(x=>x.status==='Withdrawn'));
    const ids=[...new Set([...raw.classes.map(c=>c.id),...activeBy.keys(),...admittedBy.keys(),...outBy.keys()])].filter(id=>!f.classId||id===f.classId);
    const classRows=ids.map(id=>{
      const a=activeBy.get(id)||[];
      return [classLabel(id),a.length,count(a,'category','Day'),count(a,'category','Boarding'),admittedBy.get(id)?.length||0,outBy.get(id)?.length||0]
    });
    classRows.push(['Total',active.length,count(active,'category','Day'),count(active,'category','Boarding'),admit.length,registeredOut]);
    const attend=raw.attendance.filter(r=>dateOK(r.date)&&period(r)&&currentLearner(r));
    const rolls=raw.rollcall.filter(r=>dateOK(r.date)&&period(r)&&currentLearner(r));
    const attendanceRow=(label,xs)=>[label,xs.length,count(xs,'status','Present'),count(xs,'status','Late'),count(xs,'status','Absent'),count(xs,'status','Excused'),presence(xs)];
    const fees=Finance.balanceRows(raw).filter(r=>period(r)&&dateOK(r.date)&&relevant(r));
    const feeGroups=x=>[total(x,'net'),total(x,'paid'),total(x,'balance'),total(x,'late'),pct(total(x,'paid'),total(x,'net'))];
    const feeRows=summarise(fees,r=>r.classId||'',(xs,key)=>[classLabel(key),...feeGroups(xs)]);
    feeRows.push(['Total',...feeGroups(fees)]);
    const marks=raw.marks.filter(r=>period(r)&&currentLearner(r)&&(!f.subject||r.subject===f.subject))
      .map(r=>({year:r.year,term:r.term,subject:r.subject,classId:r.classId,score:study.score(r)}));
    const done=marks.filter(r=>Number.isFinite(r.score));
    const trend=summarise(marks,r=>r.year+' · '+r.term,(xs,k)=>{
      const graded=xs.filter(x=>Number.isFinite(x.score));return [k,xs.length,graded.length,xs.length-graded.length,mean(graded)];
    });
    const subjectRows=summarise(marks,r=>JSON.stringify([r.year,r.term,classLabel(r.classId),r.subject,r.classId]),xs=>{
      const [r]=xs,graded=xs.filter(x=>Number.isFinite(x.score));
      return [r.year+' · '+r.term,classLabel(r.classId),r.subject,graded.length,mean(graded)];
    });
    const ledger=Finance.ledger(raw),activity=ledger.filter(r=>period(r)&&dateOK(r.date)&&dept(r));
    const accounts=Finance.chart().filter(a=>!a._sample),types=new Map(accounts.map(a=>[a.code,a.type]));
    const movement=(r,type)=>n(r.amount)*(Number(types.get(r.debit)===type)-Number(types.get(r.credit)===type));
    const net=(xs,type)=>xs.reduce((acc,r)=>acc+movement(r,type),0);
    const spend=net(activity,'Expense'), income=-net(activity,'Income');
    const budget=raw.budgets.filter(r=>period(r)&&dept(r));
    const centres=choices([...activity.map(e=>e.department),...budget.map(e=>e.department)]);
    const budgetRows=centres.map(k=>{
      const approved=total(budget.filter(r=>r.department===k));
      const charged=net(activity.filter(r=>r.department===k),'Expense');
      return [k,approved,charged,approved-charged,pct(charged,approved)];
    });
    const through=[today(),end,f.year?f.year+'-12-31':''].filter(Boolean).sort()[0];
    const cash=accounts.filter(a=>a.cash).map(a=>{
      const receipts=total(activity.filter(r=>r.debit===a.code)),out=total(activity.filter(r=>r.credit===a.code));
      const balance=ledger.reduce((sum,r)=>r.date<=through?sum+n(r.amount)*(Number(r.debit===a.code)-Number(r.credit===a.code)):sum,0);
      return [a.name,receipts,out,receipts-out,balance];
    });
    const staff=raw.teachers.filter(dept);
    const staffIds=new Set(staff.map(r=>r.id));
    const staffDays=raw.staffattendance.filter(r=>staffIds.has(r.teacherId)&&period(r)&&dateOK(r.date));
    const staffLeave=raw.stafflogs.filter(r=>r.type==='Leave'&&staffIds.has(r.teacherId)&&['Approved','Complete'].includes(r.status)&&
      (!start||(r.end||r.date)>=start)&&(!end||r.date<=end)&&(!f.year||((r.end||r.date)>=f.year+'-01-01'&&r.date<=f.year+'-12-31')));
    const salaries=raw.payroll.filter(r=>dept(r)&&period(r)&&['Approved','Paid'].includes(r.status));
    const earned=salaries.filter(r=>dateOK(r.approvedDate)),paid=salaries.filter(r=>r.status==='Paid'&&dateOK(r.paidDate));
    const beds=raw.boarding.filter(r=>r.status==='In residence'&&relevant(r)).length;
    const capacity=total(raw.dorms,'capacity');
    const clinic=raw.medical.filter(r=>dated(r)&&relevant(r));
    const catering=net(ledger.filter(r=>r.department==='Catering'&&period(r)&&dateOK(r.date)),'Expense');
    const menus=raw.meals.filter(dated);
    const intro=[f.year||'All years',f.term||'All terms',sectionLabel,f.category||'All sections',f.department||'All departments',f.subject||'All subjects',start?'From '+fmtDate(start):'',end?'Through '+fmtDate(end):''].filter(Boolean).join(' · ');
    const blocks=[];
    const add=(title,head,rows,note='')=>blocks.push({title,head,rows,note});
    add('Enrolment by class',['Class','Active','Day','Boarding','Admitted','Withdrawn'],classRows,
      'Headcounts and withdrawals use current pupil status. Admissions follow the date range and year. Dated withdrawal history entries in range · '+exits.length+'.');
    add('Attendance',['Register','Entries','Present','Late','Absent','Excused','Attended'],[attendanceRow('Pupils',attend),attendanceRow('Boarding roll call',rolls),attendanceRow('Staff',staffDays)],'Late arrivals count as attended. The denominator is the number of register entries.');
    add('Fees by class',['Class','Net billed','Collected','Outstanding','Overdue','Collection'],feeRows,
      'Invoices issued in the selected range, with all recorded receipts, approved relief and reversals to date. Overdue excludes future instalments.');
    add('Academic trend',['Period','Marks','Complete','Incomplete','Mean score'],trend,'Choose all terms to compare results. Only complete marks count towards the mean.');
    add('Results by subject',['Period','Class','Subject','Complete','Mean score'],subjectRows);
    add('Income and expenditure',['Income','Expenses','Surplus or deficit'],[[income,spend,income-spend]],'Journal postings include fee and payroll entries. Amounts are in UGX.');
    add('Budget performance',['Department','Budget','Spent','Remaining','Used'],budgetRows,'Budget covers the selected school terms in full. Spending uses posting dates.');
    add('Cash and bank',['Account','In','Out','Net movement','Closing balance'],cash,'Movements use the filters. Closing balances include all departments and postings through '+fmtDate(through)+'.');
    add('Staff and payroll',['Measure','Total'],[
      ['Active or on leave',staff.filter(x=>['Active','On leave'].includes(x.status)).length],['Staff currently on leave',count(staff,'status','On leave')],
      ['Approved leave records in range',staffLeave.length],['Gross payroll approved',total(earned,'basic')+total(earned,'allowance')],['Net wages paid',total(paid)]
    ],'Staff counts use current employment. Approved payroll and net payments follow approval and payment dates respectively.');
    add('Boarding and welfare',['Measure','Total'],[
      ['Beds allocated to selected pupils',beds],['School bed capacity',capacity],['Share of school capacity',pct(beds,capacity)],
      ['Boarding incidents in range',raw.boarding.filter(r=>r.status==='Incident'&&relevant(r)&&dated(r)).length],
      ['Clinic records in range',clinic.length],['Injury records',count(clinic,'type','Injury')],['Referrals',count(clinic,'type','Referral')],
      ['School menu costs',total(menus)],['Catering expenditure in ledger',catering]
    ],'Occupancy is current. Menu costs and catering postings cover the school and are shown separately to avoid double counting.');
    const cards=[['Active pupils',num(active.length),'Current register'],['Attendance',presence(attend),num(attend.length)+' entries'],
      ['Net fees collected',money(total(fees,'paid')),'Against selected invoices'],['Mean score',mean(done),num(done.length)+' complete marks']];
    return {intro,blocks,cards};
  }
  const scopeNote='School records only. Class and section apply to pupils. Department applies to staff and accounts. Subject applies to marks. Terms apply to term records and date limits apply to dated activity.';
  function body(data,paper=false){
    const head=paper?'':'<div class="leadCards">'+data.cards.map(([title,value,desc])=>'<article class="panel"><span>'+esc(title)+'</span><strong>'+esc(value)+'</strong><small>'+esc(desc)+'</small></article>').join('')+'</div>';
    return head+'<p class="leadIntro">'+esc(data.intro)+'</p>'+(paper?'<p>'+scopeNote+'</p>':'')+data.blocks.map(({title,head,rows,note})=>
      '<section class="leadSection'+(paper?'':' panel')+'"><h2>'+esc(title)+'</h2>'+
      (rows.length?'<div class="tablewrap"><table><thead><tr>'+head.map(h=>'<th scope="col">'+esc(h)+'</th>').join('')+'</tr></thead><tbody>'+
      rows.map(r=>'<tr>'+r.map(cell=>'<td>'+hcell(cell,paper)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>':'<p>No records match these filters.</p>')+
      (note?'<p>'+esc(note)+'</p>':'')+'</section>').join('');
  }
  function downloadRows(data){
    const rows=[['Report','Measure','Column','Value','Filters','Notes']];
    for(const b of data.blocks){
      if(!b.rows.length)rows.push([b.title,'No matching entries','','',data.intro,b.note]);
      for(const r of b.rows){
        const offset=b.title==='Results by subject'?3:b.title==='Income and expenditure'?0:1;
        const key=offset?r.slice(0,offset).join(' · '):'Total';
        for(let i=offset;i<r.length;i++)rows.push([b.title,key,b.head[i],r[i],data.intro,b.note]);
      }
    }
    return rows;
  }
  function go(form,op){
    if(!form?.isConnected||route!=='leadership'||!permitted()||keys.get(user)!==form.dataset.session||enforceIdle())return;
    if(op==='clear')form.reset();
    if(!form.reportValidity())return;
    const f=Object.fromEntries(new FormData(form));
    if(f.from&&f.to&&f.from>f.to)return toast('The start date must come before the end date.');
    const data=results(f);
    $('#leadershipResults').innerHTML=body(data);
    if(op==='print')printDoc('Executive Director’s report','<div class="leadPrint">'+body(data,true)+'</div>');
    if(op==='xlsx')exportXlsx('Angeda-Director-'+today()+'.xlsx',downloadRows(data));
    if(op==='csv')csv('Angeda-Director-'+today()+'.csv',downloadRows(data));
  }
  document.addEventListener('submit',e=>{
    if(e.target?.id!=='leadershipFilters')return;
    e.preventDefault();go(e.target,'apply');
  });
  document.addEventListener('click',e=>{
    const b=e.target.closest('[data-lead]');if(!b)return;
    e.preventDefault();go(b.closest('form'),b.dataset.lead);
  });
  return function(){
    if(!permitted())return '<p class="panel pad">Leadership access is required.</p>';
    const nonce=uid();keys.set(user,nonce);
    const year=String(config().year);
    const dates=choices([year,...['marks','attendance','entries','budgets','payroll','invoices','students','meals','medical','staffattendance','conduct','payments','stafflogs','rollcall','boarding'].flatMap(k=>clean(db[k]).map(r=>String(r.year||r.date||'').slice(0,4)).filter(x=>/^\d{4}$/.test(x)))]).reverse();
    const deps=choices(['Nursery','Primary','Boarding','Transport','Administration','Catering',...['teachers','entries','payroll','budgets'].flatMap(k=>clean(db[k]).map(r=>r.department))]);
    const subjects=choices(clean(db.marks).map(m=>m.subject));
    const filters=pick('year','Year',dates,year)+pick('term','Term',['Term 1','Term 2','Term 3'])+
      pick('classId','Class',clean(db.classes).map(c=>[c.id,c.name]))+pick('category','Section',['Day','Boarding'])+
      pick('department','Department',deps)+pick('subject','Subject',subjects)+
      '<label>From<input type="date" name="from"></label><label>Through<input type="date" name="to"></label>';
    return '<div class="stack leadPage">'+pageHead('Executive Director’s dashboard','Enrolment, learning, finance and welfare · UGX')+
      '<form class="panel pad stack" id="leadershipFilters" data-session="'+esc(nonce)+'"><div class="leadFields">'+filters+'</div><small>'+scopeNote+'</small>'+
      '<div class="bar between"><div class="bar"><button type="submit" class="btn primary">'+icon('Check',16)+'Apply filters</button>'+trigger('clear','X','Reset')+
      '</div><div class="bar">'+trigger('xlsx','Download','Excel')+trigger('csv','Download','CSV')+trigger('print','Printer','Print / PDF')+'</div></div></form>'+
      '<div id="leadershipResults" aria-live="polite">'+body(results({year}))+'</div></div>';
  };
})();

const sections=[
 ['Main menu',['home','Dashboard','LayoutDashboard'],['leadership','Director’s overview','ChartNoAxesCombined'],['students','Students','GraduationCap','students'],['promotions','Promotions','ClipboardCheck','students'],['teachers','Teachers & staff','UsersRound','teachers'],['classes','Classes','School','classes'],['attendance','Attendance','CalendarCheck','attendance'],['academics','Academics','BookOpen','marks'],['timetable','Timetable','CalendarDays','timetable']],
 ['Learning',['materials','Study library','BookOpen']],
 ['Management',['finance','Fees & payments','Wallet','invoices'],['accounts','Accounting','Landmark','entries'],['payroll','Payroll','Banknote','payroll'],['campus','School operations','Building2','campus'],['comms','Communications','MessagesSquare','comms'],['reports','Reports','ChartNoAxesCombined','reports']],
 ['System',['settings','Settings','Settings']]
];
const allPages=sections.flatMap(group=>group.slice(1)), campusKinds=['boarding','dorms','medical','meals','routes','transport','assets','stock','library','procurement'], commsKinds=['events','notices','messages'];
function allowed([page,,,kind]){
 if(page==='materials')return !user.isSample;
 if(page==='promotions')return Promotions.visible();
 if(page==='leadership')return isAdmin()&&!user.isSample;
 if(page==='attendance'&&sees('rollcall'))return true; if(family())return (page==='finance'&&sees('invoices'))||['home','comms','settings'].includes(page);
 if(page==='reports')return sees('students')||sees('teachers')||sees('stock');
 return !kind||(kind==='campus'?campusKinds.some(sees):kind==='comms'?commsKinds.some(sees):sees(kind))
}
const pageName=page=>page==='home'&&family()?'My portal':allPages.find(x=>x[0]===page)?.[1];
function schoolMode(){
 return '<button class="mode" data-act="sync" title="Refresh school records" aria-label="Refresh Supabase records">'+icon('Cloud',14)+'<span>'+(navigator.onLine?'Supabase':'Offline')+'</span></button>'
}
function shell(){
 const roleNames={admin:'Administrator',director:'Executive Director',head:'Head Teacher',studies:'Director of Studies'};
 const seen=new Set(seenNotices);
 const unread=db.notices.filter(n=>!seen.has(n.id)).length;
 const notification=()=>`<button data-act="alerts" class="bell" aria-label="Notifications${unread?', '+unread+' unread':''}" title="Notifications">${icon('Bell',18)}<span>Notifications</span>${unread?'<i>'+unread+'</i>':''}</button>`;
 const titles={teachers:'Teachers & staff',finance:'Fees & payments',comms:'Communications',campus:'Operations'};
 return `<div id="veil" data-act="sidebar"></div><aside id="sidebar" aria-label="School navigation">
 <button class="brand" data-act="go:home" aria-label="Angeda Stars dashboard"><img width="42" height="42" src="${CREST}" alt=""><span>Angeda Stars<small>Nursery &amp; Primary School</small></span></button>
 <button class="fold" data-act="sidebar" title="Toggle sidebar" aria-label="Toggle sidebar">${icon('ChevronLeft',17)}</button>
 <button class="finder" data-act="search" aria-label="Search school records" title="Search school records">${icon('Search',17)}<span>Search records</span><kbd>Ctrl K</kbd></button>
 <nav>${sections.map(([name,...list])=>{const pages=list.filter(allowed);return pages.length?'<div class="navtitle">'+name+'</div>'+pages.map(([key,label,ic])=>`<button data-act="go:${key}" title="${pageName(key)}" ${key===route?'aria-current="page"':''}>${icon(ic,18)}<span>${titles[key]||pageName(key)}</span></button>`).join(''):''}).join('')}</nav>
 <div class="dockend">${sees('notices')?notification():''}
 <button class="account" data-act="profile" title="Account and sign out" aria-label="Account and sign out">${avatar(user)}<span class="accountname"><b>${esc(user.name)}</b><small>${esc(roleNames[user.role]||user.role)}</small></span>${icon('ChevronDown',16)}</button></div></aside>
 <div class="workspace${route==='home'&&!family()?' overview':''}"><header class="compactnav">${tool('sidebar','Toggle menu','PanelLeft')}<strong>${pageName(route)}</strong>${schoolMode()}${tool('search','Search','Search')}${sees('notices')?notification():''}</header>
 <div id="lessonReminder" role="status"></div><div id="phoneNudge">${PhoneAlerts.prompt()}</div><main id="view"></main></div>`
}
// A foreground check is incremental. Never redraw a register, a dialog or an active search.
let lastBoardSync=0,boardDay='',checkingBoard=false;
function quietBoard(){
 return !!(user&&mode==='cloud'&&!busy&&!ending&&!removingSamples&&!document.hidden&&
   ['home','comms'].includes(route)&&!$('#dialog')?.open&&
   !document.querySelector('dialog[open], [data-study-form][data-edited], [aria-busy="true"]')&&
   !document.activeElement?.matches?.('input,textarea,select,[contenteditable=true]'));
}
async function refreshBoard(){
 if(checkingBoard||!quietBoard()||enforceIdle())return;
 const day=today();
 if(boardDay!==day){boardDay=day;agendaDate='';chartDay='';render()}
 if(navigator.onLine===false||Date.now()-lastBoardSync<60000)return;
 const who=user,before=loadedRows,version=scopeVersion,page=route;
 checkingBoard=true;lastBoardSync=Date.now();
 try{
   const pkg=await Cloud.load();
   if(!quietBoard()||user!==who||version!==scopeVersion||loadedRows!==before||route!==page){
     if(user===who)lastBoardSync=0;
     return;
   }
   if(!pkg?.user||pkg.user.id!==who.id||pkg.user.role!==who.role||pkg.user.isSample!==who.isSample){
     return logOut('Your school access has changed. Sign in again.');
   }
   if(pkg.user===who)return;
   user=pkg.user;rights=pkg.writable;readable=pkg.readable;
   if(!user.hasSamples)includeSamples=true;
   scopeRows(assemble(pkg.data));scopeVersion++;
   if(!allPages.some(entry=>entry[0]===page&&allowed(entry)))return go('home');
   render();
 }catch{
   if(who===user&&page===route&&navigator.onLine!==false)toast('Could not refresh school notices. Use Settings to retry.');
 }finally{checkingBoard=false}
}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)void refreshBoard()});
window.addEventListener('online',()=>{lastBoardSync=0;void refreshBoard()});
setInterval(()=>{if(!document.hidden&&user&&boardDay!==today())void refreshBoard()},60000);
function go(p,params={}){
 if(!user)return;
 closeModal();closeMenu();document.body.classList.remove('shown');
 if(p==='home'){animateHome=true;agendaDate='';chartDay=''}
 route=allPages.some(x=>x[0]===p&&allowed(x))?p:'home';routeParams=params;render();window.scrollTo(0,0);
 if((p==='home'||p==='comms')&&Date.now()-lastBoardSync>=60000)void refreshBoard();
}
function render(){
 if(!user)return;
 const hold=$('nav')?.scrollTop||0;
 $('#app').className='';$('#app').innerHTML=shell();$('nav').scrollTop=hold;
 const p=routeParams;routeParams={};
 if(route!=='promotions')Promotions.reset();
 $('#view').innerHTML=route==='materials'?pageHead('Study library','Browse notes and learning materials by subject and class.')+'<div id="studyShelf" class="stack">Loading study materials…</div>':route==='promotions'?Promotions.page(p):route==='home'?(family()?portal():dashboard()):['academics','attendance','timetable'].includes(route)?studyPage(route,p):['finance','accounts','payroll'].includes(route)?financePage(route,p):route==='leadership'?leadership14():route==='reports'?reports():route==='settings'?settingsPage():recordsPage(route,p);
 if(route==='academics'&&$('#assignmentForm'))connectAssignments($('#assignmentForm'));
 Cards.paint();
 if(user.role==='teacher'){if(route==='timetable')TeacherPeriods.paint();else void TeacherPeriods.tick()}
 if(route==='materials')void studyShelf();
 if(route==='timetable')void study.upperBoard();
 if(route==='academics'&&$('#teacherCard'))study.fetchTeacherCard();
 if(route==='home'&&user.passwordOnly&&isAdmin()){
   $('#view').insertAdjacentHTML('afterbegin','<aside id="mfaReminder" class="panel pad bar between securityReminder"><div><strong>Protect your school account</strong><p class="small muted">Two-step verification is optional. You can turn it on anytime in Settings.</p></div>'+action('secure','Set up two-step verification','KeyRound','btn small')+'</aside>');
 }
 if(route==='home'&&!family())runFigures();
 document.title=pageName(route)+' · Angeda Stars';
}
const activeStudents=()=>db.students.filter(s=>s.status==='Active');
// Keep the full authorised register for ID lookups, history and existing account links.
const isGraduateRow=p=>p?.status==='Graduated';
const graduateId=id=>isGraduateRow(byId('students',id));
const registerStatuses=()=>[...new Set(['Active',...db.students.filter(p=>!isGraduateRow(p)).map(p=>p.status).filter(Boolean)])].sort();

const classNameOf=id=>byId('classes',id)?.name||'Unassigned';
const classShort=id=>classNameOf(id).replace('Primary ','P').replace(' Class','');
const shortUGX=n=>n>=1e9?num(n/1e9)+'B':n>=1e6?num(n/1e6)+'M':n>=1000?num(n/1000)+'K':num(n);
const totalOf=(a,k='amount')=>a.reduce((n,x)=>n+Number(x[k]||0),0);
const validTerm=r=>r.year===config().year&&r.term===config().term;
const pc=(n,d)=>d?num(n/d*100)+'%':'—';
let enrollmentMode='gender', chartDay='';
function enrollment(){
 const pool=activeStudents(), data=db.classes.map(k=>{
  const pupils=pool.filter(s=>s.classId===k.id),first=pupils.filter(s=>enrollmentMode==='gender'?s.gender==='Male':s.category==='Day').length;
  const second=pupils.filter(s=>enrollmentMode==='gender'?s.gender==='Female':s.category==='Boarding').length;
  return [k.id,first,second,pupils.length-first-second]
 });
 const unrecorded=data.some(x=>x[3]>0);
 const labels=enrollmentMode==='gender'?['Boys','Girls']:['Day','Boarding'];
 const step=Math.max(1,Math.ceil(Math.max(0,...data.flatMap(x=>x.slice(1)))/4)),max=step*4;
 return `<div class="panel plot"><div class="panelhead"><h2>${user.role==='matron'?'Boarders by class':'Student enrolment'}</h2><select aria-label="Enrolment breakdown" class="compact" id="breakdown"><option value="gender">By gender</option><option value="category" ${enrollmentMode==='category'?'selected':''}>By section</option></select></div>
 <div class="legend" style="flex-wrap:wrap;gap:10px"><span><i></i>${labels[0]}</span><span><i></i>${labels[1]}</span>${unrecorded?'<span><i style="background:#66768a"></i>Unspecified</span>':''}</div>
 ${!data.length?'<div class="empty">'+(can('classes')?'Add your first class to see enrolment.':'No classes available for this account.')+'</div>':`<div class="plotarea">
 ${[4,3,2,1,0].map(n=>'<div class="gridline" style="bottom:'+n*25+'%"><span>'+step*n+'</span></div>').join('')}
 ${data.map(([id,a,b,missing])=>`<button class="barset" data-act="class:${esc(id)}" aria-label="${esc(classNameOf(id))}, ${a} ${labels[0]}, ${b} ${labels[1]}${unrecorded?', '+missing+' unspecified':''}"><i style="height:${a*100/max}%"></i><i style="height:${b*100/max}%"></i>${unrecorded?'<i style="background:#66768a;height:'+missing*100/max+'%"></i>':''}<span data-short="${esc(classShort(id).slice(0,3))}">${esc(classShort(id))}</span><em>${a} / ${b}${unrecorded?' / '+missing:''}</em></button>`).join('')}</div>`}
 </div>`
}
function roll(day){
 const enrolled=new Set(activeStudents().map(s=>s.id));
 const marks=db.attendance.filter(s=>s.date===day&&enrolled.has(s.studentId));
 const [present,late,absent,excused]=['Present','Late','Absent','Excused'].map(x=>marks.filter(m=>m.status===x).length);
 return {present,late,absent,excused,count:marks.length,rate:marks.length?(present+late)/marks.length*100:0}
}
function ring(todayRoll){
 const now=today(),day=chartDay||now,r=day===now&&todayRoll?todayRoll:roll(day);
 const days=new Set();
 for(const entry of db.attendance)days.add(entry.date);
 days.delete(now);
 const latest=[now,...[...days].sort().reverse().slice(0,7)];
 const stats=[['Present',r.present,'#92254a'],['Late',r.late,'#D39044'],['Absent',r.absent,'#de7480'],...(r.excused?[['Excused',r.excused,'#996c9a']]:[])];
 let pos=0;
 return `<div class="panel ringpanel"><div class="panelhead"><h2>Attendance</h2><select aria-label="Attendance day" id="chartDay" class="compact">${latest.map(d=>'<option value="'+esc(d)+'" '+(day===d?'selected':'')+'>'+(d===today()?'Today':fmtDate(d,{day:'numeric',month:'short'}))+'</option>').join('')}</select></div>
 <button class="donut" data-act="registerday:${esc(day)}"><svg viewBox="0 0 120 120" aria-hidden="true"><circle fill="none" stroke="#e8edf6" stroke-width="15" cx="60" cy="60" r="50"/>${stats.filter(x=>x[1]).map(([,n,c])=>{const size=n/(r.count||1)*100,v=pos;pos+=size;return '<circle fill="none" stroke="'+c+'" stroke-width="15" cx="60" cy="60" r="50" pathLength="100" stroke-dasharray="'+Math.max(.3,size-(size===100?0:.55))+' 100" stroke-dashoffset="-'+v+'"/>'}).join('')}</svg><span><b>${r.count?num(r.rate)+'%':'—'}</b>${r.count?'Attended':'Unmarked'}</span></button>
 <div class="dist">${stats.map(([label,n,c])=>'<div><i style="background:'+c+'"></i>'+label+'<strong>'+n+'</strong></div>').join('')}</div></div>`
}

// Visibility comes from the authenticated server projection. No local role filters.
const eventGroups=['Everyone','Staff','Teachers','Parents','Students','Families'];
const eventDayLabel=new Intl.DateTimeFormat('en-GB',{timeZone:'Africa/Kampala',day:'numeric',month:'short',year:'numeric'});
const byEventDate=(a,b)=>String(a.date).localeCompare(b.date)||String(a.time||'').localeCompare(b.time||'')||String(a.title).localeCompare(b.title);
const eventSample=r=>r._sample===true||r.sampleEvent===true;
const eventScopes=()=>canManageSamples()&&(typeof includeSamples==='undefined'||includeSamples);
function eventReach(r){
 const name=r.classId?byId('classes',r.classId)?.name:'';
 return [r.audience||'Everyone',name].filter(Boolean).join(' · ')
}
function eventClassChoices(forSamples,selected=''){
 const rooms=db.classes.filter(c=>(c._sample===true)===forSamples)
  .sort((a,b)=>a.name.localeCompare(b.name,'en',{numeric:true}));
 return options([['','All classes'],...rooms.map(c=>[c.id,c.name])],selected)
}
function eventSummary(audience,classId,sample){
 const room=classId?byId('classes',classId):null;
 const who=room
  ? {Everyone:'Students, their parents and assigned teachers',Staff:'Assigned teachers',Teachers:'Assigned teachers',Parents:'Parents of students',Students:'Students',Families:'Students and their parents'}[audience]
  : {Everyone:'Everyone',Staff:'All staff, including teachers',Teachers:'Teachers',Parents:'Parents',Students:'Students',Families:'Students and parents'}[audience];
 return (sample?'Restricted register only. ':'')+who+(room?' in '+room.name:'')+(sample?'. Administrators and directors can also see it.':'. Administrators, directors, the head teacher and deputies can also see it.')
}
function eventInputs(r){
 const sample=eventSample(r),audience=r.audience||'Everyone',classId=r.classId||'';
 const scope=eventScopes()?
  (r.id?'<span class="eventFixed">'+esc(sample?'Restricted register':'School accounts')+'</span>':
   '<label class="full"><span>Calendar</span><select name="sampleEvent">'+options([['school','School accounts'],['sample','Restricted register only']],sample?'sample':'school')+'</select></label>'):'';
 return `<label class="full"><span>Event name <em>*</em></span><input name="title" value="${esc(r.title||'')}" maxlength="180" required></label>
 <label><span>Date <em>*</em></span><input type="date" name="date" min="1901-01-01" max="9998-12-31" value="${esc(r.date||today())}" required></label>
 <label><span>Start time (Uganda)</span><input type="time" name="time" value="${esc(r.time||'')}"><small class="muted">Leave blank for all day.</small></label>
 <label><span>Event type</span><select name="type">${options([['','Choose a type'],'Meeting','Sports','Academic','Club','Other'],r.type||'')}</select></label>
 <label><span>Venue</span><input name="location" maxlength="180" value="${esc(r.location||'')}"></label>
 <fieldset class="full eventRecipients"><legend>Who can see this event?</legend><div class="formgrid">${scope}
 <label><span>Audience <em>*</em></span><select name="audience" required>${options(eventGroups,audience)}</select></label>
 <label><span>Class</span><select name="classId">${eventClassChoices(sample,classId)}</select></label>
 <p id="eventAudience" role="status" class="full">${esc(eventSummary(audience,classId,sample))}</p></div></fieldset>
 <label class="full"><span>Notes for attendees</span><textarea name="details" maxlength="3500">${esc(r.details||'')}</textarea></label>`
}
function connectEventFields(form,r){
 const fields=form.elements;
 if(!fields)return;
 const scope=fields.namedItem('sampleEvent'),room=fields.namedItem('classId'),audience=fields.namedItem('audience');
 if(r.classId&&room.value!==r.classId)room.selectedIndex=-1;
 function refresh(e){
  const sample=scope?scope.value==='sample':eventSample(r);
  if(e?.target===scope){
   const wasTargeted=!!room.value||room.selectedIndex===-1;
   room.innerHTML=eventClassChoices(sample);
   if(wasTargeted)room.selectedIndex=-1;
  }
  $('#eventAudience').textContent=room.selectedIndex===-1?'Choose a class or select All classes.':eventSummary(audience.value,room.value,sample)
 }
 form.addEventListener('change',refresh);
 refresh();
}
function checkEvent(item,fd,old){
 item.sampleEvent=old?eventSample(old):eventScopes()&&fd.get('sampleEvent')==='sample';
 if(!eventGroups.includes(item.audience))throw Error('Select the audience for this event.');
 if(!fd.has('classId'))throw Error('Select a class or choose All classes.');
 if(item.sampleEvent&&!eventScopes())throw Error('Refresh to review the selected calendar.');
 const room=byId('classes',item.classId);
 if(item.classId&&(!room||(room._sample===true)!==item.sampleEvent))throw Error('Choose a class from this calendar.');
}
function eventFilters(filters){
 const sel=(key,label,choices)=>'<select class="compact" aria-label="'+esc(label)+'" data-filter="'+key+'"><option value="">'+esc(label)+'</option>'+options(choices,filters[key])+'</select>';
 const dates=new Set(),classIds=new Set(),audiences=new Set(),categories=new Set();
 for(const event of db.events){
  dates.add(event.date);
  if(event.classId)classIds.add(event.classId);
  audiences.add(event.audience||'Everyone');
  if(event.type)categories.add(event.type)
 }
 const rooms=db.classes.filter(c=>classIds.has(c.id)).map(c=>[c.id,c.name]);
 const groups=eventGroups.filter(g=>audiences.has(g));
 const types=[...categories].sort();
 // A transfer or an audience change can remove the last option for a filter.
 // Never keep filtering by a choice the user can no longer see or reset.
 if(!eventScopes())delete filters.calendar;
 if(!rooms.some(([id])=>id===filters.classId))delete filters.classId;
 if(!groups.includes(filters.audience))delete filters.audience;
 if(types.length<2||!categories.has(filters.type))delete filters.type;
 if(!['upcoming','past'].includes(filters.period)&&!dates.has(filters.period))delete filters.period;
 const periods=[['upcoming','Today and later'],['past','Past dates']];
 for(const day of [...dates].sort()){
  const date=asDate(day);
  if(Number.isFinite(+date))periods.push([day,eventDayLabel.format(date)])
 }
 return sel('period','All dates',periods)+
  (eventScopes()?sel('calendar','Both calendars',[['school','School only'],['sample','Restricted register only']]):'')+
  sel('audience','All audiences',groups)+(rooms.length?sel('classId','All classes',rooms):'')+
  (types.length>1?sel('type','All event types',types):'')
}
function eventMatches(r,key,val,day=today()){
 if(key==='period')return val==='upcoming'?r.date>=day:val==='past'?r.date<day:r.date===val;
 if(key==='calendar')return eventSample(r)===(val==='sample');
 if(key==='audience')return (r.audience||'Everyone')===val;
 return r[key]===val
}
function eventPanel(){
 const day=today(),list=db.events.filter(x=>x.date>=day).sort(byEventDate).slice(0,3);
 return `<section class="panel campusEvents"><div class="panelhead"><h2>Upcoming events</h2>${action('tab:events','View all','','link')}</div><div class="familyDates">${list.map((e,i)=>`<button class="event" data-act="view:events:${esc(e.id)}"><span class="datebox ${['blue','purple','green'][i]}">${fmtDate(e.date,{month:'short'}).toUpperCase()}<b>${String(e.date).slice(-2)}</b></span><span><strong>${esc(e.title)}</strong><small>${esc([fmtDate(e.date,{weekday:'short'}),e.time||'All day',e.location].filter(Boolean).join(' · '))}</small><small>${esc(eventReach(e))}</small></span></button>`).join('')||'<p class="small muted">No upcoming events.</p>'}</div></section>`
}
function recent(){
 const dated=fullDirectory(),list=activeStudents().sort(dated?(a,b)=>String(b.date||'').localeCompare(a.date||''):(a,b)=>a.name.localeCompare(b.name)).slice(0,5);
 return `<div class="panel recent"><div class="panelhead"><h2>${dated?'Recent students':'Student directory'}</h2>${action('go:students','View all','','link')}</div><div class="tablewrap"><table><thead><tr><th>Student name</th><th>Student ID</th><th>Class</th><th>${dated?'Admission date':'Section'}</th><th>Status</th></tr></thead><tbody>${list.map(s=>'<tr><td><button class="person" data-act="view:students:'+esc(s.id)+'">'+avatar(s)+esc(s.name)+'</button></td><td>'+esc(s.code)+'</td><td>'+esc(classNameOf(s.classId))+'</td><td>'+(dated?fmtDate(s.date):esc(s.category))+'</td><td>'+badge(s.status,s.status==='Active'?'green':'gray')+'</td></tr>').join('')}</tbody></table>${list.length?'':'<p class="empty">No students to display.</p>'}</div></div>`
}
// School dashboard. Render only records and actions the signed-in user can use.
const hasPage=key=>allowed(allPages.find(p=>p[0]===key));
function runFigures(){
 const node=$('.landing.intro');
 if(!node||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const figures=[...node.querySelectorAll('[data-count]')];
 const begin=performance.now();
 function frame(t){
  if(!node.isConnected)return;
  const x=Math.min(1,Math.max(0,(t-begin-100)/760));
  for(const target of figures){
   const v=+target.dataset.count;
   target.textContent=num(x===1?v:Math.round(v*(1-(1-x)**4)));
  }
  if(x<1)requestAnimationFrame(frame);
 }
 requestAnimationFrame(frame);
}
const countUp=v=>'<span data-count="'+Number(v)+'">'+num(v)+'</span>';
function trendLine(series,i){
 if(!series.length||!series.some(x=>x))return '';
 const low=Math.min(...series),range=Math.max(...series)-low;
 const points=series.map((v,j)=>[3+j*82/(series.length-1||1),range?33-(v-low)*26/range:18]);
 const d=points.reduce((s,[x,y],j)=>{if(!j)return 'M'+x+' '+y;const [px,py]=points[j-1];return s+' C'+[(px+x)/2,py,(px+x)/2,y,x,y].join(' ')},'');
 const [x,y]=points[points.length-1];
 return `<svg class="trend" aria-hidden="true" viewBox="0 0 92 44"><defs><linearGradient id="shade${i}" x1="0" x2="0" y1="0" y2="1"><stop stop-color="currentColor" stop-opacity=".3"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></linearGradient></defs><path d="${d}V44H3Z" fill="url(#shade${i})"/><path class="inkline" d="${d}" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" pathLength="100"/><circle cx="${x}" cy="${y}" r="4.2" fill="currentColor" stroke="white" stroke-width="2.4"/></svg>`
}
function focusPanel(r){
 const staff=db.teachers.filter(t=>t.status==='Active'&&t.role==='Teacher');
 const school=config(),marked=r.count,attended=r.present+r.late;
 const attendance=sees('attendance')&&sees('students'),rate=attendance&&marked?Math.round(r.rate*10)/10:null;
 const progress=rate??0;
 const faces=sees('teachers')?staff.slice(0,6).map((t,i)=>'<span class="face f'+i+'">'+avatar(t)+'</span>').join(''):'';
 const text=attendance?(marked?num(attended)+' of '+num(marked)+' students attended today, including '+num(r.late)+' late arrival'+(r.late===1?'':'s')+'.':'No attendance recorded today. Open the register to check your class.'):esc(school.motto);
 const stats=attendance?[[r.present,'Present'],[r.late,'Late'],[r.absent,'Absent'],...(r.excused?[[r.excused,'Excused']]:[])]:[];
 const work=hasPage('reports')?action('go:reports','View reports','','outlinebtn'):hasPage('classes')?action('go:classes','Classes','','outlinebtn'):'';
 const first=attendance?action('go:attendance',marked||!can('attendance')?'View register':'Take attendance','','whitebtn'):hasPage('campus')?action('go:campus','Operations','','whitebtn'):action('go:settings','Settings','','whitebtn');
 return `<section class="focuscard${attendance?'':' simplefocus'}">
 <div class="focuscopy"><div class="liveday"><i></i>${esc(school.term)} · ${esc(school.year)}</div>
 <h2>Today <em>at</em><br> Angeda Stars</h2><p>${text}</p>
 ${stats.length?'<div class="focusstats">'+stats.map(([n,label])=>'<div><b>'+countUp(n)+'</b><span>'+label+'</span></div>').join('')+'</div>':''}
 <div class="focusbuttons">${first}${work}</div></div>
 ${attendance?`<button class="orbit" data-act="go:attendance" title="Open the attendance register" aria-label="Attendance today, ${rate===null?'no entries':num(rate)+'% of marked students'}">
 <svg viewBox="0 0 140 140" aria-hidden="true"><circle cx="70" cy="70" r="62" stroke="#ffffff3d" fill="none" stroke-width="8"/>
 ${progress?`<circle class="progressline" transform="rotate(-90 70 70)" cx="70" cy="70" r="62" pathLength="100" stroke="white" stroke-linecap="round" stroke-width="8" fill="none" stroke-dasharray="${progress} 100"/><circle cx="70" cy="8" r="3.5" stroke="white" fill="#790f31" stroke-width="2" transform="rotate(${progress*3.6} 70 70)"/>`:''}</svg>
 <span class="rate"><strong>${rate!==null?countUp(rate)+'%':'—'}</strong>Attendance</span><span class="faces" aria-hidden="true">${faces}</span></button>`:'<img class="focuscrest" src="'+CREST+'" alt="">'}
 </section>`
}
let agendaDate='';

function agenda(){
 const day=agendaDate||today(),list=db.events.slice().sort(byEventDate);
 const onDay=list.filter(e=>e.date===day),upcoming=list.filter(e=>e.date>day);
 const week=dateOffset(-((asDate(day).getUTCDay()+6)%7),day);
 const days=Array.from({length:7},(_,i)=>dateOffset(i,week));
 const weekButtons=days.map((d,i)=>{
  const n=list.filter(e=>e.date===d).length;
  return `<button data-act="day:${d}" aria-label="${fmtDate(d)}${n?', '+n+(n===1?' event':' events'):''}" aria-pressed="${d===day}" class="${n?'hasdate':''}">${'MTWTFSS'[i]}<b>${Number(d.slice(-2))}</b></button>`
 }).join('');
 const row=(e,later=false)=>{
  const meta=[later&&e.time,e.location||e.type,eventReach(e)].filter(Boolean).join(' · ');
  return `<button data-act="view:events:${esc(e.id)}" class="agendaevent" title="${esc([e.title,fmtDate(e.date),e.time||'All day',e.location,eventReach(e)].filter(Boolean).join(' · '))}">
  <time datetime="${esc(e.date)}">${later?fmtDate(e.date,{day:'numeric',month:'short'}):esc(e.time||'All day')}</time><span><b>${esc(e.title)}</b><small>${esc(meta)}</small></span></button>`
 };
 const next=upcoming.slice(0,Math.max(0,2-onDay.length));
 return `<section class="agenda glass" aria-label="School calendar"><div class="agendahead">
 <strong>${day.slice(-2)}</strong>
 <div><b>${fmtDate(day,{weekday:'long'})}</b><small>${fmtDate(day,{month:'long',year:'numeric'})}</small></div>
 ${tool('calendar','Choose a date or view all events','CalendarDays')}</div>
 <div class="week">${weekButtons}</div>
 <div class="agendaevents">${onDay.slice(0,3).map(e=>row(e)).join('')}${next.length?'<small>'+(onDay.length?'Coming up':'No events this day · Coming up')+'</small>'+next.map(e=>row(e,true)).join(''):''}${!onDay.length&&!next.length?'<div class="noagenda">No scheduled events</div>':''}</div>
 <div class="eventFoot">${onDay.length>3?action('events-on:'+day,'View all '+num(onDay.length)+' on '+fmtDate(day,{day:'numeric',month:'short'}),'','link'):action('tab:events','All events','','link')}${can('events')?action('newday:'+day,'Add event','Plus','link'):''}</div></section>`
}
function changeDay(d){
 if(!/^\d{4}-\d{2}-\d{2}$/.test(d)||!$('.agenda'))return;
 agendaDate=d;$('.agenda').outerHTML=agenda();
 const target=$('.week [aria-pressed="true"]');
 target?.focus({preventScroll:true})
}
function calendarMenu(){
 const d=agendaDate||today();
 modal('School calendar','<form id="datejump" class="stack"><label>Select a date<input type="date" required min="1901-01-01" max="9998-12-31" name="ondate" value="'+d+'"></label><div class="bar">'+action('day:'+today(),'Today')+action('tab:events','All events','CalendarDays')+'<button class="btn primary" type="submit">View date</button></div></form>');
 $('#datejump').onsubmit=e=>{e.preventDefault();const v=e.currentTarget.ondate.value;closeModal();changeDay(v)}
}
function shortcuts(pool,r,fs,staff){
 const days=db.events.filter(e=>e.date>=today()).length;
 const paths=[
 ['edit:students','Add student',num(pool.length)+' enrolled','UserRoundPlus','students'],
 ['pay','Record payment',sees('invoices')?'UGX '+shortUGX(Math.abs(fs.outstanding))+(fs.outstanding<0?' credit':' due'):'Issue a receipt','Wallet','payments'],
 ['go:attendance','Take attendance',r.count?num(r.count)+' marked today':'Open register','ClipboardCheck','attendance'],
 ['edit:teachers','Add staff',num(staff.length)+' active staff','UserPlus','teachers'],
 ['edit:events','Add event',days+' upcoming','CalendarPlus','events'],
 ['go:reports','View reports','Print or export','ChartColumn','']
 ].filter(x=>x[4]?can(x[4]):hasPage('reports'));
 if(!paths.length)return '';
 return '<section aria-label="Quick actions" class="fastlinks">'+paths.map(([code,name,hint,ic])=>`<button data-act="${code}" class="glass lift">${chip(ic,'',17)}<span><b>${name}</b><small>${esc(hint)}</small></span></button>`).join('')+'</section>';
}
function numbers(pool,staff,fs){
 const teachers=staff.filter(t=>t.role==='Teacher'),board=pool.filter(x=>x.category==='Boarding').length;
 const dates=(list,n)=>Array.from({length:9},(_,i)=>{const end=dateOffset((i-8)*n);return list.filter(x=>x.date&&x.date<=end).length});
 const term=config(),day=today();
 const currentBills=new Set(db.invoices.filter(i=>i.year===term.year&&i.term===term.term).map(i=>i.id));
 const received=db.payments.filter(p=>currentBills.has(p.invoiceId));
 const reversed=db.bursaries.filter(b=>currentBills.has(b.invoiceId)&&b.type==='Reversal'&&b.status==='Approved');
 const amounts=Array.from({length:9},(_,i)=>{const end=dateOffset((i-8)*7);return totalOf(received.filter(x=>x.date<=end))-totalOf(reversed.filter(x=>x.date<=end))});
 const places=totalOf(db.classes,'capacity'),sizes=db.classes.map(c=>pool.filter(s=>s.classId===c.id).length);
 const gain=(list,n)=>{
  const start=dateOffset(-n,day);
  return list.filter(x=>x.date&&x.date>=start&&x.date<=day).length;
 };
 const tiles=[
 ['students','GraduationCap',countUp(pool.length),user.role==='matron'?'Active boarders':'Total students',user.role==='matron'?'Boarding register':num(board)+' boarders',fullDirectory()?'+'+gain(pool,30):'',fullDirectory()?'Admissions in the last 30 days':'Active students',fullDirectory()?dates(pool,30):[]],
 ['teachers','UsersRound',countUp(teachers.length),'Teachers',num(staff.length-teachers.length)+' support staff',fullDirectory()?'+'+gain(teachers,365):'',fullDirectory()?'Teacher appointments in the last year':'Active teachers',fullDirectory()?dates(teachers,120):[]],
 ['finance','Wallet','<small>UGX</small> '+shortUGX(fs.collected),'Fees collected',esc(config().term)+' · '+esc(config().year)+(sees('feeimports')&&db.feeimports?.length?' · Posted only':''),pc(fs.collected,fs.billed),money(fs.collected)+' received this term as a share of billed fees',amounts],
 ['classes','School',countUp(db.classes.length),'Classes',num(places)+' places',sees('students')&&user.role!=='matron'?pc(pool.length,places):'','Class list',sees('students')&&user.role!=='matron'?sizes:[]]
 ].filter(([page])=>hasPage(page));
 return tiles.length?`<section class="numbergrid" aria-label="School figures" style="--n:${tiles.length}">${tiles.map(([page,ic,n,label,sub,delta,hint,data],i)=>`
 <button data-act="go:${page}" title="${esc(hint)}" class="glass lift numbercard ${page}">
 <span class="numberhead">${chip(ic,'',19)}${delta?'<span class="change">'+delta+'</span>':''}</span>
 <strong>${n}</strong><span class="numcaption"><b>${label}</b><small>${sub}</small></span>${trendLine(data,i)}</button>`).join('')}</section>`:''
}
let animateHome=true;
function dashboard(){
 const s=config(),pool=activeStudents(),staff=db.teachers.filter(t=>t.status==='Active'),r=roll(today()),fs=Finance.stats();
 const hour=Number(new Intl.DateTimeFormat('en-GB',{timeZone:'Africa/Kampala',hour:'2-digit',hourCycle:'h23'}).format(new Date()));
 const greeting=hour<12?'Good morning':hour<18?'Good afternoon':'Good evening';
 const first=user.name==='School Administrator'?'Administrator':user.name.trim().split(/\s+/)[0];
 const setup=mode==='cloud'&&!db.classes.length&&can('classes');
 const next=can('students')&&!setup?action('edit:students','Add student','Plus','blackbtn'):can('events')?action('edit:events','Add event','Plus','blackbtn'):'';
 const enter=animateHome?' intro':'';
 animateHome=false;
 return `<div class="stack landing${enter}">
 <header class="greet"><div><h1>${greeting}, ${esc(first)}</h1><div class="greetdate">${fmtDate(today(),{weekday:'long',day:'numeric',month:'long'})}${schoolMode()}</div></div>
 <div class="greetbuttons">${DeviceUI.home('mistbtn')}${isAdmin()?action('audit','Activity log','History','mistbtn'):''}${next}</div></header>
 ${setup?'<div class="panel pad bar between"><div><h2>Set up your school</h2><p>Check the term and add classes before admitting students.</p></div>'+action('go:settings','School settings','Settings')+action('defaults','Add standard classes','Plus','btn primary')+'</div>':''}
 <div class="focal${sees('events')?'':' solo'}">${focusPanel(r)}${sees('events')?agenda():''}</div>
 ${numbers(pool,staff,fs)}${shortcuts(pool,r,fs,staff)}
 <div class="morestats${sees('students')&&sees('attendance')?'':' solo'}">${sees('students')?enrollment():''}${sees('attendance')?ring(r):''}${sees('students')?recent():''}</div>
 </div>`
}
document.addEventListener('change',e=>{
 if(e.target.id==='breakdown'){enrollmentMode=e.target.value;$('.plot').outerHTML=enrollment()}
 if(e.target.id==='chartDay'){chartDay=e.target.value;$('.ringpanel').outerHTML=ring()}
});
// Each register declares a field list, a safe set of visible columns and its filters.
const forms={
 students:['Students','student','name|Full name*;code|Student ID*;payCode|Pay code;lin|Learner identification number (LIN);classId|Class*|@classes;gender|Gender*|Female,Male;dob|Date of birth|date;category|Section*|Day,Boarding;date|Admission date*|date;status|Status*|Active,Withdrawn,Transferred,Graduated;guardian|Parent or guardian*;phone|Phone number|tel;email|Guardian email|email;relationship|Relationship;address|Home address;emergency|Emergency contact;previous|Previous school;documents|Supporting documents and private file references|memo;verified|Document check|Pending,Verified,Not required;photo|Photo|photo','name code classId gender category status','classId gender status category'],
 admissions:['Applications','application','name|Applicant name*;date|Application date*|date;classId|Class*|@classes;gender|Gender*|Female,Male;dob|Date of birth|date;category|Section*|Day,Boarding;guardian|Guardian*;phone|Telephone*|tel;previous|Previous school;documents|Supporting documents and private file references|memo;verified|Document check|Pending,Verified,Not required;status|Status*|Pending,Declined;details|Supporting information|memo','name classId guardian phone date status','classId status'],
 parents:['Guardians','guardian','name|Full name*;studentId|Student*|@students;relationship|Relationship*;phone|Phone number*|tel;email|Email|email;address|Address;contact|Preferred contact|Phone,SMS,Email,WhatsApp','name studentId relationship phone contact','relationship'],
 conduct:['Student history','history entry','studentId|Student*|@students;date|Date*|date;type|Entry*|Award,Discipline,Transfer,Withdrawal,Graduation,Other;details|Details*|memo','studentId date type details','type studentId'],
 teachers:['Staff directory','staff member','name|Full name*;code|Staff ID*;role|Job title*|Teacher,Head Teacher,Deputy Head Teacher,Bursar,Nurse,Matron,Driver,Office staff,Storekeeper,Catering,Other;department|Department;entitlement|Annual leave allowance in calendar days|int;subject|Subject or specialism;phone|Phone number|tel;email|Email|email;date|Appointment date*|date;gender|Gender|Female,Male;contract|Contract|Permanent,Fixed term,Part time,Temporary;status|Employment*|Active,On leave,Inactive;qualifications|Qualifications;emergency|Next of kin and contact;photo|Photo|photo','name code role department subject phone status','role status subject department'],
 stafflogs:['Staff records','staff record','teacherId|Staff member*|@teachers;date|Start date*|date;end|End date|date;type|Record type*|Leave,Contract,Appraisal,Discipline,Training;status|Status*|Pending,Approved,Declined,Complete;details|Details*|memo','teacherId type date end status','type status'],
 classes:['Classes','class','name|Class name*;levelName|Class level;stream|Stream;teacherId|Class teacher|@teachers;capacity|Number of places*|int;subjects|Subjects separated by commas*|memo','name levelName stream teacherId students capacity subjects','teacherId'],
 events:['Events','event','title|Event name*;date|Event date*|date;time|Start time|time;location|Venue;type|Event type|Meeting,Sports,Academic,Club,Other;audience|Audience*|Everyone,Staff,Teachers,Parents,Students,Families;classId|Class|@classes;details|Notes|memo','title date time location audience classId type','type audience classId'],
 notices:['Noticeboard','notice','title|Subject*;date|Date*|date;audience|Audience*|Everyone,Staff,Families;details|Announcement*|memo','title audience date details','audience'],
 messages:['Family inbox','message','studentId|Student*|@students;details|Message*|memo','studentId from date details','studentId'],
 dorms:['Dormitories','dormitory','name|Dormitory name*;capacity|Number of beds*|int;supervisor|Supervisor','name capacity occupied available supervisor',''],
 boarding:['Boarding','boarding record','studentId|Boarding student*|@students;dormId|Dormitory*|@dorms;room|Room*;bed|Bed number in dormitory*;date|Date*|date;status|Status*|In residence,Leave out,Returned,Checked out,Visitor,Incident;leaveType|Leave type|Weekend,Holiday,Other;authority|Leave authorisation reference;releaseTo|Released to;expected|Expected return|date;returned|Actual return|date;details|Departure, visitor or incident notes|memo','studentId dormId room bed date status','dormId status'],
 medical:['Clinic','clinic record','studentId|Student*|@students;date|Date*|date;type|Type*|Consultation,Medical alert,Allergy,Injury,Referral;details|Clinical notes*|memo;treatment|Treatment and follow-up|memo;guardianAction|Guardian contact|Pending,Contacted,Not required;guardianDate|Contact date|date;guardianChannel|Contact method|Phone,Family inbox,In person;guardianRef|Verified guardian or contact reference','studentId date type','type'],
 meals:['Meals','meal','date|Date*|date;type|Meal*|Breakfast,Break,Lunch,Supper;name|Menu*;audiencePlan|Meals for*|Automatic,All pupils,Boarders,Day pupils;extra|Additional servings|int;quantity|Servings*|int;amount|Total cost in UGX|int;used|Consumed servings|int;discarded|Wasted servings|int;details|Consumption and waste|memo','date type name quantity amount','type'],
 routes:['Routes','route','name|Route name*;vehicle|Vehicle*;driver|Driver*;capacity|Seats*|int;plate|Registration number;licence|Driver permit reference;insurance|Insurance reference;insuranceDue|Insurance expiry|date;inspection|Next inspection|date;maintenance|Next maintenance|date;date|Next service|date;details|Inspection and service details|memo','name vehicle driver capacity occupied date',''],
 transport:['Transport','allocation','studentId|Student*|@students;routeId|Route*|@routes;date|From*|date;until|End date|date;feeItem|Matching invoice item (default Transport);location|Pick-up point*;amount|Agreed charge in UGX|int;status|Status*|Active,Ended','studentId routeId location date amount status','routeId status'],
 stock:['Stores','stock item','name|Item*;group|Category|Supplies,Food,Other;unit|Unit*;quantity|On hand*|int;minimum|Reorder level*|int;amount|Unit cost in UGX|int;details|Movement notes|memo','name group quantity unit minimum amount reorder','group'],
 assets:['Assets','asset','name|Asset*;code|Asset number*;quantity|Quantity*|int;date|Acquired*|date;location|Location*;amount|Total cost in UGX|int;condition|Condition*|Good,Fair,Repair;custodian|Custodian;details|Transfers, servicing or disposal|memo','name code location quantity amount condition','condition location'],
 library:['Library','library entry','name|Book title*;code|Copy number*;borrower|Borrower;date|Date borrowed|date;due|Return by|date;status|Status*|Available,On loan,Lost,Under repair','name code borrower due status','status'],
 procurement:['Procurement','requisition','name|Item*;date|Date*|date;quantity|Quantity*|int;supplier|Selected supplier*;reference|Selected quotation reference*;amount|Quoted total in UGX*|int;status|Status*|text;details|Comparative quotes and request notes|memo','name supplier date quantity amount status','status'],
 settings:['School profile','school profile','intake|Online admissions|Open,Paused;name|School name*;motto|Motto;phone|School phone|tel;email|School email|email;location|Location*;year|Academic year*|year;term|Active term*|Term 1,Term 2,Term 3','','']
};
const families={students:['students','admissions','parents','conduct'],teachers:['teachers','stafflogs'],classes:['classes'],campus:campusKinds,comms:commsKinds};
const labelOf=(k,f)=>fieldList(k).find(x=>x[0]===f)?.[1]||({students:'Students',occupied:'Occupied',available:'Available',reorder:'Stock level',from:'From',date:'Date'}[f]||f);
const fieldList=k=>forms[k][2].split(';').map(v=>{const [f,l,t='text']=v.split('|');return [f,l.replace('*',''),t,l.endsWith('*')]});
const refKey={studentId:'students',classId:'classes',teacherId:'teachers',dormId:'dorms',routeId:'routes'};
function valueOf(k,r,f){
 if(k==='events'){
  if(f==='classId'&&!r.classId)return 'All classes';
  if(f==='audience')return r.audience||'Everyone';
  if(f==='time')return r.time||'All day'
 }
 if(k==='students'&&f==='classId'&&r.classId)return Promotions.classLabel(r);
 if(refKey[f])return byId(refKey[f],r[f])?.name||'—';
 if(f==='students')return activeStudents().filter(s=>s.classId===r.id).length;
 if(f==='occupied')return k==='routes'?db.transport.filter(s=>s.routeId===r.id&&s.status==='Active').length:db.boarding.filter(s=>s.dormId===r.id&&s.status==='In residence').length;
 if(f==='available')return r.capacity-valueOf(k,r,'occupied');
 if(f==='reorder')return Number(r.quantity)<=Number(r.minimum)?'Reorder':'In stock';
 if(['date','dob','due','end'].includes(f))return fmtDate(r[f]);
 if(f==='amount'&&r[f]!==undefined&&r[f]!=='')return money(r[f]);
 return r[f]??''
}
const statusTag=v=>badge(v,['Active','In residence','Admitted','Good','Approved','In stock','Received','Available','Complete'].includes(v)?'green':['Reorder','Declined','Lost','Inactive','Withdrawn'].includes(v)?'red':['On leave','Pending','Requested','On loan'].includes(v)?'amber':'blue');
function options(list,val){return list.map(entry=>{let [k,l]=Array.isArray(entry)?entry:[entry,entry];return '<option value="'+esc(k)+'" '+(k===val?'selected':'')+'>'+esc(l)+'</option>'}).join('')}
let listView={};
function directoryColumns(k){
 return forms[k][3].split(' ').filter(f=>!(k==='teachers'&&['phone','department'].includes(f)&&!fullDirectory())&&!(k==='classes'&&f==='teacherId'&&!sees('teachers')))
}
function filtered(k){
 const {q='',filters={}}=listView,fields=directoryColumns(k);
 const d=k==='events'?today():null,criteria=Object.entries(filters),search=q.trim().toLowerCase();
 const rows=db[k].filter(r=>(k!=='students'||!isGraduateRow(r))&&criteria.every(([a,b])=>!b||(k==='events'?eventMatches(r,a,b,d):r[a]===b))&&(!search||fields.map(f=>valueOf(k,r,f)).join(' ').toLowerCase().includes(search)));
 if(k==='events'){
  return rows.sort((a,b)=>a.date<d?(b.date<d?-byEventDate(a,b):1):b.date<d?-1:byEventDate(a,b))
 }
 if(['classes','teachers','dorms','routes'].includes(k))return rows.sort((a,b)=>(a.name||'').localeCompare(b.name,'en',{numeric:true}));
 return rows.reverse().sort((a,b)=>String(b.date||'').localeCompare(a.date||''))
}

function campusCanAdd(k){
 return can(k)&&(k!=='procurement'||['admin','head','deputy','storekeeper'].includes(user.role))
}
function campusCanEdit(k,r){
 if(k==='students'&&isGraduateRow(r)&&!sampleRow(r))return false;
 return !!r&&can(k)&&!['messages','procurement'].includes(k)&&!(k==='admissions'&&r.status==='Admitted')&&
  !(k==='assets'&&r.condition==='Disposed')&&!(k==='boarding'&&r.status==='Returned')
}
function linkedPerson(k,r){
 return sampleRow(r)&&['students','teachers','parents'].includes(k);
}
function campusCanDelete(k,r){
 if(linkedPerson(k,r))return canSetMemberLogin()&&campusCanEdit(k,r);
 return campusCanEdit(k,r)&&k!=='medical'&&!(k==='boarding'&&r.status==='Leave out')&&
  !(['stock','assets'].includes(k)&&r.campusLog)
}
const CampusOps=(()=>{
 const titles={teachers:'Leave balances',boarding:'Welfare report',stock:'Stock valuation',assets:'Asset history',meals:'Catering costs',routes:'Fleet schedule',transport:'Transport income',procurement:'Purchase register',medical:'Guardian follow-up'};
 const hints={
 teachers:'Record each staff member’s annual entitlement. Balances count calendar days of approved or completed leave.',
 boarding:'Keep the bed allocation active. Add a separate leave record, then edit that record on return.',
 stock:'Set the starting balance once. Open an item to post a purchase, issue, return or waste.',
 assets:'Open an asset to record verification, transfers, maintenance or disposal.',
 procurement:'An authorised requester submits a quote. A director reviews it, the requester places the order, a different officer confirms receipt and a bursar records payment.',
 medical:'Verify guardians before contacting them. Keep all clinical details in the clinic record.',
 meals:'Choose the date and meal before calculating servings. Log ingredient purchases and meal issues in Stores.',
 transport:'Record route charges here. Accounts with finance access can compare Transport invoices with receipts.'
 };
 const btn=(op,label,key='',primary=false)=>action('campus-op:'+op+':'+key,label,'',primary?'btn primary':'btn');
 const scoped=(k)=>db[k].filter(x=>!sampleRow(x));
 const group=(rows,pred)=>rows.reduce((s,r)=>s+(Number(pred(r))||0),0);
 const person=(r)=>byId('students',r.studentId)?.name||'—';
 const years=()=>[...new Set([today().slice(0,4),String(config().year),...scoped('stafflogs').flatMap(s=>[s.date,s.end].filter(Boolean).map(t=>t.slice(0,4)))])].filter(v=>/^\d{4}$/.test(v)).sort().reverse();
 function panel(k){
   if(!titles[k]||k==='teachers'&&!sees('stafflogs')||family())return '';
   const year=k==='teachers'?'<label>Leave year<select id="leaveYear">'+options(years(),today().slice(0,4))+'</select></label>':'';
   return '<div class="panel pad stack"><div class="bar between"><strong>'+esc(forms[k][0])+'</strong><div class="bar">'+year+btn('report',titles[k],k)+(k==='stock'?btn('report','Movement report','moves'):'')+'</div></div>'+
    '<p class="small muted">'+esc(hints[k]||'Check vehicle, inspection and maintenance deadlines.')+' Reports use school records only.</p></div>'
 }
 const steps={Approved:['approval','Approve','Approval reference'],Declined:['approval','Decline','Reason for decline'],Ordered:['order','Place order','Purchase order number'],Received:['receipt','Confirm receipt','Goods received note number'],Paid:['payment','Record payment','Posted payment reference']};
 function decisions(r){
   if(!r.requestedBy||!can('procurement'))return [];
   const id=user.id,role=user.role;
   if(r.status==='Requested'&&role==='director'&&id!==r.requestedBy)return ['Approved','Declined'];
   if(r.status==='Approved'&&id===r.requestedBy&&campusCanAdd('procurement'))return ['Ordered'];
   if(r.status==='Ordered'&&['storekeeper','head','deputy'].includes(role)&&![r.requestedBy,r.approvalBy].includes(id))return ['Received'];
   if(r.status==='Received'&&role==='bursar'&&![r.requestedBy,r.approvalBy,r.receiptBy].includes(id))return ['Paid'];
   return []
 }
 function controls(k,r,vals){
   if(k==='procurement'){
     if(!r.requestedBy)vals.push(['Archive','Historical entry · create a new request for further processing']);
     else for(const [step,label] of [['requested','Requested by'],['approval','Decision'],['order','Purchase order'],['receipt','Goods received'],['payment','Payment']]){
       if(r[step+'Name'])vals.push([label,[r[step+'Date'],r[step+'Name'],r[step+'Ref']].filter(Boolean).join(' · ')])
     }
     return decisions(r).map(d=>btn(d,steps[d][1],r.id,d!=='Declined')).join('')
   }
   if(k==='medical'&&can('messages')&&!graduateId(r.studentId)&&byId('students',r.studentId))return btn('contact','Prepare family message',r.id);
   if(!['stock','assets'].includes(k))return '';
   const list=r.campusLog||[],last=list[list.length-1];
   if(last)vals.push(['Last activity',last.date+' · '+last.type+' · '+last.note]);
   return (campusCanEdit(k,r)?btn(k,k==='stock'?'Post movement':'Record asset event',r.id,true):'')+
      (last?btn('log'+k,'View history',r.id):'')
 }
 function mealCount(date,type,plan,extra){
   if(!date||!Number.isFinite(+asDate(date)))return null;
   const pupils=scoped('students').filter(r=>r.status==='Active'&&(!r.date||r.date<=date));
   const away=new Set(scoped('boarding').filter(r=>['Leave out','Returned'].includes(r.status)&&r.date<=date&&(!r.returned||r.returned>date)).map(r=>r.studentId));
   const day=user.role==='matron'?user.mealDayCount:pupils.filter(r=>r.category==='Day').length;
   const board=pupils.filter(r=>r.category==='Boarding'&&!away.has(r.id)).length;
   const weekend=[0,6].includes(asDate(date).getUTCDay());
   const useDays=plan==='Automatic'?(!weekend&&['Break','Lunch'].includes(type)):plan!=='Boarders';
   const useBoard=plan!=='Day pupils';
   if(useDays&&!Number.isInteger(day))return null;
   const d=useDays?day:0,b=useBoard?board:0;
   return {d,b,weekend,count:d+b+extra}
 }
 function connect(k,r,form){
   if(!form?.elements)return;
   const field=f=>form.elements.namedItem(f);
   const lock=f=>{if(field(f))field(f).readOnly=true};
   if(k==='procurement'){field('status').value='Requested';lock('status');field('amount').min=1;field('quantity').min=1;field('date').max=today()}
   if(k==='stock'&&r.id){lock('quantity');lock('unit')}
   if(k==='assets'&&r.id){lock('code');lock('location');lock('custodian')}
   if(k==='boarding'){
     const target=field('status');
     const sync=()=>{
       const leaving=['Leave out','Returned'].includes(target.value);
       for(const name of ['authority','releaseTo','leaveType','expected','returned']){
         const visible=leaving&&(name!=='returned'||target.value==='Returned');
         field(name).closest('label').hidden=!visible;
         field(name).required=visible
       }
     };
     target.addEventListener('change',sync);sync()
   }
   if(k!=='meals')return;
   field('quantity').closest('label').insertAdjacentHTML('afterend','<div class="full panel pad stack"><span id="mealEstimate" aria-live="polite"></span><div><button class="btn" type="button" id="applyServings">Use calculated servings</button></div><small class="muted">Automatic uses boarders for weekends, breakfast and supper. School-day break and lunch add day pupils. The count excludes boarders on recorded leave. Adjust for other absences before saving.</small></div>');
   const preview=()=>{
     const result=mealCount(field('date').value,field('type').value,field('audiencePlan').value,Number(field('extra').value||0));
     $('#mealEstimate').textContent=result?(result.weekend?'Weekend':'Weekday')+' · '+result.b+' boarding + '+result.d+' day + '+Number(field('extra').value||0)+' extra = '+result.count+' servings':'Refresh to load the pupil counts or enter servings manually.';
     $('#applyServings').disabled=!result;
     $('#applyServings').onclick=()=>{if(result)field('quantity').value=result.count}
   };
   form.addEventListener('input',preview);form.addEventListener('change',preview);preview()
 }
 function validate(k,r,old){
   if(k==='meals'&&Number(r.used)+Number(r.discarded)>r.quantity)throw Error('Consumed and wasted servings exceed the planned quantity.');
   if(k==='medical'&&r.guardianAction==='Contacted'&&(!r.guardianDate||!r.guardianChannel||!r.guardianRef||r.guardianDate>today()||r.guardianDate<r.date))throw Error('Record the contact date, method and verified guardian.');
   if(k==='boarding'&&old&&r.status==='Leave out')throw Error('Add leave separately. Edit open leave only to record the return.');
   if(k==='boarding'&&r.status==='Returned'&&old?.status!=='Leave out')throw Error('Edit the original leave record to mark the return.');
   if(k==='stafflogs'&&r.type==='Leave'&&['Approved','Complete'].includes(r.status)&&!r.end)throw Error('Record the last day of leave.');
   if(k==='stock'&&r.amount==='')r.amount=0;
   if(k==='transport'&&r.until&&r.until<r.date)throw Error('The transport end date is earlier than the start.');
 }
 function transaction(title,html,button,fn){
   const who=user;
   modal(title,'<form id="campusTransaction" class="stack">'+html+footer(button)+'</form>');
   const form=$('#campusTransaction');
   form.onsubmit=async e=>{
     e.preventDefault();
     if(busy||who!==user||!form.isConnected)return;
     const data=Object.fromEntries(new FormData(form));
     for(const k of Object.keys(data))data[k]=data[k].trim();
     try{await fn(data)}catch(error){toast(error.message)}
   }
 }
 function purchase(r,op){
   if(!r||!decisions(r).includes(op))return;
   const [,label,ref]=steps[op];
   const note=op==='Paid'?'<p class="explain">Record a payment already posted in the accounts. This action does not transfer funds or post a second journal.</p>':'';
   transaction(label,facts([['Purchase',r.name],['Quantity',r.quantity],['Supplier',r.supplier],['Quote',r.reference],['Amount',money(r.amount)]])+note+
     '<label>'+ref+'<input name="stepRef" maxlength="160" required></label>',label,v=>{
       if(!v.stepRef)throw Error('Enter a reference or decision note.');
       return save('procurement',{...r,status:op,stepRef:v.stepRef},'Purchase updated.')
     })
 }
 function movement(k,r){
   if(!campusCanEdit(k,r))return;
   const stock=k==='stock';
   const kinds=stock?['Purchase','Issue','Return','Waste','Meal issue']:['Verification','Transfer','Maintenance','Disposal'];
   const fields=stock?'<label>Quantity in '+esc(r.unit)+'<input type="number" min="1" max="999999999" name="qty" required></label><label>Waste within meal issue<input name="waste" type="number" value="0" min="0"></label>':
    '<label>New location<input name="location" maxlength="160"></label><label>New custodian<input name="custodian" maxlength="160"></label>';
   transaction(stock?'Post stock movement':'Record asset event',
    '<p>'+esc(r.name)+' · '+esc(r.quantity)+(stock?' '+esc(r.unit)+' on hand':' · '+esc(r.location))+'</p>'+
    '<label>Activity<select name="type">'+options(kinds,kinds[0])+'</select></label><div class="formgrid"><label>Date<input type="date" name="date" value="'+today()+'" max="'+today()+'" required></label>'+fields+'</div>'+
    '<label>Reference and notes<input name="note" required maxlength="240" placeholder="Document number, destination or findings"></label><p class="small muted">Posted activity remains on file.'+(stock?' Record each purchase at the current unit cost. For meals, include the wasted portion in the quantity issued.':' Disposal closes this record.')+'</p>',
    'Record activity',v=>{
      if(!v.note)throw Error('Enter a reference.');
      if(stock){
        v.qty=Number(v.qty);v.waste=v.type==='Meal issue'?Number(v.waste):0;
        if(v.waste>v.qty)throw Error('Waste exceeds the quantity issued.')
      }else if(v.type!=='Transfer'){delete v.location;delete v.custodian}
      return save(k,{...r,campusPost:v},'Activity recorded.')
    });
   const f=$('#campusTransaction').elements;
   const update=()=>{for(const n of stock?['waste']:['location','custodian']){
     const el=f.namedItem(n),show=f.namedItem('type').value===(stock?'Meal issue':'Transfer');
     el.closest('label').hidden=!show;el.required=show
   }};
   f.namedItem('type').onchange=update;update()
 }
 const deposit=(e,field)=>e[field]!==undefined&&e[field]!==''?Number(e[field]):null;
 function leaveRows(staff,year){
   const low=year+'-01-01',high=year+'-12-31';
   const dates=new Map(staff.map(r=>[r.id,new Set()]));
   for(const x of scoped('stafflogs')){
     if(x.type!=='Leave'||!['Approved','Complete'].includes(x.status)||!dates.has(x.teacherId)||!x.date)continue;
     const start=x.date>low?x.date:low,last=(x.end||x.date)<high?(x.end||x.date):high;
     for(let dt=+asDate(start),end=+asDate(last),n=0;dt<=end&&n<366;dt+=86400000,n++)dates.get(x.teacherId).add(dt);
   }
   return staff.map(r=>{
     const used=dates.get(r.id).size,allowance=deposit(r,'entitlement');
     return [r.code,r.name,r.department||'—',allowance??'Unset',used,allowance===null?'Unset':allowance-used]
   })
 }
 function activityRows(rows,stock,from,to){
   const out=[];
   for(const r of rows)for(const x of r.campusLog||[]){
     if(from&&x.date<from||to&&x.date>to)continue;
     const cols=stock?[r.name+' · '+r.unit,x.type,x.qty,x.type==='Meal issue'?x.qty-x.waste:'',x.type==='Meal issue'?x.waste:x.type==='Waste'?x.qty:'',x.balance,x.unitCost]:
       [r.code+' · '+r.name,x.type,x.location,x.custodian];
     out.push([x.date,...cols,x.note,x.actor])
   }
   return out.sort((a,b)=>String(b[0]).localeCompare(a[0]))
 }
 const incomeAccess=()=>['invoices','payments','bursaries'].every(sees);
 function incomeRows(allocations,from,to){
   const term=config(),money=incomeAccess();
   const out=allocations.map(r=>[person(r),byId('routes',r.routeId)?.name||'—',r.status,r.amount,...(money?[0,0,0]:[])]);
   if(!money)return out;
   const index=new Map();
   scoped('transport').forEach(x=>{
     if(!index.has(x.studentId))index.set(x.studentId,[]);
     index.get(x.studentId).push(x)
   });
   const items=new Map(allocations.map((r,i)=>[r.id,out[i]]));
   for(const bill of Finance.balanceRows()){
     if(sampleRow(bill)||bill.term!==term.term||String(bill.year)!==String(term.year)||from&&bill.date<from||to&&bill.date>to)continue;
     const norm=s=>String(s||'Transport').trim().toLowerCase();
     const matches=(index.get(bill.studentId)||[]).filter(x=>x.date<=bill.date&&(!x.until||x.until>=bill.date)&&norm(x.feeItem)===norm(bill.item));
     if(matches.length===1){
       const line=items.get(matches[0].id);
       if(line){line[4]+=bill.net;line[5]+=bill.paid;line[6]+=bill.balance}
     }else if(matches.some(x=>items.has(x.id))||(!matches.length&&norm(bill.item)==='transport'&&!listView.q&&!Object.values(listView.filters||{}).some(Boolean))){
       out.push([person(bill),'Check allocation',bill.number,'—',bill.net,bill.paid,bill.balance])
     }
   }
   return out
 }
 function report(key,id=''){
   const k=key==='moves'?'stock':key;
   if(!titles[k]||!sees(k)||family()||k==='teachers'&&!sees('stafflogs'))return;
   const selected=id?byId(k,id):null;
   if(id&&!selected||!id&&listView.tab!==k)return;
   const owner=user,year=$('#leaveYear')?.value||today().slice(0,4),hasDates=(key!=='transport'||incomeAccess())&&['assets','moves','procurement','meals','boarding','transport','medical'].includes(key);
   const source=(id?[selected]:filtered(k)).filter(r=>!sampleRow(r));
   if(id&&!source.length)return toast('Activity reports are available for school items only.');
   let title=(key==='moves'?'Stock movements':titles[k])+(key==='teachers'?' · '+year:'')+(id?' · '+selected.name:'');
   if(key==='transport'&&!incomeAccess())title='Route charges';
   const dateLabel=key==='transport'?'Invoice dates':key==='boarding'?'Entry dates':'Dates';
   const filters=hasDates?'<div class="bar"><label>'+dateLabel+' from<input id="opsFrom" type="date"></label><label>Through<input id="opsTo" type="date"></label></div>':'';
   modal(title,'<div class="stack">'+filters+'<div id="opsOutput"></div><div class="actions">'+
     action('close','Close')+'<button type="button" id="opsExport" class="btn">Export</button><button type="button" id="opsPrint" class="btn primary">Print</button></div></div>',true);
   const show=()=>{
     const from=$('#opsFrom')?.value||'',to=$('#opsTo')?.value||'';
     const output=$('#opsOutput'),exp=$('#opsExport'),print=$('#opsPrint');
     exp.disabled=print.disabled=true;
     if(from&&to&&from>to){output.textContent='Choose an end date on or after the start.';return}
     const rows=!hasDates||['moves','assets','transport'].includes(key)?source:source.filter(r=>(!from||r.date>=from)&&(!to||r.date<=to));
     let labels,values,notes='';
     const join=(...parts)=>parts.filter(Boolean).join(' · ');
     if(key==='teachers'){
       labels=['Staff ID','Employee','Department','Allowed','Used','Balance'];values=leaveRows(rows,year);
       notes='Calendar days, including approved future leave. Based on the current annual entitlement for each staff member.'
     }else if(key==='boarding'){
       labels=['Date','Pupil','Dorm / room / bed','Record','Authority or notes','Expected','Returned'];
       values=rows.map(r=>[r.date,person(r),join(byId('dorms',r.dormId)?.name,r.room,r.bed),r.status,r.authority||r.details,r.expected,r.returned]);
       notes='Incidents '+rows.filter(r=>r.status==='Incident').length+' · Visitors '+rows.filter(r=>r.status==='Visitor').length+' · Overdue returns '+rows.filter(r=>r.status==='Leave out'&&r.expected&&r.expected<today()).length
     }else if(key==='procurement'){
       labels=['Date','Item','Supplier','Quote','UGX','Stage','Order','Receipt','Payment'];
       values=rows.map(r=>[r.date,r.name,r.supplier,r.reference,r.amount,r.status,r.orderRef,r.receiptRef,r.paymentRef]);
       notes='Paid '+money(group(rows,r=>r.status==='Paid'?r.amount:0))+' · Awaiting approval '+rows.filter(r=>r.status==='Requested').length
     }else if(key==='medical'){
       labels=['Date','Pupil','Guardian contact','Method','Contacted on'];values=rows.map(r=>[r.date,person(r),r.guardianAction||'Review',r.guardianChannel,r.guardianDate]);
       notes='For authorised clinic staff only. Follow up with the verified guardian before marking contact complete.'
     }else if(key==='meals'){
       labels=['Date','Meal','Menu','Servings','Eaten','Waste','Cost UGX','UGX / serving'];
       values=rows.map(r=>[r.date,r.type,r.name,r.quantity,r.used,r.discarded,r.amount,r.quantity&&r.amount!==''?Math.round(r.amount/r.quantity):'—']);
       notes='Servings '+num(group(rows,r=>r.quantity))+' · Wasted '+num(group(rows,r=>r.discarded))+' · Recorded cost '+money(group(rows,r=>r.amount))+'. Enter costs once in Accounts for financial reporting.'
     }else if(key==='routes'){
       labels=['Route','Vehicle','Driver','Insurance due','Inspection','Service','Maintenance'];
       values=rows.map(r=>[r.name,join(r.plate,r.vehicle),r.driver,r.insuranceDue,r.inspection,r.date,r.maintenance]);
       notes='Due today or overdue on '+rows.filter(r=>[r.insuranceDue,r.inspection,r.date,r.maintenance].some(x=>x&&x<=today())).length+' routes. Review missing dates.'
     }else if(key==='transport'){
       const finance=incomeAccess();labels=['Pupil','Route','Status','Agreed UGX',...(finance?['Billed','Paid','Due']:[])];
       values=incomeRows(rows,from,to);
       notes=finance?config().term+' · '+config().year+' · Net collected '+money(group(values,r=>r[5]))+'. Matches invoice item, pupil and date. Review ambiguous allocations separately.':'These charges do not confirm payment. Finance access is needed to view collections.'
     }else if(key==='stock'){
       labels=['Item','Group','Unit','On hand','Unit UGX','Value UGX','Reorder'];
       values=rows.map(r=>[r.name,r.group,r.unit,r.quantity,r.amount,Math.round(r.quantity*(r.amount||0)),valueOf('stock',r,'reorder')]);
       notes='Stock at current unit cost '+money(group(values,v=>v[5]))+'. Review any missing unit costs.'
     }else if(key==='moves'||key==='assets'){
       labels=key==='moves'?['Date','Item','Activity','Qty','Used','Waste','Balance','Unit UGX','Reference','Officer']:['Date','Asset','Activity','Location','Custodian','Reference','Officer'];
       values=activityRows(rows,key==='moves',from,to);
       notes=key==='moves'?'Used and waste show the split of each meal issue. Waste entered separately is also deducted.':'Edits to basic asset details appear in the activity log.'
     }else return;
     const tableRow=(row,tag)=>'<tr>'+row.map(v=>'<'+tag+'>'+esc(v??'')+'</'+tag+'>').join('')+'</tr>';
     const note=join(notes,from&&'From '+from,to&&'Through '+to,values.length+' rows');
     const html='<div class="rp-print"><p class="small muted">'+esc(note)+'</p><div class="tablewrap"><table><thead>'+tableRow(labels,'th')+'</thead><tbody>'+values.map(r=>tableRow(r,'td')).join('')+'</tbody></table></div></div>';
     output.innerHTML=html;
     exp.disabled=print.disabled=!values.length;
     const allowed=()=>user===owner&&sees(k)&&output.isConnected;
     exp.onclick=()=>{if(allowed())csv(title,[labels,...values])};
     print.onclick=()=>{if(allowed())printDoc(title,html)}
   };
   if(hasDates)$('#opsFrom').onchange=$('#opsTo').onchange=show;
   show()
 }
 function open(op,id){
   if(!user||busy)return;
   if(op==='report')return report(id);
   if(op==='logstock'||op==='logassets')return report(op==='logstock'?'moves':'assets',id);
   if(op==='stock'||op==='assets')return movement(op,byId(op,id));
   if(op==='contact'&&sees('medical')&&can('messages')){
     const r=byId('medical',id);
     if(!r||!byId('students',r.studentId))return;
     return confirmDo('Contact verified family','Check the pupil’s linked guardian accounts before continuing. The draft contains no medical diagnosis or treatment. Review it and choose Send to inbox only when authorised.',()=>editRecord('messages','',{studentId:r.studentId,details:'Please contact the school office privately about your child as soon as possible.'}),'Open draft')
   }
   if(Object.prototype.hasOwnProperty.call(steps,op))purchase(byId('procurement',id),op)
 }
 return {open,panel,controls,connect,validate}
})();
function recordsPage(page,p){
 const tabs=families[page].filter(sees);
 if(listView.page!==page||p.tab||p.filters)listView={page,tab:tabs.includes(p.tab)?p.tab:tabs[0],q:'',filters:p.filters||{},idx:0};
 const {tab:k,filters}=listView;
 if(k==='students'&&filters.status===undefined)filters.status='Active';
 const [title,record,,,filterspec]=forms[k];
 const info={students:'Manage enrolment, guardian details and student history.',classes:'Assign teachers, subjects and class sizes.',teachers:'Manage teaching and support staff.',campus:'Manage welfare, transport and school resources.',comms:family()?'School announcements and messages about your children.':'Manage school events, notices and family messages.'};
 const filtersHTML=k==='events'?eventFilters(filters):filterspec.split(' ').filter(f=>f&&(f!=='teacherId'||sees('teachers'))&&(f!=='department'||fullDirectory())).map(f=>{
  const choices=k==='students'&&f==='status'?registerStatuses():refKey[f]?db[refKey[f]].filter(r=>
    refKey[f]!=='students'||!isGraduateRow(r)||r.id===filters[f]).map(r=>[r.id,recordName(r)]):[...new Set(db[k].map(r=>r[f]).filter(Boolean))].sort();
  return '<select class="compact" aria-label="'+esc(labelOf(k,f))+'" data-filter="'+f+'"><option value="">'+esc(({classId:'All classes',teacherId:'All staff',studentId:'All students',status:'All statuses',category:'All sections',gender:'All genders',subject:'All subjects',role:'All roles'})[f]||'All · '+labelOf(k,f))+'</option>'+options(choices,filters[f])+'</select>'
 }).join('');
 const stats=summaryTiles(k)+CampusOps.panel(k);
 return pageHead(pageName(page),info[page],(k==='students'&&Promotions.permitted()?'<button type="button" class="btn" data-pr="details">Quick entry</button>':'')+(k==='students'&&Promotions.visible()?action('go:promotions','Promotions','GraduationCap'):'')+(k==='students'&&can(k)?action('roster','Import','Upload'):'')+action('exportlist','CSV','Download')+action('excel14','Excel','Download')+(campusCanAdd(k)?action('edit:'+k,k==='messages'?'New message':'Add '+record,'Plus','btn primary'):''))+
 (tabs.length>1?'<div class="tabs">'+tabs.map(t=>action('tab:'+t,forms[t][0],'',k===t?'active':'')).join('')+'</div>':'')+
 '<div class="stack">'+(k==='notices'&&user.role==='admin'?'<p class="explain">Open a saved notice and select <strong>Send phone alert</strong> to notify people who enabled alerts.</p>':'')+stats+'<div class="panel"><div class="filters bar"><div>'+icon('Search',17)+'<input id="findrow" type="search" aria-label="Search '+esc(title)+'" placeholder="Search '+esc(title.toLowerCase())+'…" value="'+esc(listView.q)+'"></div>'+filtersHTML+tool('tab:'+k,'Reset filters','RotateCcw')+'</div><div id="listbody">'+recordTable()+'</div></div></div>'
}
function summaryTiles(k){
 const active=activeStudents(),staff=db.teachers;
 let items;
 if(k==='students')items=[['Active students',active.length,'GraduationCap'],['Boys',active.filter(x=>x.gender==='Male').length,'Users'],['Girls',active.filter(x=>x.gender==='Female').length,'UsersRound'],['Boarders',active.filter(x=>x.category==='Boarding').length,'BedDouble']];
 if(k==='teachers')items=[['Total staff',staff.length,'UsersRound'],['Teachers',staff.filter(t=>t.role==='Teacher').length,'BookOpen'],['Active staff',staff.filter(t=>t.status==='Active').length,'UserCheck'],['On leave',staff.filter(t=>t.status==='On leave').length,'CalendarClock']];
 if(k==='classes')items=[['Classes',db.classes.length,'School'],['Students',active.length,'GraduationCap'],['Subjects',new Set(db.classes.flatMap(x=>x.subjects?.split(',').map(s=>s.trim())).filter(Boolean)).size,'BookOpen'],['Available places',totalOf(db.classes,'capacity')-active.length,'Armchair']];
 if(['boarding','dorms'].includes(k))items=[['Dormitories',db.dorms.length,'Building2'],['Boarders',active.filter(r=>r.category==='Boarding').length,'Users'],['In residence',db.boarding.filter(x=>x.status==='In residence').length,'BedDouble'],['Beds',totalOf(db.dorms,'capacity'),'Bed']];
 return items?'<div class="grid4">'+items.map(([t,n,i],idx)=>'<div class="panel statbar">'+chip(i,['blue','green','purple','amber'][idx],22)+'<span>'+t+'<b>'+num(n)+'</b></span></div>').join('')+'</div>':''
}
function recordTable(){
 const k=listView.tab,data=filtered(k),fields=directoryColumns(k),pageSize=10,n=Math.max(1,Math.ceil(data.length/pageSize));
 listView.idx=Math.max(0,Math.min(n-1,listView.idx));const start=listView.idx*pageSize;
 const head=fields.map(f=>'<th>'+esc(labelOf(k,f))+'</th>').join('')+'<th>Actions</th>';
 const rows=data.slice(start,start+pageSize).map(r=>{
  const target=k+':'+r.id;
  const values=fields.map((f,i)=>{const v=valueOf(k,r,f);
   if(f==='teacherId'&&k==='classes')return '<td data-label="Class teacher">'+teacherChip(r.teacherId)+esc(v||'—')+'</td>';
   return '<td data-label="'+esc(labelOf(k,f))+'">'+(i===0?'<button class="person" data-act="view:'+esc(target)+'">'+(['students','teachers','admissions','parents'].includes(k)?avatar(r):'')+esc(v)+'</button>':['status','reorder','condition'].includes(f)?statusTag(v):'<span class="celltext">'+esc(v===''?'—':v)+'</span>')+'</td>'
  });
  const writable=campusCanEdit(k,r);
  return '<tr>'+values.join('')+'<td class="rowtools">'+tool('view:'+target,'View details','Eye')+(writable?tool('edit:'+target,'Edit','Pencil')+(campusCanDelete(k,r)?tool('delete:'+target,linkedPerson(k,r)?'Delete user':'Remove','Trash2'):''):'')+'</td></tr>'
 }).join('');
 return (data.length?'<div class="tablewrap"><table class="registry"><thead><tr>'+head+'</tr></thead><tbody>'+rows+'</tbody></table></div>':'<div class="empty">No matching records.</div>')+
 '<div class="pagination"><span>'+num(data.length?start+1:0)+'–'+num(Math.min(start+pageSize,data.length))+' of '+num(data.length)+'</span><div class="bar">'+action('page:-1','','ChevronLeft','iconbtn','aria-label="Previous page" '+(!start?'disabled':''))+'<strong>'+(listView.idx+1)+' / '+n+'</strong>'+action('page:1','','ChevronRight','iconbtn','aria-label="Next page" '+(listView.idx>=n-1?'disabled':''))+'</div></div>'
}
function updateRows(keep=false){if(!keep)listView.idx=0;$('#listbody').innerHTML=recordTable()}
function exportList(excel=false){
 const k=listView.tab,fields=directoryColumns(k),rows=filtered(k);
 (excel?exportXlsx:csv)(forms[k][0]+'-'+today(),[fields.map(f=>labelOf(k,f)),
   ...rows.map(r=>fields.map(f=>valueOf(k,r,f)))])
}

// Portraits use session memory and never enter the persistent app cache.
const pendingPortraits=new WeakMap();
function hasPortrait(k,r){
 return !!r?.id && (k==='students'||k==='teachers') && (r._hasPhoto===true||!!r.photo) && sees(k);
}
function portraitSlot(k,r){
 if(!hasPortrait(k,r))return '';
 return '<div class="bar"><button type="button" class="btn small" id="showPortrait" aria-controls="savedPortrait" aria-expanded="false">'+icon('Eye',16)+'Show photo</button><span id="savedPortrait" role="status" aria-live="polite"></span></div>'
}
function connectPortrait(k,r){
 if(!hasPortrait(k,r))return;
 const button=$('#showPortrait'),slot=$('#savedPortrait'),owner=user,rev=r._rev;
 if(!button||!slot)return;
 const current=()=>button.isConnected && $('#dialog').open && user===owner && mode==='cloud' &&
   sees(k) && byId(k,r.id)===r && r._rev===rev;
 button.onclick=async()=>{
  if(button.disabled||!current()||enforceIdle())return;
  if(button.getAttribute('aria-expanded')==='true'){
   setContents(slot);button.setAttribute('aria-expanded','false');button.textContent='Show photo';return
  }
  button.disabled=true;slot.textContent='Loading photo…';
  try{
   let data=r.photo;
   if(k==='teachers'&&!sampleRow(r))data=await StaffFaces.get(r.id);
   if(!data&&(k!=='teachers'||sampleRow(r))){
    if(navigator.onLine===false)throw Error('Reconnect to view this photo.');
    let pending=pendingPortraits.get(r);
    if(!pending){
     pending=Promise.resolve(Cloud.photo(k,r.id,rev)).finally(()=>pendingPortraits.delete(r));
     pendingPortraits.set(r,pending)
    }
    data=await pending;
   }
   if(!current())return;
   if(typeof data!=='string'||data.length>750000||!/^data:image\/(?:jpeg|png|webp);base64,[A-Za-z0-9+/]+={0,2}$/.test(data))
    throw Error('Photo unavailable. Refresh the record and try again.');
   // Non-enumerable keeps an unchanged cached image out of ordinary edit payloads.
   if(k!=='teachers'||sampleRow(r))Object.defineProperty(r,'photo',{value:data,writable:true,configurable:true,enumerable:false});
   const img=document.createElement('img');
   img.alt='Photo of '+r.name;img.style.cssText='display:block;max-width:min(180px,55vw);max-height:210px;border-radius:12px;object-fit:contain';
   img.onerror=()=>{if(current()&&img.isConnected){slot.textContent='This photo could not be displayed.';button.setAttribute('aria-expanded','false');button.textContent='Show photo'}};
   img.src=data;setContents(slot,img);button.setAttribute('aria-expanded','true');button.textContent='Hide photo'
  }catch(err){if(current())slot.textContent=err.message||'Could not load this photo.'}
  finally{if(current())button.disabled=false}
 };
}
// Re-encode only a new upload. Canvas draws the displayed orientation, preserves
// the aspect ratio and leaves the source file and its identifying metadata behind.
async function preparePortrait(file,documentScan=false,teacherPhoto=false){
 const limit=documentScan?348000:teacherPhoto?12*1024:32*1024;
 if(!file?.size||file.size>8*1024*1024||!['image/jpeg','image/webp','image/png'].includes(file.type))
  throw Error('Choose a JPG, WebP or PNG of 8 MB or less.');
 const invalid='This photo could not be read. Choose a valid JPG, WebP or PNG.';
 let h;
 try{h=new Uint8Array(await file.slice(0,12).arrayBuffer())}catch{throw Error(invalid)}
 const matches=(start,bytes)=>bytes.every((v,i)=>h[start+i]===v);
 if(!(file.type==='image/jpeg'?matches(0,[255,216,255]):file.type==='image/png'?matches(0,[137,80,78,71,13,10,26,10]):
  matches(0,[82,73,70,70])&&matches(8,[87,69,66,80])))throw Error(invalid);
 const src=URL.createObjectURL(file), img=new Image(), canvas=document.createElement('canvas');
 try{
  await new Promise((resolve,reject)=>{img.onload=()=>resolve();img.onerror=()=>reject(Error(invalid));img.src=src});
  const w=img.naturalWidth,h=img.naturalHeight;
  if(!w||!h)throw Error(invalid);
  if(w*h>24000000||Math.max(w,h)>10000)throw Error('Choose a smaller photo of up to 24 megapixels.');
  const ctx=canvas.getContext('2d',{alpha:false});
  if(!ctx)throw Error('This browser cannot resize photos. Try another browser.');
  for(const [edge,quality] of documentScan?[[1800,.86],[1550,.78],[1350,.73],[1100,.68],[800,.64]]:teacherPhoto?[[256,.78],[232,.71],[208,.67],[180,.6],[144,.54],[112,.48]]:[[320,.84],[320,.71],[280,.69],[224,.65],[160,.6]]){
   const scale=Math.min(1,edge/Math.max(w,h));
   canvas.width=Math.max(1,Math.round(w*scale));canvas.height=Math.max(1,Math.round(h*scale));
   ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);
   ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
   ctx.drawImage(img,0,0,canvas.width,canvas.height);
   const data=canvas.toDataURL('image/jpeg',quality);
   if(data.startsWith('data:image/jpeg;base64,')&&data.length>23&&Math.ceil((data.length-23)*3/4)<=limit)return data;
  }
  throw Error('Choose a smaller image and try again.');
 }finally{
  img.onload=img.onerror=null;
  URL.revokeObjectURL(src);canvas.width=canvas.height=0
 }
}

// Incomplete entries from earlier registers must keep their unknown details when edited.
function missingLearnerField(k,r,f){
 return k==='students'&&!!r?.id&&!r[f]&&['gender','category','guardian','date'].includes(f);
}
const canAssignTeacher=()=>user?.role==='admin'&&can('classes');
function eligibleTeachers(c){
 return db.teachers.filter(t=>t.status==='Active'&&['Teacher','Head Teacher','Deputy Head Teacher'].includes(t.role)&&sampleRow(t)===sampleRow(c)).sort((a,b)=>a.name.localeCompare(b.name));
}
function teacherOptions(c){
 const choices=eligibleTeachers(c).map(t=>[t.id,t.name+(t.code?' · '+t.code:'')]);
 if(c.teacherId&&!choices.some(([id])=>id===c.teacherId))choices.unshift([c.teacherId,(byId('teachers',c.teacherId)?.name||'Previous teacher')+' (unavailable)']);
 return options([['','Unassigned'],...choices],c.teacherId||'');
}
function connectAssignments(form){
 if(!canAssignTeacher())return;
 const owner=user,submit=form.querySelector('[type=submit]'),status=$('#assignmentStatus');
 const fields=Array.from(form.querySelectorAll('[data-class-teacher]'),el=>({el,c:byId('classes',el.dataset.classTeacher)}));
 let access=null,accessError=false;
 const changed=()=>fields.filter(({el,c})=>el.value!==(c.teacherId||''));
 function update(){
  const count=changed().length;
  submit.disabled=!count;
  status.textContent=count?count+' unsaved '+(count===1?'change':'changes'):'';
  for(const {el,c} of fields){
   const link=access?.find(t=>t.id===el.value);
   el.nextElementSibling.textContent=!el.value||sampleRow(c)?'':accessError?'Check account access in Settings.':!access?'Checking class access…':!link?'Link an active teacher account in Settings.':!link.classes?.includes(c.id)?'Grant this class in Settings → Manage access.':'';
  }
 }
 form.onchange=e=>{
  const select=e?.target;
  const face=select?.closest?.('.assignment')?.previousElementSibling;
  if(face?.hasAttribute('data-assigned-face'))face.innerHTML=teacherChip(select.value);
  update()
 };
 form.onsubmit=async e=>{
  e.preventDefault();
  if(owner!==user||!canAssignTeacher()||busy||!form.isConnected)return;
  const edits=changed();
  if(!edits.length)return;
  if(edits.some(({c,el})=>byId('classes',c.id)!==c||el.value&&!eligibleTeachers(c).some(t=>t.id===el.value)))return toast('Refresh the classes and choose an active teacher.');
  submit.disabled=true;
  try{await commit(edits.map(({c,el})=>({kind:'classes',record:{...c,teacherId:el.value}})),'Class teachers updated')}
  finally{if(form.isConnected)update()}
 };
 update();
 Cloud.secure('class-teacher-access',{}).then(rows=>{
  if(owner===user&&form.isConnected){access=rows;update()}
 }).catch(()=>{if(form.isConnected){accessError=true;update()}});
}
function inputFields(k,r){
 if(k==='events')return eventInputs(r);
 return (k==='classes'?'<p class="full explain">Use a unique class name such as Primary 5 East. To compare streams, give each the same class level, such as Primary 5, and a different stream name, such as East or West. Otherwise leave both fields blank.</p>':'')+(k==='admissions'&&r.online===true?'<p class="full explain">Online application. Confirm the family details and enter protected school file references. Mark the check as Verified or Not required only after review. Save and reopen the application to admit.</p>':'')+fieldList(k).map(([f,l,t,req])=>{
  if(k==='classes'&&f==='teacherId')return canAssignTeacher()?'<label>Class teacher<select name="teacherId">'+teacherOptions(r)+'</select></label>':'<label>Class teacher<span>'+esc(byId('teachers',r.teacherId)?.name||'Unassigned')+'</span></label>';
  const missing=missingLearnerField(k,r,f);
  if(missing)req=false;
  if(k==='students'&&f==='status'&&!sampleRow(r)&&r.status!=='Graduated')t=t.split(',').filter(status=>status!=='Graduated').join(',');
  const val=r[f]??(f==='date'&&!missing?today():''),attr='name="'+f+'" '+(req?'required ':'');
  let html;
  if(t.startsWith('@')||t.includes(',')){
   const list=t.startsWith('@')?db[t.slice(1)].filter(s=>!canManageSamples()||k==='events'||
     (['parents','messages','conduct'].includes(k)&&!r.id)||
     sampleRow(s)===sampleRow(r))
     .filter(s=>t!=='@students'||!isGraduateRow(s)||(r.id&&r[f]===s.id))
     .filter(s=>k!=='boarding'||f!=='studentId'||s.category==='Boarding'||(r.id&&r[f]===s.id)).map(s=>[s.id,recordName(s)+(s.code?' · '+s.code:'')]).sort((a,b)=>a[1].localeCompare(b[1])):t.split(',');
   html='<select '+attr+'>'+((t.startsWith('@')||!req||(k==='students'&&['gender','category'].includes(f)))?'<option value="">Select '+esc(l.toLowerCase())+'</option>':'')+options(list,val)+'</select>'
  }else if(t==='memo')html='<textarea '+attr+'maxlength="3500">'+esc(val)+'</textarea>';
  else if(t==='photo')return '<div class="full stack"><label>Photo<input type="file" name="photo" accept="image/jpeg,image/png,image/webp" aria-describedby="photoSize"></label>'+
   '<span id="photoSize" class="muted small">JPG, WebP or PNG up to 8 MB. New photos are resized on this device to '+(k==='teachers'?12:32)+' KB or less.</span>'+
   (hasPortrait(k,r)?'<div class="bar">'+portraitSlot(k,r)+'<label><input name="clearPhoto" type="checkbox">Remove photo</label></div>':'')+'</div>';
  else html='<input '+attr+' type="'+(t==='year'||t==='int'?'number':t)+'" value="'+esc(val)+'" '+(t==='int'?'min="'+(['minimum','amount','quantity','entitlement','extra','used','discarded'].includes(f)?0:1)+'" max="99999999999" step="1"':t==='year'?'min="2000" max="2100"':['payCode','lin'].includes(f)?'maxlength="80"':f==='levelName'?'maxlength="90"':f==='stream'?'maxlength="60"':f==='dob'||(f==='date'&&['students','admissions','teachers'].includes(k))?'max="'+today()+'"':'maxlength="180"')+'>';
  return '<label '+(t==='memo'?'class="full"':'')+'><span>'+esc(l)+(req?' <em>*</em>':'')+'</span>'+html+'</label>'
 }).join('')
}
function nextCode(k){
 const stem=k==='students'?'AS-':'STF';
 const nums=db[k].map(x=>x.code?.startsWith(stem)?parseInt(x.code.slice(stem.length))||0:0);
 return stem+String(Math.max(k==='students'?1000:0,...nums)+1).padStart(3,'0')
}
// Account setup uses the same member service as password administration.
// Only record fields enter the register. Credentials stay in the password step.
const registrationRoles={teachers:'teacher',students:'learner',parents:'parent'};
function registrationAllowed(k,r){
 if(!canSetMemberLogin()||!registrationRoles[k]||!can(k)||!r||sampleRow(r))return false;
 if(k==='teachers')return r.role==='Teacher'&&r.status==='Active';
 if(k==='students')return r.status==='Active'&&!sampleRow(byId('classes',r.classId));
 const child=byId('students',r.studentId);
 return !!child&&!sampleRow(child)&&!isGraduateRow(child);
}
function registrationPanel(k,r,existing=false){
 if(!canSetMemberLogin()||!registrationRoles[k]||!can(k)||sampleRow(r))return '';
 const student=k==='students',teacher=k==='teachers';
 const label=student?'learner':teacher?'teacher':'parent';
 const classes=teacher?db.classes.filter(c=>!sampleRow(c)).sort((a,b)=>a.name.localeCompare(b.name,undefined,{numeric:true})):[];
 const teacherFields=teacher?'<div><h3>Assigned classes</h3><p class="small muted">Choose at least one class. Select the subjects this teacher may mark in each class.</p><div class="accessChoices">'+
   (classes.map(c=>'<div><label class="identityCheck"><input type="checkbox" name="accessClass" value="'+esc(c.id)+'">'+esc(c.name)+'</label><div class="accessSubjects" hidden></div></div>').join('')||'<p>Add a class before setting up teacher access.</p>')+'</div></div>':'';
 const person=student?'<label>Learner account email<input required type="email" name="learnerEmail" maxlength="254" autocomplete="off" placeholder="Unique email for this learner"></label>'+
   '<p class="muted small">Use a separate, verified email for account setup. The learner signs in with their Student ID and password. Guardian contact details stay separate.</p>':
   '<p class="muted small">'+(existing?'Account email · '+esc(r.email||'Add an email to the record first.'):'The email on this record must belong to the person receiving access.')+'</p>'+
   memberLoginFields({loginId:teacher?r.code||'':''},true);
 return '<section class="recordAccess issueLogin panel pad stack">'+
   (existing?'<h3>Create '+label+' account</h3>':'<label class="identityCheck"><input name="createLogin" type="checkbox" checked><strong>Create '+label+' account</strong></label>')+
   '<div class="accountIntro small muted" role="status"></div>'+
   '<fieldset class="accountSetup stack">'+person+teacherFields+
   '<label class="identityCheck"><input type="checkbox" name="accessMfa">Require an authenticator at sign-in</label>'+
   '<p class="small muted">On the next screen, review access and generate or choose the initial password.</p></fieldset></section>';
}
function connectRegistration(form,k,r,existing=false){
 const panel=form.querySelector('.recordAccess');
 if(!panel)return;
 const fields=panel.querySelector('.accountSetup'),toggle=panel.querySelector('[name=createLogin]');
 const submit=form.querySelector('button[type=submit]'),plain=submit.innerHTML;
 const field=key=>form.elements.namedItem(key);
 const value=key=>existing?r[key]:field(key)?.value;
 let customId=false;
 function sync(){
   const eligible=k==='teachers'?value('role')==='Teacher'&&value('status')==='Active':
     k==='students'?value('status')==='Active'&&!sampleRow(byId('classes',value('classId'))):
     !sampleRow(byId('students',value('studentId')))&&!graduateId(value('studentId'));
   const enabled=eligible&&(!toggle||toggle.checked);
   panel.hidden=!eligible;
   if(toggle)toggle.disabled=!eligible;
   fields.disabled=!enabled;fields.hidden=!enabled;
   if(!existing&&k!=='students')field('email').required=enabled;
   if(k==='teachers'&&!customId)field('loginId').value=value('code')||'';
   const child=k==='parents'?byId('students',value('studentId')):null;
   panel.querySelector('.accountIntro').textContent=!enabled?'Save the record without creating a login.':
     k==='students'?'Student ID · '+(value('code')||'Enter a Student ID above'):
     k==='teachers'?'Teacher access uses the staff ID unless you choose another sign-in ID.':
     child?'Parent access for '+child.name+' · '+child.code:'Select the child to link to this parent.';
   submit.innerHTML=enabled?icon('KeyRound',17)+'Review account':plain;
 }
 form.addEventListener('input',e=>{
   if(e.target.name==='loginId')customId=true;
   if(e.target.name==='code')sync();
 });
 form.addEventListener('change',e=>{
   if(e.target.name==='accessClass'){
     const input=e.target,c=byId('classes',input.value),box=input.closest('div').querySelector('.accessSubjects');
     box.hidden=!input.checked;
     if(!input.checked||!c||sampleRow(c)){box.replaceChildren();return}
     const options=[...new Set(String(c.subjects||'').split(',').map(t=>t.trim()).filter(t=>t&&t!=='*'))];
     box.innerHTML=options.map(t=>'<label class="identityCheck"><input type="checkbox" name="accessSubject" value="'+esc('@'+c.id+'/'+t)+'">'+esc(t)+'</label>').join('')||
       '<p class="small muted">This class has no subjects yet. Mark entry is unavailable.</p>';
   }else if(['role','status','classId','studentId','createLogin','code'].includes(e.target.name))sync();
 });
 sync();
}
function registrationMember(k,item,form){
 if(!registrationAllowed(k,item))throw Error('Check the active record and linked class or child before creating an account.');
 const role=registrationRoles[k],learner=role==='learner',teacher=role==='teacher';
 const email=String(learner?form.elements.learnerEmail.value:item.email||'').trim().toLowerCase();
 if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)||email.length>254)throw Error('Enter a valid, verified account email.');
 if(learner&&email===String(item.email||'').trim().toLowerCase())throw Error('Use the learner’s own email, separate from the guardian email.');
 if(!item.name.trim()||Array.from(item.name.trim()).length>100)throw Error('The account name must be between 1 and 100 characters.');
 if(learner&&(!/^[a-z0-9][a-z0-9./_-]{0,79}$/i.test(item.code)||normalMemberPhone(item.code)))throw Error('Check the Student ID. Use letters or digits, dots, slashes, dashes or underscores and avoid phone numbers.');
 const member={role,name:item.name.trim(),email,studentIds:learner?[item.id]:teacher?[]:[item.studentId],classIds:[],subjects:[],requireMfa:form.elements.accessMfa.checked};
 if(!learner){
   const login=readMemberLogin(form,true);
   if(!login)return null;
   Object.assign(member,login);
   if(login.loginId&&db.students.some(p=>p.code?.toLowerCase()===login.loginId.toLowerCase()))throw Error('This ID belongs to a student. Choose a different school ID.');
 }
 if(teacher){
   if(db.teachers.some(t=>t.id!==item.id&&!sampleRow(t)&&t.email?.trim().toLowerCase()===email))throw Error('Another staff record has that email. Check the staff directory first.');
   const chosen=n=>Array.from(form.querySelectorAll('input[name="'+n+'"]:checked'),x=>x.value);
   member.classIds=chosen('accessClass');
   if(!member.classIds.length)throw Error('Choose at least one class for this teacher.');
   const valid=new Set();
   for(const cid of member.classIds){
     const c=byId('classes',cid);
     if(!c||sampleRow(c))throw Error('Choose a registered school class.');
     for(const t of String(c.subjects||'').split(',').map(v=>v.trim()).filter(v=>v&&v!=='*'))valid.add('@'+cid+'/'+t);
   }
   member.subjects=chosen('accessSubject').map(s=>{
     if(!valid.has(s)||s.length>300)throw Error('Review the assigned subjects.');
     const subject=s.slice(s.indexOf('/')+1);
     return member.classIds.length===1&&!subject.startsWith('@')?subject:s;
   });
 }
 return member;
}
function registrationSummary(m,item){
 const facts=[['Name',m.name],['Account email',m.email],['Access',({learner:'Learner',teacher:'Teacher',parent:'Parent or guardian'})[m.role]]];
 if(m.role==='learner')facts.push(['Student ID',item.code],['Class',classNameOf(item.classId)]);
 else facts.push(['Sign-in ID',m.loginId||'Assigned automatically'],['Sign-in phone',m.loginPhone||'None']);
 if(m.role==='parent'){
   const s=byId('students',m.studentIds[0]);
   facts.push(['Linked child',[s.name,s.code,classNameOf(s.classId)].join(' · ')],['Relationship',item.relationship]);
 }
 if(m.role==='teacher'){
   for(const cid of m.classIds){
     const prefix='@'+cid+'/';
     const subjects=m.subjects.filter(v=>v.startsWith(prefix)||!v.startsWith('@')).map(v=>v.startsWith(prefix)?v.slice(prefix.length):v);
     facts.push([classNameOf(cid),subjects.join(', ')||'No mark entry']);
   }
 }
 facts.push(['Authenticator',m.requireMfa?'Required':'Optional']);
 return '<div class="panel pad stack loginIdentity">'+facts.map(([key,val])=>'<div class="bar between"><span class="small muted">'+esc(key)+'</span><strong>'+esc(val)+'</strong></div>').join('')+'</div>';
}
function registrationReview(form,k,item,changes){
 const owner=user,m=registrationMember(k,item,form);
 if(!m)return;
 const root=document.createElement('div'),heading=$('#modaltitle'),original=heading.textContent;
 root.className='stack';form.after(root);form.hidden=true;
 heading.textContent='Review school account';
 let saved=!changes,stage='review';
 const back=()=>{
   if(saved&&changes){closeModal();return}
   heading.textContent=original;root.remove();form.hidden=false;
   form.querySelector('button[type=submit]').focus();
 };
 const flow={
   get stage(){return stage},
   newRecord:!!changes,
   async prepare(current){
     if(!current()||owner!==user||!registrationAllowed(k,item))throw Error('Reopen the record to check your access.');
     const list=await Cloud.members('list');
     if(!current()||!registrationAllowed(k,item))return false;
     if(!Array.isArray(list))throw Error('Could not check existing accounts. Refresh and try again.');
     const signId=(m.role==='learner'?item.code:m.loginId||'').toLowerCase();
     if(list.some(a=>a.email?.toLowerCase()===m.email||m.role==='learner'&&a.role==='learner'&&a.studentIds?.includes(item.id)))
       throw Error('This person or email already has an account. Review the existing access before making any changes.');
     if(list.some(a=>signId&&a.loginId?.toLowerCase()===signId||m.loginPhone&&a.loginPhone===m.loginPhone))
       throw Error('This sign-in ID or phone is already assigned. Choose another or leave the optional phone blank.');
     if(!saved){
       if(byId(k,item.id))throw Error('This record has already been saved. Open its account details instead.');
       stage='saving';
       if(!await commit(changes,'',true))return false;
       saved=true;
     }
     stage='saved';
     const record=byId(k,item.id);
     if(!current()||!registrationAllowed(k,record)||record.name!==item.name||
         (k==='students'?record.code!==item.code||record.classId!==item.classId:record.email?.trim().toLowerCase()!==m.email)||
         (k==='parents'&&record.studentId!==m.studentIds[0]))return false;
     stage='creating';
     return true;
   }
 };
 issuePassword(root,m,true,false,registrationSummary(m,item),back,()=>{closeModal();toast('School account created.')},flow);
}
async function recordAccount(k,id){
 const item=byId(k,id),owner=user;
 if(!registrationAllowed(k,item))return;
 if(k!=='students'&&!item.email?.trim())return toast('Edit this record and add a verified email first.');
 modal('School account','<p id="accountLookup" role="status">Checking for an existing account…</p>');
 const box=$('#accountLookup'),current=()=>user===owner&&box.isConnected&&$('#dialog').open&&registrationAllowed(k,item);
 let accounts;
 try{
   accounts=await Cloud.members('list');
   if(!Array.isArray(accounts))throw Error();
 }catch{
   if(current())box.textContent='Could not check account status. Reopen this record when connected.';
   return;
 }
 if(!current())return;
 const existing=accounts.find(a=>k==='students'?a.role==='learner'&&a.studentIds?.includes(id):
   a.email?.trim().toLowerCase()===item.email.trim().toLowerCase());
 if(existing){
   if(existing.role!==registrationRoles[k]||k==='parents'&&!existing.studentIds?.includes(item.studentId)){
     box.textContent='This email already has an account with different access. Review its existing links in Manage access before making changes.';
     return;
   }
   const state=existing.blocked?'Sign-in blocked':existing.enabled?'Active':'Suspended';
   modal('School account','<section class="stack"><strong>'+esc(item.name)+'</strong><p>'+esc(state)+' · '+esc(existing.email)+'</p>'+memberLoginText(existing)+
     '<p class="small muted">This account already exists. Use Manage access for password resets or changes to access.</p><div class="actions">'+action('close','Done')+'</div></section>');
   return;
 }
 modal('School account','<form class="stack" id="accountSetupForm"><strong>'+esc(item.name)+'</strong>'+registrationPanel(k,item,true)+footer('Review account')+'</form>',true);
 const form=$('#accountSetupForm');connectRegistration(form,k,item,true);
 form.onsubmit=e=>{
   e.preventDefault();
   try{registrationReview(form,k,item,null)}catch(err){toast(err.message)}
 };
}

function editRecord(k,id,prefill={},application=null){
 if(id?!campusCanEdit(k,byId(k,id)):!campusCanAdd(k))return;
 const old=byId(k,id);
 if((k==='students'||k==='admissions')&&!db.classes.some(c=>!canManageSamples()||sampleRow(c)===sampleRow(old))){confirmDo('Create a class first','Each student needs a class. Create your classes and then return to the register.',()=>go('classes'),'Open classes');return}
 const r={...(k==='settings'?config():{}),...(['students','teachers'].includes(k)&&!id?{code:nextCode(k)}:{}),...prefill,...old};
 const formName=forms[k][1];
 const signup=!id?registrationPanel(k,r):'';
 modal((id?'Edit ':k==='messages'?'New ':'Add ')+formName,'<form id="recordform"><div class="formgrid">'+inputFields(k,r)+(k==='notices'?PhoneAlerts.scopeChoices(r):'')+'</div>'+signup+footer(k==='messages'?'Send to inbox':application?'Admit student':'Save '+formName)+'</form>',fieldList(k).length>5);
 if(k==='events')connectEventFields($('#recordform'),r);
 CampusOps.connect(k,r,$('#recordform'));
 if(signup)connectRegistration($('#recordform'),k,r);
 if(old)connectPortrait(k,old);
 $('#recordform').onsubmit=async e=>{
  e.preventDefault();const form=e.currentTarget, fd=new FormData(form),item={...old,id:id||r.id||uid()};
  try{
   for(const [f,l,t,req] of fieldList(k)){
    if(k==='classes'&&f==='teacherId'&&!canAssignTeacher())continue;
    const val=fd.get(f);
    if(k==='events'&&f==='classId'&&val===null)throw Error('Select a class or choose All classes.');
    if(t==='photo'){
     if(fd.has('clearPhoto')&&val?.size)throw Error('To replace this photo, untick Remove photo.');
     if(fd.has('clearPhoto'))item.photo='';
     if(val?.size){
      const owner=user,saveButton=form.querySelector('button[type="submit"]');
      if(saveButton.disabled)return;
      const previous=saveButton.innerHTML;
      saveButton.disabled=true;saveButton.textContent='Preparing photo…';
      try{item.photo=await preparePortrait(val,false,k==='teachers')}
      catch(err){if(form.isConnected&&user===owner)toast(err.message);return}
      finally{saveButton.innerHTML=previous;saveButton.disabled=false}
      if(!form.isConnected||owner!==user||!can(k))return;
     }
     continue
    }
    if(req&&!val?.trim()&&!missingLearnerField(k,old,f))throw Error('Enter '+l.toLowerCase()+'.');
    item[f]=t==='int'&&val!==''?Number(val):val.trim();
   }
   if(k==='students'&&!sampleRow(item)){
     if(item.status==='Graduated')throw Error('Use Promotions to record P7 completion.');
     if(old&&item.classId!==old.classId)item.classChangedOn=today();
   }
   if(k==='classes'&&old?.capacityBasis==='Imported register count'&&Number(item.capacity)!==Number(old.capacity))item.capacityBasis='Confirmed in Classes';
   CampusOps.validate(k,item,old);
   if(k==='events')checkEvent(item,fd,old);
   if(k==='notices')item.sampleNotice=PhoneAlerts.scope(fd,old);
   if(k==='messages'){item.from=family()?'Family':'School';item.date=today()}
   if(k==='classes')item.subjects=[...new Set(item.subjects.split(',').map(x=>x.trim()).filter(Boolean))].join(', ');
   validateRecord(k,item);
   const changes=[{kind:k,record:item}];
   if(application){
     if(application.online===true&&(!canAdmitReviewed(application)||item.verified!==application.verified||item.documents!==(application.documents||'')))throw Error('Match the document references and check saved in the online application.');
     changes.push({kind:'admissions',record:{...application,status:'Admitted',studentId:item.id}});
   }
   if(k==='students'&&old&&(item.status!==old.status||item.classId!==old.classId))changes.push({kind:'conduct',record:{id:uid(),studentId:item.id,date:today(),type:'Status change',details:classNameOf(old.classId)+' · '+old.status+' → '+classNameOf(item.classId)+' · '+item.status}});
   if(!old&&listView.tab===k){listView.q='';listView.idx=0;listView.filters={}}
   if(form.isConnected&&!form.hidden){
    if(signup&&fd.has('createLogin'))return registrationReview(form,k,item,changes);
    const saved=await commit(changes,k==='messages'?'Message posted in the family inbox':application?'Student admitted':'Saved successfully');
    if(saved&&k==='notices'&&user?.role==='admin')viewRecord(k,item.id)
   }
  }catch(err){toast(err.message)}
 }
}
function validateRecord(k,r){
 if(k==='students'||k==='admissions'){
  if(/(https?:\/\/|data:|www\.)/i.test(r.documents||''))throw Error('Enter internal file references only. Keep documents in protected school storage.');
  if(r.verified==='Verified'&&!r.documents?.trim())throw Error('Enter the verified document references.');
 }
 const others=db[k].filter(s=>s.id!==r.id);
 const same=(a,b)=>String(a).trim().toLowerCase()===String(b).trim().toLowerCase();
 if(r.code&&others.some(x=>same(x.code,r.code)))throw Error('This identification number is already in use.');
 if(['classes','dorms','routes'].includes(k)&&others.some(x=>same(x.name,r.name)))throw Error('This name is already in use.');
 if(['students','admissions'].includes(k)&&r.dob&&r.date&&r.date<r.dob)throw Error('Check the date of birth.');
 if(k==='students'){
  if(r.status==='Active'&&others.filter(s=>s.status==='Active'&&s.classId===r.classId).length>=byId('classes',r.classId).capacity)throw Error('This class is full. Choose another class or increase its capacity.');
  if((r.status!=='Active'||r.category!=='Boarding')&&db.boarding.some(x=>x.studentId===r.id&&x.status==='In residence'))throw Error('Check the student out of boarding first.');
 }
 if(k==='classes'&&r.stream&&!r.levelName)throw Error('Add a shared class level to group this stream.');
 if(k==='classes'&&r.stream&&others.some(c=>sampleRow(c)===sampleRow(r)&&same(c.levelName,r.levelName)&&same(c.stream,r.stream)))throw Error('This class level already has a stream with that name.');
 if(k==='classes'&&(!r.subjects||r.capacity<valueOf(k,r,'students')))throw Error('Include subjects and enough places for current enrolment.');
 if(k==='stafflogs'&&r.end&&r.end<r.date)throw Error('The end date is earlier than the start date.');
 if(k==='boarding'&&r.status==='In residence'){
  const current=others.filter(x=>x.status==='In residence');
  if(current.some(x=>x.studentId===r.studentId||x.dormId===r.dormId&&same(x.bed,r.bed)))throw Error('This bed or student already has an active allocation.');
  if(current.filter(x=>x.dormId===r.dormId).length>=byId('dorms',r.dormId).capacity)throw Error('No beds available.');
 }
 if(k==='transport'&&r.status==='Active'){
  const current=others.filter(x=>x.status==='Active'&&x.routeId===r.routeId);
  if(current.some(x=>x.studentId===r.studentId)||current.length>=byId('routes',r.routeId).capacity)throw Error('This student is already on the route or the vehicle is full.');
 }
 if(['routes','dorms'].includes(k)&&r.capacity<valueOf(k,r,'occupied'))throw Error('Capacity cannot be below current occupancy.');
 if(k==='library'&&r.status==='On loan'&&(!r.borrower||!r.date||!r.due||r.date>r.due))throw Error('Enter the borrower and valid loan and return dates.')
}
// Both the directory and the register use the same server-checked preview.
// Changing the pupil, user, links or marks invalidates the confirmation.
async function deleteSchoolUser(reference,page){
 const owner=user;
 if(!canSetMemberLogin()||busy||removingSamples)return;
 const source=$('#dialog'), original=source.firstChild, wasOpen=source.open;
 const tab=listView.page===route?listView.tab:'';
 const view=scopeVersion;
 const plan=await Cloud.reviewPerson(reference);
 if(owner!==user||route!==page||view!==scopeVersion||busy||removingSamples||
    source.open!==wasOpen||source.firstChild!==original)return;
 if(!plan?.review||!plan.id||!plan.name||!plan.counts||!['learner','teacher','parent'].includes(plan.role))
   throw Error('The account could not be verified. Refresh the register.');
 const labels={students:'Student records',teachers:'Teacher records',parents:'Parent links',attendance:'Attendance entries',
   classes:'Classes to unassign',marks:'Subject results',timetable:'Timetable entries',messages:'Messages',
   invoices:'Fee statements',payments:'Payments',notes:'Report notes'};
 const impact=Object.entries({...plan.counts,notes:plan.notes}).filter(([,count])=>count>0)
    .map(([key,count])=>[labels[key]||key,String(count)]);
 const detail=plan.role==='learner'?'Other children keep their marks and family links.':
   plan.role==='teacher'?'Classes and pupil results stay in the register. Reassign the teacher’s classes after deletion.':
   'The linked children, their school records and emergency contacts stay in the register.';
 const role={learner:'Student',teacher:'Teacher',parent:'Parent'}[plan.role];
 modal('Delete user?',`<form id="deletePerson" class="stack">
   <div><h3>${esc(plan.name)}</h3><p class="muted">${role}</p></div>
   <p>School access ends immediately. These changes cannot be undone in the portal.</p>
   ${impact.length?facts(impact):''}
   <p>${esc(detail)}${plan.suspendedParents?' Parent accounts with no remaining children will be suspended ('+num(plan.suspendedParents)+').':''}</p>
   <label>Type <strong>DELETE</strong> to confirm<input name="confirmation" pattern="DELETE" required autocomplete="off" spellcheck="false"></label>
   <p class="small" role="alert" hidden></p>
   <div class="actions"><button type="button" class="btn" data-cancel>Cancel</button>
   <button type="submit" class="btn danger" disabled>Delete user</button></div>
 </form>`);
 const form=$('#deletePerson'), field=form.elements.confirmation, submit=form.querySelector('[type="submit"]');
 const status=form.querySelector('[role="alert"]'), current=()=>form.isConnected&&owner===user&&source.open;
 form.querySelector('[data-cancel]').onclick=()=>{
   if(removingSamples||!current())return;
   closeModal();
   if(page==='settings')void memberPanel();
 };
 field.oninput=()=>{submit.disabled=field.value!=='DELETE'||busy};
 form.onsubmit=async e=>{
   e.preventDefault();e.stopPropagation();
   if(!current()||!canSetMemberLogin()||field.value!=='DELETE'||busy||removingSamples||enforceIdle())return;
   removingSamples=busy=true;
   form.querySelectorAll('button,input').forEach(el=>el.disabled=true);
   status.hidden=false;status.textContent='Deleting user…';
   let deleted=false;
   try{
     const result=await Cloud.deletePerson({...reference,review:plan.review,confirm:'DELETE'});
     if(!current())return;
     if(!result?.removed||result.id!==plan.id)throw Error('Refresh the directory to check the account.');
     deleted=true;
     const pkg=await Cloud.load();
     if(owner!==user||pkg?.user?.id!==owner.id)return;
     removingSamples=busy=false;
     closeModal();setContents($('#print'));listView={};chartDay='';seenNotices=[];
     startCloud(pkg,page,tab?{tab}:{});
     if(page==='settings')await memberPanel();
     toast('User deleted. School access ended.');
   }catch(error){
     if(current()){
       status.textContent=deleted?'The user was deleted. Reload to refresh the registers.':error.message;
       const cancel=form.querySelector('[data-cancel]');
       cancel.disabled=false;cancel.textContent='Close';
       if(deleted)cancel.onclick=()=>location.reload();
     }
   }finally{removingSamples=busy=false}
 };
}

function deleteRecord(k,id){
 const r=byId(k,id);if(!campusCanDelete(k,r))return;
 if(linkedPerson(k,r))return deleteSchoolUser({kind:k,itemId:id,revision:String(r._rev)},route);
 const ref=Object.keys(refKey).find(f=>refKey[f]===k);
 if(ref&&kinds.some(t=>db[t].some(i=>i[ref]===id))){
  modal('This record has history','<p>Other records link to this entry. Keep it on file and update its status or assignments instead.</p><div class="actions">'+action('edit:'+k+':'+id,'Edit record','Pencil','btn primary')+'</div>');return
 }
 confirmDo('Remove '+forms[k][1]+'?',(r.name||r.title||'This entry')+' will be removed from the register.',()=>removeRecord(k,id),'Remove',true)
}
function facts(rows){return '<dl class="facts">'+rows.map(([key,v])=>'<div><dt>'+esc(key)+'</dt><dd>'+esc(v||'—')+'</dd></div>').join('')+'</dl>'}
function canAdmitReviewed(r){
 return !!r&&r.status==='Pending'&&(r.online!==true||['Verified','Not required'].includes(r.verified));
}
function printAdmission(id){
 const child=byId('students',id);
 if(!child||!sees('students')||!sees('admissions'))return toast('Admission record unavailable.');
 const application=db.admissions.find(r=>r.studentId===child.id&&sampleRow(r)===sampleRow(child));
 const lines=arr=>'<table><tbody>'+arr.map(([k,v])=>'<tr><th style="width:36%;text-align:left">'+esc(k)+'</th><td style="white-space:normal;overflow-wrap:anywhere">'+esc(v||'—')+'</td></tr>').join('')+'</tbody></table>';
 const data='<article class="st-card">'+
 '<h2>'+esc(child.name)+'</h2><p>Admission number <b>'+esc(child.code)+'</b> · '+esc(fmtDate(child.date))+'</p>'+
 lines([['Class and section',classNameOf(child.classId)+' · '+child.category],['Date of birth',child.dob&&fmtDate(child.dob)],['Gender',child.gender],['Previous school',child.previous],['Parent or guardian',child.guardian],['Relationship',child.relationship],['Telephone',child.phone],['Email',child.email],['Home address',child.address],['Emergency contact',child.emergency],['Application date',application?.date&&fmtDate(application.date)],['Documents checked',child.verified||'Pending']])+
 '<p>I confirm the information above and will tell the school if any contact details change.</p>'+
 '<div class="st-signatures"><div>Parent or guardian</div><div>Admissions officer</div><div>Date and stamp</div></div></article>';
 printDoc('Admission form',data)
}
function viewRecord(k,id,checked=false){
 if(k==='medical'&&!checked&&sees('medical')&&byId(k,id)&&!sampleRow(byId(k,id))){
  const owner=user,place=route,rev=byId(k,id)._rev;
  if(rev)return Cloud.secure('medical-view',{id,rev}).then(res=>{
   if(res.ok&&user===owner&&route===place&&byId(k,id)?._rev===rev&&!$('#dialog').open)viewRecord(k,id,true)
  }).catch(e=>{if(user===owner)toast(e.message)})
 }
 const r=byId(k,id);if(!r||!sees(k))return;
 const t=k+':'+id;
 const vals=fieldList(k).filter(([f])=>f!=='photo'&&r[f]!==undefined&&r[f]!=='').map(([f,l])=>[l,valueOf(k,r,f)]);
 if(k==='events'){
   if(!r.time)vals.push(['Start time','All day']);
   if(!r.audience)vals.push(['Audience','Everyone']);
   if(!r.classId)vals.push(['Class','All classes']);
   if(isAdmin()&&user.hasSamples)vals.push(['Calendar',eventSample(r)?'Restricted register':'School accounts'])
 }
 const title=r.name||r.title||forms[k][0];
 let links='';
 if(k==='students'){
  if(r.sourceClass)vals.push(['Class at import',r.sourceClass]);
  if(r.completionYear)vals.push(['P7 completion year',r.completionYear]);
  else if(r.promotionYear)vals.push(['Last promotion year',r.promotionYear]);
  links+=Promotions.profile(r);
  if(!isGraduateRow(r)&&sees('attendance')){
   const a=db.attendance.filter(x=>x.studentId===r.id&&validTerm(x));
   vals.push(['Attendance this term',pc(a.filter(x=>['Present','Late'].includes(x.status)).length,a.length)])
  }
  if(sees('invoices')&&(!sampleRow(r)||user.isSample))links+=action('statement:'+id,'Fee statement','Wallet');
  if(sees('feeimports')&&['admin','bursar','director'].includes(user.role)&&!user.isSample&&!sampleRow(r)){
    for(const row of (db.feeimports||[]).filter(h=>h.studentId===id&&!h._sample)){
      links+='<button type="button" class="btn" data-fin="historyDetail" data-fi-id="'+esc(row.id)+'">Fee history · '+esc(row.term)+' '+esc(row.year)+'</button>';
    }
  }
  if(r.status==='Active'&&sees('marks'))links+=action('report:'+id,'Report card','BookOpen');
  if(!isGraduateRow(r)&&can('parents'))links+=action('guardian:'+id,'Add guardian','UserPlus');
  if(!isGraduateRow(r)&&can('messages'))links+=action('message:'+id,'Message','Mail');
  if(sees('conduct'))links+=action('history:'+id,'History','History');
 }
 if(canFile(k,r))links+=action('files14:'+t,'Supporting documents','FileText');
 if(k==='students'&&!isGraduateRow(r)&&can('messages')&&!family())links+=action('contact14:'+t,'Contact guardian','Mail');
 if(k==='events'&&can('notices')&&!r.classId&&['Everyone','Families','Staff'].includes(r.audience)&&!sampleRow(r))links+=action('contact14:'+t,'Draft notice','Bell');
 if(k==='classes'&&r.capacityBasis==='Imported register count')vals.push(['Capacity at import','Set to the class headcount. Confirm the number of places before adding learners.']);
 if(k==='classes'&&sees('students'))links+=action('class:'+id,'Class list','UsersRound');
 if(k==='messages'&&!graduateId(r.studentId)&&can('messages'))links+=action('message:'+r.studentId,'Reply','Mail');
 if(k==='students'&&sees('admissions'))links+=action('admissionprint:'+r.id,'Admission form','Printer');
 if(k==='admissions'&&r.online===true){
  vals.unshift(['Source','Online application']);
  if(r.status==='Pending'&&!canAdmitReviewed(r))vals.push(['Next step','Check the applicant and documents. Edit and save the document check before admission.']);
 }
 if(k==='admissions'&&r.status==='Pending'&&can('students')&&canAdmitReviewed(r))links+=action('admit:'+id,'Admit student','UserRoundPlus','btn primary');
 if(k==='notices'){
   if(isAdmin()&&user.hasSamples)vals.push(['Recipients',sampleRow(r)||r.sampleNotice?'Restricted register only':'School accounts']);
   links+=PhoneAlerts.sendButton(r)
 }
 if(k==='notices'||k==='messages')links+='<a class="btn" href="mailto:?subject='+encodeURIComponent(r.title||'Angeda Stars')+'&body='+encodeURIComponent(r.details)+'">Draft email</a>';
 links+=CampusOps.controls(k,r,vals);
 if(registrationAllowed(k,r))links+=action('record-account:'+t,'Set up account','KeyRound');
 if(campusCanEdit(k,r))links+=action('edit:'+t,'Edit','Pencil');
 const details=printing=>'<div class="bar">'+(r.name?avatar(r):'')+'<h3>'+esc(title)+'</h3>'+'</div>'+(printing?'':portraitSlot(k,r))+facts(vals);
 modal(forms[k][0],'<div id="recorddetails">'+details(false)+'</div><div class="actions">'+links+action('printrow','Print','Printer')+'</div>',vals.length>6);
 connectPortrait(k,r);
 $('#dialog [data-act="printrow"]').onclick=()=>printDoc(forms[k][0],details(true))
}
function portal(){
 const currentPupils=activeStudents();
 const pastStatements=sees('invoices')?db.students.filter(s=>s.status!=='Active').map(s=>action('statement:'+s.id,s.name+' · Fee statement','Wallet')).join(''):'';
 return pageHead('My school',user.role==='learner'?'Your classes, assignments and reports.':'Attendance, term reports and updates for your family.',DeviceUI.home())+'<div class="stack">'+(sees('events')?eventPanel():'')+currentPupils.map(s=>{
  const at=db.attendance.filter(x=>x.studentId===s.id&&validTerm(x)).sort((a,b)=>b.date.localeCompare(a.date));
  const topics=db.lessons.filter(r=>r.type==='Assignment'&&r.classId===s.classId&&validTerm(r));
  return '<div class="panel pad stack"><div class="bar">'+avatar(s)+'<h2>'+esc(s.name)+'</h2>'+badge(classNameOf(s.classId),'blue')+'</div><div class="bar">'+action('report:'+s.id,'Report card','BookOpen','btn primary')+(sees('invoices')?action('statement:'+s.id,'Fee statement','Wallet'):'')+(can('messages')?action('message:'+s.id,'Contact school','Mail'):'')+'</div><h3>Recent attendance</h3><div class="bar">'+(at.slice(0,6).map(r=>'<span class="small">'+fmtDate(r.date)+' '+statusTag(r.status)+'</span>').join('')||'No register for this term yet.')+'</div><h3>Assignments</h3>'+(topics.map(r=>'<p><b>'+esc(r.subject)+' · '+esc(r.topic)+'</b><br>'+esc(r.details)+' · '+fmtDate(r.date)+'</p>').join('')||'No assignments available.')+familyPlan(s)+'</div>'
 }).join('')+(currentPupils.length?'':'<div class="empty">No active learners are linked to this account.</div>')+
 (pastStatements?'<section class="panel pad stack"><h2>Previous fee statements</h2>'+pastStatements+'</section>':'')+familyMeals()+'</div>'
}
function familyPlan(student){
 if(!family()||!sees('timetable'))return '';
 const days=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
 const rows=db.timetable.filter(r=>r.classId===student.classId&&validTerm(r)).sort((a,b)=>days.indexOf(a.day)-days.indexOf(b.day)||String(a.start).localeCompare(String(b.start)));
 return '<details class="homeplan"><summary>Class timetable</summary>'+(rows.length?rows.map(r=>'<div><b>'+esc(r.day)+(r.date?' · '+fmtDate(r.date):'')+' · '+esc(r.start)+' – '+esc(r.end)+'</b><p>'+esc(r.subject)+(r.room?' · '+esc(r.room):'')+'</p></div>').join(''):'<p>No periods scheduled for this term.</p>')+'</details>'
}
function familyMeals(){
 if(!family()||!sees('meals')||!activeStudents().length)return '';
 const list=db.meals.filter(r=>r.date>=today()&&r.date<=dateOffset(6)).sort((a,b)=>String(a.date).localeCompare(String(b.date))||['Breakfast','Break','Lunch','Supper'].indexOf(a.type)-['Breakfast','Break','Lunch','Supper'].indexOf(b.type));
 return list.length?'<section class="panel pad stack"><h2>School meals this week</h2>'+list.map(r=>'<p><b>'+fmtDate(r.date)+' · '+esc(r.type)+'</b> &nbsp; '+esc(r.name)+'</p>').join('')+'</section>':''
}
// Admissions import. The final commit is one atomic batch, with no overwrites.
const rosterHeader=['Student ID','Full name','Class','Gender','Section','Admission date','Birth date','Guardian','Phone'];
function rosterRows(text){
 const rows=[],header=rosterHeader;
 let quoted=false,closed=false,cells=[],value='';
 text=text.replace(/^\uFEFF/,'').replace(/\r\n?/g,'\n')+'\n';
 for(let i=0;i<text.length;i++){
  const ch=text[i];
  if(quoted){
   if(ch!=='"')value+=ch;
   else if(text[i+1]==='"'){value+='"';i++}
   else{quoted=false;closed=true}
  }else if(ch===','||ch==='\n'){
   cells.push(value.trim().replace(/^'(?=\+)/,''));value='';closed=false;
   if(ch==='\n'){if(cells.some(Boolean))rows.push(cells);cells=[]}
  }else if(!closed&&ch==='"'&&!value)quoted=true;
  else if(closed||ch==='"')throw Error('Check quotation marks in the CSV file.');
  else value+=ch
 }
 if(quoted||!rows.length||rows[0].length!==header.length||header.some((h,i)=>rows[0][i]!==h))throw Error('Use the template with its original column headings.');
 if(rows.length<2||rows.length>501)throw Error('Add between 1 and 500 students at a time.');
 const codes=new Set(db.students.map(x=>x.code.toLowerCase())),enrolled=new Map(db.classes.map(c=>[c.id,activeStudents().filter(s=>s.classId===c.id).length]));
 const iso=x=>/^\d{4}-\d{2}-\d{2}$/.test(x)&&!isNaN(+asDate(x))&&isoDay(asDate(x))===x;
 return rows.slice(1).map((values,i)=>{
  const bad=message=>{throw Error('Row '+(i+2)+' · '+message)};
  const [code,name,cls,gender,category,date,dob,guardian,phone]=values;
  const c=db.classes.find(t=>!sampleRow(t)&&t.name.toLowerCase()===cls.toLowerCase());
  if(values.length!==header.length||!code||!name||!guardian||values.some(s=>s.length>180))bad('Check all nine columns and enter the ID, full name and guardian.');
  if(!c)bad('The class must match an existing class.');
  if(codes.has(code.toLowerCase()))bad('The student ID is already in use.');
  if(!['Male','Female'].includes(gender)||!['Day','Boarding'].includes(category))bad('Use Male or Female and Day or Boarding.');
  if(!iso(date)||date>today()||dob&&(!iso(dob)||dob>date))bad('Check dates and use YYYY-MM-DD.');
  codes.add(code.toLowerCase());enrolled.set(c.id,enrolled.get(c.id)+1);
  if(enrolled.get(c.id)>c.capacity)bad(c.name+' has no places left.');
  return {id:uid(),code,name,classId:c.id,gender,category,date,dob,guardian,phone,status:'Active'}
 })
}
function rosterImport(){
 if(!can('students'))return;
 modal('Import students','<form class="stack" id="rosterImport"><p>Use the CSV template to add up to 500 students. The student IDs must be unique. Class names must match your class list.</p><p class="explain">Enter dates as YYYY-MM-DD. Use Male or Female for gender and Day or Boarding for section. Birth date and phone are optional.</p>'+
 action('template','Download CSV template','Download')+'<label>Completed CSV file<input required name="file" type="file" accept=".csv,text/csv"></label><p role="status" class="small" id="csvNotice"></p>'+footer('Review students','UsersRound')+'</form>');
 $('#rosterImport').onsubmit=async e=>{
  e.preventDefault();const f=e.currentTarget;
  try{
   const file=f.file.files[0];if(!file||file.size>1000000)throw Error('Choose a CSV file smaller than 1 MB.');
   const records=rosterRows(await file.text());
   if(!f.isConnected)return;
   modal('Review '+records.length+' new students','<div class="tablewrap"><table><thead><tr><th>Student ID</th><th>Name</th><th>Class</th><th>Guardian</th></tr></thead><tbody>'+
     records.map(x=>'<tr><td>'+esc(x.code)+'</td><td>'+esc(x.name)+'</td><td>'+esc(classNameOf(x.classId))+'</td><td>'+esc(x.guardian)+'</td></tr>').join('')+
    '</tbody></table></div><div class="actions">'+action('close','Cancel')+'<button class="btn primary" id="doImport">Add students</button></div>',true);
   $('#doImport').onclick=()=>{listView.q='';listView.filters={};listView.idx=0;commit(records.map(record=>({kind:'students',record})),records.length+' students added')}
  }catch(err){if(f.isConnected)$('#csvNotice').textContent=err.message}
 }
}
function settingsPage(){
 const s=config();
 return pageHead('Settings','School profile, access and data management.')+`<div class="grid2"><div class="panel pad stack"><div class="bar">${chip('School')}<h2>School profile</h2></div>${facts([['School',s.name],['Motto',s.motto],['Location',s.location],['Online admissions',s.intake||'Open'],['Academic period',s.term+' · '+s.year],['Email',s.email],['Phone',s.phone]])}${can('settings')?'<div class="bar">'+action('edit:settings:'+s.id,'Edit school profile','Pencil')+'</div>':''}</div>
 <div class="panel pad stack"><div class="bar">${chip('Cloud','green')}<h2>School account</h2></div><p class="explain">Signed in as ${esc(user.email)}. Refresh records to load the latest changes from Supabase. Your session ends after 20 minutes of inactivity.</p>
 <div class="bar">${action('mycard','My account','Settings','btn primary')+(user.role==='admin'?action('cardcontacts','Account contacts','UsersRound'):'')+action('sync','Refresh records','RefreshCw')+action('password','Change password','KeyRound')+action('secure','Two-step verification','KeyRound')}${isAdmin()?action('members','Manage access','UsersRound')+action('audit','Activity log','History'):''}</div>${DeviceUI.settings()}</div>
 ${sees('notices')?'<section class="panel pad stack" id="phoneSettings">'+PhoneAlerts.controls()+'</section>':''}
 ${isAdmin()?'<div class="panel pad stack"><div class="bar">'+chip('DatabaseBackup','purple')+'<h2>Data management</h2></div><p class="explain">The JSON export includes confidential records from the official school register. Store it on an encrypted school device. The project owner manages database recovery in Supabase.</p><div class="bar">'+action('backup','Export records','Download')+(canManageSamples()?action('toggle-samples',includeSamples?'Show official register only':'Show all users','UsersRound'):'')+'</div></div>':''}
 <div class="panel pad stack"><div class="bar">${chip('MonitorSmartphone','amber')}<h2>Using the app</h2></div><p class="explain">Use the search box or Ctrl K to find a student, class or member of staff. Print a report and choose Save as PDF to keep a copy. Sign out before you leave a shared device.</p><div class="bar">${policyLinks()}</div><div class="bar">${action('install','Install app','Download')}${action('logout','Sign out','LogOut')}</div></div></div>`
}
let exportingSchool=false;
async function backup(){
 if(!isAdmin()||exportingSchool)return;
 const who=user;
 exportingSchool=true;
 try{
   toast('Preparing school export…');
   const records=await Cloud.exportSchool();
   if(user!==who||!isAdmin())return;
   const data=records?assemble(records):Object.fromEntries(kinds.map(k=>[k,db[k].filter(r=>!sampleRow(r))]));
   if(Array.isArray(records?.progress))data.progress=records.progress;
   const out={schema:'angeda-3',mode,at:new Date().toISOString(),data};
   download('Angeda-'+mode+'-'+today()+'.json',JSON.stringify(out),'application/json');
   toast('School export ready.');
 }catch(e){if(user===who)toast(e.message)}finally{exportingSchool=false}
}
async function auditView(){
 if(!isAdmin())return;
 const who=user,pages=[];
 let current=0;
 const draw=()=>{
   const logs=pages[current],more=logs.length===40;
   const nav='<div class="bar between" style="margin-bottom:12px">'+
     '<button type="button" class="btn small" id="newerActivity" '+(current?'':'disabled')+'>Newer</button>'+
     '<span class="muted small">Page '+(current+1)+'</span>'+
     '<button type="button" class="btn small" id="olderActivity" '+(more?'':'disabled')+'>Older</button></div>';
   modal('Recent activity',(current||more?nav:'')+(logs.length?'<div class="tablewrap"><table><thead><tr><th>Time (Uganda)</th><th>User</th><th>Action</th><th>Register</th></tr></thead><tbody>'+logs.map(r=>'<tr><td>'+esc(new Date(r.date).toLocaleString('en-GB',{timeZone:'Africa/Kampala'}))+'</td><td>'+esc(r.actor)+'</td><td>'+esc(r.action)+'</td><td>'+esc(forms[r.kind]?.[0]||r.kind)+'</td></tr>').join('')+'</tbody></table></div>':'<p class="empty">No earlier activity in this workspace.</p>'),true);
   if(!current&&!more)return;
   const back=$('#newerActivity'),next=$('#olderActivity');
   back.onclick=()=>{if(current){current--;draw()}};
   next.onclick=async()=>{
     if(!more||user!==who||next.disabled)return;
     next.disabled=true;
     try{
       const older=pages[current+1]||await Cloud.audit(logs[logs.length-1].id);
       if(user!==who||!next.isConnected||!$('#dialog').open)return;
       if(!older.length||older[0].id>=logs[logs.length-1].id){toast('No earlier activity.');return}
       pages[++current]=older;draw()
     }catch(e){if(user===who){next.disabled=false;toast(e.message)}}
   };
 };
 pages.push(await Cloud.audit());if(who===user)draw();
}
function newClasses(){
 const names=['Baby Class','Middle Class','Top Class',...Array.from({length:7},(_,i)=>'Primary '+(i+1))];
 confirmDo('Create ten classes?','Create Baby, Middle and Top Class, plus Primary 1 to 7. Each starts with 40 places. You can change subjects, capacity and teachers in Classes.',()=>commit(names.map((name,i)=>({kind:'classes',record:{id:'class-'+(i+1),name,capacity:40,teacherId:'',subjects:i<3?'Early literacy, Numeracy, Creative arts':'English, Mathematics, Science, Social Studies'}})),'Classes created'),'Create classes')
}
function showSearch(){
 modal('Search school records','<input type="search" id="globalfind" placeholder="Name, student ID, class or page" aria-label="Search" autocomplete="off"><div id="results"></div>');
 const field=$('#globalfind');field.focus();field.oninput=()=>{
  const q=field.value.toLowerCase().trim(),result=[];
  for(const [p,,ic] of allPages.filter(allowed))if(pageName(p).toLowerCase().includes(q))result.push(['go:'+p,pageName(p),ic,'Page']);
  if(q&&!family())for(const k of ['students','teachers','classes'])if(sees(k))db[k].filter(x=>(k!=='students'||!isGraduateRow(x))&&(x.name+' '+(x.code||'')+' '+(x.classId?classNameOf(x.classId):'')).toLowerCase().includes(q)).slice(0,20).forEach(r=>result.push(['view:'+k+':'+r.id,recordName(r),k==='students'?'GraduationCap':k==='classes'?'School':'UserRound',r.code||'Class']));
  $('#results').innerHTML=result.map(([a,l,i,info])=>'<button type="button" class="result" data-act="'+esc(a)+'">'+icon(i)+esc(l)+'<small>'+esc(info)+'</small></button>').join('')||'<p class="empty">No results found.</p>'
 };field.oninput();field.onkeydown=e=>{if(e.key==='Enter')$('#results button')?.click()}
}
function menu(name){
 const list=name==='profile'?[['mycard','My account','Settings'],...DeviceUI.shortcut(),['go:settings','Settings','Settings'],['install','Install app','Download'],['sync','Refresh records','RefreshCw'],['logout','Sign out','LogOut']]:db.notices.slice().reverse().sort((a,b)=>b.date.localeCompare(a.date)).slice(0,5).map(r=>['view:notices:'+r.id,r.title,'Megaphone']);
 if(name==='alerts'){
  seenNotices=db.notices.map(r=>r.id);document.querySelectorAll('.bell').forEach(b=>{b.querySelector('i')?.remove();b.setAttribute('aria-label','Notifications')});list.push(['tab:notices','All notices','Mail'])
 }
 const el=$('#menu');el.innerHTML='<h3>'+(name==='alerts'?'Notifications':esc(user.name))+'</h3>'+list.map(([a,l,i])=>action(a,l,i,'result')).join('');el.hidden=false
}
function changePassword(){
 const min = Cloud.minimumPasswordLength();
 modal('Change password',`<form id="pass" class="stack">
  <label>New password<input type="password" name="pw" required minlength="${min}" autocomplete="new-password" aria-describedby="pwHelp"></label>
  <p class="muted small" id="pwHelp">Use at least ${min} characters and at most 72 bytes. Choose a password you do not use elsewhere.</p>
  <label>Confirm password<input type="password" name="repeat" required minlength="${min}" autocomplete="new-password"></label>
  ${footer('Change password')}</form>`);
 $('#pass').onsubmit=async e=>{e.preventDefault();const f=e.target;if(f.pw.value!==f.repeat.value)return toast('The passwords do not match.');try{await Cloud.password(f.pw.value);closeModal();toast('Password changed.')}catch(err){toast(err.message)}}
}
// The one-time handoff belongs only to the currently open admin dialog.
function mayIssuePassword(r){
 return mode==='cloud'&&user?.role==='admin'&&!user.isSample&&!!r?.enabled&&!r.blocked&&
  r.id!==user.id&&!['admin','director'].includes(r.role)&&!!r.email;
}
function issuePassword(root,r,create,sample,summary,back,refresh,registration=null){
 const owner=user, dialog=$('#dialog');
 const allowed=()=>mode==='cloud'&&owner===user&&user?.role==='admin'&&!user.isSample&&
  root.isConnected&&dialog.open&&(create?!['admin','director'].includes(r.role):mayIssuePassword(r));
 if(!allowed())return;
 const call=create?'create-member':'reset-password',title=registration?(registration.newRecord?'Save and create account':'Create account'):create?'Create member':'Reset password';
 const min=['teacher','learner'].includes(r.role)?6:12;
 const identify=registration&&r.role==='parent'?'I verified this guardian’s identity, email, sign-in details and relationship to the selected child.':create?'I verified this person owns the email address'+(r.loginId||r.loginPhone?' and any sign-in ID or phone shown above':'')+' and checked their role and linked records.':
  'I verified the identity of the person who requested this reset and confirmed the account above.';
 root.innerHTML=`<h3>${title}</h3>${summary}
   <form class="stack issueLogin" autocomplete="off">
    <p class="explain">${create?'This creates a confirmed sign-in and grants the selected school access.':'This replaces their password, ends existing school sessions and removes their phone alert registrations. Two-step verification stays in place.'} Sign in again first if more than 30 minutes have passed.</p>
    <label>Default password<select name="method">
     <option value="auto">Generate a unique password automatically</option>
     <option value="manual">Choose a password myself</option>
    </select></label>
    <div class="chosenLogin stack" hidden>
     <div class="grid2"><label>New password<input type="password" name="initial" autocomplete="new-password" spellcheck="false" maxlength="72" disabled></label>
     <label>Confirm password<input type="password" name="confirmInitial" autocomplete="new-password" spellcheck="false" maxlength="72" disabled></label></div>
     <p class="muted small">Use at least ${min} characters and at most 72 bytes. Choose a different password for each person.</p>
    </div>
    <label class="identityCheck"><input type="checkbox" name="identity" required>${identify}</label>
    <label class="identityCheck"><input type="checkbox" name="delivery" required>I will share the password privately with this person or their verified guardian.</label>
    <p role="alert" class="issueError"></p>
    <div class="actions"><button type="button" class="btn goBack">Back</button><button type="submit" class="btn primary">${title}</button></div>
   </form>`;
 dialog.scrollTop=0;
 const form=root.querySelector('.issueLogin'),f=form.elements,err=form.querySelector('.issueError');
 const connected=()=>allowed()&&form.isConnected;
 let running=false;
 function clear(){f.initial.value='';f.confirmInitial.value=''}
 f.method.onchange=()=>{
  const auto=f.method.value==='auto';
  form.querySelector('.chosenLogin').hidden=auto;
  for(const x of [f.initial,f.confirmInitial]){x.disabled=auto;x.required=!auto}
  clear();err.textContent='';
  if(!auto)f.initial.focus();
 };
 form.querySelector('.goBack').onclick=()=>{if(!running&&connected()){clear();back()}};
 form.onsubmit=async event=>{
  event.preventDefault();event.stopPropagation();
  if(!connected()||running||!f.identity.checked||!f.delivery.checked)return;
  const manual=f.method.value==='manual';
  let password=manual?f.initial.value:'';
  if(manual){
    if(password!==f.confirmInitial.value){err.textContent='The passwords do not match.';return}
    if(!password.trim()||[...password].length<min||new TextEncoder().encode(password).length>72||password.includes('\0')){
      err.textContent='Use at least '+min+' characters and at most 72 bytes.';return
    }
  }
  const fields=create?{member:r}:{id:r.id,email:r.email,sample,revision:String(sample?r.revision:r._rev)};
  const prevent=e=>{e.preventDefault();e.stopImmediatePropagation()};
  const controls=[...dialog.querySelectorAll('input,select,button')].filter(x=>!x.disabled);
  running=true;dialog.addEventListener('cancel',prevent,true);
  controls.forEach(x=>x.disabled=true);form.setAttribute('aria-busy','true');
  err.textContent=create?'Creating account…':'Updating password…';
  clear();
  let result;
  try{
   if(registration){
     err.textContent='Checking the record and existing accounts…';
     if(!await registration.prepare(connected)||!connected())throw Error('Could not confirm the saved record.');
     err.textContent='Record saved. Creating account…';
   }
   const request=Cloud.schoolService(call,{...fields,verified:true,password});
   password='';
   result=await request;
   if(!connected())return;
   if(!result?.ok||!result.password||typeof result.password!=='string'||result.role!==r.role||
      result.email?.toLowerCase()!==r.email.trim().toLowerCase())throw Error();
   root.innerHTML=`<section class="panel pad stack loginReceipt">
    <h3>${registration?'School account created':create?'Member created':'Password reset'}</h3>
    <div><strong>${esc(r.name)}</strong><p>${esc(result.email)}</p>${memberLoginText(create?result:r)}</div>
    ${r.role==='learner'?'<p>Students sign in with their student ID and password. To change the ID, edit the linked student record.</p>':''}
    <p>This is the only time the school portal will show this password. Share it privately now. The member can change it anytime under Settings → Change password.</p>
    <label>Default password<input class="issuedPassword" readonly type="password" autocomplete="off" spellcheck="false" autocapitalize="none"></label>
    <div class="bar"><button type="button" class="btn revealIssued" aria-pressed="false">Show password</button><button type="button" class="btn copyIssued">Copy password</button></div>
    <p class="muted small" role="status">This screen clears after two minutes. Avoid copying on a shared device.</p>
    <div class="actions"><button type="button" class="btn primary finishIssue">Done</button></div></section>`;
   const receipt=root.querySelector('.loginReceipt'),field=receipt.querySelector('.issuedPassword'),
         show=receipt.querySelector('.revealIssued'),status=receipt.querySelector('[role=status]');
   field.value=result.password;
   result=null;
   const here=()=>allowed()&&receipt.isConnected;
   function mask(hidden){
     field.type=hidden?'password':'text';
     show.textContent=hidden?'Show password':'Hide password';
     show.setAttribute('aria-pressed',String(!hidden));
   }
   function clean(){
    clearTimeout(timer);field.value='';mask(true);
    dialog.removeEventListener('close',clean);
    document.removeEventListener('visibilitychange',hide);
    window.removeEventListener('pagehide',clean);
   }
   function hide(){if(document.hidden)mask(true)}
   function done(){const open=here();clean();if(open)refresh()}
   const timer=setTimeout(done,120000);
   dialog.addEventListener('close',clean,{once:true});
   document.addEventListener('visibilitychange',hide);
   window.addEventListener('pagehide',clean,{once:true});
   show.onclick=()=>{if(here())mask(field.type!=='password')};
   receipt.querySelector('.copyIssued').onclick=async()=>{
     if(!here())return;
     try{await navigator.clipboard.writeText(field.value);
      if(here())status.textContent='Copied. Clear the clipboard after sharing privately.'}
     catch{if(here())status.textContent='Clipboard unavailable. Choose Show password and copy it manually.'}
   };
   receipt.querySelector('.finishIssue').onclick=done;
   dialog.scrollTop=0;show.focus();
  }catch(error){
   if(!connected())return;
   f.identity.checked=false;f.delivery.checked=false;
   const conflict=error?.status===409;
   const message=error?.message;
   err.textContent=([400,401,403,409,428,429].includes(error?.status)&&typeof message==='string'&&message.length<=240)?
      message:'Could not confirm the change. Refresh the accounts before trying again. Sign out and back in if needed.';
   if(registration){
    const stage=registration.stage;
    if(stage==='review'){
      const detail=error?.status?err.textContent:message;
      err.textContent=(detail||'Check the account details.')+(registration.newRecord?' The record has not been saved.':'');
      return;
    }
    const uncertain=stage==='saving';
    const info=uncertain?'The record save could not be confirmed. Check the register before trying again. No login was requested.':
      'The record is saved. Account creation could not be confirmed. '+(stage==='creating'?err.textContent:'Check the saved details.')+' Reopen the saved record to check the account. Do not register the person again.';
    root.innerHTML='<div class="panel pad stack"><h3>'+ (uncertain?'Check the register':'Record saved')+'</h3><p role="alert">'+esc(info)+'</p><div class="actions">'+action('close','Close')+'</div></div>';
    return;
   }
   if(conflict){
    form.querySelector('[type=submit]').hidden=true;
    const button=form.querySelector('.goBack');button.textContent='Refresh accounts';button.onclick=refresh;
   }
  }finally{
   password='';result=null;running=false;
   dialog.removeEventListener('cancel',prevent,true);
   controls.forEach(x=>{if(x.isConnected)x.disabled=false});
   form.removeAttribute('aria-busy');
  }
 };
}
function canSetMemberLogin(){
 return mode==='cloud'&&user?.role==='admin'&&!user.isSample;
}
function canEditMemberLogin(r){
 return canSetMemberLogin()&&!!r?.id&&r.role!=='learner'&&typeof r.loginRev==='string'&&
   (r.id===user.id||!['admin','director'].includes(r.role));
}
function memberLoginText(r){
 if(!canSetMemberLogin()||!r.loginId)return '';
 if(r.role==='learner')return '<p class="small">Student ID <strong>'+esc(r.loginId)+'</strong></p>';
 return '<p class="small">Sign-in ID <strong>'+esc(r.loginId)+'</strong></p>'+
   (r.loginPhone?'<p class="small">Phone '+esc(r.loginPhone)+'</p>':'');
}
function memberMatches(r,role,query){
 const search=query.trim().toLowerCase();
 if(!search||[r.name,r.email,role].join(' ').toLowerCase().includes(search))return true;
 if(!canSetMemberLogin())return false;
 if(r.loginId?.toLowerCase().includes(search))return true;
 if(r.role==='learner')return false;
 const phone=search.replace(/[\s()-]/g,'').replace(/^00/,'+');
 return !!phone&&!!r.loginPhone&&(r.loginPhone.includes(phone)||r.loginPhone.replace(/^\+?256/,'0').includes(phone));
}
function memberLoginFields(r,assign=false){
 return `<div class="grid2">
   <label>Sign-in ID${assign?' (optional)':''}<input name="loginId" ${assign?'placeholder="Assign automatically"':'required'} value="${esc(r.loginId||'')}" maxlength="40" autocomplete="off" spellcheck="false" autocapitalize="none"></label>
   <label>Sign-in phone (optional)<input type="tel" name="loginPhone" value="${esc(r.loginPhone||'')}" maxlength="32" placeholder="07XX XXX XXX or +256…" autocomplete="off"></label>
  </div>
  <p class="small muted">Use a unique school ID such as STAFF-023. Only add a verified phone number used by this person alone.${assign?'':' Clear the phone field to remove phone sign-in.'}</p>
  <p class="issueError" role="alert"></p>`;
}
function normalMemberPhone(value){
 const phone=value.replace(/[\s()-]/g,'').replace(/^00/,'+');
 if(phone.startsWith('+256'))return /^\+256[1-9]\d{8}$/.test(phone)?phone:'';
 if(/^\+[1-9]\d{7,14}$/.test(phone))return phone;
 if(/^0[1-9]\d{8}$/.test(phone))return '+256'+phone.slice(1);
 if(/^[734]\d{8}$/.test(phone))return '+256'+phone;
 if(/^256[1-9]\d{8}$/.test(phone))return '+'+phone;
 return '';
}
function readMemberLogin(form,assign=false){
 const f=form.elements,loginId=f.loginId.value.trim(),phone=f.loginPhone.value.trim();
 const fail=(field,message)=>{form.querySelector('.issueError').textContent=message;field.focus();return null};
 if((loginId||!assign)&&!/^[a-zA-Z0-9][a-zA-Z0-9._-]{2,39}$/.test(loginId))
   return fail(f.loginId,'Use 3–40 letters, digits, dots, dashes or underscores. Start with a letter or digit.');
 if(normalMemberPhone(loginId))
   return fail(f.loginId,'This ID looks like a phone number. Add a letter prefix such as STAFF-.');
 const loginPhone=normalMemberPhone(phone);
 if(phone&&!loginPhone)
   return fail(f.loginPhone,'Enter a 10-digit local phone number or include the international code starting with +.');
 return assign&&!loginId&&!loginPhone?{}:{loginId,loginPhone};
}
function editMemberLogin(root,r,sample,back,refresh){
 const owner=user,dialog=$('#dialog');
 const current=()=>owner===user&&root.isConnected&&dialog.open&&canEditMemberLogin(r)&&(!sample||canManageSamples());
 if(!current())return;
 root.innerHTML=`<h3>Sign-in details</h3>
  <div class="panel pad stack loginIdentity"><strong>${esc(r.name)}</strong><span>${esc(r.email)}</span>
   <span class="small muted">School account · ${esc(r.role)}</span></div>
  <form class="stack issueLogin" autocomplete="off">
   <p class="explain">Changes apply at the next sign-in. The password, email and two-step verification stay the same.</p>
   ${memberLoginFields(r)}
   <label class="identityCheck"><input type="checkbox" name="identity" required>I checked this person’s identity and verified that the ID and any phone number entered belong to them.</label>
   <div class="actions"><button type="button" class="btn goBack">Cancel</button><button type="submit" class="btn primary">Save sign-in details</button></div>
  </form>`;
 dialog.scrollTop=0;
 const form=root.querySelector('form'),err=form.querySelector('.issueError'),cancel=form.querySelector('.goBack');
 const connected=()=>current()&&form.isConnected;
 let busy=false,stale=false;
 form.elements.loginId.focus();
 cancel.onclick=()=>{if(connected()&&!busy)(stale?refresh:back)()};
 form.oninput=e=>{
  if(e.target!==form.elements.identity){form.elements.identity.checked=false;err.textContent=''}
 };
 form.onsubmit=async e=>{
  e.preventDefault();e.stopPropagation();
  if(!connected()||busy||stale||!form.elements.identity.checked)return;
  const details=readMemberLogin(form);
  if(!details)return;
  busy=true;
  form.setAttribute('aria-busy','true');
  const controls=[...form.elements];
  controls.forEach(c=>c.disabled=true);
  err.textContent='';
  try{
   const result=await Cloud.members('signin',{id:r.id,loginRev:r.loginRev,...details,sample});
   if(!connected())return;
   if(!result?.ok||!result.loginId||typeof result.loginRev!=='string')throw Error();
   toast('Sign-in details saved.');
   await refresh();
  }catch(error){
   if(!connected())return;
   form.elements.identity.checked=false;
   stale=error.status!==400;
   err.textContent=[400,409].includes(error.status)&&error.message?error.message:'Could not confirm the change. Refresh the accounts before trying again.';
   if(stale)cancel.textContent='Refresh accounts';
  }finally{
   busy=false;
   form.removeAttribute('aria-busy');
   controls.forEach(c=>c.disabled=stale&&c!==cancel);
  }
 };
}
function resetMemberPassword(root,row,sample,back,refresh){
 if(!mayIssuePassword(row))return;
 const details='<div class="panel pad stack loginIdentity"><strong>'+esc(row.name)+'</strong><span>'+esc(row.email)+'</span>'+memberLoginText(row)+'<span class="small muted">'+
   'School account · '+esc(row.role==='learner'?'Student':row.role)+'</span></div>';
 issuePassword(root,row,false,sample,details,back,refresh);
}
// School account access is independent of the staff directory. Supabase Auth
// handles identity creation. The RPC verifies every request again on the server.
async function memberPanel() {
  const self = user, privileged = role => role === 'admin' || role === 'director';
  if (mode !== 'cloud' || !privileged(self?.role)) return toast('Sign in as an administrator or director to manage access.');
  const roles = {
    teacher:'Teacher', head:'Head teacher', deputy:'Deputy head teacher', studies:'Director of studies',
    bursar:'Bursar', matron:'Matron', nurse:'Nurse', storekeeper:'Storekeeper',
    transport:'Transport officer', parent:'Parent or guardian', learner:'Learner',
    admin:'Administrator', director:'Executive director'
  };
  const names = {grant:'Grant access',update:'Save changes',restore:'Restore access',suspend:'Suspend access',revoke:'Revoke access'};
  const messages = {grant:'School access granted.',update:'Account updated.',restore:'Account restored.',suspend:'School access suspended.',revoke:'School access revoked.'};
  const button = (action, label, cls='', pos='') => '<button type="button" class="btn '+cls+'" data-member="'+action+'" data-pos="'+pos+'">'+esc(label)+'</button>';
  const check = (key, val, label, checked, type='checkbox') =>
    '<label style="display:flex;gap:9px;align-items:center;padding:7px 0;font-weight:500;cursor:pointer">'+
    '<input style="width:17px;flex:none" type="'+type+'" name="'+key+'" value="'+esc(val)+'"'+(checked?' checked':'')+'>'+esc(label)+'</label>';
  const group = (title, contents) => '<div><h3>'+esc(title)+'</h3><div style="padding:5px 12px;margin-top:8px;border:1px solid var(--line);border-radius:10px;max-height:185px;overflow:auto">'+contents+'</div></div>';
  const studentLabel = s => [s.name,s.code,byId('classes',s.classId)?.name,isGraduateRow(s)?'Graduated':''].filter(Boolean).join(' · ');
  const byName = (a,b) => String(a.name).localeCompare(String(b.name));
  const reference = r => ({email:r.email,id:r.id,_rev:r._rev});
  let members=[], waiting=false, draft=null, query='', pending=null;
  modal('School accounts','<div id="schoolMembers" class="stack"><p role="status">Loading accounts…</p></div>',true);
  const root = $('#schoolMembers'), find = s => root.querySelector(s);
  const current = () => root.isConnected && user===self && mode==='cloud' && $('#dialog')?.open;
  function display(html) {
    root.innerHTML=html;
    $('#dialog').scrollTop=0;
  }
  // Use the same directory and search while keeping each account on its own
  // permission and revision path. Never grant cross-register assignments.
  function combinedDirectory(standard,linked) {
    if(!Array.isArray(standard)||!Array.isArray(linked)||
       linked.some(r=>!r?.id||!r.revision||typeof r.name!=='string'||typeof r.email!=='string'||
        typeof r.enabled!=='boolean'||!Array.isArray(r.classes)||!Array.isArray(r.children)||
        !['teacher','learner','parent'].includes(r.role)))
      throw Error('Refresh to load the complete list of accounts.');
    const result=[...standard.map(r=>({...r,linked:false})),...linked.map(r=>({...r,linked:true}))];
    if(new Set(result.map(r=>r.id)).size!==result.length)throw Error('An account appears twice. Refresh to check its access.');
    return result.sort(byName);
  }
  const unlinkedParent=r=>r.linked&&r.role==='parent'&&!r.children.length;
  async function send(action, body={}, linked=false) {
    if (waiting || !current()) return;
    waiting=true;
    root.setAttribute('aria-busy','true');
    root.querySelectorAll('button').forEach(b=>b.disabled=true);
    try {
      let standard,assigned;
      if(action==='list'){
        [standard,assigned]=await Promise.all([Cloud.members('list'),canManageSamples()?Cloud.samples():[]]);
      }else if(linked){
        if(!canManageSamples()||!['restore','suspend'].includes(action))throw Error('Refresh the account list.');
        standard=members.filter(r=>!r.linked);
        assigned=await Cloud.sampleAccess(body);
        if(!Array.isArray(assigned)||!assigned.some(r=>r.id===body.id&&r.enabled===body.enabled))
          throw Error('Refresh to check whether the account changed.');
      }else{
        standard=await Cloud.members(action,body);
        assigned=members.filter(r=>r.linked);
      }
      if(!current())return;
      members=combinedDirectory(standard,assigned);
      if(action!=='list')query='';
      list();
      if(messages[action])toast(messages[action]);
    } catch(error) {
      if(!current())return;
      const message=error.code==='PGRST202'?'The account service is unavailable. Contact the project owner.':error.message;
      if(action==='list') display('<p role="alert">'+esc(message)+'</p><div>'+button('refresh','Retry')+'</div>');
      else {
        root.querySelectorAll('button').forEach(b=>b.disabled=false);
        find('[data-member-error]').textContent=message;
        if(error.status===409) {
          find('[data-member=confirm]').disabled=true;
          find('[data-member-error]').insertAdjacentHTML('beforeend',' '+button('refresh','Refresh accounts','small'));
        }
      }
    } finally {
      waiting=false;
      root.removeAttribute('aria-busy');
    }
  }
  function list() {
    draft=null; pending=null;
    display('<div class="bar between"><h3>'+members.length+' school account'+(members.length===1?'':'s')+'</h3><div class="bar">'+
      button('refresh','Refresh','small')+button('new','Grant access',self.role==='admin'?'small':'primary')+
      (self.role==='admin'?button('create','Create member','primary'):'')+'</div></div>'+
      '<input type="search" id="memberSearch" aria-label="Find account" placeholder="Search by name, email'+(canSetMemberLogin()?', ID, phone':'')+' or role" value="'+esc(query)+'">'+
      '<div id="memberList"></div><p class="muted small">'+(self.role==='admin'?'Create teacher, learner and parent accounts on their registration forms or open a record and choose Set up account. Use Create member for other staff. ':'')+'Use Grant access for an existing, confirmed Supabase account. This is required for administrators and executive directors. Changing school access leaves the sign-in account intact.</p>');
    drawRows();
  }
  function drawRows() {
    const rows=members.map((r,i)=>{
      if(!memberMatches(r,[roles[r.role],r.role==='learner'?'Student':'',...(r.linked?[...r.classes,...r.children]:[])].join(' '),query))return '';
      const status=r.blocked?badge('Auth blocked','red'):r.enabled?badge('Active'):badge('Suspended','amber');
      const verification=r.linked?[...r.classes,
        ...(r.role==='parent'?['Linked students · '+(r.children.join(', ')||'None')]:[])].join(' · '):
        r.enrolled?'Authenticator verified':r.requireMfa?'Authenticator required':'Password sign-in';
      let controls='';
      if(r.id!==self.id){
        if(!r.linked)controls=button('edit','Manage','small',i);
        else if(r.enabled||!unlinkedParent(r))controls=button('access',r.enabled?'Suspend access':'Restore access','small',i);
        if(r.linked&&canSetMemberLogin())controls+=button('delete','Delete user','small danger',i);
      }
      return '<div class="bar between" style="padding:14px 0;border-bottom:1px solid var(--line)"><div style="min-width:0;overflow-wrap:anywhere;flex:1 1 200px">'+
        '<strong>'+esc(r.name)+'</strong> '+(r.id===self.id?badge('You','blue'):'')+'<p class="muted small">'+esc(r.email)+'</p>'+memberLoginText(r)+'</div>'+
        '<div style="flex:1 1 165px"><strong>'+esc(roles[r.role]||r.role)+'</strong><p class="muted small">'+esc(verification)+'</p>'+status+'</div>'+
        '<div class="bar" style="flex:1 1 255px;gap:8px">'+controls+
        (canEditMemberLogin(r)?button('signin','Sign-in details','small',i):'')+(mayIssuePassword(r)?button('reset','Reset password','small',i):'')+'</div></div>';
    }).join('');
    find('#memberList').innerHTML=rows||'<div class="empty">No accounts match your search.</div>';
  }
  function edit(record, values=record, creating=false) {
    if(record?.linked||(creating&&self.role!=='admin'))return;
    draft=record;
    const v=values||{role:'',name:'',email:'',classIds:[],subjects:[],studentIds:[],requireMfa:false};
    const options=Object.entries(roles).filter(([key])=>!creating||(!privileged(key)&&!['teacher','learner','parent'].includes(key))).map(([key,label])=>'<option value="'+key+'"'+(v.role===key?' selected':'')+'>'+esc(label)+'</option>').join('');
    display('<div class="bar between"><h3>'+(record?'Manage access':creating?'Create member':'Grant school access')+'</h3>'+button('list','All accounts','small')+'</div>'+
      '<form class="stack" autocomplete="off"><div class="grid2"><label>'+(creating?'Member email':'Confirmed email')+'<input type="email" required name="email" maxlength="320" value="'+esc(v.email)+'"'+(record?' readonly':'')+'></label>'+
      '<label>Display name<input name="name" required maxlength="100" value="'+esc(v.name)+'"></label></div>'+
      '<label>School role<select required name="role"><option value="">Choose a role</option>'+options+'</select></label>'+
      (!record&&canSetMemberLogin()?'<div id="memberLogin"></div>':'')+
      '<div class="stack" id="memberLinks"></div><div id="memberFactor"></div>'+
      (record&&!record.enabled?'<p class="muted">Saving changes keeps this account suspended until you restore it.</p>':'')+
      '<div class="actions">'+button('list','Cancel')+'<button type="submit" class="btn primary">Review access</button></div></form>'+
      (record?'<div class="bar between" style="padding-top:15px;border-top:1px solid var(--line)">'+
        button(record.enabled?'suspend':'restore',record.enabled?'Suspend access':'Restore access')+button('revoke','Revoke access','danger')+'</div>':
        creating?'<p class="muted small">Review the assigned access, then generate a password or choose one yourself.</p>':
        '<p class="muted small">Use the verified email shown under Authentication → Users in Supabase. This preserves the existing password.</p>'));
    const form=find('form'), role=form.elements.role;
    const checked = key => [...form.querySelectorAll('input[name="'+key+'"]:checked')].map(el=>el.value);
    function subjects(selected,initial=false) {
      const chosen=checked('classes');
      const boxes=db.classes.filter(c=>!sampleRow(c)&&chosen.includes(c.id)).map(c=>{
        const options=[...new Set(String(c.subjects||'').split(',').map(t=>t.trim()).filter(t=>t&&t!=='*'))].sort();
        return group('Subjects · '+esc(c.name),options.map(t=>{
          const key='@'+c.id+'/'+t;
          return check('subjects',key,t,selected.includes(key)||(initial&&chosen.length===1&&selected.includes(t)));
        }).join('')||'<p class="muted">No subjects in this class yet.</p>');
      });
      find('#memberSubjects').innerHTML=boxes.join('')||'<p class="muted small">Select a class to choose subjects.</p>';
    }
    find('#memberFactor').innerHTML=check('mfa','yes','Require an authenticator for this account',v.requireMfa)+
      '<p class="muted small">'+(record?.enrolled?'This member already uses an authenticator. Clearing this box keeps it active.':'Leave this unchecked to let the member choose two-step verification in Settings.')+'</p>';
    function links() {
      const kind=role.value;
      const sensitive=['admin','director','head','deputy','nurse','bursar'].includes(kind);
      const login=find('#memberLogin');
      if(login){
        if(!kind||kind==='learner')setContents(login);
        else if(!login.firstChild)login.innerHTML='<div class="stack">'+memberLoginFields(v,true)+'</div>';
      }
      const box=find('#memberLinks');
      if(kind==='teacher') {
        box.innerHTML=group('Assigned classes',db.classes.filter(c=>!sampleRow(c)).map(c=>check('classes',c.id,c.name,v.classIds?.includes(c.id))).join('')||'<p>Create a class first.</p>')+
          '<div id="memberSubjects"></div><p class="small muted">Select the subjects this teacher marks in each class. Leaving them blank prevents mark entry. To enable report printing, match the teacher’s account email in the staff directory and assign that staff member as class teacher in Classes.</p>';
        subjects(v.subjects||[],true);
      } else if(kind==='parent'||kind==='learner') {
        box.innerHTML='<p class="muted">'+(kind==='learner'?'Choose this learner’s own record. They will sign in with the student ID on that record and their password.':'Verify each guardian relationship before granting access.')+'</p>'+
          '<input type="search" id="memberStudentSearch" placeholder="Find a student or admission number" aria-label="Find student">'+
          group('Linked students',db.students.filter(s=>!sampleRow(s)&&(!isGraduateRow(s)||(record?.role===kind&&record.studentIds?.includes(s.id)))).sort(byName).map(s=>check('students',s.id,studentLabel(s),v.studentIds?.includes(s.id),kind==='learner'?'radio':'checkbox')).join('')||'<p>Register a student first.</p>');
      } else box.innerHTML=sensitive?'<p class="muted">This role gives access to confidential school records. We recommend two-step verification.</p>':'';
    }
    links();
    form.onchange=e=>{
      if(e.target===role)links();
      if(e.target.name==='classes')subjects(checked('subjects'));
    };
    form.oninput=e=>{
      if(e.target.id==='memberStudentSearch')form.querySelectorAll('input[name=students]').forEach(el=>{
        const label=el.closest('label');
        label.style.display=label.textContent.toLowerCase().includes(e.target.value.trim().toLowerCase())?'flex':'none';
      });
    };
    form.onsubmit=e=>{
      e.preventDefault(); e.stopPropagation();
      const body={...(record?reference(record):{}),email:form.elements.email.value.trim(),name:form.elements.namedItem('name').value.trim(),
        role:role.value,classIds:checked('classes'),subjects:checked('subjects'),studentIds:checked('students'),requireMfa:form.elements.mfa.checked};
      if(body.role==='teacher'&&body.classIds.length===1){
        const prefix='@'+body.classIds[0]+'/';
        body.subjects=body.subjects.map(v=>v.startsWith(prefix)&&!v.slice(prefix.length).startsWith('@')?v.slice(prefix.length):v);
      }
      if(!body.name)return toast('Enter a display name.');
      if(!record&&members.some(r=>r.email?.toLowerCase()===body.email.toLowerCase()))return toast('Choose Manage on the existing account.');
      if(body.role==='teacher'&&!body.classIds.length)return toast('Select at least one assigned class.');
      if(['parent','learner'].includes(body.role)&&!body.studentIds.length)return toast('Select a student to link.');
      if(body.studentIds.some(id=>graduateId(id)&&!(record?.role===body.role&&record.studentIds?.includes(id))))return toast('Choose a current learner for a new account link.');
      if(!record&&body.role!=='learner'&&canSetMemberLogin()){
        const login=readMemberLogin(form,true);
        if(!login)return;
        Object.assign(body,login);
      }
      review(record?'update':creating?'create':'grant',body);
    };
  }
  function review(action,body) {
    if(draft?.linked){
      const r=draft;
      if(!canManageSamples()||r.id===self.id||!['restore','suspend'].includes(action)||
         (action==='restore'&&unlinkedParent(r)))return;
      pending={action,linked:true,body:{id:r.id,revision:r.revision,enabled:action==='restore'}};
      display('<h3>'+esc(names[action])+'</h3><p>'+esc(r.name)+' · '+esc(roles[r.role])+'</p><p class="small">'+esc(r.email)+'</p>'+
        '<p>'+(r.enabled?'This user will lose school access. Their assignments will stay in place.':'This user will regain access under their existing role and assignments.')+'</p>'+
        '<p role="alert" data-member-error style="color:var(--red)"></p><div class="actions">'+button('list','Cancel')+
        button('confirm',names[action],r.enabled?'danger':'primary')+'</div>');
      return;
    }
    pending={action,body};
    const v=body.role?body:draft;
    const details=[
      ['Email',v.email],['Name',v.name],['Role',roles[v.role]],
      ...(['create','grant','update'].includes(action)&&v.role==='learner'?[
        ['Student sign-in','Student ID '+(byId('students',v.studentIds[0])?.code||'on the linked record')+' and password']
      ]:[]),
      ...(['create','grant'].includes(action)&&v.role!=='learner'&&canSetMemberLogin()?[
        ['Sign-in ID',v.loginId||'Assigned automatically'],['Sign-in phone',v.loginPhone||'None']
      ]:[]),
      ...(v.role==='teacher'?[
        ['Classes',v.classIds.map(id=>byId('classes',id)?.name||id).join(', ')],
        ['Subjects',v.subjects.map(item=>{
          const i=item.indexOf('/');
          return item.startsWith('@')&&i>1?(byId('classes',item.slice(1,i))?.name||'Class')+' · '+item.slice(i+1):item;
        }).join(', ')||'No mark entry']
      ]:[]),
      ...(['parent','learner'].includes(v.role)?[['Students',v.studentIds.map(id=>{
        const s=byId('students',id);return s?studentLabel(s):id;
      }).join(', ')]]:[]),
      ['Authenticator',v.requireMfa?'Required':draft?.enrolled?'Already enabled':'Optional']
    ];
    if(action==='create'){
      const summary='<div class="panel pad stack loginIdentity">'+details.map(([k,val])=>'<div class="bar between"><span class="muted small">'+esc(k)+'</span><strong>'+esc(val)+'</strong></div>').join('')+'</div>';
      pending=null;
      return issuePassword(root,body,true,false,summary,()=>edit(null,body,true),()=>{query='';return send('list')});
    }
    const text={
      revoke:'School access and assignments will be removed. The Supabase Auth account remains.',
      suspend:'This person will lose access to shared school records. Their assignments will be retained.',
      restore:'This person will regain access under the saved role and assignments.',
      update:draft?.enabled?'Check the role and linked records before saving.':'These changes keep the account suspended.',
      grant:'Confirm that this email and the selected access belong to the same person.'
    }[action];
    display('<h3>'+esc(names[action])+'</h3><p>'+esc(text)+'</p><div class="panel pad stack">'+
      details.map(([k,val])=>'<div class="bar between"><span class="muted small">'+esc(k)+'</span><strong style="overflow-wrap:anywhere">'+esc(val)+'</strong></div>').join('')+
      '</div>'+(action==='grant'&&(v.loginId||v.loginPhone)?check('ownership','yes','I verified that the sign-in ID and any phone number entered belong to this person.',false):'')+
      '<p role="alert" data-member-error style="color:var(--red)"></p><div class="actions">'+button('back','Back')+
      button('confirm',names[action],['suspend','revoke'].includes(action)?'danger':'primary')+'</div>');
  }
  root.oninput=e=>{if(e.target.id==='memberSearch'){query=e.target.value;drawRows();}};
  root.onclick=async e=>{
    const b=e.target.closest('[data-member]');
    if(!b||waiting||!current()||!root.contains(b))return;
    const key=b.dataset.member;
    if(key==='refresh')return send('list');
    if(key==='list')return list();
    if(key==='new')return edit(null);
    if(key==='create'&&self.role==='admin')return edit(null,null,true);
    if(['signin','reset','edit','access','delete'].includes(key)){
      const r=members[Number(b.dataset.pos)];
      if(!r||(r.linked&&!canManageSamples()))return;
      if(key==='signin')return editMemberLogin(root,r,r.linked,list,()=>{query='';return send('list')});
      if(key==='reset')return resetMemberPassword(root,r,r.linked,list,()=>send('list'));
      if(r.id===self.id)return;
      if(key==='edit'&&!r.linked)return edit(r);
      if(!r.linked)return;
      if(key==='access'){
        draft=r;
        return review(r.enabled?'suspend':'restore');
      }
      if(key==='delete'&&canSetMemberLogin()){
        waiting=true;
        try{await deleteSchoolUser({id:r.id,revision:String(r.revision)},'settings')}
        catch(error){if(user===self)toast(error.message||'Refresh the account list and try again.')}
        finally{waiting=false}
      }
      return;
    }
    if(key==='back'&&pending)return edit(draft,pending.body.role?pending.body:draft);
    if(key==='confirm'&&pending){
      if(pending.action==='grant'&&(pending.body.loginId||pending.body.loginPhone)&&!find('[name=ownership]')?.checked){
        find('[data-member-error]').textContent='Verify the sign-in details before granting access.';
        return find('[name=ownership]')?.focus();
      }
      return send(pending.action,pending.body,pending.linked);
    }
    if(draft&&['suspend','restore','revoke'].includes(key))review(key,reference(draft));
  };
  return send('list');
}
const Promotions = (() => {
 const permitted=()=>mode==='cloud'&&user?.role==='admin'&&!user.isSample&&can('students')&&can('conduct');
 const visible=()=>mode==='cloud'&&!!user&&!user.isSample&&sees('students')&&['admin','director','head','deputy'].includes(user.role);
 const classes=()=>db.classes.filter(c=>!sampleRow(c));
 const active=()=>db.students.filter(p=>p.status==='Active'&&!sampleRow(p));
 const rankLabels=['C1','C2','C3','P1','P2','P3','P4','P5','P6','P7'];
 function level(c){
   if(!c)return -1;
   for(const value of [c.levelName,c.name]){
     let s=String(value||'').toLowerCase().trim().replace(/[. _()-]+/g,'');
     if(!s)continue;
     if(/^(baby(class)?|classone|nurseryc1|nursery1|c1)[a-z]?$/.test(s))return 0;
     if(/^(middle(class)?|classtwo|nurseryc2|nursery2|c2)[a-z]?$/.test(s))return 1;
     if(/^(top(class)?|classthree|nurseryc3|nursery3|c3)[a-z]?$/.test(s))return 2;
     const m=s.match(/^(?:p|primary)([1-7]|one|two|three|four|five|six|seven)(?:[a-z]|east|west|north|south|red|blue|green|p[1-7])?$/);
     if(m)return 2+(Number(m[1])||['','one','two','three','four','five','six','seven'].indexOf(m[1]));
   }
   return -1;
 }
 const rank=id=>level(byId('classes',id));
 const ordered=()=>classes().sort((a,b)=>level(a)-level(b)||a.name.localeCompare(b.name));
 const orderedStudents=()=>active().sort((a,b)=>rank(a.classId)-rank(b.classId)||a.name.localeCompare(b.name));
 const defaultYear=()=>String(Math.min(+currentYear()+1,Math.max(+currentYear(),Number(config().year)+(config().term==='Term 3'?1:0))));
 const currentYear=()=>today().slice(0,4);
 const nameOf=p=>p.name+' · '+p.code;
 const available=(p,y)=>Number(p.promotionYear||0)<Number(y)&&(!p.date||Number(p.date.slice(0,4))<Number(y));
 function destinations(p){
   const n=rank(p.classId);
   if(n<0)return [];
   if(n===9)return [['graduated','Past learners']];
   return ordered().filter(c=>level(c)===n+1).map(c=>[c.id,c.name]);
 }
 function plan(year,moves,expand=false,modeName='promote'){
   if(!permitted())throw Error('Only the school administrator can make these changes.');
   const demote=modeName==='demote',restore=modeName==='restore';
   if(!['promote','demote','restore'].includes(modeName)||!Array.isArray(moves)||!moves.length||((demote||restore)&&moves.length!==1))throw Error('Check the learner selection.');
   if(!/^20\d\d$/.test(year)||Number(year)<Number(currentYear())||Number(year)>Number(currentYear())+1)throw Error('Check the target school year.');
   const rooms=classes(),census=new Map(rooms.map(c=>[c.id,0]));
   for(const p of active())if(census.has(p.classId))census.set(p.classId,census.get(p.classId)+1);
   const seen=new Set(),batch=uid(),date=today();
   const entries=moves.map(move=>{
     const p=byId('students',move.id),from=byId('classes',move.from),to=byId('classes',move.to);
     if(!p||sampleRow(p)||seen.has(move.id)||!from||sampleRow(from)||!p._rev||p._rev!==move.rev||p.classId!==move.from||
        p.status!==(restore?'Graduated':'Active'))throw Error('A learner record changed. Refresh and review the selection.');
     seen.add(p.id);
     const n=level(from),graduate=move.to==='graduated';
     if(n<0||(!graduate&&(!to||sampleRow(to)||level(to)<0)))throw Error('Choose a valid destination class for '+p.name+'.');
     if(restore){
       if(n!==9||graduate||to.id!==from.id)throw Error('Only a completed P7 record can be returned to its original class.');
     }else if(demote){
       if(graduate||level(to)>=n)throw Error('Choose a lower class.');
       if(!String(move.reason||'').trim())throw Error('Enter the reason for changing class.');
     }else{
       if(!available(p,year))throw Error(p.name+' is already placed for this year.');
       if(graduate?n!==9:level(to)!==n+1)throw Error('Check the next class or P7 completion for '+p.name+'.');
     }
     if(graduate&&((db.boarding||[]).some(r=>r.studentId===p.id&&r.status==='In residence')||(db.transport||[]).some(r=>r.studentId===p.id&&r.status==='Active')))
       throw Error('Close the active boarding or transport allocation for '+p.name+' before completing P7.');
     if(!restore)census.set(from.id,census.get(from.id)-1);
     if(!graduate)census.set(to.id,census.get(to.id)+1);
     const transition=restore?'Reinstatement':demote?'Demotion':graduate?'Graduation':'Promotion';
     const target=graduate?'Past learners':to.name;
     const record={...p,classId:graduate?from.id:to.id,status:graduate?'Graduated':'Active'};
     if(record.classId!==p.classId)record.classChangedOn=date;
     if(restore){
       record.completionYear='';record.promotionYear=p.beforeGraduationYear||'';record.beforeGraduationYear='';
     }else if(!demote){
       record.promotionYear=year;
       if(graduate){record.completionYear=String(Number(year)-1);record.beforeGraduationYear=p.promotionYear||''}
     }
     const label=graduate?'P7 completed in '+record.completionYear:restore?'Returned to the active register':demote?'Demotion':'Promotion to '+year;
     const log={id:uid(),studentId:p.id,date,type:'Status change',transition,batch,year,fromClassId:from.id,toClassId:graduate?'':to.id,
       details:label+' · '+(restore?'Past learners':from.name)+' → '+target+(demote?' · '+move.reason.trim().slice(0,240):'')};
     return {p,record,log,n,target,from,graduate};
   }).sort((a,b)=>b.n-a.n||a.p.name.localeCompare(b.p.name));
   const needs=[],changes=[];
   for(const room of rooms){
     const required=census.get(room.id);
     if(!entries.some(e=>!e.graduate&&e.record.classId===room.id)||required<=Number(room.capacity))continue;
     if(room.capacityBasis!=='Imported register count'||!can('classes'))throw Error(room.name+' needs '+required+' places but has '+room.capacity+'. Check capacity in Classes or change the selection.');
     needs.push({id:room.id,name:room.name,previous:room.capacity,required,rev:room._rev});
     if(expand)changes.push({kind:'classes',record:{...room,capacity:required,capacityBasis:'Confirmed during class movement'}});
   }
   if(!needs.length||expand)for(const e of entries)changes.push({kind:'students',record:e.record},{kind:'conduct',record:e.log});
   if(changes.length>2500)throw Error('Choose fewer learners for this group.');
   return {entries,changes,needs};
 }
 let state;
 const viewId=()=>user.id+'|'+user.role+'|'+scopeVersion;
 const click=(cmd,text,id='',primary=false)=>'<button type="button" class="btn '+(primary?'primary':'small')+'" data-pr="'+cmd+'" data-pid="'+esc(id)+'">'+esc(text)+'</button>';
 const select=(key,title,items,value)=>'<label>'+esc(title)+'<select data-pref="'+key+'">'+options(items,value)+'</select></label>';
 const setRow=(p,to)=>({id:p.id,from:p.classId,rev:p._rev,to});
 const streamOf=p=>{
   const rec=(db.feeimports||[]).find(r=>r.studentId===p.id&&r.classId===p.classId);
   const tag=p.sourceClass||rec?.sourceClass||'';
   return !p.promotionYear&&!p.classChangedOn&&level({name:tag})===rank(p.classId)?(tag.match(/^([PC]\.?)\d([A-Z])$/i)?.[2]||''):'';
 };
 function classLabel(p){
   const stream=streamOf(p);
   return classNameOf(p.classId)+(stream?' · '+stream:'');
 }
 const keyFor=(p)=>[p.name,p.code,classLabel(p)].join(' ').toLowerCase();
 const archived=()=>db.students.filter(p=>p.status==='Graduated'&&!sampleRow(p)).sort((a,b)=>String(b.completionYear||'').localeCompare(String(a.completionYear||''))||a.name.localeCompare(b.name));
 const currentRows=()=> (state.tab==='past'?archived():orderedStudents()).filter(p=>
   (!state.classId||p.classId===state.classId)&&(!state.q||keyFor(p).includes(state.q.trim().toLowerCase()))&&
   (state.tab!=='past'||!state.endYear||p.completionYear===state.endYear)&&
   (state.tab!=='details'||!state.missing||(state.missing==='either'?(!p.gender||!p.category):!p[state.missing])));
 const realTab=tab=>!permitted()?'past':['past','details'].includes(tab)?tab:'move';
 function page(params={}){
   if(!visible())return '';
   if(!state||state.key!==viewId()||params.tab){
     state={key:viewId(),tab:realTab(params.tab),year:defaultYear(),chosen:new Map(),targets:new Map(),edits:new Map(),q:'',classId:'',endYear:'',missing:''};
     if(params.single&&state.tab==='move'){
       const p=byId('students',params.single);
       if(p&&p.status==='Active'&&!sampleRow(p)){
         state.classId=p.classId;state.q=p.code;
         const opts=destinations(p);
         if(available(p,state.year)&&opts.length===1)choose(p,opts[0][0]);
       }
     }
   }
   const a=state,move=a.tab==='move',past=a.tab==='past',details=a.tab==='details';
   const tabs=[['move','Promote learners'],['details','Learner details'],['past','Past learners']].filter(([k])=>permitted()||k==='past');
   const years=[currentYear(),String(Number(currentYear())+1)];
   const text=move?'Choose the learners who are ready to move. Anyone left unselected stays in their current class.':
     past?'P7 completers stay on file with their original student IDs. Select a name to see their details and history.':
     'Tick one option in each pair. Tap it again to clear it. You can change classes before you review and save all your edits.';
   return '<div id="promotionPanel" class="stack pr">'+pageHead('Promotions',text,action('go:students','Students','UsersRound'))+
     '<div class="tabs">'+tabs.map(([k,label])=>'<button type="button" class="'+(k===a.tab?'active':'')+'" data-pr="tab" data-pid="'+k+'" aria-pressed="'+(k===a.tab)+'">'+label+'</button>').join('')+'</div>'+
     (move?'<section class="panel pad pr-head">'+select('year','Promote into',years.map(y=>[y,'School year '+y]),a.year)+'<div><h3>Automatic class placement</h3><p class="small muted">C1 → C2 → C3 → P1 through P7. Select only the P7 learners who completed '+(Number(a.year)-1)+'. Their records move to Past learners. Changes take effect as soon as you approve them. The school calendar stays unchanged.</p></div></section>':'')+
     '<section class="panel pr-panel"><div class="pr-filter"><label>Find a learner<input type="search" placeholder="Name or Student ID" id="prSearch" value="'+esc(a.q)+'"></label>'+
     select('classId',past?'Final class':'Current class',[['','All classes'],...ordered().filter(c=>!past||level(c)===9).map(c=>[c.id,c.name])],a.classId)+
     (past?select('endYear','Completion year',[['','All years'],...new Set(archived().map(p=>p.completionYear).filter(Boolean))],a.endYear):'')+
     (details?select('missing','Show',[['','All learners'],['either','Either detail missing'],['gender','Missing gender'],['category','Missing day or boarding']],a.missing):'')+'</div>'+
     '<div id="prContent">'+content()+'</div></section></div>';
 }
 const choose=(p,value)=>{
   let choices=destinations(p);
   if(!choices.some(([k])=>k===value))return;
   state.targets.set(p.id,value);state.chosen.set(p.id,setRow(p,value));
 };
 function detailsCount(){
   const people=active(),missing=k=>people.filter(p=>!(state.edits.get(p.id)||p)[k]).length;
   return '<strong>'+state.edits.size+' changed</strong><span>Still blank across the school · Gender '+missing('gender')+' · Day or boarding '+missing('category')+'</span>';
 }
 function content(){
   const a=state,rows=currentRows(),move=a.tab==='move',past=a.tab==='past';
   const selected=[...a.chosen.values()],grads=selected.filter(x=>x.to==='graduated').length;
   const tools=move?'<div class="bar">'+click('select','Select eligible C1–P6')+
     (rows.some(p=>rank(p.classId)===9)?click('finish','Select P7 completers'):'')+click('clear','Clear selection')+'</div>':'';
   let summary=move?'<strong>'+selected.length+' selected</strong><span>Promote '+(selected.length-grads)+' · Complete P7 '+grads+'</span>':past?
     '<strong>'+rows.length+' past learner'+(rows.length===1?'':'s')+'</strong>':detailsCount();
   const buttons=past?'':move?click('review','Review selection','',true):click('confirmDetails','Review changes','',true);
   const line=(p,i)=>{
     const checked=a.chosen.has(p.id),opts=destinations(p),target=a.targets.get(p.id)||(opts.length===1?opts[0][0]:'');
     const canPick=available(p,a.year)&&opts.length>0,edited=a.edits.get(p.id)||p;
     const label='<div><strong>'+esc(p.name)+'</strong><small>'+esc(p.code)+'</small></div>';
     let left=past?'<button type="button" class="pr-name" data-act="view:students:'+esc(p.id)+'">'+label+'</button>':move?
       '<label class="pr-check"><input type="checkbox" aria-label="Select '+esc(p.name)+'" data-pick="'+esc(p.id)+'" '+(checked?'checked ':'')+(canPick&&target?'':'disabled')+'>'+label+'</label>':label;
     let right;
     if(past)right='<span>'+esc(p.completionYear||'Year unrecorded')+'</span>'+action('view:students:'+p.id,'View details','','btn small');
     else if(move){
       let dst=!available(p,a.year)?'Already placed':!opts.length?'Check class level':opts.length===1?esc(opts[0][1]):
         '<select aria-label="Destination for '+esc(p.name)+'" data-to="'+esc(p.id)+'">'+options([['','Select stream'],...opts],target)+'</select>';
       right='<div class="pr-target">'+dst+'</div><div>'+(checked?badge(target==='graduated'?'Complete P7':'Promote',target==='graduated'?'blue':'green'):badge('Stay','gray'))+'</div>';
     }else{
       const field=(k,items)=>'<div class="pr-pair" role="group" aria-label="'+(k==='gender'?'Gender':'Day or boarding')+' for '+esc(p.name)+'">'+items.map(value=>
         '<label><input type="checkbox" data-person="'+esc(p.id)+'" data-attribute="'+k+'" value="'+value+'" aria-label="'+esc(p.name)+' · '+value+'" '+(edited[k]===value?'checked':'')+'>'+value+'</label>').join('')+'</div>';
       right=field('gender',['Male','Female'])+field('category',['Day','Boarding']);
     }
     return '<div class="pr-row'+((move&&checked)||a.edits.has(p.id)?' pr-selected':'')+'">'+left+'<span class="pr-room">'+esc(classLabel(p))+'</span>'+right+'</div>';
   };
   const count=rows.length+' shown';
   return '<div class="pr-summary"><div id="prCount" data-study-form="placement" aria-live="polite"'+(a.edits.size||a.chosen.size?' data-edited="1"':'')+'>'+summary+'</div>'+buttons+'</div>'+
     '<div class="pr-tools">'+tools+'<span class="muted small">'+count+'</span></div>'+
     '<div class="pr-grid'+(a.tab==='details'?' pr-details':'')+'"><div class="pr-row pr-heading"><span>Learner</span><span>Class</span><span>'+(move?'Next class':past?'Completed':'Gender')+'</span><span>'+(move?'Decision':past?'Record':'Day or boarding')+'</span></div>'+
     (rows.length?rows.map(line).join(''):'<p class="empty">'+(past?'No past learners to display.':'No learners match these filters.')+'</p>')+'</div>';
 }
 function redraw(){
   const box=$('#prContent');if(!box)return;
   const y=box.querySelector('.pr-grid')?.scrollTop||0;
   box.innerHTML=content();box.querySelector('.pr-grid').scrollTop=y;
 }
 function alertText(msg){toast(msg)}
 function modalSubmit(title,body,button,build,done){
   const owner=user,version=scopeVersion;
   modal(title,'<form id="reviewMoves" class="stack pr">'+body+
     '<p role="alert" class="pr-error"></p><div class="actions">'+action('close','Cancel')+'<button type="submit" class="btn primary">'+esc(button)+'</button></div></form>',true);
   const form=$('#reviewMoves'),send=form.querySelector('[type=submit]');
   form.onsubmit=async e=>{
     e.preventDefault();if(busy||send.disabled||!form.isConnected)return;
     const dialog=$('#dialog'),err=form.querySelector('.pr-error'),cancel=ev=>{ev.preventDefault();ev.stopImmediatePropagation()};
     try{
       if(!permitted()||owner!==user||scopeVersion!==version||enforceIdle())throw Error('Refresh the register and review these changes again.');
       const changes=build(form);
       if(!changes.length)throw Error('No changes selected.');
       send.disabled=true;
       dialog.addEventListener('cancel',cancel,true);
       const close=[...dialog.querySelectorAll('button[data-act="close"]')];
       close.forEach(b=>b.disabled=true);
       err.textContent='Saving changes…';
       try{
         const ok=await commit(changes,'');
         if(!ok){err.textContent='Save was not confirmed. Refresh the register and check it before trying again.';return}
         if(owner===user&&scopeVersion===version){
           if(state){state.edits.clear();state.chosen.clear();state.targets.clear()}
           if(route==='promotions')render();
           toast(done);
         }
       }finally{dialog.removeEventListener('cancel',cancel,true);close.forEach(b=>b.disabled=false)}
     }catch(ex){err.textContent=ex.message;send.disabled=false}
   };
 }
 function review(year,moves,modeName='promote'){
   const x=plan(year,moves,false,modeName);
   const n=x.entries.filter(e=>e.graduate).length;
   const head=modeName==='demote'?'Demote learner':modeName==='restore'?'Return learner to P7':'Review promotions';
   const summary=modeName==='promote'?'<p><strong>'+ (moves.length-n)+' to promote into '+year+' · '+n+' to move to Past learners</strong></p><p>These changes take effect immediately. Unselected learners stay in their current class.</p>':
     modeName==='demote'?'<p>'+esc(moves[0].reason)+'</p>':'<p>This returns the learner to the active P7 register. Previous history remains available.</p>';
   const list='<div class="pr-review">'+x.entries.map(e=>'<div><strong>'+esc(nameOf(e.p))+'</strong><span>'+esc(modeName==='restore'?'Past learners':e.from.name)+' → '+esc(e.target)+'</span></div>').join('')+'</div>';
   const seats=x.needs.length?'<div class="explain"><strong>Confirm class places</strong><p>These limits came from the imported headcount. Confirm that the school has space before increasing them.</p>'+
      x.needs.map(c=>'<p>'+esc(c.name)+' · '+c.previous+' → '+c.required+' places</p>').join('')+
      '<label class="pr-check"><input required type="checkbox" name="expand">I confirm these new class limits.</label></div>':'';
   const approval=n?'<label class="pr-check"><input required type="checkbox" name="completers">I confirm all selected P7 learners completed P7 in '+(Number(year)-1)+'.</label>':'';
   modalSubmit(head,summary+list+seats+approval,modeName==='promote'?'Apply selected changes':head,form=>{
     if(n&&!form.elements.completers?.checked)throw Error('Confirm the P7 completers.');
     if(x.needs.length&&!form.elements.expand?.checked)throw Error('Confirm the class places.');
     const fresh=plan(year,moves,!!x.needs.length,modeName);
     if(JSON.stringify(fresh.needs)!==JSON.stringify(x.needs))throw Error('Class limits changed. Review the updated places.');
     return fresh.changes;
   },'Saved '+moves.length+' learner change'+(moves.length===1?'':'s')+'.');
 }
 function detailsReview(){
   const rows=[...state.edits.values()];
   if(!rows.length)return alertText('Change at least one learner detail first.');
   const build=()=>rows.map(v=>{
     const p=byId('students',v.id);
     if(!p||p._rev!==v.rev||p.status!=='Active'||sampleRow(p)||!['','Female','Male'].includes(v.gender)||!['','Day','Boarding'].includes(v.category))
       throw Error('Refresh before saving learner details.');
     if(!v.rev)throw Error('Refresh the register before saving.');
     if(v.category!=='Boarding'&&db.boarding.some(b=>b.studentId===p.id&&b.status==='In residence'))throw Error('Check '+p.name+' out of boarding before changing their section.');
     return {kind:'students',record:{id:p.id,_rev:v.rev,...(v.gender===(p.gender||'')?{}:{gender:v.gender}),...(v.category===(p.category||'')?{}:{category:v.category})}};
   });
   const changes=build();
   const body='<div class="pr-review">'+changes.map(({record:r})=>{
     const p=byId('students',r.id);
     return '<div><strong>'+esc(nameOf(p))+' · '+esc(classLabel(p))+'</strong><span>'+['gender','category'].filter(k=>k in r).map(k=>(k==='gender'?'Gender':'Section')+' · '+esc(p[k]||'Blank')+' → '+esc(r[k]||'Blank')).join('<br>')+'</span></div>';
   }).join('')+'</div><label class="pr-check"><input type="checkbox" name="verified" required>I checked the selected details against the learner records.</label>';
   modalSubmit('Review learner details',body,'Save details',form=>{
     if(!form.elements.verified.checked)throw Error('Verify details before saving.');
     const fresh=build();
     if(JSON.stringify(fresh)!==JSON.stringify(changes))throw Error('Check the changes again before saving.');
     return fresh;
   },'Learner details updated.');
 }
 function individual(p,cmd){
   if(!p||sampleRow(p)||!permitted())return;
   if(cmd==='restore')return review(currentYear(),[setRow(p,p.classId)],'restore');
   if(cmd==='promote')return go('promotions',{tab:'move',single:p.id});
   const lower=ordered().filter(c=>level(c)>=0&&level(c)<rank(p.classId));
   if(!lower.length)return alertText('No lower class is configured.');
   modal('Demote learner','<form class="stack pr" id="demotionForm"><p><strong>'+esc(nameOf(p))+'</strong> · '+esc(classLabel(p))+'</p>'+
    '<label>Move to a lower class<select name="target" required>'+options([['','Select a class'],...lower.map(c=>[c.id,c.name])],'')+'</select></label>'+
    '<label>Reason for the move<input name="reason" required maxlength="240"></label><p role="alert" class="pr-error"></p>'+footer('Review demotion')+'</form>');
   const form=$('#demotionForm');
   form.onsubmit=e=>{
     e.preventDefault();
     try{review(currentYear(),[{...setRow(p,form.elements.target.value),reason:form.elements.reason.value.trim()}],'demote')}
     catch(ex){form.querySelector('.pr-error').textContent=ex.message}
   };
 }
 function profile(p){
   if(!permitted()||sampleRow(p))return '';
   if(p.status==='Graduated')return rank(p.classId)===9?click('restore','Return to P7',p.id):'';
   if(p.status!=='Active')return '';
   const n=rank(p.classId);
   return (n>=0?click('promote',n===9?'Complete P7':'Promote',p.id):'')+(n>0?click('demote','Demote',p.id):'');
 }
 function onClick(b){
   const cmd=b.dataset.pr,id=b.dataset.pid;
   if(!visible()||busy||enforceIdle())return;
   if(cmd==='details'&&permitted())return go('promotions',{tab:'details'});
   if(['restore','promote','demote'].includes(cmd))return individual(byId('students',id),cmd);
   if(route!=='promotions'||!state||state.key!==viewId())return;
   if(cmd==='tab'){
     if(state.tab===id)return;
     if(state.chosen.size||state.edits.size)return confirmDo('Discard selection?','Switching views will discard your unsaved selections.',()=>go('promotions',{tab:id}),'Discard');
     return go('promotions',{tab:id});
   }
   if(!permitted())return;
   if(cmd==='confirmDetails')return detailsReview();
   if(cmd==='review')return state.chosen.size?review(state.year,[...state.chosen.values()]):alertText('Select at least one learner to review.');
   if(cmd==='clear')state.chosen.clear();
   if(cmd==='select'||cmd==='finish'){
     for(const p of currentRows()){
       if(!available(p,state.year)||(rank(p.classId)===9)!==(cmd==='finish'))continue;
       const opts=destinations(p);choose(p,state.targets.get(p.id)||(opts.length===1?opts[0][0]:''));
     }
   }
   redraw();
 }
 document.addEventListener('click',e=>{
   const b=e.target.closest('[data-pr]');if(!b)return;
   try{onClick(b)}catch(error){alertText(error.message)}
 });
 document.addEventListener('input',e=>{
   if(e.target.id!=='prSearch'||!visible()||!state)return;
   state.q=e.target.value;redraw();
 });
 document.addEventListener('change',e=>{
   const el=e.target;if(!el.closest('#promotionPanel')||!visible()||!state||state.key!==viewId())return;
   const {pref,pick,to,person,attribute}=el.dataset;
   if(pref){
     if(pref==='year'){
       if(state.chosen.size){el.value=state.year;return alertText('Clear the selection before changing the year.')}
       state.year=el.value;render();return;
     }
     if(['classId','endYear','missing'].includes(pref))state[pref]=el.value;
   }else if(!permitted())return;
   else if(pick){
     if(el.checked)choose(byId('students',pick),state.targets.get(pick)||destinations(byId('students',pick))[0]?.[0]);
     else state.chosen.delete(pick);
   }else if(to){
     state.chosen.delete(to);state.targets.set(to,el.value);if(el.value)choose(byId('students',to),el.value);
   }else if(person&&['gender','category'].includes(attribute)){
     const p=byId('students',person);
     if(!p||sampleRow(p)||p.status!=='Active'||state.tab!=='details')return;
     const v=state.edits.get(person)||{id:p.id,rev:p._rev,gender:p.gender||'',category:p.category||''};
     v[attribute]=el.checked?el.value:'';
     if(v.gender===(p.gender||'')&&v.category===(p.category||''))state.edits.delete(person);else state.edits.set(person,v);
     const row=el.closest('.pr-row');
     if(row?.querySelectorAll&&$('#prCount')){
       for(const other of row.querySelectorAll('input[data-attribute="'+attribute+'"]'))other.checked=other.value===v[attribute];
       row.classList.toggle('pr-selected',state.edits.has(person));
       const count=$('#prCount');
       count.innerHTML=detailsCount();
       if(count.dataset){if(state.edits.size)count.dataset.edited='1';else delete count.dataset.edited}
       return;
     }
   }
   redraw();
 });
 return {page,visible,permitted,plan,level,profile,classLabel,reset:()=>{state=null}};
})();
// End of school promotions

// Only visible staff portraits are checked. Keep bytes off disk and out of record edits.
const StaffFaces=(()=>{
 const visible=new Set(),cache=new Map(),ttl=120000;
 let session='',timer,active=null,generation=0;
 function reset(){
  session='';cache.clear();visible.clear();clearTimeout(timer);generation++;active=null
 }
 function current(){
  if(!user||mode!=='cloud'||user.isSample||!sees('teachers'))return false;
  const key=user.id+'/'+user.role;
  if(session!==key){cache.clear();generation++;active=null;session=key}
  return true
 }
 function draw(el){
  const item=cache.get(el.dataset.portrait);
  if(!item||!el.isConnected)return;
  if(item.photo){
   if(el.firstElementChild?.getAttribute('src')===item.photo)return;
   const img=document.createElement('img');img.alt='';img.src=item.photo;
   el.replaceChildren(img)
  }else el.textContent=el.dataset.initials
 }
 async function fetchBatch(ids){
  const version=generation;
  const req=Object.fromEntries(ids.map(id=>[id,cache.get(id)?.tag||'']));
  const result=await Cloud.secure('teacher-portraits',req);
  if(!current()||version!==generation)return;
  for(const id of ids){
   const value=Object.hasOwn(result,id)?result[id]:undefined;
   let photo='',tag='';
   if(value===undefined){photo=cache.get(id)?.photo||'';tag=cache.get(id)?.tag||''}
   else if(Array.isArray(value)&&typeof value[1]==='string'&&/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/]+={0,2}$/.test(value[1])){
    [tag,photo]=value
   }
   cache.set(id,{photo,tag,at:Date.now()})
  }
  for(const el of visible)if(ids.includes(el.dataset.portrait))draw(el)
 }
 async function load(ids,force=false){
  if(!current()||!ids.length)return;
  const key=session;
  while(active)await active;
  if(!current()||key!==session)return;
  const due=[...new Set(ids)].filter(id=>byId('teachers',id)&&(force||Date.now()-(cache.get(id)?.at||0)>ttl));
  if(!due.length)return;
  const job=(async()=>{while(due.length&&session===key)await fetchBatch(due.splice(0,24))})();
  active=job;
  try{await job}finally{if(active===job)active=null}
 }
 function refresh(){
  if(document.hidden||!current())return;
  const ids=[];
  for(const el of visible){
   if(!el.isConnected)visible.delete(el);
   else ids.push(el.dataset.portrait)
  }
  load(ids).catch(()=>{})
 }
 function schedule(){clearTimeout(timer);timer=setTimeout(refresh,50)}
 function show(el){
  if(!current())return;
  visible.add(el);draw(el);schedule()
 }
 const observer=typeof IntersectionObserver==='undefined'?null:new IntersectionObserver(entries=>{
  for(const e of entries)if(e.isIntersecting)show(e.target);else visible.delete(e.target)
 });
 new MutationObserver(records=>{
  for(const r of records)for(const [nodes,add] of [[r.removedNodes,false],[r.addedNodes,true]])for(const node of nodes){
   if(node.nodeType!==1)continue;
   const visit=el=>{
    if(!add){observer?.unobserve(el);visible.delete(el)}
    else if(observer)observer.observe(el);else show(el)
   };
   if(node.matches('[data-portrait]'))visit(node);
   node.querySelectorAll('[data-portrait]').forEach(visit)
  }
 }).observe(document.body,{childList:true,subtree:true});
 document.addEventListener('visibilitychange',refresh);
 setInterval(refresh,30000);
 return {reset,async get(id,force=false){await load([id],force);return cache.get(id)?.photo||''},
  changed(id,photo,tag){
   generation++;
   if(typeof tag==='string'&&typeof photo==='string'&&current()){
    cache.set(id,{photo,tag,at:Date.now()});
    for(const el of visible)if(el.dataset.portrait===id)draw(el)
   }else cache.delete(id);
   schedule()
  }}
})();
function teacherChip(id){
 const t=sees('teachers')&&byId('teachers',id);
 return t?'<span class="teacherChip">'+avatar(t)+'</span>':''
}

const Cards=(()=>{
 const cache=new WeakMap();
 function read(owner){
  if(!cache.has(owner))cache.set(owner,Cloud.secure('card-read',{}).catch(e=>{cache.delete(owner);throw e}));
  return cache.get(owner)
 }
 function paint(){
  const owner=user,el=$('.account .avatar');
  if(el)read(owner).then(c=>{
   if(owner!==user||!el.isConnected)return;
   const t=c.teacherId&&byId('teachers',c.teacherId);
   if(t)el.outerHTML=avatar(t);
   else if(c.photo)el.outerHTML=avatar({...owner,photo:c.photo})
  }).catch(()=>{});
 }
 async function edit(){
  const owner=user;
  modal('My account','<div id="cardLoad">Loading profile…</div>');
  const slot=$('#cardLoad');
  try{
   cache.delete(owner);
   const c=await read(owner);
   if(user!==owner||!slot.isConnected)return;
   if(c.teacherId)c.photo=await StaffFaces.get(c.teacherId,true);
   if(user!==owner||!slot.isConnected)return;
   modal('My account','<form class="stack" id="cardForm"><div class="bar"><div id="facePreview">'+avatar({...owner,photo:c.photo})+'</div><strong>'+esc(owner.name)+'</strong></div><label>New profile photo<input type="file" accept="image/png,image/jpeg,image/webp"></label><small>JPG, PNG or WebP up to 8 MB</small>'+(c.teacherId?'<p class="muted small">Your new photo is compressed to 12 KB or less and shown to people who can view your staff profile.</p>':owner.role==='teacher'?'<p class="muted small">This photo is private until an administrator links your sign-in email to one active teacher record and you upload again.</p>':'')+''+(c.photo?'<label><input type="checkbox" name="clear"> Remove photo</label>':'')+'<label>Contact phone<input name="phone" type="tel" maxlength="24" value="'+esc(c.phone||'')+'"></label><label>Contact email<input type="email" name="mail" maxlength="150" value="'+esc(c.email||'')+'"></label><p class="muted small">The school administrator can see these contacts. Your sign-in and official contact details stay unchanged.</p>'+footer('Save profile')+'</form>');
   const form=$('#cardForm'),file=form.querySelector('[type=file]'),save=form.querySelector('[type=submit]');
   let photo=c.photo||'';
   file.onchange=async()=>{
    if(!file.files.length)return;
    save.disabled=file.disabled=true;
    try{
     photo=await preparePortrait(file.files[0],false,owner.role==='teacher');
     if(form.isConnected){if(form.elements.clear)form.elements.clear.checked=false;$('#facePreview').innerHTML=avatar({...owner,photo})}
    }catch(e){file.value='';toast(e.message)}finally{save.disabled=file.disabled=false}
   };
   form.onsubmit=async e=>{
    e.preventDefault();if(save.disabled||user!==owner)return;
    save.disabled=true;
    try{
     const data={phone:form.elements.phone.value.trim(),email:form.elements.mail.value.trim(),photo:form.elements.clear?.checked?'':photo,rev:c.rev||0};
     const payload={...data};
     if(c.teacherId){
      payload.teacherId=c.teacherId;payload.portraitRev=c.portraitRev;
      if(data.photo===(c.photo||''))delete payload.photo;
      data.teacherId=c.teacherId
     }
     const saved=await Cloud.secure('card-save',payload);
     if(owner!==user)return;
     data.rev=saved?.rev??saved;
     if(c.teacherId&&Object.hasOwn(payload,'photo'))StaffFaces.changed(c.teacherId,data.photo,saved?.tag);
     if(c.teacherId)delete data.photo;
     cache.set(owner,Promise.resolve(data));
     if(form.isConnected){closeModal();render();toast('Profile saved')}
    }catch(e){toast(e.message)}finally{save.disabled=false}
   };
  }catch(e){if(slot.isConnected)slot.textContent=e.message}
 }
 async function contacts(){
  modal('Account contacts','<div id="contactList">Loading…</div>');
  const box=$('#contactList');
  try{const list=await Cloud.secure('card-contacts',{});
   box.innerHTML=list.map(c=>'<p><b>'+esc(c.name)+' · '+esc(c.role)+'</b><br>'+esc([c.phone,c.email].filter(Boolean).join(' · '))+'</p>').join('')||'No contact updates yet.'
  }catch(e){box.textContent=e.message}
 }
 return {paint,edit,contacts}
})();
if(typeof IntersectionObserver!=='undefined'){
const faceObserver=new IntersectionObserver(entries=>{
 for(const {target:el,isIntersecting} of entries){
  if(!isIntersecting)continue;
  faceObserver.unobserve(el);
  const owner=user,k=el.dataset.kind,r=byId(k,el.dataset.face);
  if(!r||!hasPortrait(k,r)||!fullDirectory())continue;
  if(r.photo){const img=avatar(r);if(img.startsWith('<img'))el.outerHTML=img;continue}
  let job=pendingPortraits.get(r);
  if(!job){job=Cloud.photo(k,r.id,r._rev).finally(()=>pendingPortraits.delete(r));pendingPortraits.set(r,job)}
  job.then(photo=>{
   if(owner!==user||byId(k,r.id)!==r||typeof photo!=='string'||!/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/]+={0,2}$/.test(photo))return;
   Object.defineProperty(r,'photo',{value:photo,writable:true,configurable:true,enumerable:false});
   if(el.isConnected)el.outerHTML=avatar(r);
  }).catch(()=>{el.title='Photo unavailable. Refresh to retry.'})
 }
});
new MutationObserver(records=>{
 for(const change of records){
  for(const [nodes,add] of [[change.addedNodes,true],[change.removedNodes,false]])for(const node of nodes){
   if(node.nodeType!==1)continue;
   const apply=el=>add?faceObserver.observe(el):faceObserver.unobserve(el);
   if(node.matches('[data-face]'))apply(node);
   node.querySelectorAll('[data-face]').forEach(apply)
  }
 }
}).observe(document.body,{childList:true,subtree:true});
}
async function studyShelf(){
 const box=$('#studyShelf'),owner=user,admin=owner.role==='admin'&&!owner.isSample;
 try{
 const rows=await Cloud.secure('study-list',{});
 if(!box.isConnected||user!==owner)return;
 const subjects=[...new Set(['English','Mathematics','Science','Social Studies',...rows.map(x=>x.subject)])].sort();
 const opts=items=>items.map(v=>'<option>'+esc(v)+'</option>').join('');
 const levels=['All classes','Nursery','P1','P2','P3','P4','P5','P6','P7'];
 box.innerHTML=(admin?'<details class="panel pad"><summary><b>Upload study material</b></summary><form class="stack" id="studyUpload"><label>Title<input name="heading" maxlength="110" required></label><div class="grid2"><label>Subject<input name="subject" list="subjectsList" maxlength="60" required><datalist id="subjectsList">'+opts(subjects)+'</datalist></label><label>Class<select name="level">'+opts(levels)+'</select></label></div><label>PDF, JPG, PNG or text · up to 5 MB<input type="file" required accept=".pdf,.jpg,.jpeg,.png,.txt"></label><button class="btn primary">Upload</button></form></details>':'')+
 '<div class="panel pad stack"><div class="grid2"><label>Subject<select id="shelfSubject"><option value="">All subjects</option>'+opts(subjects)+'</select></label><label>Class<select id="shelfLevel">'+opts(levels)+'</select></label></div><div id="shelfRows"></div></div>';
 const subject=$('#shelfSubject'),level=$('#shelfLevel'),list=$('#shelfRows');
 function draw(){
  list.innerHTML=subjects.filter(s=>!subject.value||subject.value===s).map(s=>{
   const matches=rows.filter(x=>x.subject===s&&(!level.selectedIndex||x.level===level.value||x.level===levels[0]));
   return '<h3>'+esc(s)+'</h3>'+(matches.map(x=>'<div class="bar between" style="padding:12px 0;border-bottom:1px solid #ddd"><div><b>'+esc(x.title)+'</b><br><small>'+esc(x.level)+' · '+esc(x.ext.toUpperCase())+' · '+Math.ceil(x.size/1024)+' KB</small></div><div class="bar">'+['View',...(admin?['Download','Remove']:[])].map(label=>'<button class="btn small" data-file="'+x.id+'">'+label+'</button>').join('')+'</div></div>').join('')||'<p class="muted">No materials yet.</p>')
  }).join('')
 }
 subject.onchange=level.onchange=draw;draw();
 list.onclick=async e=>{
  const btn=e.target.closest('[data-file]');if(!btn||btn.disabled||user!==owner)return;
  const x=rows.find(r=>r.id===btn.dataset.file),cmd=btn.textContent;
  if(cmd==='Remove')return confirmDo('Remove study material?',x.title,async()=>{try{await Cloud.secure('study-remove',{id:x.id});if(box.isConnected){closeModal();go('materials')}}catch(e){toast(e.message)}},'Remove',true);
  btn.disabled=true;
  try{
   const bytes=Uint8Array.from(atob(await Cloud.secure('study-read',{id:x.id})),c=>c.charCodeAt(0));
   if(user!==owner||!box.isConnected)return;
   const blob=new Blob([bytes],{type:({pdf:'application/pdf',jpg:'image/jpeg',png:'image/png',txt:'text/plain'})[x.ext]});
   if(admin&&cmd==='Download')return download(x.title+'.'+x.ext,blob);
   const url=URL.createObjectURL(blob);
   modal(x.title,'<div class="stack"><a class="btn" target="_blank" rel="noopener" href="'+url+'">Open in new tab</a>'+(x.ext==='pdf'?'<iframe title="Study PDF" style="width:100%;height:62vh;border:0" src="'+url+'"></iframe>':x.ext==='txt'?'<pre style="white-space:pre-wrap">'+esc(new TextDecoder().decode(bytes))+'</pre>':'<img alt="Study material" style="max-width:100%" src="'+url+'">')+'</div>',true);
   $('#dialog').addEventListener('close',()=>URL.revokeObjectURL(url),{once:true})
  }catch(err){toast(err.message)}finally{btn.disabled=false}
 };
 if(admin)$('#studyUpload').onsubmit=async e=>{
  e.preventDefault();const f=e.target,b=f.querySelector('button'),file=f.querySelector('[type=file]').files[0];
  if(b.disabled||owner!==user)return;
  b.disabled=true;
  try{
   const ext=file.name.toLowerCase().split('.').pop().replace(/^jpeg$/,'jpg');
   if(!file.size||file.size>5242880||!['jpg','png','txt','pdf'].includes(ext))throw Error('Select a PDF, JPG, PNG or text file up to 5 MB.');
   const data=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result.split(',')[1]);reader.onerror=()=>reject(Error('Cannot read file.'));reader.readAsDataURL(file)});
   if(owner!==user||!f.isConnected)return;
   const name=f.elements.subject.value.trim();
   await Cloud.secure('study-add',{title:f.elements.heading.value.trim(),level:f.elements.level.value,subject:subjects.find(s=>s.toLowerCase()===name.toLowerCase())||name,ext,data});
   if(box.isConnected){go('materials');toast('Study material uploaded')}
  }catch(err){toast(err.message)}finally{b.disabled=false}
 };
 }catch(e){box.textContent=e.message}
}

const schoolModulesReady=true;
