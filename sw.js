// Solo guarda el shell público de estudio y los archivos de esta compilación.
// Los datos y las respuestas de usuario siguen a cargo de la app, fuera de esta caché.
// La finalización compartida guarda la huella de cada archivo del paquete definitivo.
const ARCHIVOS = ["./assets/Acceso-D7Z5YKcD.js","./assets/ArticuloNormograma-y09GJoKh.js","./assets/Buscador-D-k_DvPw.js","./assets/Candado-D2y8zuZl.js","./assets/Concurso-CakD27WO.js","./assets/Consulta-DSX9hL2S.js","./assets/Errores--AYNoD1d.js","./assets/EstadoCobertura-HwFVQYeo.js","./assets/HistorialSimulacros-CoyWbgHL.js","./assets/Legal-BqFyaAWt.js","./assets/ModuloVista-oZH_wFSb.js","./assets/NormasCasos-Dnh_t9oC.js","./assets/Perfil-BHNVaKoA.js","./assets/Practica-CAY3Xymt.js","./assets/Premium-BJg5m43m.js","./assets/Progreso-DnN6E1aU.js","./assets/Psicotecnica-ObmPekGs.js","./assets/ReportarError-Cfg3fQfX.js","./assets/SoporteStoa-25QmXAPa.css","./assets/SoporteStoa-C0p77dSQ.js","./assets/Tarjetas-CsNyEI6S.js","./assets/Temario-D2nUDCov.js","./assets/app-BHHIaHvF.js","./assets/app-C5jJlADx.css","./assets/bodoni-moda-latin-opsz-italic-BCRrlh7t.woff2","./assets/bodoni-moda-latin-opsz-normal-X2BzlAjV.woff2","./assets/fuentes-B1519vBp.js","./assets/hanken-grotesk-latin-wght-normal-CaVRRdDk.woff2","./assets/jetbrains-mono-latin-wght-normal-B9CIFXIH.woff2","./assets/jsxRuntime-BSGxtCDu.js","./assets/normograma-B8NHx6cr.js","./datos/publico/perfiles-e37f690f638870e17948a4fb2f087b01cdc7840ad23106ccd9c4d92e663518df.json","./datos/publico/planes-6ca57bd0c1271c6ec5c868f2049a545cb44cd7331c9b90b1cd30ffbabc98c728.json","./icons/apple-touch-icon.png","./icons/icon-192.png","./icons/icon-512.png","./inicio.js","./manifest.json"];
const HASHES = {"./assets/Acceso-D7Z5YKcD.js":"9651d839c21b46b9f1e2acd6f467438dcb8e25252e229a8e94c6d433cd91d8b3","./assets/ArticuloNormograma-y09GJoKh.js":"1dc585e5764bfb1a542d8d156869076ca33e8ae6c18e275c2670953e5e75c8e7","./assets/Buscador-D-k_DvPw.js":"fad2cbb748deedca60afb1d2cca9ec898e94556c5fbafffbe38066d6409c946c","./assets/Candado-D2y8zuZl.js":"7db40502c38a81e4ce7d058170b439f067c6565d1abd2d750110272cc0a02f1d","./assets/Concurso-CakD27WO.js":"d32b917e7ec78072573aaabb99204f81622d53f7e2855ed1ae7f716a9cd0b0dc","./assets/Consulta-DSX9hL2S.js":"63c42c8590c94988f84a1e7712b013b2ac3dbbfcd24d753afe3d8ea836986e8b","./assets/Errores--AYNoD1d.js":"07255caad5627591440aba7bbdba20a0dbea49cdbd250f7bb8351307f4003990","./assets/EstadoCobertura-HwFVQYeo.js":"dc763a80166e7d85081e494ec8c0e40baa6a1941da4a4c322a96469d94f21865","./assets/HistorialSimulacros-CoyWbgHL.js":"5645fbb06f5b980d3cac7ccfcac43a874e66fd1b171461ef523dc3f943b99fdd","./assets/Legal-BqFyaAWt.js":"e29d7feddad4e5abc01ebe1d1d08bfe6161276b6b19f50b4a5adff58f74d3768","./assets/ModuloVista-oZH_wFSb.js":"daf94880717a1d693c7cce7781b6e6c6bf348e237fd6b791661b2a8963b6d5d5","./assets/NormasCasos-Dnh_t9oC.js":"f8cc320b5abf29cf37bd08d480df92e4e45cbaa3b4ed0f40b8ca8e8a22ed4269","./assets/Perfil-BHNVaKoA.js":"f302868a40c7e1e92b01e80f7cb75f0bf5418e09e436d66b404991944605c8f9","./assets/Practica-CAY3Xymt.js":"e50db98a561da371447b1fc3eec7e033718e8883f548af1b02035036a0f7f84c","./assets/Premium-BJg5m43m.js":"f0db1d203440751cacc311deb114075798d2f99ecc67449178c084b72088ea34","./assets/Progreso-DnN6E1aU.js":"e35796ec2e7e7f71d62213441a88842a9bccff26fa483fc436f52ec3b2a6c453","./assets/Psicotecnica-ObmPekGs.js":"eebac67234aaedbfbc555a78b8284f844d064482a28d74adc6edf685a5650785","./assets/ReportarError-Cfg3fQfX.js":"e7d4868b6ae94137b47a7283a108512446414513565eef2c3037548b71cf7106","./assets/SoporteStoa-25QmXAPa.css":"524c4116bd89de58e3bd866bac4e9b61fc948616e4db1c302cb19507857f4ee0","./assets/SoporteStoa-C0p77dSQ.js":"f289c03f94b563da9544aed74af982278b36b5c7c07cd6d9d1e76a91111e157e","./assets/Tarjetas-CsNyEI6S.js":"26a2f1030a4d622eadcc7b076766bfead1a2f864b2b9007ed27e4810a38d135c","./assets/Temario-D2nUDCov.js":"af297f0c6955a39c4902ee08e112c504af87c66f0624644c6f91e21f34eccd15","./assets/app-BHHIaHvF.js":"51ad7499761abe933e9a491ff2aa2058255d1add343248b5a25e179d22fde403","./assets/app-C5jJlADx.css":"127fa10fdbd25635c0b09be8ea6f8170d05bfbcbcefde1c904716a70092e9a63","./assets/bodoni-moda-latin-opsz-italic-BCRrlh7t.woff2":"b737328c13b92784ee78d99e62e3bcc38eeef0f2dba41d107637b3acea46781f","./assets/bodoni-moda-latin-opsz-normal-X2BzlAjV.woff2":"c032219ef636f7b4932f7d1dc91bdab602c970f090770b546bea4effaab3463c","./assets/fuentes-B1519vBp.js":"72a132990eac7c51b733db865258216b9b59c5fbb26ae74e15c462f72978d012","./assets/hanken-grotesk-latin-wght-normal-CaVRRdDk.woff2":"e9201eddf1d41d0b62253295d869ce3cf65768f7102b797f02c7f8c876b4a9d5","./assets/jetbrains-mono-latin-wght-normal-B9CIFXIH.woff2":"18be452724bfdc236c074ca94a249a7f41a86752c7d04ab258ce9ed5651f6a7e","./assets/jsxRuntime-BSGxtCDu.js":"9ef2ce3cfda2c9e539e7a3797f2fb35eb32fb29336f1f7202745908997b519b9","./assets/normograma-B8NHx6cr.js":"27979461c2dfac16e68c2aefddf0838b169de40f6a650108fb5921f440f3ce90","./datos/publico/perfiles-e37f690f638870e17948a4fb2f087b01cdc7840ad23106ccd9c4d92e663518df.json":"e37f690f638870e17948a4fb2f087b01cdc7840ad23106ccd9c4d92e663518df","./datos/publico/planes-6ca57bd0c1271c6ec5c868f2049a545cb44cd7331c9b90b1cd30ffbabc98c728.json":"6ca57bd0c1271c6ec5c868f2049a545cb44cd7331c9b90b1cd30ffbabc98c728","./icons/apple-touch-icon.png":"7c5dfce04388b7883ff806dacb99ff6ff8d8af336fb25c4682b883055ec20929","./icons/icon-192.png":"a4db497d50bc7ff22ccca56d614b320d09323b330fc3c1afdf0b1e16cbcb12c0","./icons/icon-512.png":"c59c7f7db9f2a1c514f15d813239eb4a904df9d8bc6327c9de48fed97ba900b8","./index.html":"edb3b5d927ce267fd61b244d72480a38720cd8bbbdcff8da7188a540e880139c","./inicio.js":"6b4d97ea7d690ec0c1831f7b77fa709dd0d1c108a112bde0bc6df45e59aee36d","./manifest.json":"7bdfaa8002d2ad3b6856f5ef5bf13341889049906e9f6af0bce6b15dd751ca36"};
const VERSION = "stoa-app-566db6f762d551d95648";

let rutas;
function rutasPublicas() {
  if (!rutas) {
    const index = new URL("./index.html", self.registration.scope).href;
    const raiz = new URL("./", self.registration.scope).href;
    rutas = { index, raiz, archivos: new Set([index, ...ARCHIVOS.map((f) => new URL(f, self.registration.scope).href)]),
      hashes: new Map(Object.entries(HASHES).map(([f, hash]) => [new URL(f, self.registration.scope).href, hash])) };
  }
  return rutas;
}

function respuestaPublica(r, url) {
  const tipo = r.headers.get("Content-Type")?.split(";")[0].trim().toLowerCase() ?? "";
  const ruta = new URL(url).pathname;
  const tipoValido = ruta.endsWith("/index.html") ? tipo === "text/html"
    : ruta.endsWith(".js") ? /^(?:text|application)\/(?:javascript|ecmascript)$/.test(tipo)
    : ruta.endsWith(".css") ? tipo === "text/css"
    : ruta.endsWith(".json") ? /^(?:application\/json|application\/manifest\+json)$/.test(tipo)
    : !!tipo && tipo !== "text/html";
  return r.status === 200 && r.type === "basic" && !r.redirected && r.url === url && tipoValido
    && !/(?:^|,)\s*(?:private|no-store)\b/i.test(r.headers.get("Cache-Control") ?? "")
    && !/(?:^|,)\s*(?:cookie|authorization|\*)\s*(?:,|$)/i.test(r.headers.get("Vary") ?? "");
}

self.addEventListener("install", (e) => {
  e.waitUntil((async () => {
    const { archivos, hashes } = rutasPublicas();
    const entradas = await Promise.all([...archivos].map(async (url) => {
      // Nunca enviar cookies ni seguir redirecciones al preparar una copia pública.
      const r = await fetch(new Request(url, { credentials: "omit", cache: "reload", redirect: "error" }));
      if (!respuestaPublica(r, url)) throw new Error("No se pudo preparar la app sin conexión");
      const esperado = hashes.get(url);
      if (!/^[a-f0-9]{64}$/.test(esperado ?? "")) throw new Error("Falta la huella del archivo público");
      const bytes = await r.clone().arrayBuffer();
      const huella = await crypto.subtle.digest("SHA-256", bytes);
      const recibido = [...new Uint8Array(huella)].map((b) => b.toString(16).padStart(2, "0")).join("");
      if (recibido !== esperado) throw new Error("Los archivos pertenecen a otra compilación");
      return [url, r];
    }));
    const cache = await caches.open(VERSION);
    await Promise.all(entradas.map(([url, r]) => cache.put(url, r)));
    // Sin skipWaiting: la versión anterior conserva sus chunks hasta cerrar todas sus ventanas.
  })());
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks
    .filter((k) => k !== VERSION && /^(?:stoa-[a-f0-9]{10}|stoa-app-[a-f0-9]{20})$/.test(k))
    .map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  const url = new URL(req.url);
  url.hash = ""; // las vistas de estudio usan fragmentos; no forman parte del archivo público
  // Incluye Auth, API, Cloudflare, landing, admin y rutas desconocidas: siempre a la red.
  if (url.origin !== location.origin || url.search || /\/(?:admin(?:\.html)?|bienvenida)(?:\/|$)/.test(url.pathname)) return;
  if (req.method !== "GET" || req.headers.has("Authorization") || req.cache === "no-store") return;
  const { index, raiz, archivos } = rutasPublicas();
  const esShell = req.mode === "navigate" && (url.href === raiz || url.href === index);
  if (!esShell && (req.mode === "navigate" || !archivos.has(url.href))) return;
  // HTML y chunks proceden siempre de la misma generación; las navegaciones nunca la sobrescriben.
  e.respondWith(caches.open(VERSION).then((cache) => cache.match(esShell ? index : req))
    .then((hit) => hit || fetch(req)));
});

// El recordatorio retoma la vista abierta. Si hace falta abrir la app, lleva a Práctica.
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((cs) => {
    const { index, raiz } = rutasPublicas();
    const estudio = cs.find((c) => {
      const url = new URL(c.url);
      url.hash = "";
      url.search = "";
      return url.href === raiz || url.href === index;
    });
    if (estudio) return estudio.focus();
    const destino = new URL(e.notification.data?.url ?? "./#practica", self.registration.scope);
    return self.clients.openWindow(destino.href);
  }));
});
