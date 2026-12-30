'use strict';
// For maintainers after changes to the browser scripts, stylesheet, font or photos. No network or packages.
const fs=require('node:fs'), path=require('node:path'),{createHash}=require('node:crypto');
const folder=path.resolve(__dirname,'../docs');
const read=name=>fs.readFileSync(path.join(folder,name),'utf8');
const hash=(text,format='hex')=>createHash('sha256').update(text).digest(format);
let html=read('index.html');
const media=['front.webp','front-small.webp','courtyard.webp','Inter.woff2'];
for(const name of ['app.js','modules.js','assistant.js','star-assets.js','star-engine.html','app.css']){
  let data=read(name).replace(/\r\n?/g,'\n');
  if(name==='star-engine.html'){
    const script=data.match(/<script>([^]*?)<\/script>/)[1];
    data=data.replace(/'sha256-[^']+'/, "'sha256-"+hash(script,'base64')+"'");
  }
  if(name==='app.css'){
    for(const file of media){
      const url=new RegExp('url\\("'+file.replace('.','\\.')+'(?:\\?v=[0-9a-f]+)?"\\)','g');
      if((data.match(url)||[]).length!==1)throw Error('Unexpected reference for '+file);
      const version=hash(fs.readFileSync(path.join(folder,file))).slice(0,12);
      data=data.replace(url,'url("'+file+'?v='+version+'")');
    }
  }
  const match=new RegExp(name.replace('.','\\.')+'(?:\\?v=[0-9a-f]+)?" integrity="sha256-[^"]+"','g');
  if((html.match(match)||[]).length!==1)throw Error('Unexpected reference for '+name);
  html=html.replace(match,name+'?v='+hash(data).slice(0,14)+'" integrity="sha256-'+hash(data,'base64')+'"');
  if(data!==read(name))fs.writeFileSync(path.join(folder,name),data);
}
const version=hash(html+read('app.webmanifest')).slice(0,16);
const versioned=[...html.matchAll(/(?:href|src)="([\w.-]+\?v=[0-9a-f]+)"/g),
  ...read('app.css').matchAll(/url\("([\w.-]+\?v=[0-9a-f]+)"\)/g)].map(match=>match[1]).sort();
const worker=read('sw.js').replace(/^const staticFiles=.*$/m,'const staticFiles='+JSON.stringify(versioned)+';').replace(/^\/\/ Build [0-9a-f]+/,'// Build '+version);
fs.writeFileSync(path.join(folder,'index.html'),html);
fs.writeFileSync(path.join(folder,'sw.js'),worker);
console.log('Refreshed application scripts, app.css and worker version. Run node tools/check-pages.cjs docs before committing.');
