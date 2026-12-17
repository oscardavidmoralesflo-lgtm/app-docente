// Único adaptador de Meta para la portada y la app. No importa nada de sesión o de estudio.
export const META_PIXEL_ID = "1730888511991197";
const ORIGEN = "https://magisteriostoa.lat";
const OMITIR = "stoa:excluir-medicion";
const LIBRERIA = "https://connect.facebook.net/en_US/fbevents.js";
const ENTRADA = "stoa:meta-entrada-v1";
const DESTINOS = new Map([["#crear", "crear"], ["#inicio", "ingresar"], ["#premium", "premium"]]);
const ZONAS = new Set(["flotante", "cabecera", "portada", "muestra", "metodo", "ruta", "experiencia",
  "perfiles", "plan_gratis", "plan_premium", "planes", "equipo", "preguntas", "cierre", "pie", "herramienta", "otra"]);
const PAGINAS = new Set(["inicio", "especialidad", "calculadora", "guia", "otra"]);
let iniciado = false;
let instalado = false;
let vista = false;
let activo = false;
let fallo = false;

// Activo por defecto en producción; respeta exclusión del pie (stoa:excluir-medicion) y señales DNT/GPC.
export function preferenciaMeta() {
  try {
    const n = window.navigator;
    if (location.origin !== ORIGEN || !/^\/(?:index\.html|bienvenida(?:\/.*)?)?$/.test(location.pathname)
        || new URLSearchParams(location.search).has("demo") || n.globalPrivacyControl
        || [n.doNotTrack, window.doNotTrack, n.msDoNotTrack].some(v => ["1", 1, "yes"].includes(v))
        || localStorage.getItem(OMITIR) === "1") return "bloqueada";
    return "si";
  } catch { return "bloqueada"; }
}

// El SDK incluye la URL y el referente. No arrancarlo sobre retornos de pago,
// recuperación de cuenta ni enlaces propios con datos distintos de una campaña pública.
function urlPublica(ref) {
  const url = new URL(ref);
  if (url.username || url.password || /[^a-z0-9_./-]/i.test(url.pathname)
    || !/^#[\w/-]{1,80}$|^$/.test(url.hash)) return false;
  for (const [k, v] of url.searchParams) {
    if (!/^(utm_(source|medium|campaign|content|term|id|adset|ad)|fbclid|fb_action_ids|fb_action_types|fb_source|fb_ref|mibextid|rdid|share_url|sfnsn|ref|gclid|gad_source|ttclid|msclkid|gbraid|wbraid|especialidad)$/.test(k)
      || !/^[a-z0-9_. +/:=~,-]{1,800}$/i.test(v)) return false;
  }
  return true;
}

// Los referentes externos de anuncios (l.facebook.com, l.instagram.com, Google)
// traen sus propios parámetros (u, h, e, ref) y no contienen datos privados de Stoa.
function referentePublico(ref) {
  if (!ref) return true;
  const url = new URL(ref);
  if (url.username || url.password) return false;
  if (url.origin === ORIGEN) return urlPublica(ref);
  return url.protocol === "https:" || url.protocol === "http:";
}

function sincronizar() {
  if (preferenciaMeta() !== "si") {
    detenerMetaPixel();
    return;
  }
  iniciarMetaPixel();
}

// Al abandonar la página el navegador puede cancelar la imagen del SDK.
// Para estas entradas a la app, medir solo en destino sin frenar el enlace.
export function guardarClicEntrada(e, enlace, { accion, zona, pagina }) {
  try {
    if (e.type !== "click" || e.button !== 0 || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey
        || enlace.origin !== ORIGEN || enlace.pathname !== "/" || !["", "_self"].includes(enlace.target)
        || DESTINOS.get(enlace.hash) !== accion || !ZONAS.has(zona) || !PAGINAS.has(pagina)
        || !urlPublica(enlace.href) || !iniciarMetaPixel()) return false;
    sessionStorage.setItem(ENTRADA, JSON.stringify([Date.now(), accion, zona, pagina]));
    return true;
  } catch { return false; }
}

function recibirEntrada(fbq) {
  try {
    const entrada = sessionStorage.getItem(ENTRADA);
    if (!entrada) return;
    sessionStorage.removeItem(ENTRADA);
    if (location.pathname !== "/" || !document.referrer) return;
    const origen = new URL(document.referrer);
    if (origen.origin !== ORIGEN || !origen.pathname.startsWith("/bienvenida/")) return;
    const [fecha, accion, zona, pagina] = JSON.parse(entrada);
    const edad = Date.now() - fecha;
    if (!Number.isSafeInteger(fecha) || edad < 0 || edad > 60000 || typeof accion !== "string"
        || DESTINOS.get(location.hash) !== accion || !ZONAS.has(zona) || !PAGINAS.has(pagina)) return;
    fbq("trackSingleCustom", META_PIXEL_ID, "ClicStoa", { accion, zona, pagina });
  } catch { /* los enlaces funcionan aun sin almacenamiento */ }
}

function cola() {
  if (typeof window.fbq === "function") {
    window.fbq.disablePushState = true;
    return window.fbq;
  }
  const fbq = function (...args) {
    if (fbq.callMethod) fbq.callMethod.apply(fbq, args);
    else fbq.queue.push(args);
  };
  fbq.push = fbq;
  fbq.loaded = true;
  // Los anclajes de la portada usan el historial. No son visitas nuevas.
  fbq.disablePushState = true;
  fbq.version = "2.0";
  fbq.queue = [];
  window.fbq = fbq;
  window._fbq ||= fbq;
  const script = document.createElement("script");
  script.async = true;
  script.referrerPolicy = "no-referrer";
  script.src = LIBRERIA;
  script.onerror = () => { fallo = true; fbq.queue.length = 0; };
  document.head.appendChild(script);
  return fbq;
}

export function iniciarMetaPixel() {
  try {
    if (!instalado && location.origin === ORIGEN) {
      instalado = true;
      window.addEventListener("storage", e => {
        if (e.key === null || e.key === OMITIR) sincronizar();
      });
      window.addEventListener("pageshow", sincronizar);
      document.addEventListener("visibilitychange", () => { if (!document.hidden) sincronizar(); });
    }
    if (preferenciaMeta() !== "si") { detenerMetaPixel(); return false; }
    if (fallo || document.hidden || document.prerendering
        || (!location.pathname.startsWith("/bienvenida") && !/^(#(crear|premium|inicio))?$/.test(location.hash))
        || !urlPublica(location.href) || !referentePublico(document.referrer)) return false;
    const fbq = cola();
    if (!iniciado) {
      fbq("set", "autoConfig", false, META_PIXEL_ID);
      fbq("init", META_PIXEL_ID);
      iniciado = true;
      activo = true;
    }
    if (!activo) { fbq("consent", "grant"); activo = true; }
    if (!vista) {
      fbq("trackSingle", META_PIXEL_ID, "PageView");
      vista = true;
      recibirEntrada(fbq);
    }
    return true;
  } catch { return false; }
}

export function rastrearEventoMeta(evento, datos) {
  try {
    if (!iniciarMetaPixel()) return false;
    const tipo = evento === "ClicStoa" ? "trackSingleCustom" : "trackSingle";
    window.fbq(tipo, META_PIXEL_ID, evento, datos);
    return true;
  } catch { return false; }
}

export function detenerMetaPixel() {
  try { sessionStorage.removeItem(ENTRADA); } catch { /* opcional */ }
  if (activo) {
    activo = false;
    try { window.fbq("consent", "revoke"); } catch { /* opcional */ }
  }
}
