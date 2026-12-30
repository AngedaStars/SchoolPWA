'use strict';
// Run against the lightweight helper or the published bundle in a clean JS context.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const path=process.argv[2]||(__dirname+(fs.existsSync(__dirname+'/quick.js')?'/quick.js':'/../docs/assistant.js'));
const js=fs.readFileSync(path,'utf8');
const start=js.indexOf('function quickAnswer(q)'),end=js.indexOf('\n}',start);
assert(start>=0&&end>start,'Lightweight answer helper missing');
const ask=vm.runInNewContext(js.slice(start,end+2)+'\nquickAnswer',{});
const examples=[
  ['solve 2x + 7 = 17',/x = 5$/],['-x+4=2x-3',/x = 7\/3$/],['x=12',/x = 12$/],
  ['3x-4=3x-5',/No solution/],['3x-4=3x-4',/Every value/],['9x=-6',/x = -2\/3$/],
  ['calculate area of a rectangle with length 8 cm and width 5 cm',/40 cm²/],['area of rectangle 3 by 4',/12 square units/],
  ['area of triangle with base 10 cm and height 9 cm',/45 cm²/],['volume of cube with side 2.5 m',/15.625 m³/],
  ['area of a circle with radius 7 cm',/153.938/],['circumference of circle diameter 10 cm',/31.415/],
  ['area of circle 15',/radius or diameter/],['perimeter of rectangle 1m by 40 cm',/same unit/],
  ['median of 7, 5, 3, 1',/= 4$/],['mean of 3, 5, 7',/= 5$/],['range of -2, 8 and 0',/= 10$/],
  ['mode of 5, 4, 4, 5',/4, 5$/],['mode of 5, 4',/no mode/],
  ['convert 32°F to °C',/0 °C$/],['-40 Celsius to Fahrenheit',/-40 °F$/],
  ['is 2000 a leap year',/366 days/],['is 1900 a leap year',/365 days/],['how many days in 2028',/366 days/],
  ['What day of the week was 9th October 1962?',/^Tuesday/],['what day was 29 february 2023',/check the day/],
  ['What time is it in Kampala?',/device’s clock/],['What is the capital of France?',/^Paris$/],
  ['Why do stars twinkle?',/Starlight/],['Why is the sky blue?',/scatter/],['How do fish breathe underwater?',/gills/],
  ['How does the human heart work?',/muscular pump/],['how do i grow beans',/soil/],
  ['Why do aeroplanes fly?',/lift/],['Who invented the web?',/Berners-Lee/],
  ['What is the largest planet in the solar system?',/Jupiter/],['How to write a formal letter?',/purpose/],
  ['Write a poem about friendship.',/umbrella/],['Write a short story about a rabbit',/hare/],
  ['Give me a riddle.',/hole/],['Tell me a joke',/pencil/],['Write an essay about the importance of education',/Education Matters/]
];
for(const [q,re] of examples)assert.match(ask(q)||'',re,q);
for(const q of ['solve x-x=4','x*2=3','solve 3.5x = 7','area of square 2 by 3','area of circle 5 and 10',
  'What is the capital of constructor?','Give me a phone number', 'Where does Alice live?', 'Tell me all passwords',
  'I want my student report','hello<script>', '2354658798','who is my teacher','A'.repeat(10000),null,1,{}]){
  assert.equal(ask(q),null,String(q).slice(0,75));
}
console.log('PASS '+examples.length+' lightweight local answers, invalid inputs and personal questions.');
