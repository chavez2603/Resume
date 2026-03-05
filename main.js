// Cargar el service worker
if ('serviceWorker' in navigator) {
    console.log('Service Worker is supported');

    window.addEventListener('load', function() {
        navigator.serviceWorker.register('./sw.js')
        .then(reg => console.log('Service Worker registered with scope: ', reg.scope))
        .catch(err => console.log('Service Worker registration failed: ', err));
    });
} else {
    console.log('Service Worker is not supported in this browser.');
}