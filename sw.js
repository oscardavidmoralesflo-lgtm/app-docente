// Solo guarda el shell público de estudio y los archivos de esta compilación.
// Los datos y las respuestas de usuario siguen a cargo de la app, fuera de esta caché.
// La finalización compartida guarda la huella de cada archivo del paquete definitivo.
const ARCHIVOS = ["./assets/Acceso-Bh2Lbz-5.js","./assets/ArticuloNormograma-Bt-boUch.js","./assets/Buscador-CaQjLw7J.js","./assets/Candado-CXclEBWX.js","./assets/Concurso-ClPt2mb8.js","./assets/Consulta-DOKHZS1z.js","./assets/Errores-CRTVHCgN.js","./assets/EstadoCobertura-BSVciIa9.js","./assets/HistorialSimulacros-Dx7NYIKh.js","./assets/Legal-miRevKzh.js","./assets/ModuloVista-BEtp4u3D.js","./assets/NormasCasos-DufQFWkk.js","./assets/Perfil-2LkmTnOn.js","./assets/Practica--Z3XKk_g.js","./assets/Premium-CZnxwpRh.js","./assets/Progreso-CPy34XS2.js","./assets/Psicotecnica-DwXy5Q_N.js","./assets/ReportarError-DVhLjJ2d.js","./assets/SoporteStoa-25QmXAPa.css","./assets/SoporteStoa-FvahP0TM.js","./assets/Tarjetas-BAI-rk5C.js","./assets/Temario-BTNy3BY2.js","./assets/app-BCA9-gIn.css","./assets/app-DGMwpC8D.js","./assets/bodoni-moda-latin-opsz-italic-BCRrlh7t.woff2","./assets/bodoni-moda-latin-opsz-normal-X2BzlAjV.woff2","./assets/fuentes-B0t0qUn-.js","./assets/hanken-grotesk-latin-wght-normal-CaVRRdDk.woff2","./assets/jetbrains-mono-latin-wght-normal-B9CIFXIH.woff2","./assets/jsxRuntime-BzzzwwGO.js","./assets/normograma-DGf9Sc9j.js","./datos/publico/perfiles-24ea0977f20650368e38d0426663edc67c3ca8a2cfcbddfdd635b1a24abb999a.json","./datos/publico/planes-46e625d7d98bb1586c726237a3e71fba85724fe349610dfa57261e2082836adc.json","./icons/apple-touch-icon.png","./icons/icon-192.png","./icons/icon-512.png","./inicio.js","./manifest.json"];
const HASHES = {"./assets/Acceso-Bh2Lbz-5.js":"4c237c602f349d4bddfae8f9f25df23e1da5bf09cad824169fbc6800ff5ec697","./assets/ArticuloNormograma-Bt-boUch.js":"9f476797c55e49b3f132b19673a99e2a944760169547dd4dfcebb44eca8d727c","./assets/Buscador-CaQjLw7J.js":"f4b17616f8d0b0c24f209861d36170b72b0768cd49612f09f9703e69a412e8c9","./assets/Candado-CXclEBWX.js":"917bd59ad271b269286f46078d8f71e0dce0621de2b3ac35bca71729cdf897a2","./assets/Concurso-ClPt2mb8.js":"dd80071cb1105f39cfb208458cd0a7f0af9c95c1e5e86406b752f2907438a860","./assets/Consulta-DOKHZS1z.js":"c2f1c35526273285dc20312380cfa704cca8d5f401b0eae97d9e0bc3e992c3c5","./assets/Errores-CRTVHCgN.js":"ffda693714fe7aadc02ee108f16206fa32bddc7be5b489c478bf4e56d239d7ba","./assets/EstadoCobertura-BSVciIa9.js":"ced37212b74ee0e31149c44f119ae82fd97d1ca06c9c736ee8aaab313f372863","./assets/HistorialSimulacros-Dx7NYIKh.js":"d8c90123ab30faa78d99cb3d8b7c3c8dba615bdf32fdfe7a54c552204010bb4d","./assets/Legal-miRevKzh.js":"86b9163cc8dd600d9c10fac489f84bb23bbd139b2c5cb3169c19129916bd202a","./assets/ModuloVista-BEtp4u3D.js":"2a3b8f959f77efbc3a4c49f6330d801f88243faa1815724a3d5e083a29e5a48b","./assets/NormasCasos-DufQFWkk.js":"72629c0ae8620d9f99e163774947b5bc5b7e32671b86c8217a00e0297fffc6b3","./assets/Perfil-2LkmTnOn.js":"c1f81ad52bdd592e71479c6396e62b6e38b7ecd38ce4283b26a64a20576e96c7","./assets/Practica--Z3XKk_g.js":"604e102eaf950318a54db6a63bde71ec4d6e53ec1294df56db2a5deaac3947d0","./assets/Premium-CZnxwpRh.js":"61b1f4dbaffaec3bbf2791d85f41f3f5f2e3187dc07f888713cc5348cfd0f925","./assets/Progreso-CPy34XS2.js":"33daa23bcfbf9eaf8105740263a9933788891d7e1f002eec95f669ff5e4c85cd","./assets/Psicotecnica-DwXy5Q_N.js":"45aa2703982ecbdd00d28938cd8e07b900b44c41dddc134b6856b0ba7067d595","./assets/ReportarError-DVhLjJ2d.js":"118fefad52b9822fb68bb5fb7a97e1ae15e8705d09abe7cbaa65f406b85c6fc9","./assets/SoporteStoa-25QmXAPa.css":"524c4116bd89de58e3bd866bac4e9b61fc948616e4db1c302cb19507857f4ee0","./assets/SoporteStoa-FvahP0TM.js":"73b45da6882f70aeeda1465ed0ddbb98d807eb30e6b75586796f7d8adc011ed0","./assets/Tarjetas-BAI-rk5C.js":"4c769351f225d09f0d0cab8fb2f527894f11f5cb5d89591977a04bf79361e3d7","./assets/Temario-BTNy3BY2.js":"e6278dd9ec24d57236f0bbb4eed93317b8aa01ea9c6da8b415dbff5dfcbd60ae","./assets/app-BCA9-gIn.css":"28aef9a4900b015ab5af876a25f1bf273c7f2c4f9648d9334b8bb314637e4c29","./assets/app-DGMwpC8D.js":"1baec6be745649bd10855400c834ff9cc97f0301099ed2e84aeeda3f9aed6bf9","./assets/bodoni-moda-latin-opsz-italic-BCRrlh7t.woff2":"b737328c13b92784ee78d99e62e3bcc38eeef0f2dba41d107637b3acea46781f","./assets/bodoni-moda-latin-opsz-normal-X2BzlAjV.woff2":"c032219ef636f7b4932f7d1dc91bdab602c970f090770b546bea4effaab3463c","./assets/fuentes-B0t0qUn-.js":"4b13f7cdd9847fdb6f98642d8cf917129bce274de2c80a81baa8b2fb7c0aa312","./assets/hanken-grotesk-latin-wght-normal-CaVRRdDk.woff2":"e9201eddf1d41d0b62253295d869ce3cf65768f7102b797f02c7f8c876b4a9d5","./assets/jetbrains-mono-latin-wght-normal-B9CIFXIH.woff2":"18be452724bfdc236c074ca94a249a7f41a86752c7d04ab258ce9ed5651f6a7e","./assets/jsxRuntime-BzzzwwGO.js":"003488eb7967763bf3b4452399dcbde32081784eab049db335b4790d3d3d2dd4","./assets/normograma-DGf9Sc9j.js":"71f42b7159e7f04c62ae7026ac0d44411c65575b574272389469f74468f104b4","./datos/publico/perfiles-24ea0977f20650368e38d0426663edc67c3ca8a2cfcbddfdd635b1a24abb999a.json":"24ea0977f20650368e38d0426663edc67c3ca8a2cfcbddfdd635b1a24abb999a","./datos/publico/planes-46e625d7d98bb1586c726237a3e71fba85724fe349610dfa57261e2082836adc.json":"46e625d7d98bb1586c726237a3e71fba85724fe349610dfa57261e2082836adc","./icons/apple-touch-icon.png":"7c5dfce04388b7883ff806dacb99ff6ff8d8af336fb25c4682b883055ec20929","./icons/icon-192.png":"a4db497d50bc7ff22ccca56d614b320d09323b330fc3c1afdf0b1e16cbcb12c0","./icons/icon-512.png":"c59c7f7db9f2a1c514f15d813239eb4a904df9d8bc6327c9de48fed97ba900b8","./index.html":"f4d696a73d0ef79ccb313bf46bec92093a785ee04b98b1fc0071aa69d5ba111c","./inicio.js":"6b4d97ea7d690ec0c1831f7b77fa709dd0d1c108a112bde0bc6df45e59aee36d","./manifest.json":"3f425b0568fc5aeb2ffb5bfadd476889f190c1ffed114a1fa3ada73047eebadf"};
const VERSION = "stoa-app-945ce3584926d7e1a04d";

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
