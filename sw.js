// Solo guarda el shell público de estudio y los archivos de esta compilación.
// Los datos y las respuestas de usuario siguen a cargo de la app, fuera de esta caché.
// La finalización compartida guarda la huella de cada archivo del paquete definitivo.
const ARCHIVOS = ["./assets/Acceso-878o5N2e.js","./assets/ArticuloNormograma-CDN6bSFx.js","./assets/Buscador-ukJosU6T.js","./assets/Candado-CCwYCwwP.js","./assets/Concurso-BxiB_Mbw.js","./assets/Consulta-ds5cNZW6.js","./assets/Errores-BH5qdHR4.js","./assets/Esqueleto-BGTFaYLG.js","./assets/EstadoCobertura-DigiRRPP.js","./assets/GuardarTexto-BKVxsiQx.js","./assets/HistorialSimulacros-YGlfcDum.js","./assets/Legal-CuQLGb4y.js","./assets/ModuloVista-BtgKnysF.js","./assets/NormasCasos-DFAEP9NP.js","./assets/Perfil-DyM_qnHC.js","./assets/Practica-DN3JWiN-.js","./assets/Premium-BtjXKjqA.js","./assets/Progreso-Bsq2c5Jo.js","./assets/Psicotecnica-D1lUDdW5.js","./assets/ReportarError-BLp9DMjq.js","./assets/SoporteStoa-25QmXAPa.css","./assets/SoporteStoa-DN9_ce60.js","./assets/Tarjetas-Dx_IRTog.js","./assets/Temario-CHWvWb8u.js","./assets/app-Cr5WM73d.css","./assets/app-a7P91btV.js","./assets/bodoni-moda-latin-opsz-italic-BCRrlh7t.woff2","./assets/bodoni-moda-latin-opsz-normal-X2BzlAjV.woff2","./assets/cola-Cq4Nj11J.js","./assets/estadisticas-DfEKjP3p.js","./assets/fuentes-B1519vBp.js","./assets/hanken-grotesk-latin-wght-normal-CaVRRdDk.woff2","./assets/jetbrains-mono-latin-wght-normal-B9CIFXIH.woff2","./assets/jsxRuntime-BQys7s-5.js","./assets/movimiento-BaVeF461.js","./assets/nombreModulo-xRo2z-RS.js","./assets/normograma-CnBWSVUc.js","./assets/progreso-Z8_-beVw.js","./datos/publico/perfiles-348c3d6cca3ca259bdc4a970e02f4500c6173ae16a613e3a69aceb452a5ba750.json","./datos/publico/planes-5b6c57b32c97bf372a5debf069bf45e904b33fd759dd99be74484411acee2b6e.json","./inicio.js","./manifest.json"];
const HASHES = {"./assets/Acceso-878o5N2e.js":"8e4ae900eb44ebc14471e2fd1dfeb56b9140ed0ee83d11e78def478fc2985afc","./assets/ArticuloNormograma-CDN6bSFx.js":"3ef95db928454e2d76870188a68412505167b6136f0bf19e97b81e2b2abc90c4","./assets/Buscador-ukJosU6T.js":"4a1dbff0fd8ff7bae0ecf385b77b53c4c5778f2aa46cc9005c448ba8f4a0e739","./assets/Candado-CCwYCwwP.js":"49fdb6fbe81dbf5d43503a5f9d87bc52b0699a5e895aba05f21c1f78693af593","./assets/Concurso-BxiB_Mbw.js":"ba2efecf2bf1eaa22a3aeb2f0b271d3f8a9722efc7fe8af2b7f8b24c5098862e","./assets/Consulta-ds5cNZW6.js":"9fabef9a68a0700aa8250cc247033c2b1c25cc0759cfa94124825571ef914e5d","./assets/Errores-BH5qdHR4.js":"086dbce97120e03d90d55de8924abb4c4b44bb4b16919077708aea253a6d1cad","./assets/Esqueleto-BGTFaYLG.js":"32506a92ceacf0c1b676109514b110230fa2b38e4d74032dc34d997fe27af8fb","./assets/EstadoCobertura-DigiRRPP.js":"be2a84855ea6785bbd109443833d5f654548bf48f6dc85b218319a5acc4ef08d","./assets/GuardarTexto-BKVxsiQx.js":"3296cbffcab1aef7bffd3f72bd0a48d1dfcd7f6a3a4d7411e8ac11978ad3b3b0","./assets/HistorialSimulacros-YGlfcDum.js":"d590aa5fc429a0b90658bc954f8b15c3aca666f401e50590147ccf1b3e2af780","./assets/Legal-CuQLGb4y.js":"c313d1fb03a2d1ba2bb54497f0d7e14eac08e15d3008059c902e23c9aa26e002","./assets/ModuloVista-BtgKnysF.js":"c6ed0af2d316f584770a580806c883ed2670419321f1bc3f7456f14154ce70a4","./assets/NormasCasos-DFAEP9NP.js":"f666a62cae67ec0f507d325d28e80219289fefdd4285770ce66a1c4dafe86e8d","./assets/Perfil-DyM_qnHC.js":"10bf403dfd1840c7bb427d646ce49bb268cb6277c56395bd32ec24d0029c4080","./assets/Practica-DN3JWiN-.js":"bbd26389eb836b125259ae4c4dd02bdceac6e0d50f55eab7cf7a5b322edf3cb1","./assets/Premium-BtjXKjqA.js":"f26cbf888ec231965e5bf29b8846245396ffe15df16498d6bff683c43124bb44","./assets/Progreso-Bsq2c5Jo.js":"7dd6284587968da586ed2d3f2306b13047d6a8c1a1a8192c3a1fd0240d389f3c","./assets/Psicotecnica-D1lUDdW5.js":"d0e04620906dff4401fe9eec375943e46db060a8331150991b64da1abe91bed0","./assets/ReportarError-BLp9DMjq.js":"06d9665a3ff7d2f9848b790863654bd58bb4d5b9f7e4d93cc8f2b054b5d84582","./assets/SoporteStoa-25QmXAPa.css":"524c4116bd89de58e3bd866bac4e9b61fc948616e4db1c302cb19507857f4ee0","./assets/SoporteStoa-DN9_ce60.js":"a39a1df9daefd98c93e124066cf50087316176ca85e3008760e130d6d18aa73e","./assets/Tarjetas-Dx_IRTog.js":"1605ee012bf79aed879b77ff467dc0aa663385978f666d7466fbb158b3bf0363","./assets/Temario-CHWvWb8u.js":"e6ec45735b49ab8b03ce199e95e573bb755999b224df4c50efb6e4e83b888442","./assets/app-Cr5WM73d.css":"c59f8baa1ae666bae163b5f834a23dddf90059c196a5d5f55fb89b06997e905e","./assets/app-a7P91btV.js":"c4dd9bbd438d423f2164997482689be19840fd91520842234363a9734124de4d","./assets/bodoni-moda-latin-opsz-italic-BCRrlh7t.woff2":"b737328c13b92784ee78d99e62e3bcc38eeef0f2dba41d107637b3acea46781f","./assets/bodoni-moda-latin-opsz-normal-X2BzlAjV.woff2":"c032219ef636f7b4932f7d1dc91bdab602c970f090770b546bea4effaab3463c","./assets/cola-Cq4Nj11J.js":"79ba2cdf4d171f72b5f52be6d3054082ca30a4a10f146ca776dd424f62f62f40","./assets/estadisticas-DfEKjP3p.js":"ef52228a01dc92a8090afb82a63d512c1d342cd0f1d420b2249d25d727f3f4b5","./assets/fuentes-B1519vBp.js":"72a132990eac7c51b733db865258216b9b59c5fbb26ae74e15c462f72978d012","./assets/hanken-grotesk-latin-wght-normal-CaVRRdDk.woff2":"e9201eddf1d41d0b62253295d869ce3cf65768f7102b797f02c7f8c876b4a9d5","./assets/jetbrains-mono-latin-wght-normal-B9CIFXIH.woff2":"18be452724bfdc236c074ca94a249a7f41a86752c7d04ab258ce9ed5651f6a7e","./assets/jsxRuntime-BQys7s-5.js":"4e740542e7d5504f96b2f9821b9bb6dbb55a639193d740093664c28c3ebbcbf2","./assets/movimiento-BaVeF461.js":"380f81d7427748d635c60a47ec01e67ed7e1b5430b13776a3e59b88ae37c859b","./assets/nombreModulo-xRo2z-RS.js":"02e800f3b2784df79d700eec99b1e22d1fada9d3114ad02d5a7ad81bbd83e564","./assets/normograma-CnBWSVUc.js":"63f78b14c5dd52a7d26619ac0bdc8b53a37f356fdb438eb83e18f86f980c8c98","./assets/progreso-Z8_-beVw.js":"d4215025d4b6392af803d25d653abe53250425a276fd40691549ef8326284ae1","./datos/publico/perfiles-348c3d6cca3ca259bdc4a970e02f4500c6173ae16a613e3a69aceb452a5ba750.json":"348c3d6cca3ca259bdc4a970e02f4500c6173ae16a613e3a69aceb452a5ba750","./datos/publico/planes-5b6c57b32c97bf372a5debf069bf45e904b33fd759dd99be74484411acee2b6e.json":"5b6c57b32c97bf372a5debf069bf45e904b33fd759dd99be74484411acee2b6e","./icons/apple-touch-icon.png":"7c5dfce04388b7883ff806dacb99ff6ff8d8af336fb25c4682b883055ec20929","./icons/icon-192.png":"a4db497d50bc7ff22ccca56d614b320d09323b330fc3c1afdf0b1e16cbcb12c0","./icons/icon-512.png":"c59c7f7db9f2a1c514f15d813239eb4a904df9d8bc6327c9de48fed97ba900b8","./index.html":"08ca9a4c15c47466d9d53b37b4945c7738cbc6cf50847af59f98ef8a4d2bbf2e","./inicio.js":"6b4d97ea7d690ec0c1831f7b77fa709dd0d1c108a112bde0bc6df45e59aee36d","./manifest.json":"7bdfaa8002d2ad3b6856f5ef5bf13341889049906e9f6af0bce6b15dd751ca36"};
const VERSION = "stoa-app-5591c73f32b71a884fe4";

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
