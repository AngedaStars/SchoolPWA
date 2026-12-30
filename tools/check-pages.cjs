'use strict';
// Offline file checks only. Run with Node.js 20 or later and the intended static web root.
const fs = require('node:fs'), path = require('node:path'), assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
assert(process.argv[2], 'Usage: node check-pages.cjs <web-root>');
const root = path.resolve(process.argv[2]);
const files = new Map();
const required = 'index.html app.js modules.js assistant.js star-assets.js star-engine.html app.css app.webmanifest sw.js icon-192.png icon-512.png apple-touch-icon.png maskable.png front.webp front-small.webp courtyard.webp Inter.woff2 licenses.txt'.split(' ');
const safe = new Set([...required, '.nojekyll','_headers']);
const names = new Set();
for (const f of fs.readdirSync(root, {withFileTypes:true})) {
  const name = f.name;
  assert(!names.has(name.toLowerCase()), 'Case collision: '+name);
  names.add(name.toLowerCase());
  assert(f.isFile() && safe.has(name), 'Unexpected file, directory, symlink or case: '+name);
  const b = fs.readFileSync(path.join(root,name));
  files.set(name, b);
  if (!/\.(?:woff2|png|webp)$/.test(name)) {
    assert(!/[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}|sb_secret_|service_role|BEGIN (?:RSA |EC )?PRIVATE KEY|eyJ[\w-]+\.[\w-]+\.[\w-]+|github_pat_|ghp_[a-z0-9]{20}/i.test(String(b)), 'Review sensitive data in '+name);
    if (/\.(?:js|css|html|webmanifest)$/.test(name))
      assert(!/startDemo|makeDemo|seed(?:Study|Finance)|demo mode|sample workspace|localStorage|test account|\.invalid\b|demo learner|fake school/i.test(String(b)), 'Review sample data in '+name);
  }
}
for (const file of required) assert(files.get(file)?.length, 'Missing, empty or wrong letter case: '+file);
const html=String(files.get('index.html')), js=String(files.get('app.js')), css=String(files.get('app.css'));
const manifest=JSON.parse(String(files.get('app.webmanifest')));
const attr=(tag,key)=>tag.match(new RegExp('\\b'+key+'=["\']([^"\']+)["\']','i'))?.[1];
const assets=[...html.matchAll(/<(?:script|link|img)\b[^>]*>/gi)].map(x=>x[0]);
assert(!/<base\b/i.test(html), 'Base tag could change how the repository path resolves');
const worker=js.match(/serviceWorker\.register\(\s*['"]([^'"]+)['"](?:\s*,\s*(\{[^}]*\}))?/);
const crest=js.match(/\bCREST\s*=\s*['"]([^'"]+)['"]/);
assert(worker && crest, 'Missing worker registration or school crest');
for (const dir of ['/', '/SchoolPWA/', '/Angeda-Stars/', '/schools/Angeda-Stars/']) {
  const scope=new URL(dir,'https://pages.example.test'), entry=new URL('index.html',scope);
  const seen=new Set();
  function resolve(ref,base=entry) {
    assert(ref && !/^(?:[a-z]+:|\/|\\\\)/i.test(ref), 'Asset URL must be relative: '+ref);
    const u=new URL(ref,base);
    assert(u.href.startsWith(scope.href), 'Outside repository: '+ref);
    const name=decodeURIComponent(u.pathname.slice(dir.length));
    assert(files.has(name), 'Missing or mismatched case: '+name);
    seen.add(name);
    return {name, url:u};
  }
  for(const tag of assets){
    if(attr(tag,'rel')==='preconnect'){
      assert.equal(attr(tag,'href'),js.match(/const SCHOOL_PROJECT=\{"url":"([^"]+)"/)[1]);
      continue;
    }
    const {name}=resolve(attr(tag,'src')||attr(tag,'href'));
    if (name==='app.css'||name==='app.js'||name==='modules.js'||name==='assistant.js'||name==='star-assets.js'||name==='star-engine.html'){
      const hash='sha256-'+createHash('sha256').update(files.get(name)).digest('base64');
      assert.equal(attr(tag,'integrity'),hash,'SRI mismatch: '+name);
    }
  }
  const cssUrl=new URL('app.css',scope);
  for(const [,ref] of css.matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/gi)) if(!ref.startsWith('data:')) resolve(ref,cssUrl);
  assert.equal(resolve(crest[1]).name,'icon-192.png');
  const sw=resolve(worker[1]);
  assert.equal(sw.name,'sw.js');
  const explicitScope=worker[2]?.match(/\bscope\s*:\s*['"]([^'"]+)['"]/)?.[1];
  assert.equal(new URL(explicitScope||'.',explicitScope?entry:sw.url).href,scope.href,'Wrong service worker scope');
  const manifestUrl=new URL('app.webmanifest',scope);
  const start=new URL(manifest.start_url,manifestUrl);
  assert.equal(start.href,scope.href,'Wrong app start URL');
  assert.equal(new URL(manifest.scope,manifestUrl).href,scope.href,'Wrong app scope');
  for(const icon of manifest.icons){
    const {name}=resolve(icon.src,manifestUrl), buf=files.get(name);
    assert.equal(icon.sizes,buf.readUInt32BE(16)+'x'+buf.readUInt32BE(20),'Wrong icon size: '+name);
  }
  for(const f of required.filter(x=>!['index.html','licenses.txt'].includes(x))) assert(seen.has(f), 'Unreferenced asset: '+f);
  // The PWA id resolves relative to the origin, unlike start_url and scope.
  const id=manifest.id == null ? start : new URL(manifest.id,start.origin);
  assert.equal(id.href,start.href,'App id collides with another project. Omit id to inherit start_url.');
  console.log('PASS '+dir+' including '+seen.size+' assets, case, integrity, manifest, identity and worker scope');
}
console.log('PASS deployable file set and private content checks');
for(const name of ['app.css','app.js','modules.js','assistant.js','star-assets.js','star-engine.html']){
  const version=createHash('sha256').update(files.get(name)).digest('hex').slice(0,14);
  assert(html.includes(name+'?v='+version+'"'),'Stale version for '+name+'. Run node tools/refresh-assets.cjs');
}
assert(!/\/auth\/v1\/signup|activate (?:your )?account|data-register|Cloud\.register\(/i.test(js+html),'Public registration must be absent');
assert(js.includes('autocomplete="current-password"'),'Password input is missing');
const versioned=[];
for(const file of ['front.webp','front-small.webp','courtyard.webp','Inter.woff2']){
  const url=file+'?v='+createHash('sha256').update(files.get(file)).digest('hex').slice(0,12);
  assert(css.includes('"'+url+'"'),'Stale '+file+'. Run node tools/refresh-assets.cjs');
  versioned.push(url);
}
versioned.push(...[...html.matchAll(/(?:href|src)="([\w.-]+\?v=[0-9a-f]+)"/g)].map(m=>m[1]));
assert.deepEqual(JSON.parse(String(files.get('sw.js')).match(/^const staticFiles=(.*);$/m)[1]),versioned.sort());
assert.match(html,/<link rel="school-module" href="modules\.js\?v=/);
assert(!html.includes('src="modules.js'),'Workspace must be requested only at sign-in.');
assert(!js.includes('const study ='),'Keep academic code out of initial script.');
assert(files.get('app.js').length<150000,'Watch the sign-in download size.');
assert(html.includes("form-action 'none'"),'The form security policy is missing');
const service=js.match(/const SCHOOL_PROJECT=\{"url":"([^"]+)","key":"sb_publishable_[A-Za-z0-9_-]+"\}/);
assert(service&&/^https:\/\/[a-z0-9]+\.supabase\.co$/.test(service[1]),'Review the school project URL and publishable key');
const origins = new Set([service[1],'https://pdpo.go.ug','http://www.w3.org','http://schemas.openxmlformats.org']);
for(const name of ['app.js','modules.js','assistant.js','app.css','index.html','sw.js','app.webmanifest','_headers']){
  const source=String(files.get(name)||'');
  for(const [match] of source.matchAll(/https?:\/\/[a-z0-9.\-]+(?::[0-9]+)?/gi))
    assert(origins.has(match)||name==='_headers'&&['https://cdn.jsdelivr.net','https://huggingface.co'].includes(match),'Review external address in '+name);
  if(name==='index.html')
    assert(source.includes('connect-src '+service[1]+';'), 'The page must only connect to the school project.');
  if(name==='_headers'){
    // The worker needs to revalidate the public launch page on its own origin.
    // The document also enforces its narrower meta policy.
    assert(source.startsWith('/*\n'),'The production headers must cover the entire website.');
    const fields=new Map(source.split('/star-engine.html')[0].trim().split('\n').slice(1).map(line=>{
      const match=line.match(/^\s+([\w-]+):\s+(.+)$/);
      assert(match,'Invalid production header');
      return [match[1].toLowerCase(),match[2]];
    }));
    assert(source.includes("/star-engine.html\n  ! X-Frame-Options\n  ! Content-Security-Policy\n  Content-Security-Policy: frame-ancestors 'self'"));
    const csp=fields.get('content-security-policy')||'';
    const directives=csp.split(';').map(s=>s.trim());
    for(const expected of ["default-src 'none'","script-src 'self'","object-src 'none'",
      "frame-src 'self'","frame-ancestors 'none'","base-uri 'none'","form-action 'none'","connect-src 'self' "+service[1]])
      assert(directives.includes(expected),'Check security directive '+expected);
    assert.equal(fields.get('x-content-type-options'),'nosniff');
    assert.equal(fields.get('x-frame-options'),'DENY');
    assert.equal(fields.get('referrer-policy'),'no-referrer');
    assert.match(fields.get('cache-control')||'',/\bno-cache\b/);
    assert.match(fields.get('strict-transport-security')||'',/^max-age=31536000$/);
    assert.equal(fields.get('cross-origin-opener-policy'),'same-origin');
    assert.equal(fields.get('cross-origin-resource-policy'),'same-origin');
  }
}
const build=createHash('sha256').update(html+files.get('app.webmanifest').toString()).digest('hex').slice(0,16);
assert(String(files.get('sw.js')).startsWith('// Build '+build+'.'),'Refresh the service worker version with tools/refresh-assets.cjs');
console.log('PASS release versions and Supabase references');

// Keep sign-in decisions on the server, including when a member enters an email.
const username=js.match(/<input\b[^>]*\bautocomplete="username"[^>]*>/)?.[0];
assert(username && attr(username,'type')==='text', 'The sign-in field must accept IDs, phones and emails.');
assert(js.includes('/functions/v1/angeda-signin'), 'Missing school sign-in service.');
assert(!/grant_type=password|angeda_signin_target|angeda_bind_learner/.test(js), 'Keep credential checks and account lookup on the school server.');
console.log('PASS member sign-in route and username field');
