// Propagación segura de parámetros de campaña (UTM/click IDs) y ?cupon=CODIGO
// desde las páginas públicas (/bienvenida/ y subpáginas) hacia la app de estudio.
// Sin cookies, sin PII y sin alterar enlaces externos ni retornos de Auth/pagos.

export const CLAVE_CUPON_ENLACE = "stoa:cupon-enlace";
export const CLAVE_CAMPANA_LANDING = "stoa:campana-landing";

const CODIGO_CUPON = /^[A-Z0-9_-]{3,30}$/;
const CLAVES_UTM = new Set(["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "utm_id"]);
const CLAVES_CLIC = new Set(["fbclid", "gclid", "msclkid", "ttclid", "wbraid", "gbraid"]);
const VALOR_UTM = /^[A-Za-z0-9._:@/+ -]{1,120}$/;
const VALOR_CLIC = /^[A-Za-z0-9._-]{1,200}$/;
const HASHES_APP = new Set(["#crear", "#premium", "#inicio", "#ruta", "#instalar"]);
const ORIGEN_PRODUCCION = "https://magisteriostoa.lat";

// Una sola vez por documento, aunque se vuelvan a decorar enlaces al elegir perfil.
// El módulo opcional no forma parte de la carga local ni detiene la demostración.
if (typeof window !== "undefined" && window.location?.origin === ORIGEN_PRODUCCION) {
  void import("./trafico.js").then(({ iniciarMedicion }) => iniciarMedicion(window)).catch(() => {});
}

export function normalizarCodigoCupon(valor) {
  if (typeof valor !== "string") return null;
  const limpio = valor.trim().toUpperCase();
  return CODIGO_CUPON.test(limpio) ? limpio : null;
}

export function extraerParametrosCampana(search = "") {
  const entrada = new URLSearchParams(search);
  const salida = new URLSearchParams();
  for (const [clave, valorRaw] of entrada.entries()) {
    const valor = typeof valorRaw === "string" ? valorRaw.trim() : "";
    if (!valor) continue;
    if (clave === "cupon") {
      const cupon = normalizarCodigoCupon(valor);
      if (cupon) salida.set("cupon", cupon);
      continue;
    }
    if (CLAVES_UTM.has(clave) && VALOR_UTM.test(valor)) {
      salida.set(clave, valor);
      continue;
    }
    if (CLAVES_CLIC.has(clave) && VALOR_CLIC.test(valor)) {
      salida.set(clave, valor);
    }
  }
  return salida;
}

function leerAlmacen(almacen) {
  if (!almacen) return new URLSearchParams();
  try {
    const guardado = extraerParametrosCampana(almacen.getItem(CLAVE_CAMPANA_LANDING) || "");
    const cuponSuelto = normalizarCodigoCupon(almacen.getItem(CLAVE_CUPON_ENLACE));
    if (cuponSuelto && !guardado.has("cupon")) guardado.set("cupon", cuponSuelto);
    return guardado;
  } catch {
    return new URLSearchParams();
  }
}

export function guardarYCombinarCampana(search = "", almacen) {
  const previos = leerAlmacen(almacen);
  const actuales = extraerParametrosCampana(search);
  const combinados = new URLSearchParams(previos);
  for (const [clave, valor] of actuales.entries()) {
    combinados.set(clave, valor);
  }
  if (almacen) {
    try {
      const serializado = combinados.toString();
      if (serializado) almacen.setItem(CLAVE_CAMPANA_LANDING, serializado);
      const cupon = combinados.get("cupon");
      if (cupon) almacen.setItem(CLAVE_CUPON_ENLACE, cupon);
    } catch { /* sin almacenamiento temporal */ }
  }
  return combinados;
}

export function decorarUrlDestino(href, params, baseHref = `${ORIGEN_PRODUCCION}/bienvenida/`) {
  if (!href || !params || [...params.keys()].length === 0) return href;
  if (/^(?:mailto:|tel:|javascript:)/i.test(href.trim())) return href;
  let actual;
  let destino;
  try {
    actual = new URL(baseHref);
    destino = new URL(href, actual);
  } catch {
    return href;
  }
  const esOrigenPropio = destino.origin === actual.origin || destino.origin === ORIGEN_PRODUCCION;
  if (!esOrigenPropio) return href;

  const vaAApp = destino.pathname === "/" && HASHES_APP.has(destino.hash);
  const vaAOtraPaginaBienvenida = destino.pathname.startsWith("/bienvenida/")
    && destino.pathname !== actual.pathname;
  if (!vaAApp && !vaAOtraPaginaBienvenida) return href;

  let cambio = false;
  for (const [clave, valor] of params.entries()) {
    if (!destino.searchParams.has(clave)) {
      destino.searchParams.set(clave, valor);
      cambio = true;
    }
  }
  return cambio ? destino.href : href;
}

export function propagarCampanaEnLanding({
  doc = typeof document !== "undefined" ? document : null,
  loc = typeof location !== "undefined" ? location : null,
  almacen = typeof sessionStorage !== "undefined" ? sessionStorage : null,
} = {}) {
  if (!doc || !loc) return new URLSearchParams();
  const params = guardarYCombinarCampana(loc.search || "", almacen);
  if ([...params.keys()].length === 0) return params;
  const baseHref = loc.href || `${ORIGEN_PRODUCCION}/bienvenida/`;
  for (const enlace of doc.querySelectorAll("a[href]")) {
    const original = enlace.getAttribute("href");
    if (!original || original.startsWith("#")) continue;
    const decorado = decorarUrlDestino(original, params, baseHref);
    if (decorado !== original) enlace.setAttribute("href", decorado);
  }
  return params;
}
