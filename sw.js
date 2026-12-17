const CACHE_NAME = 'interlab-portal-v12';
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png",
  "./splash-bg.png",
  "./splash-bg-desktop.jpg",
  "./splash-mobile-top.png",
  "./splash-mobile-bottom.png",
  "./formularios/reporte_servicio_interlab.html",
  "./formularios/checklist_herramientas_interlab.html",
  "./formularios/autoclave_interlab.html",
  "./formularios/balanzas_interlab.html",
  "./formularios/balanzas_humedad_interlab.html",
  "./formularios/campanas_extraccion_interlab.html",
  "./formularios/campanas_flujo_interlab.html",
  "./formularios/conductimetro_interlab.html",
  "./formularios/kjeldahl_interlab.html",
  "./formularios/dispensadores_automaticos_interlab.html",
  "./formularios/hornos_muflas_banos_interlab.html",
  "./formularios/luxometro_interlab.html",
  "./formularios/manometro_interlab.html",
  "./formularios/manometro_6_lecturas_interlab.html",
  "./formularios/manometros_diferenciales_interlab.html",
  "./formularios/toma_datos_multiparametros_interlab.html",
  "./formularios/ph_interlab.html",
  "./formularios/ph_portatil_interlab.html",
  "./formularios/picnometro_metalico_interlab.html",
  "./formularios/picnometro_vidrio_interlab.html",
  "./formularios/pipetas_interlab.html",
  "./formularios/refractometro_brix_interlab.html",
  "./formularios/refractometro_salinidad_interlab.html",
  "./formularios/termocuplas_interlab.html",
  "./formularios/termohigrometro_interlab.html",
  "./formularios/termometro_ir_interlab.html",
  "./formularios/termometro_vastago_analogo_interlab.html",
  "./formularios/termometro_vastago_interlab.html",
  "./formularios/vernier_interlab.html",
  "./formularios/viscosimetro_interlab.html"
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request)
      .then((res) => {
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return res;
      })
      .catch(() => caches.match(event.request).then((c) => c || caches.match('./index.html')))
  );
});
