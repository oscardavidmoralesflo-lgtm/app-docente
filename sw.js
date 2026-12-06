// Solo guarda el shell público de estudio y los archivos de esta compilación.
// Los datos y las respuestas de usuario siguen a cargo de la app, fuera de esta caché.
// La finalización compartida guarda la huella de cada archivo del paquete definitivo.
const ARCHIVOS = ["./assets/Acceso-OO5Csj1h.js","./assets/ArticuloNormograma-DxdWgpTC.js","./assets/Buscador-CT1PD69w.js","./assets/Candado-BpSfj_y7.js","./assets/Concurso-BH6ohmpw.js","./assets/Consulta-CiLISgJR.js","./assets/Errores-Bqf0JcfC.js","./assets/EstadoCobertura-luEjqRwS.js","./assets/HistorialSimulacros-CDmPnq7D.js","./assets/Legal-CbA-S45B.js","./assets/ModuloVista-Yl6PSOx1.js","./assets/NormasCasos-Bxxa1mdo.js","./assets/Perfil-BQ4cTXFP.js","./assets/Practica-DSXYYDvZ.js","./assets/Premium-HpsZrIok.js","./assets/Progreso-hpY9LptQ.js","./assets/Psicotecnica-XSn9GIRA.js","./assets/ReportarError-5R6Q4vQw.js","./assets/SoporteStoa-25QmXAPa.css","./assets/SoporteStoa-pMS95YYC.js","./assets/Tarjetas-emhGHlCv.js","./assets/Temario-DZFFEEay.js","./assets/app-B7xuQX6u.css","./assets/app-CxeDeIyL.js","./assets/bodoni-moda-latin-opsz-italic-BCRrlh7t.woff2","./assets/bodoni-moda-latin-opsz-normal-X2BzlAjV.woff2","./assets/fuentes-B0t0qUn-.js","./assets/hanken-grotesk-latin-wght-normal-CaVRRdDk.woff2","./assets/jetbrains-mono-latin-wght-normal-B9CIFXIH.woff2","./assets/jsxRuntime-Bhgnp1RH.js","./assets/normograma-BVM7vakM.js","./datos/publico/perfiles-a608e4d351c323ffafc1974fd7f9c91d3bbfc4919a7ef2404ea4f95824f9e0d3.json","./datos/publico/planes-d098e8d80a06c5cf1a4fa03955083b54539cf349c9aeb8fc98aa746adc0ac9a2.json","./icons/apple-touch-icon.png","./icons/icon-192.png","./icons/icon-512.png","./inicio.js","./manifest.json"];
const HASHES = {"./assets/Acceso-OO5Csj1h.js":"61f760e91d17cda03b12e0ec5515360f7780a7a7f5a598fe0ae617dba58e885a","./assets/ArticuloNormograma-DxdWgpTC.js":"a257fb5cb7f564d2b65914d1188ea944bcb6c23460d063b966fd8a44a9f93d6d","./assets/Buscador-CT1PD69w.js":"fc127a58cc655b2c6c76ef4e7206f70321080838213caf9ed3d745a37eac6ca0","./assets/Candado-BpSfj_y7.js":"6ed15d96404c15244b3a7082bb346dbc0267792b80a1853c9478eeb912e76cc3","./assets/Concurso-BH6ohmpw.js":"3d90b367e909776d14783258681b11747f99f57129a32502ee4c2bf8fa1a1b42","./assets/Consulta-CiLISgJR.js":"c2317a5a43f7962f4d697f67a4cd5ca0c3e28c717162ec0cc132d51d189e027c","./assets/Errores-Bqf0JcfC.js":"96345cfbf0b1afee89d4612655342697732b51d63e95a0df31174886049c897e","./assets/EstadoCobertura-luEjqRwS.js":"1d93bb40f92eb3b5c574526e09fb29cef8217bb517699893d3e15e80783e7118","./assets/HistorialSimulacros-CDmPnq7D.js":"bc8e3415f3e3165c2eef8d416022e50cb3f93f69ef6240e5e97f30a32916f71a","./assets/Legal-CbA-S45B.js":"405f64f2753d468f6bf66185c81aca20e2df81beb0b036c71d07934c0b3def71","./assets/ModuloVista-Yl6PSOx1.js":"5296077e04abafed7174ae28ba3e450c1c32150c271c1f33b716eccfc1fc914f","./assets/NormasCasos-Bxxa1mdo.js":"53ff57439dfe53254a9519bc656a9729fc3974817fac18915573862c30ee3556","./assets/Perfil-BQ4cTXFP.js":"464657d758d3d4010c84e518cf24eb3b9f06e7b29fd9b17b330d36f2c41645e0","./assets/Practica-DSXYYDvZ.js":"57c39c24f8b21f4b025e4a10ba2177adf5c6e4ffe322a442ef80624db3396e3f","./assets/Premium-HpsZrIok.js":"eceae8fe3a16dbda4253505a27cc471232d043415dfbc6010eafe036b5f9698b","./assets/Progreso-hpY9LptQ.js":"5e4cf0825f7f301afcdd660cba2fba9882ea72915f2e27673332a33399ce9fb8","./assets/Psicotecnica-XSn9GIRA.js":"9f6f3b6582e8e65d528de1683eb2f2d6dd2886e5db0983c88fb21f16b9f476cb","./assets/ReportarError-5R6Q4vQw.js":"519a50c1e15949b48fa968b2431d0d1a49abfb3bd3b3b6aba2b0a9c6983b1197","./assets/SoporteStoa-25QmXAPa.css":"524c4116bd89de58e3bd866bac4e9b61fc948616e4db1c302cb19507857f4ee0","./assets/SoporteStoa-pMS95YYC.js":"5464effe8602fb4afe8eb3f9df1d3092459f86ad2de8e5861e45518195c59c3c","./assets/Tarjetas-emhGHlCv.js":"6cb02aa2c0ad6f0a471b2526e447aa9586e5e5a7b8e76fee72f29978c6680091","./assets/Temario-DZFFEEay.js":"60be8c86f61c569d08c985e068176fdf6c5bcd2e0eec4f64d0db93f631984210","./assets/app-B7xuQX6u.css":"c043249917e65f178e3f06743f7f4c07e2dcb411dcf780e28b287d1b2489337c","./assets/app-CxeDeIyL.js":"2d0c85af4e6ac5f3cb0ef555352858bc1b9941c58fc88a92ed8c106bdf8b6fb1","./assets/bodoni-moda-latin-opsz-italic-BCRrlh7t.woff2":"b737328c13b92784ee78d99e62e3bcc38eeef0f2dba41d107637b3acea46781f","./assets/bodoni-moda-latin-opsz-normal-X2BzlAjV.woff2":"c032219ef636f7b4932f7d1dc91bdab602c970f090770b546bea4effaab3463c","./assets/fuentes-B0t0qUn-.js":"4b13f7cdd9847fdb6f98642d8cf917129bce274de2c80a81baa8b2fb7c0aa312","./assets/hanken-grotesk-latin-wght-normal-CaVRRdDk.woff2":"e9201eddf1d41d0b62253295d869ce3cf65768f7102b797f02c7f8c876b4a9d5","./assets/jetbrains-mono-latin-wght-normal-B9CIFXIH.woff2":"18be452724bfdc236c074ca94a249a7f41a86752c7d04ab258ce9ed5651f6a7e","./assets/jsxRuntime-Bhgnp1RH.js":"58ce0f1635257510a15e50492b644d14496c76e93ac02d7496e10d01a36012d1","./assets/normograma-BVM7vakM.js":"8564b7f89446edeac48cd2b545904a5309891d94c5045559c2655261b99e99be","./datos/publico/perfiles-a608e4d351c323ffafc1974fd7f9c91d3bbfc4919a7ef2404ea4f95824f9e0d3.json":"a608e4d351c323ffafc1974fd7f9c91d3bbfc4919a7ef2404ea4f95824f9e0d3","./datos/publico/planes-d098e8d80a06c5cf1a4fa03955083b54539cf349c9aeb8fc98aa746adc0ac9a2.json":"d098e8d80a06c5cf1a4fa03955083b54539cf349c9aeb8fc98aa746adc0ac9a2","./icons/apple-touch-icon.png":"7c5dfce04388b7883ff806dacb99ff6ff8d8af336fb25c4682b883055ec20929","./icons/icon-192.png":"a4db497d50bc7ff22ccca56d614b320d09323b330fc3c1afdf0b1e16cbcb12c0","./icons/icon-512.png":"c59c7f7db9f2a1c514f15d813239eb4a904df9d8bc6327c9de48fed97ba900b8","./index.html":"0482c62f8a5f3eab595d71d5c5b1b50023bc40f0d8fa93237a39560ef1d94441","./inicio.js":"6b4d97ea7d690ec0c1831f7b77fa709dd0d1c108a112bde0bc6df45e59aee36d","./manifest.json":"3f425b0568fc5aeb2ffb5bfadd476889f190c1ffed114a1fa3ada73047eebadf"};
const VERSION = "stoa-app-3b68d4226a32b7e52be3";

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
