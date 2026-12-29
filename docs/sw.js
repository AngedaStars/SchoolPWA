// Build 3684c3c6111439f3. A live school always needs a fresh session and connection.
// Clear old shell caches without navigating windows that may have unsaved forms.
self.addEventListener('install', event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event=>event.waitUntil((async()=>{
 const prefix='angeda-pwa-'+self.registration.scope+'-';
 const old=(await caches.keys()).filter(k=>k.startsWith(prefix));
 for(const k of old)await caches.delete(k);
 await self.clients.claim();
})()));

// Revalidate just the public start page on launch. Never intercept school API calls.
self.addEventListener('fetch',event=>{
 const request=event.request;
 if(request.method!=='GET'||request.mode!=='navigate')return;
 const page=new URL(request.url),scope=self.registration.scope;
 page.search='';page.hash='';
 if(page.href!==scope&&page.href!==new URL('index.html',scope).href)return;
 event.respondWith(fetch(request,{cache:'no-cache'}));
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
