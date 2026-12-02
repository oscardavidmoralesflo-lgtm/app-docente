// Solo guarda el shell público de estudio y los archivos de esta compilación.
// Los datos y las respuestas de usuario siguen a cargo de la app, fuera de esta caché.
// La finalización compartida guarda la huella de cada archivo del paquete definitivo.
const ARCHIVOS = ["./assets/Acceso-TsxgkP6G.js","./assets/Buscador-Dt83lP5M.js","./assets/Candado-28xAcka6.js","./assets/Concurso-Dt88sirE.js","./assets/Consulta-CODbF-SB.js","./assets/Errores-RjxfeT_j.js","./assets/EstadoCobertura-B0TDB-av.js","./assets/HistorialSimulacros-Cgdp-1GS.js","./assets/Legal-CCvzOEyK.js","./assets/ModuloVista-_JElTAIZ.js","./assets/NormasCasos-DeDbdSHz.js","./assets/Perfil-Cc59tII1.js","./assets/Practica-CZez_56E.js","./assets/Premium-DVNPIm20.js","./assets/Progreso-B7YY_yX0.js","./assets/ReportarError-_VKcVGQE.js","./assets/SoporteStoa-25QmXAPa.css","./assets/SoporteStoa-CTBDGCVy.js","./assets/Tarjetas-DLvxLq3Q.js","./assets/Temario-BpFRcA9e.js","./assets/app-BGXLpudQ.js","./assets/app-DmFcVFqB.css","./assets/bodoni-moda-latin-opsz-italic-BCRrlh7t.woff2","./assets/bodoni-moda-latin-opsz-normal-X2BzlAjV.woff2","./assets/fuentes-dW5tz6rH.js","./assets/hanken-grotesk-latin-wght-normal-CaVRRdDk.woff2","./assets/jetbrains-mono-latin-wght-normal-B9CIFXIH.woff2","./assets/jsxRuntime-g7_zMcNA.js","./assets/normograma-C8xbB6gd.js","./datos/publico/perfiles-893fe0544ec81edf3c8e6b2d340fb7872bd47ca97b158ff6624b2bf15bbdabb6.json","./datos/publico/planes-c49b2473b36b97b82ccfda84b92daf993c593a16a5ab5b66f922aa211a839f69.json","./icons/apple-touch-icon.png","./icons/icon-192.png","./icons/icon-512.png","./inicio.js","./manifest.json"];
const HASHES = {"./assets/Acceso-TsxgkP6G.js":"aba1a9afb396b41626330e2a4eedb08a4f9d9df0cd6e5af0cfc86bd733f10319","./assets/Buscador-Dt83lP5M.js":"c9cea3b8356e96b904b8dad72219ac2e76688a5d251c1948cd36e31d0fd9efcb","./assets/Candado-28xAcka6.js":"cd936a5becc7be6c98788383a35071ac6f9ad11958bd091a61642df267d43af6","./assets/Concurso-Dt88sirE.js":"6db3cacf2b5e8e950d95a1feb129847af817eb6cbf81e94008a76f2f339a0507","./assets/Consulta-CODbF-SB.js":"5a9191b6cce1e835dcb23c2d1ad4f704396c2cb1d77e59d697af7ad10e4a4214","./assets/Errores-RjxfeT_j.js":"d21ca494863a2b8666567f448c02dff2dc537129d7c150bdc320fb490042b0fd","./assets/EstadoCobertura-B0TDB-av.js":"5e86f71269d9758872917a00c858e5c7f1d70d40fa4ccb055a84f19524c90ecf","./assets/HistorialSimulacros-Cgdp-1GS.js":"f8425655c78b4e2705f7d14ca0f8a0b6db391a325700d4f69910522a6b1a5a90","./assets/Legal-CCvzOEyK.js":"c7810df8c51b672779c55fe69d3ff0067f4e4ccba6e6085791b2870d8f9ed1af","./assets/ModuloVista-_JElTAIZ.js":"bb66488db82aed03f971ef29fd162f39d2906e28ba8f16b476190e311f878c4e","./assets/NormasCasos-DeDbdSHz.js":"e29d01fafdf922121744855063911fbd1b011e9b5e103984c07d33486e606a46","./assets/Perfil-Cc59tII1.js":"567ab28b3dae7c7f78939a0c367b4e74fba6bba8b28e7a6a00e9cbe70b095ecf","./assets/Practica-CZez_56E.js":"66b2d5cd1af08212b0c182890e3db9f18c14cc35205c5973fd7168a9c84374ff","./assets/Premium-DVNPIm20.js":"68cd19d1764295c1156993652121d8498422506fdb633df78db4a73bcf86c5b6","./assets/Progreso-B7YY_yX0.js":"7ed500ba66d0a92470a8912de0b8f07ab29c4b8ebebef213e5bec8ba2526d2ac","./assets/ReportarError-_VKcVGQE.js":"284b6ce23d7e9075a2630d8f5ef0e654160050f71553c9e2f96d0d5acf66b79c","./assets/SoporteStoa-25QmXAPa.css":"524c4116bd89de58e3bd866bac4e9b61fc948616e4db1c302cb19507857f4ee0","./assets/SoporteStoa-CTBDGCVy.js":"eea10f943aaa2601077641b32d1ccf7b714be29f2fc0d8e9c68af4734c259490","./assets/Tarjetas-DLvxLq3Q.js":"ebf1203e582855dd1ee75adbf800e9a9143b9fed55da2d68b069c1e206b58349","./assets/Temario-BpFRcA9e.js":"c3d29de8d570018c0585bc64ad7e660f326da08994858b1cb7dca28331b010b9","./assets/app-BGXLpudQ.js":"8674b798d03fecfe24e6aa0e081486d9b108caf1653bafe55571f5ba07223e54","./assets/app-DmFcVFqB.css":"3880519e558ae337ac847915e37e211b2b77eb42c224760a8aa4d953dc62e680","./assets/bodoni-moda-latin-opsz-italic-BCRrlh7t.woff2":"b737328c13b92784ee78d99e62e3bcc38eeef0f2dba41d107637b3acea46781f","./assets/bodoni-moda-latin-opsz-normal-X2BzlAjV.woff2":"c032219ef636f7b4932f7d1dc91bdab602c970f090770b546bea4effaab3463c","./assets/fuentes-dW5tz6rH.js":"891c06bbaa5a2163d78356b261da47f6897b67efc8e37f09f40e0a616e5f2805","./assets/hanken-grotesk-latin-wght-normal-CaVRRdDk.woff2":"e9201eddf1d41d0b62253295d869ce3cf65768f7102b797f02c7f8c876b4a9d5","./assets/jetbrains-mono-latin-wght-normal-B9CIFXIH.woff2":"18be452724bfdc236c074ca94a249a7f41a86752c7d04ab258ce9ed5651f6a7e","./assets/jsxRuntime-g7_zMcNA.js":"df2f88d58941bf6f1aaca66f580d29b1eeab65592e3e72d3ffeab3be40645aeb","./assets/normograma-C8xbB6gd.js":"076ec7421b0437751cfe712ec8f6b21cedaac474e18756cc27cb2fa259c15284","./datos/publico/perfiles-893fe0544ec81edf3c8e6b2d340fb7872bd47ca97b158ff6624b2bf15bbdabb6.json":"893fe0544ec81edf3c8e6b2d340fb7872bd47ca97b158ff6624b2bf15bbdabb6","./datos/publico/planes-c49b2473b36b97b82ccfda84b92daf993c593a16a5ab5b66f922aa211a839f69.json":"c49b2473b36b97b82ccfda84b92daf993c593a16a5ab5b66f922aa211a839f69","./icons/apple-touch-icon.png":"7c5dfce04388b7883ff806dacb99ff6ff8d8af336fb25c4682b883055ec20929","./icons/icon-192.png":"a4db497d50bc7ff22ccca56d614b320d09323b330fc3c1afdf0b1e16cbcb12c0","./icons/icon-512.png":"c59c7f7db9f2a1c514f15d813239eb4a904df9d8bc6327c9de48fed97ba900b8","./index.html":"e43c0a3ccc0a23deb474206b43bcb454b9c6b51e63641e95f96d9c2daab06ade","./inicio.js":"6b4d97ea7d690ec0c1831f7b77fa709dd0d1c108a112bde0bc6df45e59aee36d","./manifest.json":"3f425b0568fc5aeb2ffb5bfadd476889f190c1ffed114a1fa3ada73047eebadf"};
const VERSION = "stoa-app-f54cb53eb229765f175e";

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
