// Build 0143bec2abae768a. A live school always needs a fresh session and connection.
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
const staticFiles=["Inter.woff2?v=535be0f7e117","app.css?v=bf8c0bfeffcb1d","app.js?v=da818a00c4626d","assistant.js?v=822f3a165f8a30","courtyard.webp?v=dea34c619ebe","front-small.webp?v=1610fdbee870","front.webp?v=dfa29590ab6f","modules.js?v=a219f3a6186a4e","star-assets.js?v=03033c675c0b1b","star-engine.html?v=b13c76e8245280"];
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
 let message=null;
 try{message=event.data?.json()}catch{}
 const payload=message?.data||message;
 if(payload?.type==='period'&&Number.isSafeInteger(payload.starts)){
   const left=Math.ceil((payload.starts-Date.now())/60000);
   if(left<=0||left>16)return;
   event.waitUntil(self.registration.showNotification('Angeda Stars · Next period',{
     body:'Your next period starts in '+left+(left===1?' minute.':' minutes.')+' Tap for your timetable.',
     icon:new URL('icon-192.png',self.registration.scope).href,tag:'period-'+payload.starts,
     data:{period:true},lang:'en-UG'
   }));
   return
 }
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
 const period=event.notification.data?.period===true;
 event.notification.close();
 event.waitUntil((async()=>{
   const base=self.registration.scope;
   const clients=await self.clients.matchAll({type:'window'});
   for(const tab of clients){
     if(portalWindow(tab)&&'focus' in tab){
       try{
         const focused=await tab.focus();
         (focused||tab).postMessage({type:period?'angeda-open-period':'angeda-open-notices'});
         return
       }catch{/* Fall back to a fresh school window. */}
     }
   }
   await self.clients.openWindow(new URL(period?'#timetable':'#noticeboard',base).href);
 })())
});
