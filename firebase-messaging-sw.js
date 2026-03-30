// firebase-messaging-sw.js — requerido por Firebase Messaging SDK
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyCK6G6h0UzSLO2e57PZHbxUEOS2hAfnwbU",
  authDomain: "eunoia-shop-hn.firebaseapp.com",
  projectId: "eunoia-shop-hn",
  storageBucket: "eunoia-shop-hn.firebasestorage.app",
  messagingSenderId: "91297264195",
  appId: "1:91297264195:web:4f1b742a2b8ccb0f82daf6"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage(payload => {
  const { title, body } = payload.notification || {};
  self.registration.showNotification(title || 'ARK 📦', {
    body: body || '',
    icon: '/icon-192.png',
    badge: '/icon-192.png',
    tag: 'ark-fcm',
    renotify: true,
    vibrate: [200, 100, 200],
    data: { url: '/' }
  });
});

self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
      for (const client of list) {
        if ('focus' in client) { client.focus(); return; }
      }
      clients.openWindow('/');
    })
  );
});
