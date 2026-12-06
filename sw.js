// Solo guarda el shell público de estudio y los archivos de esta compilación.
// Los datos y las respuestas de usuario siguen a cargo de la app, fuera de esta caché.
// La finalización compartida guarda la huella de cada archivo del paquete definitivo.
const ARCHIVOS = ["./assets/Acceso-Dxj82dqr.js","./assets/ArticuloNormograma-DxdWgpTC.js","./assets/Buscador-CT1PD69w.js","./assets/Candado-BpSfj_y7.js","./assets/Concurso-DUt5XbK5.js","./assets/Consulta-Dhqeos2_.js","./assets/Errores-B3fHNn-j.js","./assets/EstadoCobertura-luEjqRwS.js","./assets/HistorialSimulacros-CDmPnq7D.js","./assets/Legal-B7M8UyKf.js","./assets/ModuloVista-BA-bmIS5.js","./assets/NormasCasos-BWPYZy0D.js","./assets/Perfil-DyaDSQZ1.js","./assets/Practica-CngJIInM.js","./assets/Premium-BqolHuJs.js","./assets/Progreso-BW5qMHOw.js","./assets/Psicotecnica-C2RtZ45s.js","./assets/ReportarError-5R6Q4vQw.js","./assets/SoporteStoa-25QmXAPa.css","./assets/SoporteStoa-pMS95YYC.js","./assets/Tarjetas-CmYpfG7y.js","./assets/Temario-lbHL3bm8.js","./assets/app-AiHLwIV3.js","./assets/app-B7xuQX6u.css","./assets/bodoni-moda-latin-opsz-italic-BCRrlh7t.woff2","./assets/bodoni-moda-latin-opsz-normal-X2BzlAjV.woff2","./assets/fuentes-B0t0qUn-.js","./assets/hanken-grotesk-latin-wght-normal-CaVRRdDk.woff2","./assets/jetbrains-mono-latin-wght-normal-B9CIFXIH.woff2","./assets/jsxRuntime-Bhgnp1RH.js","./assets/normograma-BVM7vakM.js","./datos/publico/perfiles-075b6ce8b1eb5a4d6c1a3223647b57fc2a9ab454afabc8a9552f72282f5dd222.json","./datos/publico/planes-f4d7c9fccf652a80410bea35db50bae4b6c75bad5391d06360abdc4734de0ec6.json","./icons/apple-touch-icon.png","./icons/icon-192.png","./icons/icon-512.png","./inicio.js","./manifest.json"];
const HASHES = {"./assets/Acceso-Dxj82dqr.js":"9871856b611aa991596e9d1228dc66ac82a7bd3a388c60df7b99d39104c5f747","./assets/ArticuloNormograma-DxdWgpTC.js":"a257fb5cb7f564d2b65914d1188ea944bcb6c23460d063b966fd8a44a9f93d6d","./assets/Buscador-CT1PD69w.js":"fc127a58cc655b2c6c76ef4e7206f70321080838213caf9ed3d745a37eac6ca0","./assets/Candado-BpSfj_y7.js":"6ed15d96404c15244b3a7082bb346dbc0267792b80a1853c9478eeb912e76cc3","./assets/Concurso-DUt5XbK5.js":"46c7739bd1856804bf5f787cb44a2d026c8cbe4cb55360b7fc5f73a6d4931311","./assets/Consulta-Dhqeos2_.js":"2843ae41a8fd78ef06ed2cb8e5b6d46a519118028357a213afd5e8dd6e3ac570","./assets/Errores-B3fHNn-j.js":"368e43797231151af1dcd616c9dc16ea14cd6282d26b8fe0de7937d4f986f6c6","./assets/EstadoCobertura-luEjqRwS.js":"1d93bb40f92eb3b5c574526e09fb29cef8217bb517699893d3e15e80783e7118","./assets/HistorialSimulacros-CDmPnq7D.js":"bc8e3415f3e3165c2eef8d416022e50cb3f93f69ef6240e5e97f30a32916f71a","./assets/Legal-B7M8UyKf.js":"897f617fd84d157eece36ed868dfce82189a6ffdc3c05097893bf7137daa859f","./assets/ModuloVista-BA-bmIS5.js":"acabac75c8d848ea3818e751b39652f29b6b3d89fa5c96552b74def0d6393544","./assets/NormasCasos-BWPYZy0D.js":"00d5c156a14fb540474a82f3b66f007552be2f1292eb613a1dcd0bbcf1f70555","./assets/Perfil-DyaDSQZ1.js":"7bbdab15f479acafe5a0a0af12cec366bb5c07592e15f2def4b99a4567db81a9","./assets/Practica-CngJIInM.js":"c18ebae74dfbfc722e38aa237c99f2a6be8a9feaed29649b8bdcf94a5e28d899","./assets/Premium-BqolHuJs.js":"de7b57c0b59d7a2ef87b693da6fd90832b1f77e02ee2fdae4fab66ad72b83337","./assets/Progreso-BW5qMHOw.js":"b92c06380270374ed65e9824f3acf65f46976c3ada526cb24363f667d7d372e8","./assets/Psicotecnica-C2RtZ45s.js":"ca9808b2b3c30337b9a7ef7ff29814306029b68780ffee1a2de4f7ee5dc3a50e","./assets/ReportarError-5R6Q4vQw.js":"519a50c1e15949b48fa968b2431d0d1a49abfb3bd3b3b6aba2b0a9c6983b1197","./assets/SoporteStoa-25QmXAPa.css":"524c4116bd89de58e3bd866bac4e9b61fc948616e4db1c302cb19507857f4ee0","./assets/SoporteStoa-pMS95YYC.js":"5464effe8602fb4afe8eb3f9df1d3092459f86ad2de8e5861e45518195c59c3c","./assets/Tarjetas-CmYpfG7y.js":"63d07b721fd9b961527d75fd019880d23b628284d963f68082cd01be913db97c","./assets/Temario-lbHL3bm8.js":"8b8741e10ffe1a122aa21139bc300ae9636216d23aefc38ef8085b46918c8313","./assets/app-AiHLwIV3.js":"eb1c0171ff784a9b45e7aa32c3be8f6abbe0d1cf93a03c6190bf246294f44948","./assets/app-B7xuQX6u.css":"c043249917e65f178e3f06743f7f4c07e2dcb411dcf780e28b287d1b2489337c","./assets/bodoni-moda-latin-opsz-italic-BCRrlh7t.woff2":"b737328c13b92784ee78d99e62e3bcc38eeef0f2dba41d107637b3acea46781f","./assets/bodoni-moda-latin-opsz-normal-X2BzlAjV.woff2":"c032219ef636f7b4932f7d1dc91bdab602c970f090770b546bea4effaab3463c","./assets/fuentes-B0t0qUn-.js":"4b13f7cdd9847fdb6f98642d8cf917129bce274de2c80a81baa8b2fb7c0aa312","./assets/hanken-grotesk-latin-wght-normal-CaVRRdDk.woff2":"e9201eddf1d41d0b62253295d869ce3cf65768f7102b797f02c7f8c876b4a9d5","./assets/jetbrains-mono-latin-wght-normal-B9CIFXIH.woff2":"18be452724bfdc236c074ca94a249a7f41a86752c7d04ab258ce9ed5651f6a7e","./assets/jsxRuntime-Bhgnp1RH.js":"58ce0f1635257510a15e50492b644d14496c76e93ac02d7496e10d01a36012d1","./assets/normograma-BVM7vakM.js":"8564b7f89446edeac48cd2b545904a5309891d94c5045559c2655261b99e99be","./datos/publico/perfiles-075b6ce8b1eb5a4d6c1a3223647b57fc2a9ab454afabc8a9552f72282f5dd222.json":"075b6ce8b1eb5a4d6c1a3223647b57fc2a9ab454afabc8a9552f72282f5dd222","./datos/publico/planes-f4d7c9fccf652a80410bea35db50bae4b6c75bad5391d06360abdc4734de0ec6.json":"f4d7c9fccf652a80410bea35db50bae4b6c75bad5391d06360abdc4734de0ec6","./icons/apple-touch-icon.png":"7c5dfce04388b7883ff806dacb99ff6ff8d8af336fb25c4682b883055ec20929","./icons/icon-192.png":"a4db497d50bc7ff22ccca56d614b320d09323b330fc3c1afdf0b1e16cbcb12c0","./icons/icon-512.png":"c59c7f7db9f2a1c514f15d813239eb4a904df9d8bc6327c9de48fed97ba900b8","./index.html":"1587947364cce298742a7d5cbb11b672645935c323c736e4f1e28544e00a46f0","./inicio.js":"6b4d97ea7d690ec0c1831f7b77fa709dd0d1c108a112bde0bc6df45e59aee36d","./manifest.json":"3f425b0568fc5aeb2ffb5bfadd476889f190c1ffed114a1fa3ada73047eebadf"};
const VERSION = "stoa-app-8c4203397b3c213c7458";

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
