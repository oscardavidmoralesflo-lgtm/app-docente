// Solo guarda el shell público de estudio y los archivos de esta compilación.
// Los datos y las respuestas de usuario siguen a cargo de la app, fuera de esta caché.
// La finalización compartida guarda la huella de cada archivo del paquete definitivo.
const ARCHIVOS = ["./assets/Acceso-CgNme8hi.js","./assets/Buscador-Dt83lP5M.js","./assets/Candado-28xAcka6.js","./assets/Concurso-BcXRzQ3Y.js","./assets/Consulta-Dd98qjln.js","./assets/Errores-C6o0Gn26.js","./assets/EstadoCobertura-B0TDB-av.js","./assets/HistorialSimulacros-Cgdp-1GS.js","./assets/Legal-Bau7JEwY.js","./assets/ModuloVista-JOdkmu4u.js","./assets/NormasCasos-Cn1jqo4g.js","./assets/Perfil-UC4XsBjd.js","./assets/Practica-D-SDxTcK.js","./assets/Premium-CRuMB3aj.js","./assets/Progreso-C8XyE0gq.js","./assets/ReportarError-_VKcVGQE.js","./assets/SoporteStoa-25QmXAPa.css","./assets/SoporteStoa-CTBDGCVy.js","./assets/Tarjetas-CPzcfEkt.js","./assets/Temario-DrzG5uc9.js","./assets/app-8jReBfQ9.css","./assets/app-Dy32VskA.js","./assets/bodoni-moda-latin-opsz-italic-BCRrlh7t.woff2","./assets/bodoni-moda-latin-opsz-normal-X2BzlAjV.woff2","./assets/fuentes-dW5tz6rH.js","./assets/hanken-grotesk-latin-wght-normal-CaVRRdDk.woff2","./assets/jetbrains-mono-latin-wght-normal-B9CIFXIH.woff2","./assets/jsxRuntime-g7_zMcNA.js","./assets/normograma-C8xbB6gd.js","./datos/publico/perfiles-018a06abf9931963fed778155c519fcdccdcabc0cca4052b6cb4a86b4e3d38f4.json","./datos/publico/planes-9c7f31b81164cfbc901fbf8bc6cfa9a918d1d11ff98b3567783ec669f6e8fa14.json","./icons/apple-touch-icon.png","./icons/icon-192.png","./icons/icon-512.png","./inicio.js","./manifest.json"];
const HASHES = {"./assets/Acceso-CgNme8hi.js":"0ab2abd15efa4e01562178f8e13a75eb72c8ee9e324445acd27f75a4a34db573","./assets/Buscador-Dt83lP5M.js":"c9cea3b8356e96b904b8dad72219ac2e76688a5d251c1948cd36e31d0fd9efcb","./assets/Candado-28xAcka6.js":"cd936a5becc7be6c98788383a35071ac6f9ad11958bd091a61642df267d43af6","./assets/Concurso-BcXRzQ3Y.js":"c6a64f60c33ca180e460ffca2017de72c78d25db662a2c38ec703a54ead3028f","./assets/Consulta-Dd98qjln.js":"58a815964198028d2a3dd19845d13b7ad8fc8b0558042ac5c529191179b2784f","./assets/Errores-C6o0Gn26.js":"76d7a6a5866854b77044ddbea59ae3ff321e4c1d31c0e2403681f94593b2a3b3","./assets/EstadoCobertura-B0TDB-av.js":"5e86f71269d9758872917a00c858e5c7f1d70d40fa4ccb055a84f19524c90ecf","./assets/HistorialSimulacros-Cgdp-1GS.js":"f8425655c78b4e2705f7d14ca0f8a0b6db391a325700d4f69910522a6b1a5a90","./assets/Legal-Bau7JEwY.js":"c5be7e75afc9a1e64482d24b68485016c79547110c6a85d61a53f08fae2a06ce","./assets/ModuloVista-JOdkmu4u.js":"4348414075f02d64be7e95d634b8898a7639ac6c030f65bfad851ef0f4e5e4d2","./assets/NormasCasos-Cn1jqo4g.js":"d42df5c0165978630cffd0fda58d7b1181c541d38e6a771dbd8ca482b56eeeec","./assets/Perfil-UC4XsBjd.js":"0438b957454e95b8475052e04b49cdca965c00827d3a195b8aee71a178ff0d91","./assets/Practica-D-SDxTcK.js":"ed8fc3a8afdf45a86ab4a20d8f7db4f156be846a956faf6f82d4eb6e83c4d078","./assets/Premium-CRuMB3aj.js":"bad1eb8ec8ef5bfe3d657e6e38717bce3aa04bfde50f4c27c1891cd73c1109c9","./assets/Progreso-C8XyE0gq.js":"9ac5bebfcc634784cfbe4eefadda91c4abd4f85adc1e2e4feecdaf21bc50ec59","./assets/ReportarError-_VKcVGQE.js":"284b6ce23d7e9075a2630d8f5ef0e654160050f71553c9e2f96d0d5acf66b79c","./assets/SoporteStoa-25QmXAPa.css":"524c4116bd89de58e3bd866bac4e9b61fc948616e4db1c302cb19507857f4ee0","./assets/SoporteStoa-CTBDGCVy.js":"eea10f943aaa2601077641b32d1ccf7b714be29f2fc0d8e9c68af4734c259490","./assets/Tarjetas-CPzcfEkt.js":"73d764d675fdcb4ed0fcb84af361219f078d8d4e3ebd38bcc548c7ddd1b9d997","./assets/Temario-DrzG5uc9.js":"ef3c0149d7b8b060b51c05ffed7f49311b220ee60ce74e8f410ed0c90e69a509","./assets/app-8jReBfQ9.css":"b6b64291ce85695fb30d208924281987d3ee17bd72102f1dff92022cd1478b02","./assets/app-Dy32VskA.js":"c853a24e6126d4d7c07ebadbe58f623c9135297af6b9c7fb67072b6a67c268d2","./assets/bodoni-moda-latin-opsz-italic-BCRrlh7t.woff2":"b737328c13b92784ee78d99e62e3bcc38eeef0f2dba41d107637b3acea46781f","./assets/bodoni-moda-latin-opsz-normal-X2BzlAjV.woff2":"c032219ef636f7b4932f7d1dc91bdab602c970f090770b546bea4effaab3463c","./assets/fuentes-dW5tz6rH.js":"891c06bbaa5a2163d78356b261da47f6897b67efc8e37f09f40e0a616e5f2805","./assets/hanken-grotesk-latin-wght-normal-CaVRRdDk.woff2":"e9201eddf1d41d0b62253295d869ce3cf65768f7102b797f02c7f8c876b4a9d5","./assets/jetbrains-mono-latin-wght-normal-B9CIFXIH.woff2":"18be452724bfdc236c074ca94a249a7f41a86752c7d04ab258ce9ed5651f6a7e","./assets/jsxRuntime-g7_zMcNA.js":"df2f88d58941bf6f1aaca66f580d29b1eeab65592e3e72d3ffeab3be40645aeb","./assets/normograma-C8xbB6gd.js":"076ec7421b0437751cfe712ec8f6b21cedaac474e18756cc27cb2fa259c15284","./datos/publico/perfiles-018a06abf9931963fed778155c519fcdccdcabc0cca4052b6cb4a86b4e3d38f4.json":"018a06abf9931963fed778155c519fcdccdcabc0cca4052b6cb4a86b4e3d38f4","./datos/publico/planes-9c7f31b81164cfbc901fbf8bc6cfa9a918d1d11ff98b3567783ec669f6e8fa14.json":"9c7f31b81164cfbc901fbf8bc6cfa9a918d1d11ff98b3567783ec669f6e8fa14","./icons/apple-touch-icon.png":"7c5dfce04388b7883ff806dacb99ff6ff8d8af336fb25c4682b883055ec20929","./icons/icon-192.png":"a4db497d50bc7ff22ccca56d614b320d09323b330fc3c1afdf0b1e16cbcb12c0","./icons/icon-512.png":"c59c7f7db9f2a1c514f15d813239eb4a904df9d8bc6327c9de48fed97ba900b8","./index.html":"51f8a691f3b5ea51ad73ec1fb6ad5a243f4e481d8ceaaa564099e83d212625c7","./inicio.js":"6b4d97ea7d690ec0c1831f7b77fa709dd0d1c108a112bde0bc6df45e59aee36d","./manifest.json":"3f425b0568fc5aeb2ffb5bfadd476889f190c1ffed114a1fa3ada73047eebadf"};
const VERSION = "stoa-app-a1d83fd480714b10e815";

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
