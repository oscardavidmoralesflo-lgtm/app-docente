// Solo guarda el shell público de estudio y los archivos de esta compilación.
// Los datos y las respuestas de usuario siguen a cargo de la app, fuera de esta caché.
// La finalización compartida guarda la huella de cada archivo del paquete definitivo.
const ARCHIVOS = ["./assets/Acceso-CYcD2EdE.js","./assets/ArticuloNormograma-y09GJoKh.js","./assets/Buscador-D-k_DvPw.js","./assets/Candado-D2y8zuZl.js","./assets/Concurso-7Mne9TV0.js","./assets/Consulta-CEhZ2ViD.js","./assets/Errores-HjWZrIKu.js","./assets/EstadoCobertura-HwFVQYeo.js","./assets/GuardarTexto-BNzB8EaY.js","./assets/HistorialSimulacros-CoyWbgHL.js","./assets/Legal-Dm16KurP.js","./assets/ModuloVista-DuUb2iDP.js","./assets/NormasCasos-D_hFe2Jn.js","./assets/Perfil-CloIHYur.js","./assets/Practica-ByAlGI18.js","./assets/Premium-DO9kVgoS.js","./assets/Progreso-CReJz2JM.js","./assets/Psicotecnica-MMgKIZ9a.js","./assets/ReportarError-Cfg3fQfX.js","./assets/SoporteStoa-25QmXAPa.css","./assets/SoporteStoa-CuUd1zGV.js","./assets/Tarjetas-9Enxjnae.js","./assets/Temario-BMz0gSjP.js","./assets/app-BWTXfZ46.js","./assets/app-Cr5WM73d.css","./assets/bodoni-moda-latin-opsz-italic-BCRrlh7t.woff2","./assets/bodoni-moda-latin-opsz-normal-X2BzlAjV.woff2","./assets/fuentes-B1519vBp.js","./assets/hanken-grotesk-latin-wght-normal-CaVRRdDk.woff2","./assets/jetbrains-mono-latin-wght-normal-B9CIFXIH.woff2","./assets/jsxRuntime-BSGxtCDu.js","./assets/normograma-B8NHx6cr.js","./datos/publico/perfiles-b29b14026d01ef236a66b699c0e8356c16c601f6f5f50ff11ef09f015895dec6.json","./datos/publico/planes-7322cb93f8cf2f08cc2b2c048a052c300ac729c294c99b6824fc35af1e251efd.json","./icons/apple-touch-icon.png","./icons/icon-192.png","./icons/icon-512.png","./inicio.js","./manifest.json"];
const HASHES = {"./assets/Acceso-CYcD2EdE.js":"61aec26d4ba402ab5e3ed74e2650619ff317dfdc08880cdd58d65c11ac4652bc","./assets/ArticuloNormograma-y09GJoKh.js":"1dc585e5764bfb1a542d8d156869076ca33e8ae6c18e275c2670953e5e75c8e7","./assets/Buscador-D-k_DvPw.js":"fad2cbb748deedca60afb1d2cca9ec898e94556c5fbafffbe38066d6409c946c","./assets/Candado-D2y8zuZl.js":"7db40502c38a81e4ce7d058170b439f067c6565d1abd2d750110272cc0a02f1d","./assets/Concurso-7Mne9TV0.js":"bc16a83e6af9e5cc8cdcb4027b7c82acc29422f8b874ed1b62721ae05a0f2c09","./assets/Consulta-CEhZ2ViD.js":"5bf832baaa3df1a82692508929a9b44953f04cc523d1a78947e05912d1612930","./assets/Errores-HjWZrIKu.js":"8ad7e855a2a38fa955996eb708e897344ae74306eaafa461b3ebbb977129fc13","./assets/EstadoCobertura-HwFVQYeo.js":"dc763a80166e7d85081e494ec8c0e40baa6a1941da4a4c322a96469d94f21865","./assets/GuardarTexto-BNzB8EaY.js":"b8bc8204505be38c99ba3a7f541180cbf38d4f1fcd8b94962384d8601f57b71a","./assets/HistorialSimulacros-CoyWbgHL.js":"5645fbb06f5b980d3cac7ccfcac43a874e66fd1b171461ef523dc3f943b99fdd","./assets/Legal-Dm16KurP.js":"ccebcfe29a97ed8d3046bc9145d9ed1c0180f9603f95791fb3844f99f9eec44e","./assets/ModuloVista-DuUb2iDP.js":"785bd371a3f1c4ec1c7d9cdf62615f56c6925fecf57d3a422e6fcf9bea14f866","./assets/NormasCasos-D_hFe2Jn.js":"9aeb2323ef7b8e8a405a3fb148612a7a3f41045c55b88191fe84409ffab68e2d","./assets/Perfil-CloIHYur.js":"0d1ae81a0fa4f1b782f0c7fde49ffe5199c417ea6523c3d986220489d9398547","./assets/Practica-ByAlGI18.js":"39199b4dd7fc12d5dc75a76d623353c161833ac0c394bed61f8fee698b8c1ff9","./assets/Premium-DO9kVgoS.js":"ee68937c2afa5916f1e71a32d879cbafbef9a06010390b6c82681963623ad9d3","./assets/Progreso-CReJz2JM.js":"0702f35c6acb51b9258ffe9344673926dfb6aa7ef5e08cde40707774de565307","./assets/Psicotecnica-MMgKIZ9a.js":"7c914d26898d63c6d2142e6428124148e114114564a808d4a2a11f99676fbe2c","./assets/ReportarError-Cfg3fQfX.js":"e7d4868b6ae94137b47a7283a108512446414513565eef2c3037548b71cf7106","./assets/SoporteStoa-25QmXAPa.css":"524c4116bd89de58e3bd866bac4e9b61fc948616e4db1c302cb19507857f4ee0","./assets/SoporteStoa-CuUd1zGV.js":"21e0ee3aba2f8cc42eb1e65979161241d15460dfd0bc01e94a8e11769105447f","./assets/Tarjetas-9Enxjnae.js":"bc4333efcd8289c2d2d96e2c25f217c907e59482d40e58b85cdc3511ef6ce372","./assets/Temario-BMz0gSjP.js":"d3d0b13ef558a10b8c0b1ceb33d078e0129736d1f2b00d2e6304e89cae847488","./assets/app-BWTXfZ46.js":"8a83e3c5f86bd3d986a6598bb22dcb13e96f61b098febc5a5f4d2b8d79a48ac0","./assets/app-Cr5WM73d.css":"c59f8baa1ae666bae163b5f834a23dddf90059c196a5d5f55fb89b06997e905e","./assets/bodoni-moda-latin-opsz-italic-BCRrlh7t.woff2":"b737328c13b92784ee78d99e62e3bcc38eeef0f2dba41d107637b3acea46781f","./assets/bodoni-moda-latin-opsz-normal-X2BzlAjV.woff2":"c032219ef636f7b4932f7d1dc91bdab602c970f090770b546bea4effaab3463c","./assets/fuentes-B1519vBp.js":"72a132990eac7c51b733db865258216b9b59c5fbb26ae74e15c462f72978d012","./assets/hanken-grotesk-latin-wght-normal-CaVRRdDk.woff2":"e9201eddf1d41d0b62253295d869ce3cf65768f7102b797f02c7f8c876b4a9d5","./assets/jetbrains-mono-latin-wght-normal-B9CIFXIH.woff2":"18be452724bfdc236c074ca94a249a7f41a86752c7d04ab258ce9ed5651f6a7e","./assets/jsxRuntime-BSGxtCDu.js":"9ef2ce3cfda2c9e539e7a3797f2fb35eb32fb29336f1f7202745908997b519b9","./assets/normograma-B8NHx6cr.js":"27979461c2dfac16e68c2aefddf0838b169de40f6a650108fb5921f440f3ce90","./datos/publico/perfiles-b29b14026d01ef236a66b699c0e8356c16c601f6f5f50ff11ef09f015895dec6.json":"b29b14026d01ef236a66b699c0e8356c16c601f6f5f50ff11ef09f015895dec6","./datos/publico/planes-7322cb93f8cf2f08cc2b2c048a052c300ac729c294c99b6824fc35af1e251efd.json":"7322cb93f8cf2f08cc2b2c048a052c300ac729c294c99b6824fc35af1e251efd","./icons/apple-touch-icon.png":"7c5dfce04388b7883ff806dacb99ff6ff8d8af336fb25c4682b883055ec20929","./icons/icon-192.png":"a4db497d50bc7ff22ccca56d614b320d09323b330fc3c1afdf0b1e16cbcb12c0","./icons/icon-512.png":"c59c7f7db9f2a1c514f15d813239eb4a904df9d8bc6327c9de48fed97ba900b8","./index.html":"d99af7ce447d323dccb56407efbe7773a9f816492d09f51a70a274b4ca475b2f","./inicio.js":"6b4d97ea7d690ec0c1831f7b77fa709dd0d1c108a112bde0bc6df45e59aee36d","./manifest.json":"7bdfaa8002d2ad3b6856f5ef5bf13341889049906e9f6af0bce6b15dd751ca36"};
const VERSION = "stoa-app-1126b3eb01cd8bb16856";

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
