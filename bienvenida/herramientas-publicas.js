// Herramientas públicas orientativas (Calculadora de antecedentes y Checklist VRM/SIMO).
// Todo se calcula en el navegador sin guardar datos personales ni enviar archivos.
import { propagarCampanaEnLanding } from "./campana.js";

if (typeof document !== "undefined") propagarCampanaEnLanding();

// La tabla llega incrustada por scripts/generar_paginas_seo.mjs desde seeds/comun/antecedentes.json
// (Anexo Técnico CNSC 2026, num. 5.1.4). El cálculo replica calcularAntecedentes de app/src/lib/antecedentes.ts.

export function truncar2(n) {
  const x = Number(n);
  if (!Number.isFinite(x) || x <= 0) return 0;
  return Math.floor(x * 100 + 1e-9) / 100;
}

const redondear2 = (n) => Math.round(n * 100) / 100;

export function calcularTablaPublica(tabla, valores) {
  const factores = tabla.factores.map((f) => {
    let suma = 0;
    const grupos = new Map();
    for (const it of f.items) {
      const v = valores[it.id];
      let pts = 0;
      if (it.tipo === "cantidad") {
        const cant = String(it.unidad || "").startsWith("año") ? truncar2(v) : Math.floor(Math.max(0, Number(v) || 0));
        pts = Math.min(cant * it.puntos, it.tope ?? Infinity);
      } else if (v) {
        pts = it.puntos;
      }
      if (it.grupo) grupos.set(it.grupo, Math.max(grupos.get(it.grupo) || 0, pts));
      else suma += pts;
    }
    for (const g of grupos.values()) suma += g;
    return { id: f.id, nombre: f.nombre, max: f.max, puntos: redondear2(Math.min(suma, f.max)) };
  });
  const total = redondear2(Math.min(tabla.max_total, factores.reduce((a, f) => a + f.puntos, 0)));
  return { total, factores };
}

const formAnt = typeof document !== "undefined" ? document.getElementById("calc-antecedentes-publica") : null;
const tablaNodo = typeof document !== "undefined" ? document.getElementById("tabla-antecedentes") : null;
if (formAnt && tablaNodo) {
  const tabla = JSON.parse(tablaNodo.textContent || "{}");
  const salida = document.getElementById("calc-total-publico");
  const desglose = document.getElementById("calc-desglose-publico");
  const fmt = (n) => n.toLocaleString("es-CO", { maximumFractionDigits: 2 });
  const calcular = () => {
    const valores = {};
    for (const campo of formAnt.querySelectorAll("[data-item]")) {
      valores[campo.dataset.item] = campo.type === "number" ? campo.value : campo.checked;
    }
    const r = calcularTablaPublica(tabla, valores);
    if (salida) salida.textContent = `${fmt(r.total)} / ${tabla.max_total}`;
    if (desglose) desglose.textContent = r.factores.map((f) => `${f.nombre}: ${fmt(f.puntos)}/${f.max}`).join(" · ") + ".";
  };
  formAnt.addEventListener("input", calcular);
  formAnt.addEventListener("change", calcular);
  calcular();
}

const listaVrm = typeof document !== "undefined" ? document.getElementById("checklist-vrm-publico") : null;
if (listaVrm) {
  const contador = document.getElementById("vrm-progreso-publico");
  const cajas = [...listaVrm.querySelectorAll('input[type="checkbox"]')];
  const actualizar = () => {
    const hechos = cajas.filter((c) => c.checked).length;
    if (contador) contador.textContent = `${hechos} de ${cajas.length} verificados`;
  };
  cajas.forEach((c) => c.addEventListener("change", actualizar));
  actualizar();
}
