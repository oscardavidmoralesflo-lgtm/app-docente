// Solo guarda el shell público de estudio y los archivos de esta compilación.
// Los datos y las respuestas de usuario siguen a cargo de la app, fuera de esta caché.
// La finalización compartida guarda la huella de cada archivo del paquete definitivo.
const ARCHIVOS = ["./assets/Acceso-W5C4ZifC.js","./assets/ArticuloNormograma-CDN6bSFx.js","./assets/Buscador-ukJosU6T.js","./assets/Candado-CCwYCwwP.js","./assets/Concurso-BcAbBZbm.js","./assets/Consulta-ds5cNZW6.js","./assets/Errores-B6HaRUrN.js","./assets/Esqueleto-BGTFaYLG.js","./assets/EstadoCobertura-DigiRRPP.js","./assets/GuardarTexto-BKVxsiQx.js","./assets/HistorialSimulacros-YGlfcDum.js","./assets/Legal-BkGdEBP1.js","./assets/ModuloVista-D3F0iYyj.js","./assets/NormasCasos-BxK8aUeR.js","./assets/Perfil-CMK0Fada.js","./assets/Practica-Df8we4tV.js","./assets/Premium-SLVnpXRG.js","./assets/Progreso-Da-c-Fqw.js","./assets/Psicotecnica-0UxX-FFd.js","./assets/ReportarError-BLp9DMjq.js","./assets/SoporteStoa-25QmXAPa.css","./assets/SoporteStoa-DN9_ce60.js","./assets/Tarjetas-Dx_IRTog.js","./assets/Temario-CZRgq2Gk.js","./assets/app-CVDQaIOH.js","./assets/app-Cr5WM73d.css","./assets/bodoni-moda-latin-opsz-italic-BCRrlh7t.woff2","./assets/bodoni-moda-latin-opsz-normal-X2BzlAjV.woff2","./assets/cola-Cq4Nj11J.js","./assets/estadisticas-DfEKjP3p.js","./assets/fuentes-B1519vBp.js","./assets/hanken-grotesk-latin-wght-normal-CaVRRdDk.woff2","./assets/jetbrains-mono-latin-wght-normal-B9CIFXIH.woff2","./assets/jsxRuntime-BQys7s-5.js","./assets/movimiento-BaVeF461.js","./assets/nombreModulo-xRo2z-RS.js","./assets/normograma-CnBWSVUc.js","./assets/progreso-Z8_-beVw.js","./datos/publico/perfiles-e2bbc3a65a55c87fe11d8ce8cfddd3124691ac45d46922d1123ec54cca3d1909.json","./datos/publico/planes-a2311f5f2042ce32ff91d2f991c3179bc94c3741b4852c3736245a1f20ab82cd.json","./inicio.js","./manifest.json"];
const HASHES = {"./assets/Acceso-W5C4ZifC.js":"677ccb72ad22b26b4dc84a2239c9458ff00dbc4762ecc1917e99fbfed604026a","./assets/ArticuloNormograma-CDN6bSFx.js":"3ef95db928454e2d76870188a68412505167b6136f0bf19e97b81e2b2abc90c4","./assets/Buscador-ukJosU6T.js":"4a1dbff0fd8ff7bae0ecf385b77b53c4c5778f2aa46cc9005c448ba8f4a0e739","./assets/Candado-CCwYCwwP.js":"49fdb6fbe81dbf5d43503a5f9d87bc52b0699a5e895aba05f21c1f78693af593","./assets/Concurso-BcAbBZbm.js":"e8d473c04d646b6fa8e2975060aff018f08aa622e3006bc77878d2532c804563","./assets/Consulta-ds5cNZW6.js":"9fabef9a68a0700aa8250cc247033c2b1c25cc0759cfa94124825571ef914e5d","./assets/Errores-B6HaRUrN.js":"fa4c4aceff55ba281e1fa26c273ac47d1e183de04b76c7d5e4188c24cb2d1e32","./assets/Esqueleto-BGTFaYLG.js":"32506a92ceacf0c1b676109514b110230fa2b38e4d74032dc34d997fe27af8fb","./assets/EstadoCobertura-DigiRRPP.js":"be2a84855ea6785bbd109443833d5f654548bf48f6dc85b218319a5acc4ef08d","./assets/GuardarTexto-BKVxsiQx.js":"3296cbffcab1aef7bffd3f72bd0a48d1dfcd7f6a3a4d7411e8ac11978ad3b3b0","./assets/HistorialSimulacros-YGlfcDum.js":"d590aa5fc429a0b90658bc954f8b15c3aca666f401e50590147ccf1b3e2af780","./assets/Legal-BkGdEBP1.js":"f9fc60b812a3780fb32eb37d4cee73ead7fca2a6d66afaedb220bc6d6606dd3a","./assets/ModuloVista-D3F0iYyj.js":"77cc22dc965cce2cc446755d5cc998ea6870a0ae60006d2c28464c9b54a01763","./assets/NormasCasos-BxK8aUeR.js":"b7c6f2f1572cc0fcc7189ce83d767819e302818c873c83925bbf1a33d891bbdd","./assets/Perfil-CMK0Fada.js":"fc189796a722f85414e68540b233a7e8a66e122dd6baa023ddedbe560ab5dfff","./assets/Practica-Df8we4tV.js":"7f71bf23b4e4874b0cab9e632005014b5c75b3828c3c7df2ac43a37c982569bf","./assets/Premium-SLVnpXRG.js":"d8c64de39dc34862c59910dfa418e9e6f12586a9781e319d5c09c785c7304970","./assets/Progreso-Da-c-Fqw.js":"9977cc1e441eef67ec93722c330f3696b48531c5430b86fd9227560008b42b87","./assets/Psicotecnica-0UxX-FFd.js":"48bfc625cb7806b38be8c562abc636ab3e236cd1295788101b3441482145e328","./assets/ReportarError-BLp9DMjq.js":"06d9665a3ff7d2f9848b790863654bd58bb4d5b9f7e4d93cc8f2b054b5d84582","./assets/SoporteStoa-25QmXAPa.css":"524c4116bd89de58e3bd866bac4e9b61fc948616e4db1c302cb19507857f4ee0","./assets/SoporteStoa-DN9_ce60.js":"a39a1df9daefd98c93e124066cf50087316176ca85e3008760e130d6d18aa73e","./assets/Tarjetas-Dx_IRTog.js":"1605ee012bf79aed879b77ff467dc0aa663385978f666d7466fbb158b3bf0363","./assets/Temario-CZRgq2Gk.js":"5d6e17a4b4a5f8d0f25f5d569418d08e9c61fab1225e87a712847a58a512a8e2","./assets/app-CVDQaIOH.js":"73ee7970b995dfe73bfe791abaf098dbd1ffcaeb204bdbd96ea02b1744ad7890","./assets/app-Cr5WM73d.css":"c59f8baa1ae666bae163b5f834a23dddf90059c196a5d5f55fb89b06997e905e","./assets/bodoni-moda-latin-opsz-italic-BCRrlh7t.woff2":"b737328c13b92784ee78d99e62e3bcc38eeef0f2dba41d107637b3acea46781f","./assets/bodoni-moda-latin-opsz-normal-X2BzlAjV.woff2":"c032219ef636f7b4932f7d1dc91bdab602c970f090770b546bea4effaab3463c","./assets/cola-Cq4Nj11J.js":"79ba2cdf4d171f72b5f52be6d3054082ca30a4a10f146ca776dd424f62f62f40","./assets/estadisticas-DfEKjP3p.js":"ef52228a01dc92a8090afb82a63d512c1d342cd0f1d420b2249d25d727f3f4b5","./assets/fuentes-B1519vBp.js":"72a132990eac7c51b733db865258216b9b59c5fbb26ae74e15c462f72978d012","./assets/hanken-grotesk-latin-wght-normal-CaVRRdDk.woff2":"e9201eddf1d41d0b62253295d869ce3cf65768f7102b797f02c7f8c876b4a9d5","./assets/jetbrains-mono-latin-wght-normal-B9CIFXIH.woff2":"18be452724bfdc236c074ca94a249a7f41a86752c7d04ab258ce9ed5651f6a7e","./assets/jsxRuntime-BQys7s-5.js":"4e740542e7d5504f96b2f9821b9bb6dbb55a639193d740093664c28c3ebbcbf2","./assets/movimiento-BaVeF461.js":"380f81d7427748d635c60a47ec01e67ed7e1b5430b13776a3e59b88ae37c859b","./assets/nombreModulo-xRo2z-RS.js":"02e800f3b2784df79d700eec99b1e22d1fada9d3114ad02d5a7ad81bbd83e564","./assets/normograma-CnBWSVUc.js":"63f78b14c5dd52a7d26619ac0bdc8b53a37f356fdb438eb83e18f86f980c8c98","./assets/progreso-Z8_-beVw.js":"d4215025d4b6392af803d25d653abe53250425a276fd40691549ef8326284ae1","./datos/publico/perfiles-e2bbc3a65a55c87fe11d8ce8cfddd3124691ac45d46922d1123ec54cca3d1909.json":"e2bbc3a65a55c87fe11d8ce8cfddd3124691ac45d46922d1123ec54cca3d1909","./datos/publico/planes-a2311f5f2042ce32ff91d2f991c3179bc94c3741b4852c3736245a1f20ab82cd.json":"a2311f5f2042ce32ff91d2f991c3179bc94c3741b4852c3736245a1f20ab82cd","./icons/apple-touch-icon.png":"7c5dfce04388b7883ff806dacb99ff6ff8d8af336fb25c4682b883055ec20929","./icons/icon-192.png":"a4db497d50bc7ff22ccca56d614b320d09323b330fc3c1afdf0b1e16cbcb12c0","./icons/icon-512.png":"c59c7f7db9f2a1c514f15d813239eb4a904df9d8bc6327c9de48fed97ba900b8","./index.html":"fb3a507fdea6c1d3e847d722e817d2965b5d86734b0cbca4acf204e3faf2b178","./inicio.js":"6b4d97ea7d690ec0c1831f7b77fa709dd0d1c108a112bde0bc6df45e59aee36d","./manifest.json":"7bdfaa8002d2ad3b6856f5ef5bf13341889049906e9f6af0bce6b15dd751ca36"};
const VERSION = "stoa-app-68f3a3f02a40baf7c6c8";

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
