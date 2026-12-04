// Solo guarda el shell público de estudio y los archivos de esta compilación.
// Los datos y las respuestas de usuario siguen a cargo de la app, fuera de esta caché.
// La finalización compartida guarda la huella de cada archivo del paquete definitivo.
const ARCHIVOS = ["./assets/Acceso-F7GbZcHO.js","./assets/ArticuloNormograma-DxdWgpTC.js","./assets/Buscador-CT1PD69w.js","./assets/Candado-BpSfj_y7.js","./assets/Concurso-DWOnEr41.js","./assets/Consulta-C3wvYt0Y.js","./assets/Errores-DQkWl7W9.js","./assets/EstadoCobertura-luEjqRwS.js","./assets/HistorialSimulacros-CDmPnq7D.js","./assets/Legal-DGbiWduL.js","./assets/ModuloVista-CIFK6J6c.js","./assets/NormasCasos-YMTyPIwC.js","./assets/Perfil-B-HMsFWO.js","./assets/Practica-DUPMgiJS.js","./assets/Premium-DulKvxqr.js","./assets/Progreso-BbGKN98b.js","./assets/Psicotecnica-C8aueFSz.js","./assets/ReportarError-5R6Q4vQw.js","./assets/SoporteStoa-25QmXAPa.css","./assets/SoporteStoa-pMS95YYC.js","./assets/Tarjetas-OCIbXyWr.js","./assets/Temario-fcXYWLt-.js","./assets/app-B7xuQX6u.css","./assets/app-BSu_383Q.js","./assets/bodoni-moda-latin-opsz-italic-BCRrlh7t.woff2","./assets/bodoni-moda-latin-opsz-normal-X2BzlAjV.woff2","./assets/fuentes-B0t0qUn-.js","./assets/hanken-grotesk-latin-wght-normal-CaVRRdDk.woff2","./assets/jetbrains-mono-latin-wght-normal-B9CIFXIH.woff2","./assets/jsxRuntime-Bhgnp1RH.js","./assets/normograma-BVM7vakM.js","./datos/publico/perfiles-e0d8eaf7b727b91b357573d3650cda663eed6e4f2d4830046ab926b70df10acb.json","./datos/publico/planes-c45214bfec76c932c3a8fd28fc12c33a0505edaf19a35f7d0a86f6577b6afc21.json","./icons/apple-touch-icon.png","./icons/icon-192.png","./icons/icon-512.png","./inicio.js","./manifest.json"];
const HASHES = {"./assets/Acceso-F7GbZcHO.js":"692a2aff44d88fd3836c7af37d367299fe9dec5a5b8eabc8cead4f3f7c759db8","./assets/ArticuloNormograma-DxdWgpTC.js":"a257fb5cb7f564d2b65914d1188ea944bcb6c23460d063b966fd8a44a9f93d6d","./assets/Buscador-CT1PD69w.js":"fc127a58cc655b2c6c76ef4e7206f70321080838213caf9ed3d745a37eac6ca0","./assets/Candado-BpSfj_y7.js":"6ed15d96404c15244b3a7082bb346dbc0267792b80a1853c9478eeb912e76cc3","./assets/Concurso-DWOnEr41.js":"aed09d841d1a66536cd14bc7fad79d5d6b6959c1e3d89dcc13669d10f2e6bd02","./assets/Consulta-C3wvYt0Y.js":"d5d2bb41416427366c62465467a5294418d81f7ff9d11d7a3b63aade82edb2ac","./assets/Errores-DQkWl7W9.js":"162e588fb8a981fbd96caa0feaa7f8c13bd8a8505ab1f2e8551e5ad2b96cfdfc","./assets/EstadoCobertura-luEjqRwS.js":"1d93bb40f92eb3b5c574526e09fb29cef8217bb517699893d3e15e80783e7118","./assets/HistorialSimulacros-CDmPnq7D.js":"bc8e3415f3e3165c2eef8d416022e50cb3f93f69ef6240e5e97f30a32916f71a","./assets/Legal-DGbiWduL.js":"5e3b1465999d8558c9526e29ce85c166f0652882fec2d8294e2af8b254cda1fb","./assets/ModuloVista-CIFK6J6c.js":"828568ad0b4817796edaeb1c3ff1b4fe5ea50f3ae48216cd5c34166c47c4ac1e","./assets/NormasCasos-YMTyPIwC.js":"688a78d6bf71f427fac98f88bae71cb6b4d75dce4e4c9aaaa3fef7362aa2e726","./assets/Perfil-B-HMsFWO.js":"007e1ea10a9001834948a7e0932a0bdd3ec17b89897f507b9f245dee015e30f0","./assets/Practica-DUPMgiJS.js":"2cdeebdf316b4d2f6a500395a5894c7f518885e389cecaaf54866ece4671bcd6","./assets/Premium-DulKvxqr.js":"8aea730c2b41433af072f14f5d691d66e9b31f988193c3678989cf8dfc6c4c06","./assets/Progreso-BbGKN98b.js":"00fa1114e4900a286e4ea432cc0d9646dfa83085af0256ca4113f5cf5d19cd44","./assets/Psicotecnica-C8aueFSz.js":"5663617e04876b77c835ed65a59fd4573606b9815610bf1eadcf9843b7aba5a1","./assets/ReportarError-5R6Q4vQw.js":"519a50c1e15949b48fa968b2431d0d1a49abfb3bd3b3b6aba2b0a9c6983b1197","./assets/SoporteStoa-25QmXAPa.css":"524c4116bd89de58e3bd866bac4e9b61fc948616e4db1c302cb19507857f4ee0","./assets/SoporteStoa-pMS95YYC.js":"5464effe8602fb4afe8eb3f9df1d3092459f86ad2de8e5861e45518195c59c3c","./assets/Tarjetas-OCIbXyWr.js":"4c3fd22bc3eb95b70cab6c593002751a301eb93c9cf0226fe2e0e1ac1914b727","./assets/Temario-fcXYWLt-.js":"e95d4416df117dbbdd6b23392fd8ece79e475899dc3852169307b658bfa051bf","./assets/app-B7xuQX6u.css":"c043249917e65f178e3f06743f7f4c07e2dcb411dcf780e28b287d1b2489337c","./assets/app-BSu_383Q.js":"e3db779c653c1d2b2d436840fb34babfe0db1aa932d9e52decf5864d7975ae6b","./assets/bodoni-moda-latin-opsz-italic-BCRrlh7t.woff2":"b737328c13b92784ee78d99e62e3bcc38eeef0f2dba41d107637b3acea46781f","./assets/bodoni-moda-latin-opsz-normal-X2BzlAjV.woff2":"c032219ef636f7b4932f7d1dc91bdab602c970f090770b546bea4effaab3463c","./assets/fuentes-B0t0qUn-.js":"4b13f7cdd9847fdb6f98642d8cf917129bce274de2c80a81baa8b2fb7c0aa312","./assets/hanken-grotesk-latin-wght-normal-CaVRRdDk.woff2":"e9201eddf1d41d0b62253295d869ce3cf65768f7102b797f02c7f8c876b4a9d5","./assets/jetbrains-mono-latin-wght-normal-B9CIFXIH.woff2":"18be452724bfdc236c074ca94a249a7f41a86752c7d04ab258ce9ed5651f6a7e","./assets/jsxRuntime-Bhgnp1RH.js":"58ce0f1635257510a15e50492b644d14496c76e93ac02d7496e10d01a36012d1","./assets/normograma-BVM7vakM.js":"8564b7f89446edeac48cd2b545904a5309891d94c5045559c2655261b99e99be","./datos/publico/perfiles-e0d8eaf7b727b91b357573d3650cda663eed6e4f2d4830046ab926b70df10acb.json":"e0d8eaf7b727b91b357573d3650cda663eed6e4f2d4830046ab926b70df10acb","./datos/publico/planes-c45214bfec76c932c3a8fd28fc12c33a0505edaf19a35f7d0a86f6577b6afc21.json":"c45214bfec76c932c3a8fd28fc12c33a0505edaf19a35f7d0a86f6577b6afc21","./icons/apple-touch-icon.png":"7c5dfce04388b7883ff806dacb99ff6ff8d8af336fb25c4682b883055ec20929","./icons/icon-192.png":"a4db497d50bc7ff22ccca56d614b320d09323b330fc3c1afdf0b1e16cbcb12c0","./icons/icon-512.png":"c59c7f7db9f2a1c514f15d813239eb4a904df9d8bc6327c9de48fed97ba900b8","./index.html":"c942e977030ae5c468fe396ae1bd37980e2713a03289ff78caf59f71e8bdd952","./inicio.js":"6b4d97ea7d690ec0c1831f7b77fa709dd0d1c108a112bde0bc6df45e59aee36d","./manifest.json":"3f425b0568fc5aeb2ffb5bfadd476889f190c1ffed114a1fa3ada73047eebadf"};
const VERSION = "stoa-app-e3c3e8f2d450609210f3";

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
