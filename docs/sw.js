// Build 3f21f94aa42b0fe3. A live school always needs a fresh session and connection.
// Clear old shell caches without navigating windows that may have unsaved forms.
self.addEventListener('install', event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event=>event.waitUntil((async()=>{
 const prefix='angeda-pwa-'+self.registration.scope+'-';
 const old=(await caches.keys()).filter(k=>k.startsWith(prefix));
 for(const k of old)await caches.delete(k);
 await self.clients.claim();
})()));

// Only content-versioned public files may use the browser's existing HTTP cache.
// Keep navigation fresh and never handle Supabase, form requests or private records.
const staticFiles=["Inter.woff2?v=535be0f7e117","app.css?v=cd79d3288249f4","app.js?v=a49470c7281344","assistant.js?v=822f3a165f8a30","courtyard.webp?v=dea34c619ebe","front-small.webp?v=1610fdbee870","front.webp?v=dfa29590ab6f","modules.js?v=2203837bd56979","star-assets.js?v=03033c675c0b1b","star-engine.html?v=b13c76e8245280"];
const assets=new Set(staticFiles.map(path=>new URL(path,self.registration.scope).href));
self.addEventListener('fetch',event=>{
 const request=event.request;
 if(request.method!=='GET')return;
 if(request.mode==='navigate'){
   const page=new URL(request.url),scope=self.registration.scope;
   page.search='';page.hash='';
   if(page.href===scope||page.href===new URL('index.html',scope).href)
     event.respondWith(fetch(request,{cache:'no-cache'}));
 }else if(assets.has(request.url)&&['script','style','font','image'].includes(request.destination)&&
          !['reload','no-store','no-cache'].includes(request.cache)){
   event.respondWith(fetch(request,{cache:'force-cache'}));
 }
});
self.addEventListener('message',event=>{
 if(event.data?.type==='check-assets'&&event.ports[0]){
   event.ports[0].postMessage(assets.has(event.data.script)&&assets.has(event.data.module)&&assets.has(event.data.style));
 }
});

function portalWindow(tab){
 const url=new URL(tab.url),base=self.registration.scope;
 url.hash='';url.search='';
 return url.href===base||url.href===new URL('index.html',base).href
}
// The worker never displays remote content or navigates to a remote payload URL.
self.addEventListener('push', event=>{
 const display=self.registration.showNotification('Angeda Stars',{
   body:'New school notice. Tap to open the noticeboard.',
   icon:new URL('icon-192.png',self.registration.scope).href,
   lang:'en-UG'
 });
 // An open register or draft must remain in place until the member chooses to leave.
 const inform=self.clients.matchAll({type:'window'}).then(tabs=>{
   for(const tab of tabs){
     try{if(portalWindow(tab))tab.postMessage({type:'angeda-notice-arrived'})}catch{/* Window closed. */}
   }
 }).catch(()=>{});
 event.waitUntil(Promise.all([display,inform]))
});
self.addEventListener('notificationclick',event=>{
 event.notification.close();
 event.waitUntil((async()=>{
   const base=self.registration.scope;
   const clients=await self.clients.matchAll({type:'window'});
   for(const tab of clients){
     if(portalWindow(tab)&&'focus' in tab){
       try{
         const focused=await tab.focus();
         (focused||tab).postMessage({type:'angeda-open-notices'});
         return
       }catch{/* Fall back to a fresh school window. */}
     }
   }
   await self.clients.openWindow(new URL('#noticeboard',base).href);
 })())
});
