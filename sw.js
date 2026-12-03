// Solo guarda el shell público de estudio y los archivos de esta compilación.
// Los datos y las respuestas de usuario siguen a cargo de la app, fuera de esta caché.
// La finalización compartida guarda la huella de cada archivo del paquete definitivo.
const ARCHIVOS = ["./assets/Acceso-ByftfBBV.js","./assets/Buscador-Dt83lP5M.js","./assets/Candado-28xAcka6.js","./assets/Concurso-BOk3XVzo.js","./assets/Consulta-DLW0zNd5.js","./assets/Errores-6kgtpE2B.js","./assets/EstadoCobertura-B0TDB-av.js","./assets/HistorialSimulacros-Cgdp-1GS.js","./assets/Legal-DoLkI0ci.js","./assets/ModuloVista-DSkFTlHS.js","./assets/NormasCasos-CzyqcEcd.js","./assets/Perfil-C3v2TzZy.js","./assets/Practica-CdXcU4iL.js","./assets/Premium-oyT3u5Zh.js","./assets/Progreso-D-ILXXOn.js","./assets/ReportarError-_VKcVGQE.js","./assets/SoporteStoa-25QmXAPa.css","./assets/SoporteStoa-CTBDGCVy.js","./assets/Tarjetas-70yEuO1v.js","./assets/Temario-CWNJYCld.js","./assets/app-BY7K8TwJ.js","./assets/app-Bo_DKLaR.css","./assets/bodoni-moda-latin-opsz-italic-BCRrlh7t.woff2","./assets/bodoni-moda-latin-opsz-normal-X2BzlAjV.woff2","./assets/fuentes-dW5tz6rH.js","./assets/hanken-grotesk-latin-wght-normal-CaVRRdDk.woff2","./assets/jetbrains-mono-latin-wght-normal-B9CIFXIH.woff2","./assets/jsxRuntime-g7_zMcNA.js","./assets/normograma-C8xbB6gd.js","./datos/publico/perfiles-9eafd3b782d9dc02c9f3a5800220ba49a2ba0a2710791dce0ce8184551385df3.json","./datos/publico/planes-e8e7121ba3cf799f9a06f0b341f2ed7978241a984cab20d7417d751e3d437267.json","./icons/apple-touch-icon.png","./icons/icon-192.png","./icons/icon-512.png","./inicio.js","./manifest.json"];
const HASHES = {"./assets/Acceso-ByftfBBV.js":"964b3bfb48b8c44b2a8b7db197d124992102dad2a9681fc0721947df0e28a883","./assets/Buscador-Dt83lP5M.js":"c9cea3b8356e96b904b8dad72219ac2e76688a5d251c1948cd36e31d0fd9efcb","./assets/Candado-28xAcka6.js":"cd936a5becc7be6c98788383a35071ac6f9ad11958bd091a61642df267d43af6","./assets/Concurso-BOk3XVzo.js":"b00b9e51ca1e0a67be45297964d027a5ea974a9169cdac08b4e83790506b2cba","./assets/Consulta-DLW0zNd5.js":"dc7c1d00145f027b90295c531f2c7c407104e204e571faf6502178aacb9c7d5a","./assets/Errores-6kgtpE2B.js":"b718b89c64fdfa67d844c8f7bb1bcee2052cd6556766d1ff09d5e5fb1063f2ff","./assets/EstadoCobertura-B0TDB-av.js":"5e86f71269d9758872917a00c858e5c7f1d70d40fa4ccb055a84f19524c90ecf","./assets/HistorialSimulacros-Cgdp-1GS.js":"f8425655c78b4e2705f7d14ca0f8a0b6db391a325700d4f69910522a6b1a5a90","./assets/Legal-DoLkI0ci.js":"bf35934b183abb3b1b9aa97ebdcc06e46c01927f7e14c379d0b3f485b7529154","./assets/ModuloVista-DSkFTlHS.js":"40101a9e3d69f6dfed31bdf89631326af840fd78fb0279161e12ffd8cba29c9d","./assets/NormasCasos-CzyqcEcd.js":"c299471e10eed035fbd35420592b43e34b2452b073635124d0685fae348a3ab4","./assets/Perfil-C3v2TzZy.js":"d76ee9b0b5a0106efe7f830b84ed453ecf2cf6b087a74289d3c4d6e17a7b15f8","./assets/Practica-CdXcU4iL.js":"475e81b7d893963e407e33835445a613c635af02b5f0f8985459a1df4be61c4a","./assets/Premium-oyT3u5Zh.js":"b0b5116906e334fe9b8dd24abe56d36f68bfdac24f48415527f08d2c012d0965","./assets/Progreso-D-ILXXOn.js":"fbe2d4ecb011abe8783120ee7106adad17a26a1625e736d545e677f78e4ae0aa","./assets/ReportarError-_VKcVGQE.js":"284b6ce23d7e9075a2630d8f5ef0e654160050f71553c9e2f96d0d5acf66b79c","./assets/SoporteStoa-25QmXAPa.css":"524c4116bd89de58e3bd866bac4e9b61fc948616e4db1c302cb19507857f4ee0","./assets/SoporteStoa-CTBDGCVy.js":"eea10f943aaa2601077641b32d1ccf7b714be29f2fc0d8e9c68af4734c259490","./assets/Tarjetas-70yEuO1v.js":"df47c4aa3580cc84bb1c3e81edeb76f3d173971938fd5eff3e3535adabb51d0d","./assets/Temario-CWNJYCld.js":"06a593eb20ef73bea950bb571987b11d5a067f943c31f30ba51beaa3c3490b7b","./assets/app-BY7K8TwJ.js":"7bb57663614d95e304c0fe67c487294d0e316fcad3e71e56b5d13781e9142c07","./assets/app-Bo_DKLaR.css":"6a5ff80b1f5faf7704b02b30c09258b1d5fedd13e79d460156d23696b5f42978","./assets/bodoni-moda-latin-opsz-italic-BCRrlh7t.woff2":"b737328c13b92784ee78d99e62e3bcc38eeef0f2dba41d107637b3acea46781f","./assets/bodoni-moda-latin-opsz-normal-X2BzlAjV.woff2":"c032219ef636f7b4932f7d1dc91bdab602c970f090770b546bea4effaab3463c","./assets/fuentes-dW5tz6rH.js":"891c06bbaa5a2163d78356b261da47f6897b67efc8e37f09f40e0a616e5f2805","./assets/hanken-grotesk-latin-wght-normal-CaVRRdDk.woff2":"e9201eddf1d41d0b62253295d869ce3cf65768f7102b797f02c7f8c876b4a9d5","./assets/jetbrains-mono-latin-wght-normal-B9CIFXIH.woff2":"18be452724bfdc236c074ca94a249a7f41a86752c7d04ab258ce9ed5651f6a7e","./assets/jsxRuntime-g7_zMcNA.js":"df2f88d58941bf6f1aaca66f580d29b1eeab65592e3e72d3ffeab3be40645aeb","./assets/normograma-C8xbB6gd.js":"076ec7421b0437751cfe712ec8f6b21cedaac474e18756cc27cb2fa259c15284","./datos/publico/perfiles-9eafd3b782d9dc02c9f3a5800220ba49a2ba0a2710791dce0ce8184551385df3.json":"9eafd3b782d9dc02c9f3a5800220ba49a2ba0a2710791dce0ce8184551385df3","./datos/publico/planes-e8e7121ba3cf799f9a06f0b341f2ed7978241a984cab20d7417d751e3d437267.json":"e8e7121ba3cf799f9a06f0b341f2ed7978241a984cab20d7417d751e3d437267","./icons/apple-touch-icon.png":"7c5dfce04388b7883ff806dacb99ff6ff8d8af336fb25c4682b883055ec20929","./icons/icon-192.png":"a4db497d50bc7ff22ccca56d614b320d09323b330fc3c1afdf0b1e16cbcb12c0","./icons/icon-512.png":"c59c7f7db9f2a1c514f15d813239eb4a904df9d8bc6327c9de48fed97ba900b8","./index.html":"c23ea7cd51eae516e8172b8999f2681dba78bc1a67e65022f8de2c40c75684b9","./inicio.js":"6b4d97ea7d690ec0c1831f7b77fa709dd0d1c108a112bde0bc6df45e59aee36d","./manifest.json":"3f425b0568fc5aeb2ffb5bfadd476889f190c1ffed114a1fa3ada73047eebadf"};
const VERSION = "stoa-app-66f240fce7e9459b95a1";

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
