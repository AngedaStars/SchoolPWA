'use strict';
// For maintainers after changes to app.js, app.css or front.webp. No network or packages.
const fs=require('node:fs'), path=require('node:path'),{createHash}=require('node:crypto');
const folder=path.resolve(__dirname,'../docs');
const read=name=>fs.readFileSync(path.join(folder,name),'utf8');
const hash=(text,format='hex')=>createHash('sha256').update(text).digest(format);
let html=read('index.html');
const frontVersion=hash(fs.readFileSync(path.join(folder,'front.webp'))).slice(0,12);
for(const name of ['app.js','app.css']){
  let data=read(name).replace(/\r\n?/g,'\n');
  if(name==='app.css'){
    const front=/url\("front\.webp(?:\?v=[0-9a-f]+)?"\)/g;
    if((data.match(front)||[]).length!==1)throw Error('Unexpected reference for front.webp');
    data=data.replace(front,'url("front.webp?v='+frontVersion+'")');
  }
  const match=new RegExp(name.replace('.','\\.')+'(?:\\?v=[0-9a-f]+)?" integrity="sha256-[^"]+"','g');
  if((html.match(match)||[]).length!==1)throw Error('Unexpected reference for '+name);
  html=html.replace(match,name+'?v='+hash(data).slice(0,14)+'" integrity="sha256-'+hash(data,'base64')+'"');
  if(data!==read(name))fs.writeFileSync(path.join(folder,name),data);
}
const version=hash(html+read('app.webmanifest')).slice(0,16);
const worker=read('sw.js').replace(/^\/\/ Build [0-9a-f]+/,'// Build '+version);
fs.writeFileSync(path.join(folder,'index.html'),html);
fs.writeFileSync(path.join(folder,'sw.js'),worker);
console.log('Refreshed app.js, app.css and worker version. Run node tools/check-pages.cjs docs before committing.');
