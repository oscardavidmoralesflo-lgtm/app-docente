// Solo guarda el shell público de estudio y los archivos de esta compilación.
// Los datos y las respuestas de usuario siguen a cargo de la app, fuera de esta caché.
// La finalización compartida guarda la huella de cada archivo del paquete definitivo.
const ARCHIVOS = ["./assets/Acceso-DfR1bYfe.js","./assets/ArticuloNormograma-y09GJoKh.js","./assets/Buscador-D-k_DvPw.js","./assets/Candado-D2y8zuZl.js","./assets/Concurso-DNI3Im8Y.js","./assets/Consulta-B3xVcKTI.js","./assets/Errores-CPuzAg6y.js","./assets/EstadoCobertura-HwFVQYeo.js","./assets/GuardarTexto-BNzB8EaY.js","./assets/HistorialSimulacros-CoyWbgHL.js","./assets/Legal-DhIeaAXd.js","./assets/ModuloVista-CkQBuVXQ.js","./assets/NormasCasos-Hsch4N2Q.js","./assets/Perfil-BRqt5V59.js","./assets/Practica-Cl2b46P1.js","./assets/Premium-DTKsEEJ4.js","./assets/Progreso-DbburGxz.js","./assets/Psicotecnica-Dm6vN_x-.js","./assets/ReportarError-Cfg3fQfX.js","./assets/SoporteStoa-25QmXAPa.css","./assets/SoporteStoa-X82vg8ls.js","./assets/Tarjetas-Bvn0jrG8.js","./assets/Temario-DOlT-vAD.js","./assets/app-BckAOdGl.js","./assets/app-Cr5WM73d.css","./assets/bodoni-moda-latin-opsz-italic-BCRrlh7t.woff2","./assets/bodoni-moda-latin-opsz-normal-X2BzlAjV.woff2","./assets/fuentes-B1519vBp.js","./assets/hanken-grotesk-latin-wght-normal-CaVRRdDk.woff2","./assets/jetbrains-mono-latin-wght-normal-B9CIFXIH.woff2","./assets/jsxRuntime-BSGxtCDu.js","./assets/normograma-B8NHx6cr.js","./datos/publico/perfiles-a971db13490431ebf5bf5f7602cd85f1dd2ce0582a331099b4eaa3dfbab141df.json","./datos/publico/planes-6fa43f2188d33de99789250bf3423850477334b618d69782f1d9569add1c0823.json","./icons/apple-touch-icon.png","./icons/icon-192.png","./icons/icon-512.png","./inicio.js","./manifest.json"];
const HASHES = {"./assets/Acceso-DfR1bYfe.js":"889b9db670380953dfad59e27c9df003a2abf58a3730bd7ed1b01faddf63fdc7","./assets/ArticuloNormograma-y09GJoKh.js":"1dc585e5764bfb1a542d8d156869076ca33e8ae6c18e275c2670953e5e75c8e7","./assets/Buscador-D-k_DvPw.js":"fad2cbb748deedca60afb1d2cca9ec898e94556c5fbafffbe38066d6409c946c","./assets/Candado-D2y8zuZl.js":"7db40502c38a81e4ce7d058170b439f067c6565d1abd2d750110272cc0a02f1d","./assets/Concurso-DNI3Im8Y.js":"1c7f8ee0ae0104e3b44719880e335cd57c5a592899bf1cc05c1ebd42eca5c7b6","./assets/Consulta-B3xVcKTI.js":"a612eb8ef20de885a3c3f4e5961d08085d143fd7932931662d9cb778b70e894e","./assets/Errores-CPuzAg6y.js":"505f5d1b7da43b396bd506e3bc23277aef9b8a8dd1543088d7f30ef8bf8573fb","./assets/EstadoCobertura-HwFVQYeo.js":"dc763a80166e7d85081e494ec8c0e40baa6a1941da4a4c322a96469d94f21865","./assets/GuardarTexto-BNzB8EaY.js":"b8bc8204505be38c99ba3a7f541180cbf38d4f1fcd8b94962384d8601f57b71a","./assets/HistorialSimulacros-CoyWbgHL.js":"5645fbb06f5b980d3cac7ccfcac43a874e66fd1b171461ef523dc3f943b99fdd","./assets/Legal-DhIeaAXd.js":"8c3e3ef52e344d5707d28a804105a53d866ccf8433b4d42f81aa4bf2f50307da","./assets/ModuloVista-CkQBuVXQ.js":"91b9f581eb005de60e19955c10e7de89dddc1c3387d24b8b52e1d75cb67106a8","./assets/NormasCasos-Hsch4N2Q.js":"c01a6633bd211fa03ce094db7a7e1de6621488e932d98c28465eb51deb40bbad","./assets/Perfil-BRqt5V59.js":"79e3e7a6cfede95ddd0f8484846d2b95e750ae6dd3572ba025be00358be5e91f","./assets/Practica-Cl2b46P1.js":"6db917ba84b454fd867fb0e0ca38a4b9252d181134303a86fa70593570ba6730","./assets/Premium-DTKsEEJ4.js":"196b8fae14899131201600b31c2415cb09e4ed16fa42ab06f205a3dfcc75b9ca","./assets/Progreso-DbburGxz.js":"64ab4b723aa987a2bf8a29ec9be5c73d7a853a4c2840bb3844fe4288b691fd97","./assets/Psicotecnica-Dm6vN_x-.js":"9777c92dc3a90a8e87ca5fd0dda5b993967e46f3ceaa7cd34f9e556830fc768c","./assets/ReportarError-Cfg3fQfX.js":"e7d4868b6ae94137b47a7283a108512446414513565eef2c3037548b71cf7106","./assets/SoporteStoa-25QmXAPa.css":"524c4116bd89de58e3bd866bac4e9b61fc948616e4db1c302cb19507857f4ee0","./assets/SoporteStoa-X82vg8ls.js":"ace2f698a7a2f52df813073b8a856f775103a90a0009242413d74dc4502e851f","./assets/Tarjetas-Bvn0jrG8.js":"7889828a57fc3a44a531d2f1a17c815fd088159a3e2b48aa5cfd9f6f7bbab44a","./assets/Temario-DOlT-vAD.js":"8e275df5706de68b445fc15f2aa703c7e3c7fda7e0f6040fdecc3f55bd94ee25","./assets/app-BckAOdGl.js":"68db8eaf94bc365faa5a8f7285b13e714f4c4d3b8d7fa5b03b39a5cc7de3356b","./assets/app-Cr5WM73d.css":"c59f8baa1ae666bae163b5f834a23dddf90059c196a5d5f55fb89b06997e905e","./assets/bodoni-moda-latin-opsz-italic-BCRrlh7t.woff2":"b737328c13b92784ee78d99e62e3bcc38eeef0f2dba41d107637b3acea46781f","./assets/bodoni-moda-latin-opsz-normal-X2BzlAjV.woff2":"c032219ef636f7b4932f7d1dc91bdab602c970f090770b546bea4effaab3463c","./assets/fuentes-B1519vBp.js":"72a132990eac7c51b733db865258216b9b59c5fbb26ae74e15c462f72978d012","./assets/hanken-grotesk-latin-wght-normal-CaVRRdDk.woff2":"e9201eddf1d41d0b62253295d869ce3cf65768f7102b797f02c7f8c876b4a9d5","./assets/jetbrains-mono-latin-wght-normal-B9CIFXIH.woff2":"18be452724bfdc236c074ca94a249a7f41a86752c7d04ab258ce9ed5651f6a7e","./assets/jsxRuntime-BSGxtCDu.js":"9ef2ce3cfda2c9e539e7a3797f2fb35eb32fb29336f1f7202745908997b519b9","./assets/normograma-B8NHx6cr.js":"27979461c2dfac16e68c2aefddf0838b169de40f6a650108fb5921f440f3ce90","./datos/publico/perfiles-a971db13490431ebf5bf5f7602cd85f1dd2ce0582a331099b4eaa3dfbab141df.json":"a971db13490431ebf5bf5f7602cd85f1dd2ce0582a331099b4eaa3dfbab141df","./datos/publico/planes-6fa43f2188d33de99789250bf3423850477334b618d69782f1d9569add1c0823.json":"6fa43f2188d33de99789250bf3423850477334b618d69782f1d9569add1c0823","./icons/apple-touch-icon.png":"7c5dfce04388b7883ff806dacb99ff6ff8d8af336fb25c4682b883055ec20929","./icons/icon-192.png":"a4db497d50bc7ff22ccca56d614b320d09323b330fc3c1afdf0b1e16cbcb12c0","./icons/icon-512.png":"c59c7f7db9f2a1c514f15d813239eb4a904df9d8bc6327c9de48fed97ba900b8","./index.html":"5581af2009d75b6a19d347fa19113e9380e13b04dd808e016ae9ace591e46473","./inicio.js":"6b4d97ea7d690ec0c1831f7b77fa709dd0d1c108a112bde0bc6df45e59aee36d","./manifest.json":"7bdfaa8002d2ad3b6856f5ef5bf13341889049906e9f6af0bce6b15dd751ca36"};
const VERSION = "stoa-app-66b7626442e67bebf2a7";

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
