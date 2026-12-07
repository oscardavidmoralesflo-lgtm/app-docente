// Solo guarda el shell público de estudio y los archivos de esta compilación.
// Los datos y las respuestas de usuario siguen a cargo de la app, fuera de esta caché.
// La finalización compartida guarda la huella de cada archivo del paquete definitivo.
const ARCHIVOS = ["./assets/Acceso-DioaG3La.js","./assets/ArticuloNormograma-DfQZAl34.js","./assets/Buscador-M-ypfjCf.js","./assets/Candado-BpSfj_y7.js","./assets/Concurso-H3RZCrN3.js","./assets/Consulta-2bXhEy8o.js","./assets/Errores-CWqG1c-k.js","./assets/EstadoCobertura-luEjqRwS.js","./assets/HistorialSimulacros-f7_KvAjE.js","./assets/Legal-aV7DGjoK.js","./assets/ModuloVista-B1vVRrNj.js","./assets/NormasCasos-fwd1badk.js","./assets/Perfil-CEA29bz3.js","./assets/Practica-CiTrOD2C.js","./assets/Premium-Bjom1M2q.js","./assets/Progreso-m_eQeq1I.js","./assets/Psicotecnica-nB4ma0VG.js","./assets/ReportarError-5R6Q4vQw.js","./assets/SoporteStoa-25QmXAPa.css","./assets/SoporteStoa-pMS95YYC.js","./assets/Tarjetas-Ca1kP5B7.js","./assets/Temario-CEy_eHcT.js","./assets/app-Ao3j1eSq.js","./assets/app-B7xuQX6u.css","./assets/bodoni-moda-latin-opsz-italic-BCRrlh7t.woff2","./assets/bodoni-moda-latin-opsz-normal-X2BzlAjV.woff2","./assets/fuentes-B1519vBp.js","./assets/hanken-grotesk-latin-wght-normal-CaVRRdDk.woff2","./assets/jetbrains-mono-latin-wght-normal-B9CIFXIH.woff2","./assets/jsxRuntime-Bhgnp1RH.js","./assets/normograma-jzVn3Mrr.js","./datos/publico/perfiles-98ebcad93e4dfa6efbc7a17f44ebf341d8d9aea809e38ab877f28591cd4a54c1.json","./datos/publico/planes-269e1d60923eace5d41403e94f0c3cbc2ea6832af5fda6aa8c58c14007415187.json","./icons/apple-touch-icon.png","./icons/icon-192.png","./icons/icon-512.png","./inicio.js","./manifest.json"];
const HASHES = {"./assets/Acceso-DioaG3La.js":"286a285f6db2fbe9bbd0bf96ca50f71d9192dfcb8c40c68de3394d159e26cd24","./assets/ArticuloNormograma-DfQZAl34.js":"b8b9338eaea5fd2eab1b817f4dacf6d1e344d477764c301f183b2d3723d71501","./assets/Buscador-M-ypfjCf.js":"84be0c6b3dea5c4e4ee626527aab0867ff1505be68c1af75d229705c74dfa7d3","./assets/Candado-BpSfj_y7.js":"6ed15d96404c15244b3a7082bb346dbc0267792b80a1853c9478eeb912e76cc3","./assets/Concurso-H3RZCrN3.js":"33ee87ee76bde4068432a33c1c83d42597da7fcc686b5dc913b17fe7e67e4fca","./assets/Consulta-2bXhEy8o.js":"9fef4832fd7d7410818ce126dea5ad0ef3130877c1c081364b9aaf8f9442b902","./assets/Errores-CWqG1c-k.js":"0638fd386bc6f052ee8367c5b0a285a6ce0fd4a76d52e2eb4921be1055365b51","./assets/EstadoCobertura-luEjqRwS.js":"1d93bb40f92eb3b5c574526e09fb29cef8217bb517699893d3e15e80783e7118","./assets/HistorialSimulacros-f7_KvAjE.js":"2ed7634cd3c41806c694d2e83afecb93c1529c4ae68bd62cb1c7901177ba6cec","./assets/Legal-aV7DGjoK.js":"644c6737df2a28fb874b3f83e071da4d4e26a7eac994ef1890174c2e546bd28b","./assets/ModuloVista-B1vVRrNj.js":"95b60449166aca2ac4fc357df8f5848c99e436001a4f4c90791b99d234bab4f6","./assets/NormasCasos-fwd1badk.js":"0f44276183f3081295df88e8bf7ffe153e5fa4923955965642f693cc99c2b695","./assets/Perfil-CEA29bz3.js":"3b641cd0766043cb84b59d8131dc44ca5fa6d98d209978e8c50aa7c242447219","./assets/Practica-CiTrOD2C.js":"fe6d0821a7f6eb70c29225229917649110a19b887a07d9d0080ab11cfeb42aad","./assets/Premium-Bjom1M2q.js":"9250fbebd87464adac7f90a3d31c404c09df60b26c6328c801124d063d70476c","./assets/Progreso-m_eQeq1I.js":"c76fe6de1180fae914d985ec4845393195975b4c867a28b04e798bfa8a9c0773","./assets/Psicotecnica-nB4ma0VG.js":"3956be051cfbf42fd6616924abbf5289a1ccf8c7eacd866ebb8b51708639d059","./assets/ReportarError-5R6Q4vQw.js":"519a50c1e15949b48fa968b2431d0d1a49abfb3bd3b3b6aba2b0a9c6983b1197","./assets/SoporteStoa-25QmXAPa.css":"524c4116bd89de58e3bd866bac4e9b61fc948616e4db1c302cb19507857f4ee0","./assets/SoporteStoa-pMS95YYC.js":"5464effe8602fb4afe8eb3f9df1d3092459f86ad2de8e5861e45518195c59c3c","./assets/Tarjetas-Ca1kP5B7.js":"f853954e63228278240e25d3160b78a28a98cb7188485f90f2a941b65fe8b9c4","./assets/Temario-CEy_eHcT.js":"bbff5a5fb4027e21dee04f752a6a49b4ea58a3fa8c425829bed54d049157c1f8","./assets/app-Ao3j1eSq.js":"9f32857c564877133bdfadf165292284bc53848654ef848e78ebb9eb6ab17987","./assets/app-B7xuQX6u.css":"c043249917e65f178e3f06743f7f4c07e2dcb411dcf780e28b287d1b2489337c","./assets/bodoni-moda-latin-opsz-italic-BCRrlh7t.woff2":"b737328c13b92784ee78d99e62e3bcc38eeef0f2dba41d107637b3acea46781f","./assets/bodoni-moda-latin-opsz-normal-X2BzlAjV.woff2":"c032219ef636f7b4932f7d1dc91bdab602c970f090770b546bea4effaab3463c","./assets/fuentes-B1519vBp.js":"72a132990eac7c51b733db865258216b9b59c5fbb26ae74e15c462f72978d012","./assets/hanken-grotesk-latin-wght-normal-CaVRRdDk.woff2":"e9201eddf1d41d0b62253295d869ce3cf65768f7102b797f02c7f8c876b4a9d5","./assets/jetbrains-mono-latin-wght-normal-B9CIFXIH.woff2":"18be452724bfdc236c074ca94a249a7f41a86752c7d04ab258ce9ed5651f6a7e","./assets/jsxRuntime-Bhgnp1RH.js":"58ce0f1635257510a15e50492b644d14496c76e93ac02d7496e10d01a36012d1","./assets/normograma-jzVn3Mrr.js":"15c50470bd36e711ab6b9c576f7f23dd5839f6c593e780ca996e18e9646bacdb","./datos/publico/perfiles-98ebcad93e4dfa6efbc7a17f44ebf341d8d9aea809e38ab877f28591cd4a54c1.json":"98ebcad93e4dfa6efbc7a17f44ebf341d8d9aea809e38ab877f28591cd4a54c1","./datos/publico/planes-269e1d60923eace5d41403e94f0c3cbc2ea6832af5fda6aa8c58c14007415187.json":"269e1d60923eace5d41403e94f0c3cbc2ea6832af5fda6aa8c58c14007415187","./icons/apple-touch-icon.png":"7c5dfce04388b7883ff806dacb99ff6ff8d8af336fb25c4682b883055ec20929","./icons/icon-192.png":"a4db497d50bc7ff22ccca56d614b320d09323b330fc3c1afdf0b1e16cbcb12c0","./icons/icon-512.png":"c59c7f7db9f2a1c514f15d813239eb4a904df9d8bc6327c9de48fed97ba900b8","./index.html":"99835459b65be773181da69b908d6712ebd5a976dc0c3ff7d28009ee0bd53148","./inicio.js":"6b4d97ea7d690ec0c1831f7b77fa709dd0d1c108a112bde0bc6df45e59aee36d","./manifest.json":"3f425b0568fc5aeb2ffb5bfadd476889f190c1ffed114a1fa3ada73047eebadf"};
const VERSION = "stoa-app-ef7d0c2670e0f44d5f9d";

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
