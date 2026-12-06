// Service worker ringkas: diperlukan supaya Chrome benarkan "Install app".
// Ia tidak menyimpan sebarang data kewangan.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
