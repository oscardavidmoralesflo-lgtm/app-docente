// Solo guarda el shell público de estudio y los archivos de esta compilación.
// Los datos y las respuestas de usuario siguen a cargo de la app, fuera de esta caché.
// La finalización compartida guarda la huella de cada archivo del paquete definitivo.
const ARCHIVOS = ["./assets/Acceso-Doh0ls8S.js","./assets/ArticuloNormograma-DfQZAl34.js","./assets/Buscador-M-ypfjCf.js","./assets/Candado-BpSfj_y7.js","./assets/Concurso-DYPxe3G4.js","./assets/Consulta-2nzGuAtu.js","./assets/Errores-BnFdt93X.js","./assets/EstadoCobertura-luEjqRwS.js","./assets/HistorialSimulacros-f7_KvAjE.js","./assets/Legal-CRgqLvEn.js","./assets/ModuloVista-DP2PuJlJ.js","./assets/NormasCasos-CUSVw9ZQ.js","./assets/Perfil-BDa9bc7i.js","./assets/Practica-CqhX3aNU.js","./assets/Premium-DkeBB9ed.js","./assets/Progreso-CAeD2rb2.js","./assets/Psicotecnica-B9OmK8bC.js","./assets/ReportarError-5R6Q4vQw.js","./assets/SoporteStoa-25QmXAPa.css","./assets/SoporteStoa-pMS95YYC.js","./assets/Tarjetas-BquI87hY.js","./assets/Temario-DK14lV6L.js","./assets/app-C5jJlADx.css","./assets/app-D0nY8Jvt.js","./assets/bodoni-moda-latin-opsz-italic-BCRrlh7t.woff2","./assets/bodoni-moda-latin-opsz-normal-X2BzlAjV.woff2","./assets/fuentes-B1519vBp.js","./assets/hanken-grotesk-latin-wght-normal-CaVRRdDk.woff2","./assets/jetbrains-mono-latin-wght-normal-B9CIFXIH.woff2","./assets/jsxRuntime-Bhgnp1RH.js","./assets/normograma-jzVn3Mrr.js","./datos/publico/perfiles-b6846b8e070b3ed425012e3dd5d96e99ca885a76cba3b978ec0c3eb8640fd3e6.json","./datos/publico/planes-40734ef2227b0e2d823cd7641f7654fe9e0392ba12281922dd4ed14a739ebad8.json","./icons/apple-touch-icon.png","./icons/icon-192.png","./icons/icon-512.png","./inicio.js","./manifest.json"];
const HASHES = {"./assets/Acceso-Doh0ls8S.js":"9ad345986cab8836c56e70fed182f5ce070f256870e5a7d609bc25968789be66","./assets/ArticuloNormograma-DfQZAl34.js":"b8b9338eaea5fd2eab1b817f4dacf6d1e344d477764c301f183b2d3723d71501","./assets/Buscador-M-ypfjCf.js":"84be0c6b3dea5c4e4ee626527aab0867ff1505be68c1af75d229705c74dfa7d3","./assets/Candado-BpSfj_y7.js":"6ed15d96404c15244b3a7082bb346dbc0267792b80a1853c9478eeb912e76cc3","./assets/Concurso-DYPxe3G4.js":"a1a5ef630656825238e613e390057a7c557288b8d96e9563c4bc4f2d9b8fb28f","./assets/Consulta-2nzGuAtu.js":"1e0b4cc6dc117a32f06d5609aad84057dffd68d6fadd9013ea721b5c8cb2f42c","./assets/Errores-BnFdt93X.js":"7018cb48ab009acf1a55886ee7dcd56ab42ed61bad8bb9ad3cf5f09cc7c22933","./assets/EstadoCobertura-luEjqRwS.js":"1d93bb40f92eb3b5c574526e09fb29cef8217bb517699893d3e15e80783e7118","./assets/HistorialSimulacros-f7_KvAjE.js":"2ed7634cd3c41806c694d2e83afecb93c1529c4ae68bd62cb1c7901177ba6cec","./assets/Legal-CRgqLvEn.js":"6c82d6f1132123fe89b48aecc11f3db0f8a912a18c584ee54b4a39d435c3270b","./assets/ModuloVista-DP2PuJlJ.js":"d6ad94928aa4bb043b3102d8f8f94f30382ac81185940ed8996657ca45f261ae","./assets/NormasCasos-CUSVw9ZQ.js":"8618783f3c367b1eb10aa80527bae95b8e2af1d4b2cd8d3d1083a937280f63bd","./assets/Perfil-BDa9bc7i.js":"aced11d7bd01f975d8e196d4b051ebbccbed479b30c1932d122c5a13977d3ec0","./assets/Practica-CqhX3aNU.js":"315aabf2e6ad443f95e80b5d045a8de4704c23ffc57604f2401ccfa4693f62f0","./assets/Premium-DkeBB9ed.js":"3737f698ec0e0aef76a77f9155bc9c89a7f21bab409688b6871cc5ba68fe97ee","./assets/Progreso-CAeD2rb2.js":"bae4d4a824369301d4b08aedb9a972c4b8fe1f2ead2b759e610d5a886597773e","./assets/Psicotecnica-B9OmK8bC.js":"841fe29ad2d94c508908f69b5214628727f67846d53a28afb9fb1a96c0a3446e","./assets/ReportarError-5R6Q4vQw.js":"519a50c1e15949b48fa968b2431d0d1a49abfb3bd3b3b6aba2b0a9c6983b1197","./assets/SoporteStoa-25QmXAPa.css":"524c4116bd89de58e3bd866bac4e9b61fc948616e4db1c302cb19507857f4ee0","./assets/SoporteStoa-pMS95YYC.js":"5464effe8602fb4afe8eb3f9df1d3092459f86ad2de8e5861e45518195c59c3c","./assets/Tarjetas-BquI87hY.js":"7323cb83fe8671e0f74497b937ca18003f47cdcc98f9f86b1172c861345b2996","./assets/Temario-DK14lV6L.js":"bcbc24ada253b49a72c939c124340523d44753a6f9e65beb5ad202da6d089dcd","./assets/app-C5jJlADx.css":"127fa10fdbd25635c0b09be8ea6f8170d05bfbcbcefde1c904716a70092e9a63","./assets/app-D0nY8Jvt.js":"d388e346922fc25a94b254ab66beeb282e32c6afa120963d061e88c586e1f2ae","./assets/bodoni-moda-latin-opsz-italic-BCRrlh7t.woff2":"b737328c13b92784ee78d99e62e3bcc38eeef0f2dba41d107637b3acea46781f","./assets/bodoni-moda-latin-opsz-normal-X2BzlAjV.woff2":"c032219ef636f7b4932f7d1dc91bdab602c970f090770b546bea4effaab3463c","./assets/fuentes-B1519vBp.js":"72a132990eac7c51b733db865258216b9b59c5fbb26ae74e15c462f72978d012","./assets/hanken-grotesk-latin-wght-normal-CaVRRdDk.woff2":"e9201eddf1d41d0b62253295d869ce3cf65768f7102b797f02c7f8c876b4a9d5","./assets/jetbrains-mono-latin-wght-normal-B9CIFXIH.woff2":"18be452724bfdc236c074ca94a249a7f41a86752c7d04ab258ce9ed5651f6a7e","./assets/jsxRuntime-Bhgnp1RH.js":"58ce0f1635257510a15e50492b644d14496c76e93ac02d7496e10d01a36012d1","./assets/normograma-jzVn3Mrr.js":"15c50470bd36e711ab6b9c576f7f23dd5839f6c593e780ca996e18e9646bacdb","./datos/publico/perfiles-b6846b8e070b3ed425012e3dd5d96e99ca885a76cba3b978ec0c3eb8640fd3e6.json":"b6846b8e070b3ed425012e3dd5d96e99ca885a76cba3b978ec0c3eb8640fd3e6","./datos/publico/planes-40734ef2227b0e2d823cd7641f7654fe9e0392ba12281922dd4ed14a739ebad8.json":"40734ef2227b0e2d823cd7641f7654fe9e0392ba12281922dd4ed14a739ebad8","./icons/apple-touch-icon.png":"7c5dfce04388b7883ff806dacb99ff6ff8d8af336fb25c4682b883055ec20929","./icons/icon-192.png":"a4db497d50bc7ff22ccca56d614b320d09323b330fc3c1afdf0b1e16cbcb12c0","./icons/icon-512.png":"c59c7f7db9f2a1c514f15d813239eb4a904df9d8bc6327c9de48fed97ba900b8","./index.html":"a158c0bf73c18573e5e64801d22d003224778007e0156fff7a85d2a42dbbf616","./inicio.js":"6b4d97ea7d690ec0c1831f7b77fa709dd0d1c108a112bde0bc6df45e59aee36d","./manifest.json":"3f425b0568fc5aeb2ffb5bfadd476889f190c1ffed114a1fa3ada73047eebadf"};
const VERSION = "stoa-app-e9c3899a114dd55f03f9";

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
