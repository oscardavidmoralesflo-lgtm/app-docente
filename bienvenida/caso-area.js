// Caso interactivo en páginas públicas de especialidad (/bienvenida/<especialidad>/).
// Sin scripts inline ni cookies; compatible con la CSP estricta de Stoa.
import { propagarCampanaEnLanding } from "./campana.js";

propagarCampanaEnLanding();

const bloque = document.getElementById("caso-datos");
const opciones = document.getElementById("caso-opciones");
const retro = document.getElementById("retro");
const explicaciones = document.getElementById("explicaciones-muestra");

if (bloque && opciones && retro && explicaciones) {
  let caso = null;
  try { caso = JSON.parse(bloque.textContent || "null"); } catch { caso = null; }
  if (caso && Array.isArray(caso.opciones)) {
    const botones = [...opciones.querySelectorAll('button[role="radio"]')];
    const moverTab = (pos) => botones.forEach((b, i) => { b.tabIndex = i === pos ? 0 : -1; });
    const responder = (pos) => {
      moverTab(pos);
      if (botones[pos].getAttribute("aria-checked") === "true") return;
      const correcta = caso.correcta === pos;
      botones.forEach((b, i) => {
        b.setAttribute("aria-checked", String(i === pos));
        b.dataset.correcta = String(i === caso.correcta);
      });
      const titulo = document.createElement("strong");
      const letra = "ABC"[caso.correcta];
      titulo.textContent = correcta ? `Acertaste. La opción ${letra} es correcta.` : `La opción ${letra} es la más adecuada.`;
      retro.dataset.resultado = correcta ? "acierto" : "revision";
      retro.replaceChildren(titulo);
      const tarjetas = caso.opciones.map(([, razon], i) => {
        const tarjeta = document.createElement("div");
        tarjeta.dataset.correcta = String(i === caso.correcta);
        const enc = document.createElement("p");
        enc.className = "explicacion-titulo";
        enc.textContent = `Por qué ${"ABC"[i]} ${i === caso.correcta ? "es correcta" : "no lo es"}`;
        const det = document.createElement("p");
        det.textContent = razon;
        tarjeta.append(enc, det);
        return tarjeta;
      });
      explicaciones.replaceChildren(...tarjetas);
      explicaciones.hidden = false;
    };
    botones.forEach((b, pos) => {
      b.addEventListener("click", () => responder(pos));
      b.addEventListener("keydown", (e) => {
        const adelante = e.key === "ArrowRight" || e.key === "ArrowDown";
        const atras = e.key === "ArrowLeft" || e.key === "ArrowUp";
        if (!adelante && !atras) return;
        e.preventDefault();
        const sig = (pos + (adelante ? 1 : -1) + botones.length) % botones.length;
        moverTab(sig);
        botones[sig].focus();
      });
    });
  }
}
