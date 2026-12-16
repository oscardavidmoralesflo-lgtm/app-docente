// Conteo agregado de páginas públicas. La red solo recibe categorías cerradas.
// No generar IDs ni enviar consultas, direcciones, identificadores de clic, valores de formularios o respuestas.
const ORIGEN = "https://magisteriostoa.lat";
const RPC = "https://ypgbhtlnwpyjvxboowrt.supabase.co/rest/v1/rpc/registrar_visita_stoa";
const PUBLICABLE = "sb_publishable_beq7nGeZEKawjHQZ0oWbdA_7A665rWZ";
const OMITIR = "stoa:excluir-medicion";
const MINUTO = "stoa:ultimo-minuto";
const AREAS = new Map([
  ["artes-escenicas", "artistica_escenicas"], ["ciencias-naturales", "ciencias"],
  ["ciencias-sociales", "sociales"], ["educacion-fisica", "educacion_fisica"],
  ["lengua-castellana", "lenguaje"], ["tecnologia-e-informatica", "tecnologia"],
  ...["filosofia", "fisica", "ingles", "matematicas", "preescolar", "primaria", "quimica"].map(k => [k, k]),
]);
const PERFILES = new Set([...AREAS.values(), "pedagogia"]);
const perfil = valor => valor === "artes" ? "artistica_escenicas" : PERFILES.has(valor) ? valor : "general";
const slug = ruta => ruta.replace(/\/index\.html$/, "/").replace(/\/$/, "").slice("/bienvenida/".length);
const PIEZAS = new Set([
  "img01", "img02", "img03", "img04", "img05", "img06", "img07", "img08", "img09", "img10",
  "img11", "img12", "img13", "img14", "img15", "img16", "img17", "img18", "img19", "img20",
  "story01", "story02", "story03", "story04", "story05", "story06", "story07", "story08", "story09", "story10",
  "story11", "story12", "story13", "story14", "story15", "story16", "story17", "story18", "story19", "story20",
  "video01_diagnostico", "video02_biblioteca", "video03_plan",
  "feed_video01_diagnostico", "feed_video02_biblioteca", "feed_video03_plan",
  "video04_simulacro", "video05_normas", "video06_entrevista",
  "video07_sin_senal", "video08_tarjetas", "video09_muestra",
  "feed_video04_simulacro", "feed_video05_normas", "feed_video06_entrevista",
  "feed_video07_sin_senal", "feed_video08_tarjetas", "feed_video09_muestra",
  "video_el01_receta", "feed_video_el01_receta",
  "video_el02_diagnostico", "feed_video_el02_diagnostico",
  "video_el03_errores", "feed_video_el03_errores",
  "video_el04_convivencia", "feed_video_el04_convivencia",
  "video_el05_entrevista", "feed_video_el05_entrevista",
  "video_el06_expres", "feed_video_el06_expres",
  "video_el07_tiempo", "feed_video_el07_tiempo",
  "video_el08_ley115", "feed_video_el08_ley115",
  "video_el09_guia", "feed_video_el09_guia",
  "video_el10_precio", "feed_video_el10_precio",
]);

function canal(origen, referencia) {
  if (origen) {
    const fuente = origen.trim().toLowerCase();
    if (["directo", "google", "buscador", "facebook", "instagram", "whatsapp", "meta", "correo", "referido"].includes(fuente)) return fuente;
    if (fuente === "ig") return "instagram";
    if (fuente === "fb") return "facebook";
    if (fuente === "wa") return "whatsapp";
    if (fuente === "email" || fuente === "mail") return "correo";
    return "otro";
  }
  if (!referencia) return "directo";
  let host;
  try { host = new URL(referencia).hostname; } catch { return "otro"; }
  if (/(^|\.)magisteriostoa\.lat$/.test(host)) return "directo";
  if (/(^|\.)google\.(com|com\.co|es)$/.test(host)) return "google";
  if (/(^|\.)(bing|duckduckgo|yahoo|ecosia)\.(com|org)$/.test(host)) return "buscador";
  if (/(^|\.)(facebook\.com|fb\.com|fb\.me)$/.test(host)) return "facebook";
  if (/(^|\.)instagram\.com$/.test(host)) return "instagram";
  if (/(^|\.)(whatsapp\.com|wa\.me)$/.test(host)) return "whatsapp";
  return "referido";
}

function origenPagina(ventana) {
  const nombre = slug(ventana.location.pathname);
  const pagina = !nombre ? "inicio" : AREAS.has(nombre) ? "especialidad"
    : nombre === "calculadora-antecedentes" ? "calculadora"
    : nombre === "requisitos-concurso-docente" ? "guia" : "otra";
  const params = new URLSearchParams(ventana.location.search);
  const pieza = params.get("utm_content");
  return {
    p_pagina: pagina,
    p_canal: canal(params.get("utm_source"), ventana.document.referrer),
    p_pieza: !pieza ? "sin_pieza" : PIEZAS.has(pieza) ? pieza : "otra",
    p_pantalla: ventana.innerWidth <= 700 ? "movil" : ventana.innerWidth <= 1024 ? "tableta" : "escritorio",
    p_perfil: AREAS.get(nombre) || "general",
  };
}

const ZONAS = [
  ["#soporte-whatsapp,#acceso-movil", "flotante"], [".cabecera", "cabecera"],
  [".portada", "portada"], ["#muestra,#muestra-area", "muestra"], ["#metodo,.metodo", "metodo"],
  ["#ruta-ocho,.ruta-ocho", "ruta"], ["#experiencia", "experiencia"], ["#perfiles", "perfiles"],
  [".plan-gratis", "plan_gratis"], [".plan-premium", "plan_premium"], ["#premium", "planes"], ["#equipo", "equipo"], ["#preguntas", "preguntas"],
  [".cierre", "cierre"], ["footer", "pie"], [".laboratorio", "herramienta"],
];
function zonaDe(el) {
  return ZONAS.find(([selector]) => el.closest(selector))?.[1] || "otra";
}

function accionDe(el) {
  if (el.matches('#caso-opciones button')) return "responder";
  if (el.matches("[data-caso]")) return "elegir";
  if (el.id === "demo-siguiente") return "siguiente";
  if (el.id === "soporte-whatsapp") return "whatsapp";
  if (el.matches("[data-instalar-plataforma],#instalacion-abrir")) return "instalar";
  if (el.matches('form[method="dialog"] button')) return "cerrar";
  if (el.matches("summary")) return el.parentElement.open ? "cerrar" : "abrir";
  if (el.hasAttribute("download")) return "descargar";
  if (!el.matches("a[href]")) return "otra";
  if (el.hostname === "api.whatsapp.com") return "compartir";
  if (el.hostname === "wa.me") return "whatsapp";
  if (el.origin !== ORIGEN) return "otra";
  if (el.pathname === "/") {
    if (el.hash.startsWith("#legal/")) return "legal";
    return new Map([["#crear", "crear"], ["#inicio", "ingresar"], ["#premium", "premium"],
      ["#instalar", "instalar"], ["#ruta", "ruta"]]).get(el.hash) || "otra";
  }
  const ruta = slug(el.pathname);
  if (AREAS.has(ruta)) return el.hash === "#muestra-area" ? "caso" : "perfil";
  if (ruta === "calculadora-antecedentes") return "calcular";
  return new Map([["#precio-premium", "precio"], ["#planes", "plan"], ["#demo", "caso"],
    ["#ruta-ocho", "ruta"], ["#perfiles", "perfil"]]).get(el.hash) || "seccion";
}

function privacidadActiva(ventana) {
  const nav = ventana.navigator;
  return !!nav.globalPrivacyControl || [nav.doNotTrack, ventana.doNotTrack, nav.msDoNotTrack]
    .some(v => v === "1" || v === 1 || v === "yes");
}

export function iniciarMedicion(ventana) {
  const { document: doc, location } = ventana;
  if (location.origin !== ORIGEN || !/^\/bienvenida(?:\/|$)/.test(location.pathname)) return;
  const pie = doc.querySelector("footer.pie");
  if (!pie || pie.querySelector(".pie-medicion")) return;

  // Única preferencia local, común a todos los visitantes que se excluyen.
  const aviso = doc.createElement("div");
  aviso.className = "marco pie-medicion";
  const texto = doc.createElement("span");
  texto.setAttribute("role", "status");
  const etiqueta = doc.createElement("label");
  const excluir = doc.createElement("input");
  excluir.type = "checkbox";
  etiqueta.append(excluir, "Excluir mis visitas en este navegador");
  aviso.append(texto, etiqueta);
  pie.append(aviso);
  let activo = false;
  let observador;
  let alarma;
  let meta;
  let vioContenido = false;
  const mostrarContenido = () => {
    if (meta && !vioContenido) {
      vioContenido = meta.rastrearEventoMeta("ViewContent", {
        content_name: "Magisterio Stoa", content_category: pagina.p_pagina,
      });
    }
  };
  const detener = () => {
    activo = false;
    meta?.detenerMetaPixel();
    ventana.clearTimeout(alarma);
    observador?.disconnect();
  };
  function actualizarPreferencia() {
    let bloqueado = privacidadActiva(ventana);
    let omitido = true;
    try { omitido = ventana.localStorage.getItem(OMITIR) === "1"; }
    catch { bloqueado = true; }
    excluir.checked = omitido || bloqueado;
    excluir.disabled = bloqueado;
    if (excluir.checked) detener();
    texto.textContent = bloqueado ? "Medición de visitas y clics desactivada por la configuración del navegador."
      : omitido ? "Tus próximas visitas y clics quedan fuera del conteo."
      : "Contamos visitas y clics por campaña de forma agregada, sin guardar tus respuestas.";
  }
  excluir.addEventListener("change", () => {
    // Reactivar solo en la siguiente carga. Nunca recuperar eventos ya descartados.
    detener();
    try {
      if (excluir.checked) ventana.localStorage.setItem(OMITIR, "1");
      else ventana.localStorage.removeItem(OMITIR);
    } catch {
      excluir.checked = excluir.disabled = true;
      texto.textContent = "Medición desactivada en esta página. El navegador impidió guardar la preferencia.";
      return;
    }
    actualizarPreferencia();
  });
  ventana.addEventListener("storage", e => { if (e.key === OMITIR || e.key === null) actualizarPreferencia(); });
  actualizarPreferencia();
  if (excluir.checked) return;
  activo = true;
  const pagina = origenPagina(ventana);
  // Si se bloquea el proveedor, la medición propia y la navegación siguen funcionando.
  if (typeof window !== "undefined" && ventana === window) {
    void import("./meta-pixel.js").then(modulo => {
      if (!activo || modulo.preferenciaMeta() === "bloqueada") return;
      meta = modulo;
      const actualizar = () => {
        if (activo && meta.iniciarMetaPixel() && pagina.p_pagina !== "inicio") mostrarContenido();
      };
      montarPreferenciaMeta(doc, aviso, modulo, actualizar);
      actualizar();
    }).catch(() => {});
  }
  const visible = () => doc.visibilityState === "visible" && !doc.prerendering;
  function permitido() {
    if (!activo || !visible() || ventana.navigator.onLine === false) return false;
    if (privacidadActiva(ventana)) { actualizarPreferencia(); return false; }
    return true;
  }

  function enviar(evento, zona = "otra", accion = "ver", area = pagina.p_perfil) {
    if (!permitido()) return;
    try {
      const datos = { ...pagina, p_evento: evento, p_zona: zona, p_accion: accion, p_perfil: area };
      void ventana.fetch(RPC, {
        method: "POST", credentials: "omit", cache: "no-store", redirect: "error",
        keepalive: true, referrerPolicy: "no-referrer",
        headers: { apikey: PUBLICABLE, "Content-Type": "application/json" },
        body: JSON.stringify(datos),
      }).catch(() => {});
    } catch { /* La medición nunca bloquea la navegación ni reintenta eventos. */ }
  }
  let ultimoMinuto = -1;
  function actividad() {
    if (!permitido()) return;
    const ahora = Math.floor(ventana.Date.now() / 60000);
    if (ahora === ultimoMinuto) return;
    ultimoMinuto = ahora;
    try {
      // Una sesión es una aproximación por pestaña, no un identificador de persona.
      const almacen = ventana.sessionStorage;
      const anterior = Number(almacen.getItem(MINUTO));
      almacen.setItem(MINUTO, String(ahora));
      if (!Number.isSafeInteger(anterior) || anterior <= 0 || anterior > ahora || ahora - anterior >= 30) enviar("sesion");
    } catch { /* Sin almacenamiento de sesión omitimos este contador. */ }
  }

  let iniciada = false;
  let desde = null;
  let restante = 30000;
  let pieVisible = false;
  let alcanzo = false;
  function registrarAlcance() {
    if (!alcanzo && pieVisible && visible()) {
      alcanzo = true;
      observador?.disconnect();
      enviar("alcance", "pie");
    }
  }
  function pausar() {
    ventana.clearTimeout(alarma);
    if (desde !== null) restante -= Math.max(0, ventana.performance.now() - desde);
    desde = null;
  }
  function actualizarVista() {
    if (!activo || !visible()) { pausar(); return; }
    if (!iniciada) {
      iniciada = true;
      actividad();
      enviar("vista", "portada");
    }
    registrarAlcance();
    if (desde !== null || restante <= 0) return;
    desde = ventana.performance.now();
    alarma = ventana.setTimeout(() => {
      restante = 0;
      desde = null;
      enviar("tiempo");
    }, restante);
  }
  if (ventana.IntersectionObserver) {
    observador = new ventana.IntersectionObserver(entradas => {
      pieVisible = entradas.some(e => e.isIntersecting);
      registrarAlcance();
    });
    observador.observe(pie);
  }
  doc.addEventListener("visibilitychange", actualizarVista);
  doc.addEventListener("prerenderingchange", actualizarVista);
  ventana.addEventListener("pagehide", pausar);
  ventana.addEventListener("pageshow", actualizarVista);
  ventana.addEventListener("scroll", actividad, { passive: true });
  actualizarVista();

  // Delegación única. Se cuenta la interacción, nunca el texto, la respuesta ni su resultado.
  const respondidos = new Set();
  const perfilDemo = () => perfil(doc.querySelector('[data-caso][aria-pressed="true"]')?.dataset.caso);
  function clic(e) {
    if (!e.isTrusted || !permitido() || (e.type === "auxclick" && e.button !== 1)) return;
    const el = e.target?.closest?.('a[href],button,summary,input[type="button"],input[type="submit"]');
    if (!el || el.disabled || el.closest(".pie-medicion,.aviso-meta") || (e.type === "auxclick" && !el.matches("a[href]"))) return;
    const accion = accionDe(el);
    const zona = zonaDe(el);
    let area = pagina.p_perfil;
    if (el.hasAttribute("data-caso")) area = perfil(el.dataset.caso);
    else if (accion === "perfil" && el.pathname && AREAS.has(slug(el.pathname))) area = AREAS.get(slug(el.pathname));
    else if (pagina.p_pagina === "inicio" && zona === "muestra") area = perfilDemo();
    else if (pagina.p_pagina === "inicio" && (zona === "perfiles" || zona === "ruta")) {
      area = perfil(doc.getElementById(zona === "ruta" ? "selector-ruta-materia" : "selector-perfil")?.value);
    }
    actividad();
    enviar("clic", zona, accion, area);
    // Reusar la clasificación cerrada. No enviar el enlace, el texto ni las respuestas.
    if (meta && !["otra", "legal", "responder", "cerrar"].includes(accion)) {
      if (["precio", "plan", "caso", "perfil", "crear", "premium"].includes(accion)) mostrarContenido();
      const datos = { accion, zona, pagina: pagina.p_pagina };
      if (!meta.guardarClicEntrada?.(e, el, datos)) meta.rastrearEventoMeta("ClicStoa", datos);
    }
    if (accion === "responder" && el.getAttribute("aria-checked") === "true" && !respondidos.has(area)) {
      respondidos.add(area);
      enviar("demo", zona, accion, area);
    }
    if (accion === "elegir" || accion === "siguiente") enviar("perfil", zona, accion, area);
  }
  doc.addEventListener("click", clic);
  doc.addEventListener("auxclick", clic);
  doc.addEventListener("change", e => {
    if (!e.isTrusted || !permitido() || !e.target?.matches?.("#selector-perfil, #selector-ruta-materia")) return;
    const area = perfil(e.target.value);
    if (area === "general") return;
    actividad();
    enviar("perfil", zonaDe(e.target), "cambiar", area);
    mostrarContenido();
  });
}

function montarPreferenciaMeta(doc, pie, meta, actualizar) {
  const panel = doc.createElement("aside");
  panel.className = "aviso-meta";
  panel.setAttribute("aria-label", "Medición opcional de anuncios");
  const grupo = doc.createElement("div");
  grupo.className = "marco";
  const explicacion = doc.createElement("p");
  explicacion.textContent = "¿Nos permites usar cookies de Meta para medir anuncios? Compartiremos con Meta visitas, clics, registros e importes de compra. Puedes cambiar tu elección al pie de la página.";
  const aceptar = doc.createElement("button");
  const rechazar = doc.createElement("button");
  aceptar.type = rechazar.type = "button";
  aceptar.textContent = "Permitir";
  rechazar.textContent = "Rechazar";
  grupo.append(explicacion, aceptar, rechazar);
  panel.append(grupo);
  const editar = doc.createElement("button");
  editar.type = "button";
  editar.className = "ajustes-meta";
  pie.append(editar);
  const reflejar = () => {
    const estado = meta.preferenciaMeta();
    editar.hidden = estado === "bloqueada";
    editar.textContent = estado === "si" ? "Desactivar la medición de anuncios de Meta" : "Configurar la medición de anuncios de Meta";
    panel.hidden = estado !== "pendiente";
  };
  const elegir = permiso => {
    if (!meta.guardarPreferenciaMeta(permiso)) {
      explicacion.textContent = "No pudimos guardar la preferencia. La medición de anuncios sigue desactivada.";
      return;
    }
    reflejar();
    if (permiso) actualizar();
  };
  aceptar.onclick = () => elegir(true);
  rechazar.onclick = () => elegir(false);
  editar.onclick = () => {
    if (meta.preferenciaMeta() === "si") elegir(false);
    else {
      pie.after(panel);
      panel.hidden = false;
      aceptar.focus();
    }
  };
  pie.addEventListener("change", reflejar);
  window.addEventListener("storage", e => {
    if (e.key === null || e.key === OMITIR || e.key === "stoa:meta-anuncios-v1") reflejar();
  });
  reflejar();
  const portada = doc.querySelector("main .portada");
  if (portada) portada.after(panel);
  else pie.before(panel);
}
