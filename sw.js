// Solo guarda el shell público de estudio y los archivos de esta compilación.
// Los datos y las respuestas de usuario siguen a cargo de la app, fuera de esta caché.
// La finalización compartida guarda la huella de cada archivo del paquete definitivo.
const ARCHIVOS = ["./assets/Acceso-C6AJpqlA.js","./assets/ArticuloNormograma-y09GJoKh.js","./assets/Buscador-D-k_DvPw.js","./assets/Candado-D2y8zuZl.js","./assets/Concurso-BFlFXs2c.js","./assets/Consulta-D-vlEt82.js","./assets/Errores-BZbMAtRF.js","./assets/EstadoCobertura-HwFVQYeo.js","./assets/GuardarTexto-BNzB8EaY.js","./assets/HistorialSimulacros-CoyWbgHL.js","./assets/Legal-Dv3wPOS9.js","./assets/ModuloVista-DzymxqFE.js","./assets/NormasCasos-BSzcppij.js","./assets/Perfil-Dtm6T4__.js","./assets/Practica-CsIght_p.js","./assets/Premium-BOHQtWNB.js","./assets/Progreso-fm_31I7u.js","./assets/Psicotecnica-CjbvntDH.js","./assets/ReportarError-Cfg3fQfX.js","./assets/SoporteStoa-25QmXAPa.css","./assets/SoporteStoa-X82vg8ls.js","./assets/Tarjetas-DvSj0BUN.js","./assets/Temario-Dk0ejObg.js","./assets/app-Cr5WM73d.css","./assets/app-CtbiBGAp.js","./assets/bodoni-moda-latin-opsz-italic-BCRrlh7t.woff2","./assets/bodoni-moda-latin-opsz-normal-X2BzlAjV.woff2","./assets/fuentes-B1519vBp.js","./assets/hanken-grotesk-latin-wght-normal-CaVRRdDk.woff2","./assets/jetbrains-mono-latin-wght-normal-B9CIFXIH.woff2","./assets/jsxRuntime-BSGxtCDu.js","./assets/normograma-B8NHx6cr.js","./datos/publico/perfiles-4e550f766c9103434bdfb6a659b6a325fc1f857d7fe2066412bbe0af65a599ae.json","./datos/publico/planes-557099366413391c150ec7c3946543069154cba3bcca3899fb72302b65e6c148.json","./icons/apple-touch-icon.png","./icons/icon-192.png","./icons/icon-512.png","./inicio.js","./manifest.json"];
const HASHES = {"./assets/Acceso-C6AJpqlA.js":"46c54bb1fd1f97a09fce4c2021c2fb67c98dd7d09762798962a0c10b4d24e9c4","./assets/ArticuloNormograma-y09GJoKh.js":"1dc585e5764bfb1a542d8d156869076ca33e8ae6c18e275c2670953e5e75c8e7","./assets/Buscador-D-k_DvPw.js":"fad2cbb748deedca60afb1d2cca9ec898e94556c5fbafffbe38066d6409c946c","./assets/Candado-D2y8zuZl.js":"7db40502c38a81e4ce7d058170b439f067c6565d1abd2d750110272cc0a02f1d","./assets/Concurso-BFlFXs2c.js":"e56fbc2b6b4038d20df0258b1588db9c5223be16dcc113596863b85f4fb1b89b","./assets/Consulta-D-vlEt82.js":"007f69280d4548084ee357a61896c5d740b2da9e7c3297c64e133dc14551d9b7","./assets/Errores-BZbMAtRF.js":"2a98a235a7b797b9e2fce85374ad0a9b8218534c34ccb78874b9ab4e696a6e9d","./assets/EstadoCobertura-HwFVQYeo.js":"dc763a80166e7d85081e494ec8c0e40baa6a1941da4a4c322a96469d94f21865","./assets/GuardarTexto-BNzB8EaY.js":"b8bc8204505be38c99ba3a7f541180cbf38d4f1fcd8b94962384d8601f57b71a","./assets/HistorialSimulacros-CoyWbgHL.js":"5645fbb06f5b980d3cac7ccfcac43a874e66fd1b171461ef523dc3f943b99fdd","./assets/Legal-Dv3wPOS9.js":"7647db20eca38e737636d6b763c9e3ef8ea11de03c9aed356b9b9062c4e996ae","./assets/ModuloVista-DzymxqFE.js":"26f7875be8d346ec3df5dcfbcc1a0ed9e966729e9de126b70a44c5a340f53bce","./assets/NormasCasos-BSzcppij.js":"4528548aab8ef32e043e33537ddbe0090041569573624e3abb4232f7b3afe0ac","./assets/Perfil-Dtm6T4__.js":"b035d992731386252e495f6aed66664167a2ae1ab7f5956cb97a7347102b47a7","./assets/Practica-CsIght_p.js":"8e0eb74e8b3e736c6056aa9909086a01c7279e4e04fc39d365c265984bacf55e","./assets/Premium-BOHQtWNB.js":"2e8bc8d09e380caacd19b26d82cf95d3d1d697a4a3019089cac34ea905e0ea46","./assets/Progreso-fm_31I7u.js":"2e01905950cfa39293e63e6b21749f05d99da498067a2250c609b327af76ea21","./assets/Psicotecnica-CjbvntDH.js":"18c6ee11c3b3973cad4b5deafab1407271f90967185b0fa166d04032fdb15e2b","./assets/ReportarError-Cfg3fQfX.js":"e7d4868b6ae94137b47a7283a108512446414513565eef2c3037548b71cf7106","./assets/SoporteStoa-25QmXAPa.css":"524c4116bd89de58e3bd866bac4e9b61fc948616e4db1c302cb19507857f4ee0","./assets/SoporteStoa-X82vg8ls.js":"ace2f698a7a2f52df813073b8a856f775103a90a0009242413d74dc4502e851f","./assets/Tarjetas-DvSj0BUN.js":"0e6f161bf06a333156501e5acc1b7806274ab66aa83ecaf138bb861d1dd774e9","./assets/Temario-Dk0ejObg.js":"ea1b6e1454ce81c0b792cacf9438c113aa743eae76d4b5930cb396f685149d1e","./assets/app-Cr5WM73d.css":"c59f8baa1ae666bae163b5f834a23dddf90059c196a5d5f55fb89b06997e905e","./assets/app-CtbiBGAp.js":"a16285cdc11a4b3194ca78762223598e604dafc7945b450b88ec3d784e5ef3b7","./assets/bodoni-moda-latin-opsz-italic-BCRrlh7t.woff2":"b737328c13b92784ee78d99e62e3bcc38eeef0f2dba41d107637b3acea46781f","./assets/bodoni-moda-latin-opsz-normal-X2BzlAjV.woff2":"c032219ef636f7b4932f7d1dc91bdab602c970f090770b546bea4effaab3463c","./assets/fuentes-B1519vBp.js":"72a132990eac7c51b733db865258216b9b59c5fbb26ae74e15c462f72978d012","./assets/hanken-grotesk-latin-wght-normal-CaVRRdDk.woff2":"e9201eddf1d41d0b62253295d869ce3cf65768f7102b797f02c7f8c876b4a9d5","./assets/jetbrains-mono-latin-wght-normal-B9CIFXIH.woff2":"18be452724bfdc236c074ca94a249a7f41a86752c7d04ab258ce9ed5651f6a7e","./assets/jsxRuntime-BSGxtCDu.js":"9ef2ce3cfda2c9e539e7a3797f2fb35eb32fb29336f1f7202745908997b519b9","./assets/normograma-B8NHx6cr.js":"27979461c2dfac16e68c2aefddf0838b169de40f6a650108fb5921f440f3ce90","./datos/publico/perfiles-4e550f766c9103434bdfb6a659b6a325fc1f857d7fe2066412bbe0af65a599ae.json":"4e550f766c9103434bdfb6a659b6a325fc1f857d7fe2066412bbe0af65a599ae","./datos/publico/planes-557099366413391c150ec7c3946543069154cba3bcca3899fb72302b65e6c148.json":"557099366413391c150ec7c3946543069154cba3bcca3899fb72302b65e6c148","./icons/apple-touch-icon.png":"7c5dfce04388b7883ff806dacb99ff6ff8d8af336fb25c4682b883055ec20929","./icons/icon-192.png":"a4db497d50bc7ff22ccca56d614b320d09323b330fc3c1afdf0b1e16cbcb12c0","./icons/icon-512.png":"c59c7f7db9f2a1c514f15d813239eb4a904df9d8bc6327c9de48fed97ba900b8","./index.html":"1c1d0f25c3a03201b47977ce1b74c68c59478967548dc23243a06733f82f6c9a","./inicio.js":"6b4d97ea7d690ec0c1831f7b77fa709dd0d1c108a112bde0bc6df45e59aee36d","./manifest.json":"7bdfaa8002d2ad3b6856f5ef5bf13341889049906e9f6af0bce6b15dd751ca36"};
const VERSION = "stoa-app-904221358863da0745a7";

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
