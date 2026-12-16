// Solo guarda el shell público de estudio y los archivos de esta compilación.
// Los datos y las respuestas de usuario siguen a cargo de la app, fuera de esta caché.
// La finalización compartida guarda la huella de cada archivo del paquete definitivo.
const ARCHIVOS = ["./assets/Acceso-BBEPJ_fd.js","./assets/ArticuloNormograma-CDN6bSFx.js","./assets/Buscador-ukJosU6T.js","./assets/Candado-CCwYCwwP.js","./assets/Concurso-96WjJVgC.js","./assets/Consulta-C43Pa4Z6.js","./assets/Errores-CDYLkL9s.js","./assets/EstadoCobertura-DigiRRPP.js","./assets/GuardarTexto-BKVxsiQx.js","./assets/HistorialSimulacros-YGlfcDum.js","./assets/Legal-D0LgzR05.js","./assets/ModuloVista-DvuDN2XF.js","./assets/NormasCasos-BK7ES-ch.js","./assets/Perfil-NE8t5MtW.js","./assets/Practica-ZZwAGMtL.js","./assets/Premium-xMUEDW6t.js","./assets/Progreso-BrFZsIby.js","./assets/Psicotecnica-CRilQqsF.js","./assets/ReportarError-BLp9DMjq.js","./assets/SoporteStoa-25QmXAPa.css","./assets/SoporteStoa-DN9_ce60.js","./assets/Tarjetas-DqLc6sy2.js","./assets/Temario-DOyBx1tY.js","./assets/app-BlApwkWD.js","./assets/app-Cr5WM73d.css","./assets/bodoni-moda-latin-opsz-italic-BCRrlh7t.woff2","./assets/bodoni-moda-latin-opsz-normal-X2BzlAjV.woff2","./assets/fuentes-B1519vBp.js","./assets/hanken-grotesk-latin-wght-normal-CaVRRdDk.woff2","./assets/jetbrains-mono-latin-wght-normal-B9CIFXIH.woff2","./assets/jsxRuntime-BQys7s-5.js","./assets/normograma-CnBWSVUc.js","./datos/publico/perfiles-bb37848ab83bc2ac9e986ed3ccab45b1466f6744d3b970b79c18774ba109b48b.json","./datos/publico/planes-739c7e70c7e771c54eaa1e58171462b274131908cc5ae0d65a958b76c879e292.json","./inicio.js","./manifest.json"];
const HASHES = {"./assets/Acceso-BBEPJ_fd.js":"dbed4a2a61905b42b86846a42a510608ea3aa03834324739e87989009735fc56","./assets/ArticuloNormograma-CDN6bSFx.js":"3ef95db928454e2d76870188a68412505167b6136f0bf19e97b81e2b2abc90c4","./assets/Buscador-ukJosU6T.js":"4a1dbff0fd8ff7bae0ecf385b77b53c4c5778f2aa46cc9005c448ba8f4a0e739","./assets/Candado-CCwYCwwP.js":"49fdb6fbe81dbf5d43503a5f9d87bc52b0699a5e895aba05f21c1f78693af593","./assets/Concurso-96WjJVgC.js":"0ca573b06975730cb66b5c6da8a78ebb30b228b4a5994c1ae138a18884c79b6f","./assets/Consulta-C43Pa4Z6.js":"a5f6a506160dc313499091db408f4a02a3658c8e5566d4247a8ad867ef9228bf","./assets/Errores-CDYLkL9s.js":"0f436df1b53d830d244a0d41117ce11024f3a278905a22a4862eedc8f09f066d","./assets/EstadoCobertura-DigiRRPP.js":"be2a84855ea6785bbd109443833d5f654548bf48f6dc85b218319a5acc4ef08d","./assets/GuardarTexto-BKVxsiQx.js":"3296cbffcab1aef7bffd3f72bd0a48d1dfcd7f6a3a4d7411e8ac11978ad3b3b0","./assets/HistorialSimulacros-YGlfcDum.js":"d590aa5fc429a0b90658bc954f8b15c3aca666f401e50590147ccf1b3e2af780","./assets/Legal-D0LgzR05.js":"8ef74684dd5e247a04b85945bf2a8f9a5f964d137419a451a1c0e5638385103c","./assets/ModuloVista-DvuDN2XF.js":"bb526ddc6647380d036c38a79e79d9a5313cd0d08ae9e714d74bc65157ef4d72","./assets/NormasCasos-BK7ES-ch.js":"352f3465e290932a4f01999bd53bbc9db97af0528d8e765aa74933a650106227","./assets/Perfil-NE8t5MtW.js":"6b822f9ea6319f03022128e4e39639acbac9a25c22db2bc3048060f5c123d537","./assets/Practica-ZZwAGMtL.js":"231282ae3d360dfaceed32daff011da1a1cca9d861dd68c098cb7801d9213118","./assets/Premium-xMUEDW6t.js":"e604ce795ec54b2cbba2e0fadf5ad8a8e3b0059c390f88700cbcf7ddfe69f76a","./assets/Progreso-BrFZsIby.js":"c35d6012e9fa14d74ac06fea680b3cf3b3accb9feedaf6ea8617524e25c8c276","./assets/Psicotecnica-CRilQqsF.js":"385c3ec1e490377f557e71db5e67586c02ca27ecb45e47ab1d19536ace46ea0c","./assets/ReportarError-BLp9DMjq.js":"06d9665a3ff7d2f9848b790863654bd58bb4d5b9f7e4d93cc8f2b054b5d84582","./assets/SoporteStoa-25QmXAPa.css":"524c4116bd89de58e3bd866bac4e9b61fc948616e4db1c302cb19507857f4ee0","./assets/SoporteStoa-DN9_ce60.js":"a39a1df9daefd98c93e124066cf50087316176ca85e3008760e130d6d18aa73e","./assets/Tarjetas-DqLc6sy2.js":"acc24626bc5e2c43f61aa4a940a2d399e154c5764a22ed637bd641ca065e6d17","./assets/Temario-DOyBx1tY.js":"624d2575274dd566223f37546d74df16bda705eee66d7840aeb4b6472e7e33a6","./assets/app-BlApwkWD.js":"85130bfa1859a045d3da302aa6d4b5893dbfcd144bc1e4ef6287f348be9428a3","./assets/app-Cr5WM73d.css":"c59f8baa1ae666bae163b5f834a23dddf90059c196a5d5f55fb89b06997e905e","./assets/bodoni-moda-latin-opsz-italic-BCRrlh7t.woff2":"b737328c13b92784ee78d99e62e3bcc38eeef0f2dba41d107637b3acea46781f","./assets/bodoni-moda-latin-opsz-normal-X2BzlAjV.woff2":"c032219ef636f7b4932f7d1dc91bdab602c970f090770b546bea4effaab3463c","./assets/fuentes-B1519vBp.js":"72a132990eac7c51b733db865258216b9b59c5fbb26ae74e15c462f72978d012","./assets/hanken-grotesk-latin-wght-normal-CaVRRdDk.woff2":"e9201eddf1d41d0b62253295d869ce3cf65768f7102b797f02c7f8c876b4a9d5","./assets/jetbrains-mono-latin-wght-normal-B9CIFXIH.woff2":"18be452724bfdc236c074ca94a249a7f41a86752c7d04ab258ce9ed5651f6a7e","./assets/jsxRuntime-BQys7s-5.js":"4e740542e7d5504f96b2f9821b9bb6dbb55a639193d740093664c28c3ebbcbf2","./assets/normograma-CnBWSVUc.js":"63f78b14c5dd52a7d26619ac0bdc8b53a37f356fdb438eb83e18f86f980c8c98","./datos/publico/perfiles-bb37848ab83bc2ac9e986ed3ccab45b1466f6744d3b970b79c18774ba109b48b.json":"bb37848ab83bc2ac9e986ed3ccab45b1466f6744d3b970b79c18774ba109b48b","./datos/publico/planes-739c7e70c7e771c54eaa1e58171462b274131908cc5ae0d65a958b76c879e292.json":"739c7e70c7e771c54eaa1e58171462b274131908cc5ae0d65a958b76c879e292","./icons/apple-touch-icon.png":"7c5dfce04388b7883ff806dacb99ff6ff8d8af336fb25c4682b883055ec20929","./icons/icon-192.png":"a4db497d50bc7ff22ccca56d614b320d09323b330fc3c1afdf0b1e16cbcb12c0","./icons/icon-512.png":"c59c7f7db9f2a1c514f15d813239eb4a904df9d8bc6327c9de48fed97ba900b8","./index.html":"4295f0684f51975ce143b2f34825183ce4964de9b748853cb070eeb202301dc8","./inicio.js":"6b4d97ea7d690ec0c1831f7b77fa709dd0d1c108a112bde0bc6df45e59aee36d","./manifest.json":"7bdfaa8002d2ad3b6856f5ef5bf13341889049906e9f6af0bce6b15dd751ca36"};
const VERSION = "stoa-app-4d815cf71d06b61cff55";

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
