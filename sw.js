
// Service Worker cleared for Native Desktop Mode. 
// Standard browser caching will handle local resource loading.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', () => self.clients.claim());
