// Herramientas públicas orientativas (Calculadora de antecedentes y Checklist VRM/SIMO).
// Todo se calcula en el navegador sin guardar datos personales ni enviar archivos.

function truncar2(n) {
  const x = Number(n);
  if (!Number.isFinite(x) || x <= 0) return 0;
  return Math.floor(x * 100 + 1e-9) / 100;
}

const formAnt = document.getElementById("calc-antecedentes-publica");
if (formAnt) {
  const salida = document.getElementById("calc-total-publico");
  const desglose = document.getElementById("calc-desglose-publico");
  const calcular = () => {
    const posgrado = Number(formAnt.querySelector("#ant-posgrado")?.value || 0);
    const cursos = Math.min(5, Math.floor(Number(formAnt.querySelector("#ant-cursos")?.value || 0) || 0));
    const saberPro = Number(formAnt.querySelector("#ant-saberpro")?.value || 0);
    const b2 = formAnt.querySelector("#ant-b2")?.checked ? 5 : 0;
    const expMismo = truncar2(formAnt.querySelector("#ant-exp-mismo")?.value || 0);
    const expOtro = truncar2(formAnt.querySelector("#ant-exp-otro")?.value || 0);
    const fFormacion = Math.min(45, posgrado + cursos);
    const fSaber = Math.min(20, saberPro + b2);
    const fExp = Math.min(35, Math.round((expMismo * 4 + expOtro * 3) * 100) / 100);
    const total = Math.min(100, Math.round((fFormacion + fSaber + fExp) * 100) / 100);
    if (salida) salida.textContent = `${total.toLocaleString("es-CO", { maximumFractionDigits: 2 })} / 100`;
    if (desglose) {
      desglose.textContent = `Formación y posgrado: ${fFormacion}/45 · Experiencia: ${fExp}/35 · Saber Pro / Idioma: ${fSaber}/20.`;
    }
  };
  formAnt.addEventListener("input", calcular);
  formAnt.addEventListener("change", calcular);
  calcular();
}

const listaVrm = document.getElementById("checklist-vrm-publico");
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
