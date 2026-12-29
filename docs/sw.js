// Build 31b0fa7c1803c740. A live school always needs a fresh session and connection.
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

// The worker never displays remote content or navigates to a remote payload URL.
self.addEventListener('push', event=>{
 event.waitUntil(self.registration.showNotification('Angeda Stars',{
   body:'New school notice. Tap to open the noticeboard.',
   icon:new URL('icon-192.png',self.registration.scope).href,
   lang:'en-UG'
 }))
});
self.addEventListener('notificationclick',event=>{
 event.notification.close();
 event.waitUntil((async()=>{
   const base=self.registration.scope;
   const entry=new URL('index.html',base).href;
   const clients=await self.clients.matchAll({type:'window'});
   for(const tab of clients){
     const url=new URL(tab.url);url.hash='';url.search='';
     if((url.href===base||url.href===entry)&&'focus' in tab){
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
