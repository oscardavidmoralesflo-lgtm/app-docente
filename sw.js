// Solo guarda el shell público de estudio y los archivos de esta compilación.
// Los datos y las respuestas de usuario siguen a cargo de la app, fuera de esta caché.
// La finalización compartida guarda la huella de cada archivo del paquete definitivo.
const ARCHIVOS = ["./assets/Acceso-Bhgt92_9.js","./assets/ArticuloNormograma-y09GJoKh.js","./assets/Buscador-D-k_DvPw.js","./assets/Candado-D2y8zuZl.js","./assets/Concurso-BnM3dAEZ.js","./assets/Consulta-C0CEnbGr.js","./assets/Errores-CAKpVqX-.js","./assets/EstadoCobertura-HwFVQYeo.js","./assets/GuardarTexto-BNzB8EaY.js","./assets/HistorialSimulacros-CoyWbgHL.js","./assets/Legal-BSZqhieb.js","./assets/ModuloVista-C1PHUz7m.js","./assets/NormasCasos-DSyQA5Y0.js","./assets/Perfil-Bzg5ipIb.js","./assets/Practica-B-FIVkb3.js","./assets/Premium-CdnY5u6p.js","./assets/Progreso-CnakY-cL.js","./assets/Psicotecnica-BjtAF_uv.js","./assets/ReportarError-Cfg3fQfX.js","./assets/SoporteStoa-25QmXAPa.css","./assets/SoporteStoa-X82vg8ls.js","./assets/Tarjetas-qxvod4iw.js","./assets/Temario-hXVJm-nC.js","./assets/app-BaxIUzUo.js","./assets/app-CSCzygF1.css","./assets/bodoni-moda-latin-opsz-italic-BCRrlh7t.woff2","./assets/bodoni-moda-latin-opsz-normal-X2BzlAjV.woff2","./assets/fuentes-B1519vBp.js","./assets/hanken-grotesk-latin-wght-normal-CaVRRdDk.woff2","./assets/jetbrains-mono-latin-wght-normal-B9CIFXIH.woff2","./assets/jsxRuntime-BSGxtCDu.js","./assets/normograma-B8NHx6cr.js","./datos/publico/perfiles-21ca223d2173845fdd33ec18a68cb588af413271793aef3e68357e526732630e.json","./datos/publico/planes-3606fa42c9e6235a0cbd0b67a846c46134e9cd23c06b5e8bb6ce77a8abd17760.json","./icons/apple-touch-icon.png","./icons/icon-192.png","./icons/icon-512.png","./inicio.js","./manifest.json"];
const HASHES = {"./assets/Acceso-Bhgt92_9.js":"129fc537c38a01f1a726b118ba6f96dcb5ea4e216a7877d994b5646014a05ba1","./assets/ArticuloNormograma-y09GJoKh.js":"1dc585e5764bfb1a542d8d156869076ca33e8ae6c18e275c2670953e5e75c8e7","./assets/Buscador-D-k_DvPw.js":"fad2cbb748deedca60afb1d2cca9ec898e94556c5fbafffbe38066d6409c946c","./assets/Candado-D2y8zuZl.js":"7db40502c38a81e4ce7d058170b439f067c6565d1abd2d750110272cc0a02f1d","./assets/Concurso-BnM3dAEZ.js":"91eceb2900e66abba83f89adcf194daa90d78b366e7ee6d7af0efe2b3541a9b0","./assets/Consulta-C0CEnbGr.js":"b5aedc12af804205877a8c9298a4dafecd49f28bc5f385ca9f81477c7785bc8f","./assets/Errores-CAKpVqX-.js":"0e7b37fdf2fa25b683c898ebd17a7f0c1bdbfa895d0bd0f3510509a646d25ab7","./assets/EstadoCobertura-HwFVQYeo.js":"dc763a80166e7d85081e494ec8c0e40baa6a1941da4a4c322a96469d94f21865","./assets/GuardarTexto-BNzB8EaY.js":"b8bc8204505be38c99ba3a7f541180cbf38d4f1fcd8b94962384d8601f57b71a","./assets/HistorialSimulacros-CoyWbgHL.js":"5645fbb06f5b980d3cac7ccfcac43a874e66fd1b171461ef523dc3f943b99fdd","./assets/Legal-BSZqhieb.js":"88edc5ce55a2fcfa5a4b9974c6d88b2993e310b8663296bac776c0213ca64928","./assets/ModuloVista-C1PHUz7m.js":"ebb177a68aaa265c8d58aa4024a0887893493d30cd51214e3005fa294c187678","./assets/NormasCasos-DSyQA5Y0.js":"1414d7c315b08a3105d0f1d34d45c6f927ce81b0cb3866efa7d4fd7d2e2bf824","./assets/Perfil-Bzg5ipIb.js":"86b21644b3cf992d094f7ef7290cb2f04ae6704df9ebfdb3cc2d495ee9d37603","./assets/Practica-B-FIVkb3.js":"313bd9c6d9b7f781b432c29a22f99ff370596937ab8a7c1f3a29392abe117306","./assets/Premium-CdnY5u6p.js":"dffc26f585db6a81942f3aec1e12b8e780ff2d84d4defc263829a58900da0160","./assets/Progreso-CnakY-cL.js":"8ac9a3e5b38dc6c698fc9bf7ae9951c09a2a5572275b3224a3fc7ac8ef6cd171","./assets/Psicotecnica-BjtAF_uv.js":"8448ba8969b2c03b0e727623b9e8672fda76d7b8d479943ebfefda148f32347a","./assets/ReportarError-Cfg3fQfX.js":"e7d4868b6ae94137b47a7283a108512446414513565eef2c3037548b71cf7106","./assets/SoporteStoa-25QmXAPa.css":"524c4116bd89de58e3bd866bac4e9b61fc948616e4db1c302cb19507857f4ee0","./assets/SoporteStoa-X82vg8ls.js":"ace2f698a7a2f52df813073b8a856f775103a90a0009242413d74dc4502e851f","./assets/Tarjetas-qxvod4iw.js":"85e3031b8d2ab9dc733b799c73a6553db41e74e7814f78fbc196d61a082c3703","./assets/Temario-hXVJm-nC.js":"538eb8d651644f7e05eddb793afa4bfaddc2aa1e4089f1f2dc742970f75b44c3","./assets/app-BaxIUzUo.js":"9a1fd1617fec480981707370a4dc7638c3b36c1ad5ce86ea95e09b6bfbe54997","./assets/app-CSCzygF1.css":"19001724b4b46ece79c32d0f814ec4191f7211e52670894a021b7bb6075c69ad","./assets/bodoni-moda-latin-opsz-italic-BCRrlh7t.woff2":"b737328c13b92784ee78d99e62e3bcc38eeef0f2dba41d107637b3acea46781f","./assets/bodoni-moda-latin-opsz-normal-X2BzlAjV.woff2":"c032219ef636f7b4932f7d1dc91bdab602c970f090770b546bea4effaab3463c","./assets/fuentes-B1519vBp.js":"72a132990eac7c51b733db865258216b9b59c5fbb26ae74e15c462f72978d012","./assets/hanken-grotesk-latin-wght-normal-CaVRRdDk.woff2":"e9201eddf1d41d0b62253295d869ce3cf65768f7102b797f02c7f8c876b4a9d5","./assets/jetbrains-mono-latin-wght-normal-B9CIFXIH.woff2":"18be452724bfdc236c074ca94a249a7f41a86752c7d04ab258ce9ed5651f6a7e","./assets/jsxRuntime-BSGxtCDu.js":"9ef2ce3cfda2c9e539e7a3797f2fb35eb32fb29336f1f7202745908997b519b9","./assets/normograma-B8NHx6cr.js":"27979461c2dfac16e68c2aefddf0838b169de40f6a650108fb5921f440f3ce90","./datos/publico/perfiles-21ca223d2173845fdd33ec18a68cb588af413271793aef3e68357e526732630e.json":"21ca223d2173845fdd33ec18a68cb588af413271793aef3e68357e526732630e","./datos/publico/planes-3606fa42c9e6235a0cbd0b67a846c46134e9cd23c06b5e8bb6ce77a8abd17760.json":"3606fa42c9e6235a0cbd0b67a846c46134e9cd23c06b5e8bb6ce77a8abd17760","./icons/apple-touch-icon.png":"7c5dfce04388b7883ff806dacb99ff6ff8d8af336fb25c4682b883055ec20929","./icons/icon-192.png":"a4db497d50bc7ff22ccca56d614b320d09323b330fc3c1afdf0b1e16cbcb12c0","./icons/icon-512.png":"c59c7f7db9f2a1c514f15d813239eb4a904df9d8bc6327c9de48fed97ba900b8","./index.html":"ef8b4e6e2b3796ea9a8c8cb0bd09c908eb009ed8fa59a88e8fdc7a199fc42f7c","./inicio.js":"6b4d97ea7d690ec0c1831f7b77fa709dd0d1c108a112bde0bc6df45e59aee36d","./manifest.json":"7bdfaa8002d2ad3b6856f5ef5bf13341889049906e9f6af0bce6b15dd751ca36"};
const VERSION = "stoa-app-695200b959110466c476";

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
