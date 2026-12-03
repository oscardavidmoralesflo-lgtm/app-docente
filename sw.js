// Solo guarda el shell público de estudio y los archivos de esta compilación.
// Los datos y las respuestas de usuario siguen a cargo de la app, fuera de esta caché.
// La finalización compartida guarda la huella de cada archivo del paquete definitivo.
const ARCHIVOS = ["./assets/Acceso-BAanAiWF.js","./assets/Buscador-Dt83lP5M.js","./assets/Candado-28xAcka6.js","./assets/Concurso-CXhBHWJJ.js","./assets/Consulta-CPwBMJAz.js","./assets/Errores-C20-IYFH.js","./assets/EstadoCobertura-B0TDB-av.js","./assets/HistorialSimulacros-Cgdp-1GS.js","./assets/Legal-Df4Uaj5n.js","./assets/ModuloVista-DPE3KueS.js","./assets/NormasCasos-BPdSdZwm.js","./assets/Perfil-CkELTxuq.js","./assets/Practica-Bie2HPHH.js","./assets/Premium-ZIOoZRpa.js","./assets/Progreso-C4bgLiaz.js","./assets/ReportarError-_VKcVGQE.js","./assets/SoporteStoa-25QmXAPa.css","./assets/SoporteStoa-CTBDGCVy.js","./assets/Tarjetas-ZrH1h77h.js","./assets/Temario-DXvQfFw2.js","./assets/app-DgaCLmJg.css","./assets/app-DtLtQ8g_.js","./assets/bodoni-moda-latin-opsz-italic-BCRrlh7t.woff2","./assets/bodoni-moda-latin-opsz-normal-X2BzlAjV.woff2","./assets/fuentes-dW5tz6rH.js","./assets/hanken-grotesk-latin-wght-normal-CaVRRdDk.woff2","./assets/jetbrains-mono-latin-wght-normal-B9CIFXIH.woff2","./assets/jsxRuntime-g7_zMcNA.js","./assets/normograma-C8xbB6gd.js","./datos/publico/perfiles-23d08524fee1fa89c25d62efaccab3cbcce428ccb0fb6adb66c9c2e9e15d8e82.json","./datos/publico/planes-474fcd18481e220097f87b428b99b79937bdc85e27ad596ebbfd0e69452cdf0e.json","./icons/apple-touch-icon.png","./icons/icon-192.png","./icons/icon-512.png","./inicio.js","./manifest.json"];
const HASHES = {"./assets/Acceso-BAanAiWF.js":"4ed1a4fee3198f0ee015cb03ea3cfa19edec919a301804ca633761d59b2442b6","./assets/Buscador-Dt83lP5M.js":"c9cea3b8356e96b904b8dad72219ac2e76688a5d251c1948cd36e31d0fd9efcb","./assets/Candado-28xAcka6.js":"cd936a5becc7be6c98788383a35071ac6f9ad11958bd091a61642df267d43af6","./assets/Concurso-CXhBHWJJ.js":"003bb614b4b32c46ec15cf0a97924eedb0cddcca879535a815a00eb66319fda8","./assets/Consulta-CPwBMJAz.js":"8abdcc3d9aec1a3beffa6b1718d1507066b9c5a0daa0b43ba6840ebf5d5e5543","./assets/Errores-C20-IYFH.js":"db87cc77a6ec02950e396e17f37ebcd4c72e48fe5b5923e2948eec8d46d9869c","./assets/EstadoCobertura-B0TDB-av.js":"5e86f71269d9758872917a00c858e5c7f1d70d40fa4ccb055a84f19524c90ecf","./assets/HistorialSimulacros-Cgdp-1GS.js":"f8425655c78b4e2705f7d14ca0f8a0b6db391a325700d4f69910522a6b1a5a90","./assets/Legal-Df4Uaj5n.js":"843ccc681180e989da6b1dff8cbad33cfe2d1d7771e71d8e3ba2c81f8578481c","./assets/ModuloVista-DPE3KueS.js":"f230f7e4cabc374b99394c050ea5911983c23417cd6d44d79f9c60f07c302ea9","./assets/NormasCasos-BPdSdZwm.js":"b6c939a964e15d1085642a1f30a200a712509ef7d71d695a34181300b15f2c6f","./assets/Perfil-CkELTxuq.js":"5aa9a01a6570c6e78aaf898067c93450a0270dbd02260b537a6d29565a1d4e6f","./assets/Practica-Bie2HPHH.js":"61b3c15fb359f3730f82f9d10ac33d617917bd6d61786b517951b87e9733ff51","./assets/Premium-ZIOoZRpa.js":"6166cda893b0ce2565adb0fdc2481708e1941d16454fb0d60a71c77d7eb5710f","./assets/Progreso-C4bgLiaz.js":"c87d1083401d90871e8b92a0d91d7df3c46dbba2a98353a5d37b140ae752a71e","./assets/ReportarError-_VKcVGQE.js":"284b6ce23d7e9075a2630d8f5ef0e654160050f71553c9e2f96d0d5acf66b79c","./assets/SoporteStoa-25QmXAPa.css":"524c4116bd89de58e3bd866bac4e9b61fc948616e4db1c302cb19507857f4ee0","./assets/SoporteStoa-CTBDGCVy.js":"eea10f943aaa2601077641b32d1ccf7b714be29f2fc0d8e9c68af4734c259490","./assets/Tarjetas-ZrH1h77h.js":"fb73c878f5da8acb71df49dbec33371639c4c3f9a81cd731fc122aeafb185ee2","./assets/Temario-DXvQfFw2.js":"b070efa8e3b152d9800b8d38d4414fccfb66c2dc1bc4e8046988cd999e5d21d4","./assets/app-DgaCLmJg.css":"5861788660a29edf18690527aacc82569af166d776649ea51f3aab4b47100215","./assets/app-DtLtQ8g_.js":"cf601493bc5dccd5bcd7286af4b8715e0fbd8fe99e25dee98d2f748810082bb2","./assets/bodoni-moda-latin-opsz-italic-BCRrlh7t.woff2":"b737328c13b92784ee78d99e62e3bcc38eeef0f2dba41d107637b3acea46781f","./assets/bodoni-moda-latin-opsz-normal-X2BzlAjV.woff2":"c032219ef636f7b4932f7d1dc91bdab602c970f090770b546bea4effaab3463c","./assets/fuentes-dW5tz6rH.js":"891c06bbaa5a2163d78356b261da47f6897b67efc8e37f09f40e0a616e5f2805","./assets/hanken-grotesk-latin-wght-normal-CaVRRdDk.woff2":"e9201eddf1d41d0b62253295d869ce3cf65768f7102b797f02c7f8c876b4a9d5","./assets/jetbrains-mono-latin-wght-normal-B9CIFXIH.woff2":"18be452724bfdc236c074ca94a249a7f41a86752c7d04ab258ce9ed5651f6a7e","./assets/jsxRuntime-g7_zMcNA.js":"df2f88d58941bf6f1aaca66f580d29b1eeab65592e3e72d3ffeab3be40645aeb","./assets/normograma-C8xbB6gd.js":"076ec7421b0437751cfe712ec8f6b21cedaac474e18756cc27cb2fa259c15284","./datos/publico/perfiles-23d08524fee1fa89c25d62efaccab3cbcce428ccb0fb6adb66c9c2e9e15d8e82.json":"23d08524fee1fa89c25d62efaccab3cbcce428ccb0fb6adb66c9c2e9e15d8e82","./datos/publico/planes-474fcd18481e220097f87b428b99b79937bdc85e27ad596ebbfd0e69452cdf0e.json":"474fcd18481e220097f87b428b99b79937bdc85e27ad596ebbfd0e69452cdf0e","./icons/apple-touch-icon.png":"7c5dfce04388b7883ff806dacb99ff6ff8d8af336fb25c4682b883055ec20929","./icons/icon-192.png":"a4db497d50bc7ff22ccca56d614b320d09323b330fc3c1afdf0b1e16cbcb12c0","./icons/icon-512.png":"c59c7f7db9f2a1c514f15d813239eb4a904df9d8bc6327c9de48fed97ba900b8","./index.html":"466d61101c34acf8980353d04ccd85e6e779f6e2e382d51645b850a998f1c056","./inicio.js":"6b4d97ea7d690ec0c1831f7b77fa709dd0d1c108a112bde0bc6df45e59aee36d","./manifest.json":"3f425b0568fc5aeb2ffb5bfadd476889f190c1ffed114a1fa3ada73047eebadf"};
const VERSION = "stoa-app-8b2192151e7e328eaf43";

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
