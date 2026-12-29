var CACHE='bdv-1.20.1-f4c060425b87';
var ASSETS=['./','./index.html','./app.enc?h=f4c060425b87','./manifest.webmanifest','./icon.png'];
self.addEventListener('install',function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(ASSETS);}).then(function(){return self.skipWaiting();}));
});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(ks){
    return Promise.all(ks.filter(function(k){return k!==CACHE;}).map(function(k){return caches.delete(k);}));
  }).then(function(){return self.clients.claim();}));
});
self.addEventListener('fetch',function(e){
  if(e.request.method!=='GET')return;
  var url=e.request.url;
  if(url.indexOf('app.enc?h=f4c060425b87')>=0){
    e.respondWith(caches.match(e.request).then(function(r){
      return r||fetch(e.request).then(function(net){
        var cp=net.clone();caches.open(CACHE).then(function(c){c.put(e.request,cp);});return net;
      });
    }));
    return;
  }
  if(url.indexOf(self.location.origin)!==0)return;
  e.respondWith(fetch(e.request).then(function(net){
    var cp=net.clone();caches.open(CACHE).then(function(c){c.put(e.request,cp);});return net;
  }).catch(function(){return caches.match(e.request);}));
});
