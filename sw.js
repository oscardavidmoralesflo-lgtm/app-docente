// Solo guarda el shell público de estudio y los archivos de esta compilación.
// Los datos y las respuestas de usuario siguen a cargo de la app, fuera de esta caché.
// La finalización compartida guarda la huella de cada archivo del paquete definitivo.
const ARCHIVOS = ["./assets/Acceso-VxbGER99.js","./assets/ArticuloNormograma-BNDtE0Ax.js","./assets/Buscador-CVGTgUJT.js","./assets/Candado-E4nsoVZ1.js","./assets/Concurso-DBKg3iDJ.js","./assets/Consulta-BpS5pr6F.js","./assets/Errores-DkkyH6_5.js","./assets/EstadoCobertura-BnjS2LPT.js","./assets/HistorialSimulacros-B2ZlAnwj.js","./assets/Legal-CxoKUPKl.js","./assets/ModuloVista-DY3whhsg.js","./assets/NormasCasos-DvrSPW3Y.js","./assets/Perfil-Cyo6O_Pt.js","./assets/Practica-gxDIsN-q.js","./assets/Premium-CaOcN19-.js","./assets/Progreso-ano335uF.js","./assets/Psicotecnica-n6IC7s01.js","./assets/ReportarError-DEK0DwvB.js","./assets/SoporteStoa-25QmXAPa.css","./assets/SoporteStoa-bAVnnCg8.js","./assets/Tarjetas-DANbU-TE.js","./assets/Temario-DFphtp5t.js","./assets/app-C5jJlADx.css","./assets/app-tF5cBjzn.js","./assets/bodoni-moda-latin-opsz-italic-BCRrlh7t.woff2","./assets/bodoni-moda-latin-opsz-normal-X2BzlAjV.woff2","./assets/fuentes-B1519vBp.js","./assets/hanken-grotesk-latin-wght-normal-CaVRRdDk.woff2","./assets/jetbrains-mono-latin-wght-normal-B9CIFXIH.woff2","./assets/jsxRuntime-CisXNpcv.js","./assets/normograma-D9C5XyUR.js","./datos/publico/perfiles-021831828ae64de37ea6cd53d1b705e87c7e02b66bbdbde8c32fd726669a4156.json","./datos/publico/planes-06a7c63b2bf2f5be57eb6d6b2ed8c8890f87254b92618d111fde80d68c154d6f.json","./icons/apple-touch-icon.png","./icons/icon-192.png","./icons/icon-512.png","./inicio.js","./manifest.json"];
const HASHES = {"./assets/Acceso-VxbGER99.js":"381a0e34649865e73b12a209b8f0e33d7e934d26e979cd86afed6e926f60c8c6","./assets/ArticuloNormograma-BNDtE0Ax.js":"e838b09d196391eaa185f70f9e39445e2da1eb0c84ac60fed1f0c5b4cfa255b2","./assets/Buscador-CVGTgUJT.js":"70ab7e5f08a7fba548b42da631d0a2adc31a4c327d34c4fe8970cdf40b566b81","./assets/Candado-E4nsoVZ1.js":"d2a06f14f9d7b5f88b23a318185cd1c07e6b4c7522fba3759094eea3e6d9acc9","./assets/Concurso-DBKg3iDJ.js":"558d00b6a6e1466cdd0bea09ef6049de232f17b617c6e03a10f7ece2002d574c","./assets/Consulta-BpS5pr6F.js":"b5bdfd3b98e8f8b17e8c8bd956d456c9b7e54c40eef1b565a2cf380099b3c461","./assets/Errores-DkkyH6_5.js":"9dd78b8a398fdbc9105f031e9811e8a7468ebaca0ccba591da2a341e13c794f7","./assets/EstadoCobertura-BnjS2LPT.js":"779159d60f50cb2c7ddba1da914c51c8fa2d8322389635955925104ebd882d02","./assets/HistorialSimulacros-B2ZlAnwj.js":"3f54764e05dd8b223797b60f10e5cd26df77491fe9c804af8da7114ffa5ced72","./assets/Legal-CxoKUPKl.js":"788082080e9d580f8f4871618b59ed0e68aea0142152b07558adcb13a8ddf8a2","./assets/ModuloVista-DY3whhsg.js":"7fcedc80ce0c32554f1e96097e71cd59025c57c46eba3f2d44643254c342e456","./assets/NormasCasos-DvrSPW3Y.js":"9f9dce1a89efefd7c96c5c40ad961a7f7cfaa30dbf9538c51988024d6b7449a9","./assets/Perfil-Cyo6O_Pt.js":"4ddf17ecdb01af3ad26d2a562f17590da672847b5397ee4a9916c218ac990dd5","./assets/Practica-gxDIsN-q.js":"d49d176c11657078ad3abd17b1f1df61f37a3ce5613665ae9dd60606b068a00b","./assets/Premium-CaOcN19-.js":"7d1b6b3c8368c07535af56b71ba6e05b7e64da680ccfab4ff253081c03c5217a","./assets/Progreso-ano335uF.js":"e33b85c8b8b6ec3d3c98da9d5f98ff03735f6761aab2a466623414d6f1ca315a","./assets/Psicotecnica-n6IC7s01.js":"9d3a1ac378574ae737e158f6b0778c25f8974298556329247b83afd1ea3a49e0","./assets/ReportarError-DEK0DwvB.js":"706257802427867e99b662312afab7f4b81a8f14fdabd8bf04fe856d14f7e2ea","./assets/SoporteStoa-25QmXAPa.css":"524c4116bd89de58e3bd866bac4e9b61fc948616e4db1c302cb19507857f4ee0","./assets/SoporteStoa-bAVnnCg8.js":"8ccb8cceb2c70c3c25497f02465049251f593b23878a2f0c8c6029ee4a0c59db","./assets/Tarjetas-DANbU-TE.js":"c9a0283f5147519209ad311a6e6272bdfa127071212085f5a60ad7a74b28a08a","./assets/Temario-DFphtp5t.js":"2e7c298a0e212cb21464a8e346630e79340958908a8658537511452e73f9b496","./assets/app-C5jJlADx.css":"127fa10fdbd25635c0b09be8ea6f8170d05bfbcbcefde1c904716a70092e9a63","./assets/app-tF5cBjzn.js":"064ec96998dea370957035bb4c1cc995bb224428a5ef17d3a64b61f0cf40ef76","./assets/bodoni-moda-latin-opsz-italic-BCRrlh7t.woff2":"b737328c13b92784ee78d99e62e3bcc38eeef0f2dba41d107637b3acea46781f","./assets/bodoni-moda-latin-opsz-normal-X2BzlAjV.woff2":"c032219ef636f7b4932f7d1dc91bdab602c970f090770b546bea4effaab3463c","./assets/fuentes-B1519vBp.js":"72a132990eac7c51b733db865258216b9b59c5fbb26ae74e15c462f72978d012","./assets/hanken-grotesk-latin-wght-normal-CaVRRdDk.woff2":"e9201eddf1d41d0b62253295d869ce3cf65768f7102b797f02c7f8c876b4a9d5","./assets/jetbrains-mono-latin-wght-normal-B9CIFXIH.woff2":"18be452724bfdc236c074ca94a249a7f41a86752c7d04ab258ce9ed5651f6a7e","./assets/jsxRuntime-CisXNpcv.js":"46c79820aa9b1f024d1e52db79546f1740aa1cff56f906e42e34b14175ef7de2","./assets/normograma-D9C5XyUR.js":"e34f4c06c77ad3613caedbf9f2123daa2587b679137d8cea1fca5550fb6a40d5","./datos/publico/perfiles-021831828ae64de37ea6cd53d1b705e87c7e02b66bbdbde8c32fd726669a4156.json":"021831828ae64de37ea6cd53d1b705e87c7e02b66bbdbde8c32fd726669a4156","./datos/publico/planes-06a7c63b2bf2f5be57eb6d6b2ed8c8890f87254b92618d111fde80d68c154d6f.json":"06a7c63b2bf2f5be57eb6d6b2ed8c8890f87254b92618d111fde80d68c154d6f","./icons/apple-touch-icon.png":"7c5dfce04388b7883ff806dacb99ff6ff8d8af336fb25c4682b883055ec20929","./icons/icon-192.png":"a4db497d50bc7ff22ccca56d614b320d09323b330fc3c1afdf0b1e16cbcb12c0","./icons/icon-512.png":"c59c7f7db9f2a1c514f15d813239eb4a904df9d8bc6327c9de48fed97ba900b8","./index.html":"f5f388749f2f3afc4d78fc60e3ccafd53a3237b66d49a587ba3700a83ab8d2c8","./inicio.js":"6b4d97ea7d690ec0c1831f7b77fa709dd0d1c108a112bde0bc6df45e59aee36d","./manifest.json":"7bdfaa8002d2ad3b6856f5ef5bf13341889049906e9f6af0bce6b15dd751ca36"};
const VERSION = "stoa-app-6f207e97b27f96697961";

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
