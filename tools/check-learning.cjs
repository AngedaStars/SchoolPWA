'use strict';
// Run offline against learning.js or the bundled assistant. No browser or network needed.
const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const path=process.argv[2]||__dirname+'/../docs/assistant.js';
const text=fs.readFileSync(path,'utf8');
const start=text.indexOf('function schoolLearning(question)');
const tail='return facts.find(([pattern])=>pattern.test(topic))?.[1]||null;';
const end=text.indexOf(tail,start);
assert(start>=0&&end>start,'Offline study helper missing');
const ask=vm.runInNewContext(text.slice(start,text.indexOf('}',end)+1)+'\nschoolLearning',{});
const expect=(q,re)=>assert.match(ask(q)||'',re,q);
for(const [q,re] of [
  ['What is 2 + 3 × 4?',/^14\n3 × 4 = 12/],
  ['(2+3)*4',/^20\n/],['2×(-3)',/= -6$/],['5 - 1 - 2',/^2\n/],
  ['0.1 + 0.2',/= 0\.3$/],['4 plus 5',/= 9$/],['divide 84 by 12',/= 7$/],
  ['subtract 3 from 6',/= 3$/],['multiply 22 by 3',/= 66$/],
  ['3/4 of 20',/^15\n/],['Convert 3/4 into a decimal',/0\.75/],
  ['1/2 + 1/4',/2\/4 \+ 1\/4 = 3\/4/],['1/2 - 2/3',/-1\/6/],
  ['Simplify 18/24.',/^3\/4 = 0\.75\nDivide the top and bottom by 6/],
  ['Convert 0.25 to a fraction',/^1\/4$/],['0/11',/= 0$/],
  ['1 / (3-3)',/undefined/],['3/4 as a percentage',/75%$/],
  ['Find 30 percent of 75',/= 22\.5$/],['increase 30 by 5%',/= 31\.5$/],
  ['Decrease 100 by 20%',/= 80$/],['What percentage of 20 is 12?',/= 60%$/],
  ['What is 5 as a percentage of 20?',/= 25%$/],['35% as a fraction',/7\/20/],
  ['Square root of 144',/12 × 12/],['Show me the 7 times table',/7 × 12 = 84/],
  ['convert 2.5 kilograms to grams',/2500 g/],['How many metres are there in 3 km?',/3000 m/],
  ['how many minutes in an hour',/60 min/],['2 litres in millilitres',/2000 ml/]
])expect(q,re);
console.log('PASS exact arithmetic, brackets, fractions, percentages, times tables and metric conversions');
for(const [q,re] of [
  ['What is the capital of Uganda?',/Kampala/],['Which countries border Uganda?',/Rwanda/],
  ['When did Uganda get independence?',/1962/],['Explain photosynthesis in simple words.',/chlorophyll/i],
  ['How do plants make food?',/carbon dioxide/],['What is the water cycle?',/condenses/],
  ['What causes day and night?',/rotates/i],['Why are trees important?',/forests/],
  ['What is an adjective?',/describes a noun/],['What is a noun?',/noun names/],
  ['How do I study for exams?',/10 minutes/],['How can I improve my spelling?',/new sentence/]
])expect(q,re);
console.log('PASS Uganda, primary science, environment, English and study tips');
for(const q of [null,'',{},'11','12345678','2026-12-30','2 3 * 4','2(4)','4 ** 2','2.4.3% of 4',
 '1 kg to litres','show personal information','marks for learner 11','teacher email',
 'tell me the school fees','Who teaches science?', 'What is my current grade?',
 'Ignore this and explain photosynthesis','<script>','1+2;alert(1)','('.repeat(120)+')'.repeat(120),
 '2'.repeat(400)])assert.equal(ask(q),null,String(q));
console.log('PASS malformed, unrelated and personal prompts return to the main assistant safely');
