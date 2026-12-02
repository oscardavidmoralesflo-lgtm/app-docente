// Solo guarda el shell público de estudio y los archivos de esta compilación.
// Los datos y las respuestas de usuario siguen a cargo de la app, fuera de esta caché.
// La finalización compartida guarda la huella de cada archivo del paquete definitivo.
const ARCHIVOS = ["./assets/Acceso-L83pyi_1.js","./assets/Buscador-Dt83lP5M.js","./assets/Candado-28xAcka6.js","./assets/Concurso-Cxt_CqSn.js","./assets/Consulta-BtCDqkVa.js","./assets/Errores-DOwAToF7.js","./assets/EstadoCobertura-B0TDB-av.js","./assets/HistorialSimulacros-Cgdp-1GS.js","./assets/Legal-w15SsBhy.js","./assets/ModuloVista-CaFQTb72.js","./assets/NormasCasos-B2mXkErE.js","./assets/Perfil-BZPzSui4.js","./assets/Practica-BHOYkDiy.js","./assets/Premium-C4RbS5QS.js","./assets/Progreso-CTWWVSEJ.js","./assets/ReportarError-_VKcVGQE.js","./assets/SoporteStoa-25QmXAPa.css","./assets/SoporteStoa-CTBDGCVy.js","./assets/Tarjetas-F-ZrEpAg.js","./assets/Temario-48ppwzt0.js","./assets/app-DRDHE79v.js","./assets/app-DZ8UVUVH.css","./assets/bodoni-moda-latin-opsz-italic-BCRrlh7t.woff2","./assets/bodoni-moda-latin-opsz-normal-X2BzlAjV.woff2","./assets/fuentes-dW5tz6rH.js","./assets/hanken-grotesk-latin-wght-normal-CaVRRdDk.woff2","./assets/jetbrains-mono-latin-wght-normal-B9CIFXIH.woff2","./assets/jsxRuntime-g7_zMcNA.js","./assets/normograma-C8xbB6gd.js","./datos/publico/perfiles-8934c3da19d99e55c2ed2e30dcb838c02b77b7eae898f248bff60faac89027c4.json","./datos/publico/planes-c8ae79db64b3784ae3b310d3eb1deb585534a9b26eb06fd296dc6f223b849ce1.json","./icons/apple-touch-icon.png","./icons/icon-192.png","./icons/icon-512.png","./inicio.js","./manifest.json"];
const HASHES = {"./assets/Acceso-L83pyi_1.js":"726e624f67b14dec89118e431b63ff64e78c00a6dcc62e97f6f5dcec73efaaaa","./assets/Buscador-Dt83lP5M.js":"c9cea3b8356e96b904b8dad72219ac2e76688a5d251c1948cd36e31d0fd9efcb","./assets/Candado-28xAcka6.js":"cd936a5becc7be6c98788383a35071ac6f9ad11958bd091a61642df267d43af6","./assets/Concurso-Cxt_CqSn.js":"39c88778a2916e443f112df622e0288e1a18e82b5cd268c6021095a7e44b64a7","./assets/Consulta-BtCDqkVa.js":"835e15f5623ebce14a9f167026ca21c5e44001d26378cd522a4f9bd8e377bd4f","./assets/Errores-DOwAToF7.js":"36ae2f448c28ab9192a1a251a2264e417e6ac2fb217f4828bb78c4ecdbb1cf81","./assets/EstadoCobertura-B0TDB-av.js":"5e86f71269d9758872917a00c858e5c7f1d70d40fa4ccb055a84f19524c90ecf","./assets/HistorialSimulacros-Cgdp-1GS.js":"f8425655c78b4e2705f7d14ca0f8a0b6db391a325700d4f69910522a6b1a5a90","./assets/Legal-w15SsBhy.js":"c994f258f87594e87d8cfa23cf8f12a5bd896f500bfdacfa24c2169472090508","./assets/ModuloVista-CaFQTb72.js":"8e09cb0f362f7e8592058f6539126767ae167a29d55cc9955cd7fb3d77a28e0c","./assets/NormasCasos-B2mXkErE.js":"8e58d8452053fb435fd4be5eec531f9fb8b752c561504fd9f20f48bdc83b9938","./assets/Perfil-BZPzSui4.js":"cfb0773ba1046f2fda08b22082709cc10ac4c5b6637b9e0daadd891b416abfe9","./assets/Practica-BHOYkDiy.js":"c5677872165af0490b3cfbd68ce62fdf376cef794ffdcee520f500acf27cd50f","./assets/Premium-C4RbS5QS.js":"fae507c54bc5fd704844d0610813835f495294691180bb9f932aad1221ceb485","./assets/Progreso-CTWWVSEJ.js":"96079faf9d221e35237b83b0641f2410f173ee9ea666a34e16ae31745e342d54","./assets/ReportarError-_VKcVGQE.js":"284b6ce23d7e9075a2630d8f5ef0e654160050f71553c9e2f96d0d5acf66b79c","./assets/SoporteStoa-25QmXAPa.css":"524c4116bd89de58e3bd866bac4e9b61fc948616e4db1c302cb19507857f4ee0","./assets/SoporteStoa-CTBDGCVy.js":"eea10f943aaa2601077641b32d1ccf7b714be29f2fc0d8e9c68af4734c259490","./assets/Tarjetas-F-ZrEpAg.js":"87387cc43db669da9966fcbef8d2b0ada730d265fc43d8969cbe912ab2240e7d","./assets/Temario-48ppwzt0.js":"675ac742f4ac78dc1e73696255006835f26feecc3eceabef8e9d0a57f005ea7d","./assets/app-DRDHE79v.js":"c6430129d938265c8307c4b4d90c88249580aa95dc72d413d455206cbd92f3b2","./assets/app-DZ8UVUVH.css":"1b18b2b099f826174070127b810f3d621f92b677f9508417d44e50ef0d503288","./assets/bodoni-moda-latin-opsz-italic-BCRrlh7t.woff2":"b737328c13b92784ee78d99e62e3bcc38eeef0f2dba41d107637b3acea46781f","./assets/bodoni-moda-latin-opsz-normal-X2BzlAjV.woff2":"c032219ef636f7b4932f7d1dc91bdab602c970f090770b546bea4effaab3463c","./assets/fuentes-dW5tz6rH.js":"891c06bbaa5a2163d78356b261da47f6897b67efc8e37f09f40e0a616e5f2805","./assets/hanken-grotesk-latin-wght-normal-CaVRRdDk.woff2":"e9201eddf1d41d0b62253295d869ce3cf65768f7102b797f02c7f8c876b4a9d5","./assets/jetbrains-mono-latin-wght-normal-B9CIFXIH.woff2":"18be452724bfdc236c074ca94a249a7f41a86752c7d04ab258ce9ed5651f6a7e","./assets/jsxRuntime-g7_zMcNA.js":"df2f88d58941bf6f1aaca66f580d29b1eeab65592e3e72d3ffeab3be40645aeb","./assets/normograma-C8xbB6gd.js":"076ec7421b0437751cfe712ec8f6b21cedaac474e18756cc27cb2fa259c15284","./datos/publico/perfiles-8934c3da19d99e55c2ed2e30dcb838c02b77b7eae898f248bff60faac89027c4.json":"8934c3da19d99e55c2ed2e30dcb838c02b77b7eae898f248bff60faac89027c4","./datos/publico/planes-c8ae79db64b3784ae3b310d3eb1deb585534a9b26eb06fd296dc6f223b849ce1.json":"c8ae79db64b3784ae3b310d3eb1deb585534a9b26eb06fd296dc6f223b849ce1","./icons/apple-touch-icon.png":"7c5dfce04388b7883ff806dacb99ff6ff8d8af336fb25c4682b883055ec20929","./icons/icon-192.png":"a4db497d50bc7ff22ccca56d614b320d09323b330fc3c1afdf0b1e16cbcb12c0","./icons/icon-512.png":"c59c7f7db9f2a1c514f15d813239eb4a904df9d8bc6327c9de48fed97ba900b8","./index.html":"da9ec2232b0289738cfb1d12802eaaada7b2e8e3cb9d1e2427eafe491436dd24","./inicio.js":"6b4d97ea7d690ec0c1831f7b77fa709dd0d1c108a112bde0bc6df45e59aee36d","./manifest.json":"3f425b0568fc5aeb2ffb5bfadd476889f190c1ffed114a1fa3ada73047eebadf"};
const VERSION = "stoa-app-2456b93b49af2e3233e4";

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
