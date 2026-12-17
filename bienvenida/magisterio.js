import { instanteISO } from "./oferta.js";
import { propagarCampanaEnLanding } from "./campana.js";

if (location.hostname === "stoa-app-docente.onrender.com") {
  location.replace("https://magisteriostoa.lat/bienvenida/" + location.search + location.hash);
}

const casos = {
  filosofia: {
    area: "FILOSOFÍA · ARGUMENTACIÓN", titulo: "¿Tener una cifra basta?",
    contexto: "En décimo, un estudiante afirma que todo cartel que presenta una cifra ofrece evidencia suficiente para defender su conclusión. La clase examina carteles de una feria escolar y acepta los datos que cada ejemplo registra.",
    pregunta: "¿Cuál de los carteles constituye un contraejemplo a esa afirmación?", correcta: 1,
    opciones: [
      ["Un cartel afirma que el patio está vacío y muestra una fotografía del patio completo en el momento descrito, sin indicar cifras.", "Ilustra que se puede sostener una afirmación sin cifras. La tesis examinada habla de carteles que sí presentan una cifra, por eso este ejemplo queda fuera de su condición."],
      ["Un cartel afirma que aumentó el reciclaje y registra diez bolsas recogidas hoy, sin informar cuánto se recogía antes.", "El cartel cumple la condición de presentar una cifra, pero diez bolsas solo informa cuánto se recogió hoy. Para defender que hubo un aumento hace falta compararlo con un registro previo."],
      ["Un cartel afirma que llegaron veinte estudiantes y muestra el registro de entrada completo con veinte nombres distintos verificados.", "La cifra se apoya en un registro pertinente y completo para esa afirmación. Es un caso compatible con la tesis, así que no la refuta."],
    ],
  },
  artes: {
    area: "ARTES ESCÉNICAS · COMPOSICIÓN", titulo: "¿Desde dónde se entiende la escena?",
    contexto: "En octavo, tres estudiantes muestran cómo una carta cambia de destinatario sin usar palabras. Desde el frente se ve la entrega. Desde un costado, el cuerpo de una intérprete la tapa y el público cree que la carta sigue con la primera persona.",
    pregunta: "¿Qué ajuste permite comprobar si la entrega se entiende desde ambos lugares?", correcta: 2,
    opciones: [
      ["Mantener la posición y prolongar la pausa antes de la entrega para dirigir la atención del público hacia la carta.", "Una pausa puede orientar la atención. Mientras el cuerpo siga bloqueando la vista lateral, ese público seguirá sin ver el instante de la entrega."],
      ["Cambiar a la intérprete que recibe la carta y conservar la posición para comparar la claridad del gesto entre ambas versiones.", "Cambiar a la intérprete permite comparar la ejecución del gesto, pero deja sin probar la relación espacial que causó el problema desde el costado."],
      ["Girar la entrega hacia un espacio libre y pedir a observadores de ambos lados que identifiquen quién recibió la carta.", "El giro cambia la línea de visión sin añadir diálogo. Preguntar por el destinatario desde ambos lugares permite comprobar si se entendió la acción, además de si llegó a verse."],
    ],
  },
  primaria: {
    area: "PRIMARIA · MATEMÁTICAS", titulo: "¿Qué revela el procedimiento?",
    contexto: "Una receta para 4 personas usa 6 tazas de agua. Para 8 personas, una estudiante propone 10 tazas porque sumó 4 al número de tazas.",
    pregunta: "¿Qué intervención ayuda a revisar su razonamiento?", correcta: 0,
    opciones: [
      ["Pedirle que compruebe si al duplicar las personas también se duplica cada ingrediente.", "Comparar los dos cambios muestra que la relación se conserva al duplicar ambas cantidades. Para 8 personas corresponden 12 tazas."],
      ["Pedirle que explique de dónde salió el 4 y dejar la comparación para otra actividad.", "Explicar de dónde salió el 4 hace visible la estrategia. Para comprobar si funciona en esta receta, la estudiante también necesita contrastar las cantidades."],
      ["Mostrarle cómo aplicar una regla de tres y pedirle que copie el procedimiento.", "La regla de tres puede producir 12. Copiarla deja abierta la duda de si la estudiante distingue entre sumar lo mismo y duplicar ambos valores."],
    ],
  },
  fisica: {
    area: "FÍSICA · MOVIMIENTO", titulo: "El significado de una recta.",
    contexto: "Al observar una gráfica de posición frente al tiempo, un estudiante ve un tramo horizontal a 3 metros. Afirma que allí el móvil avanza a velocidad constante porque la línea es recta.",
    pregunta: "¿Qué le pedirías comprobar para interpretar ese tramo?", correcta: 2,
    opciones: [
      ["Señalar el valor de 3 metros y compararlo con la posición inicial del móvil.", "Esa comparación ubica el móvil respecto a su inicio. Para saber si se mueve durante el tramo debe comprobar si cambia de posición entre dos instantes de ese tramo."],
      ["Comparar cuánto dura el tramo horizontal frente al tramo inclinado.", "La duración informa cuánto tiempo pasa en cada tramo. Sin comparar posiciones no permite determinar la velocidad."],
      ["Elegir dos instantes del tramo y calcular cuánto cambió la posición entre ellos.", "La posición es 3 metros en ambos instantes. Con cambio de posición cero y tiempo transcurrido positivo, la velocidad media del tramo es cero."],
    ],
  },
  quimica: {
    area: "QUÍMICA · SOLUCIONES", titulo: "¿Qué cambia al añadir agua?",
    contexto: "En una clase de décimo, un grupo mezcla 100 mL de una solución de sal con 100 mL de agua. Obtiene 200 mL de solución sin derramar líquido. Una estudiante dice que, como la solución queda menos concentrada, ahora contiene menos sal.",
    pregunta: "¿Qué comparación ayuda a revisar la explicación de la estudiante?", correcta: 0,
    opciones: [
      ["Comparar la cantidad total de sal y la cantidad de sal por cada 100 mL antes y después de agregar el agua.", "La cantidad total de sal se conserva porque solo se añade agua. Al duplicarse el volumen, cada 100 mL de la solución final contiene la mitad de la sal que había en los 100 mL iniciales."],
      ["Comparar la cantidad total de sal inicial con la que queda en 100 mL finales y atribuir la diferencia a una pérdida de sal.", "Los 100 mL iniciales eran toda la solución. Los 100 mL finales son la mitad de la mezcla. La otra mitad contiene el resto de la sal, así que la comparación no demuestra una pérdida."],
      ["Comparar el volumen inicial con el final y usar ese aumento para concluir que la cantidad total de sal también se duplica.", "El volumen aumenta por el agua añadida, que no aporta sal. Para interpretar la dilución hay que distinguir cuánto soluto hay en total y cuánto hay por unidad de volumen."],
    ],
  },
  matematicas: {
    area: "MATEMÁTICAS · FUNCIONES", titulo: "¿Crece siempre igual?",
    contexto: "En noveno, un grupo analiza una tabla de cobro de un servicio donde por 1 hora se pagan $12.000, por 2 horas $19.000 y por 3 horas $26.000. Un estudiante asegura que la relación es directamente proporcional porque cada hora adicional suma siempre $7.000.",
    pregunta: "¿Qué verificación permite contrastar si la relación es directamente proporcional?", correcta: 1,
    opciones: [
      ["Comprobar que la diferencia entre valores consecutivos de la tabla se mantiene constante en $7.000 por cada hora.", "Comprobar la diferencia constante confirma un comportamiento lineal o afín, pero no basta para saber si existe proporcionalidad directa, pues no verifica si hay cargo fijo."],
      ["Calcular el cociente entre el pago y las horas en dos filas distintas y verificar qué valor corresponde a cero horas.", "Si el cociente varía ($12.000 frente a $9.500) y en cero horas existe un cargo fijo de $5.000, la relación es lineal afín y no directamente proporcional."],
      ["Graficar los tres puntos en el plano cartesiano y verificar si quedan alineados sobre una misma recta creciente.", "Que los puntos se alineen sobre una recta creciente ocurre tanto en funciones proporcionales como en funciones afines que no pasan por el origen."],
    ],
  },
  lenguaje: {
    area: "LENGUA CASTELLANA · ARGUMENTACIÓN", titulo: "¿Hecho o postura?",
    contexto: "Al analizar una columna de opinión sobre el horario escolar, varios estudiantes de octavo subrayan únicamente las cifras de asistencia y concluyen que el texto es completamente informativo y carece de postura del autor.",
    pregunta: "¿Qué tarea de lectura ayuda a identificar cómo se construye la postura en la columna?", correcta: 2,
    opciones: [
      ["Pedirles que resuman en un párrafo las cifras de asistencia citadas y verifiquen si provienen de una fuente oficial.", "Verificar las cifras evalúa la confiabilidad de los datos, pero deja sin analizar cómo el autor los selecciona y los interpreta para defender una tesis."],
      ["Solicitarles que comparen la extensión del primer párrafo con el último para ubicar dónde aparece el cierre del texto.", "Medir la extensión de los párrafos solo observa un rasgo superficial de forma y no muestra qué tesis sostiene el columnista ni qué juicios de valor emplea."],
      ["Rastrear expresiones valorativas y analizar para qué conclusión usa el autor esas cifras frente a otras posibles interpretaciones.", "Examinar los marcadores valorativos y la función argumentativa de los datos muestra cómo un texto de opinión usa hechos verificables para sustentar una tesis."],
    ],
  },
  preescolar: {
    area: "PREESCOLAR · EXPLORACIÓN Y JUEGO", titulo: "¿Planear o dirigir cada gesto?",
    contexto: "En transición, al disponer materiales reciclados para construir puentes de juguete, la docente observa que dos niños prueban apilar tubos en diagonal y la estructura cae dos veces seguidas. Otra niña les dice que lo hagan igual al modelo del tablero.",
    pregunta: "¿Qué intervención docente favorece la exploración y la resolución de problemas en esta edad?", correcta: 0,
    opciones: [
      ["Preguntarles qué ocurrió cuando los tubos se inclinaron y proponerles probar otra base o apoyo que elijan con el material.", "Formular preguntas abiertas a partir de lo que observaron sostiene su iniciativa, promueve la indagación propia del nivel y les permite comprobar sus hipótesis mediante el juego."],
      ["Armar frente a ellos un puente estable paso a paso para que lo repliquen exactamente igual antes de jugar.", "Mostrar un único modelo para copiar resuelve rápido la caída, pero reemplaza el ensayo autónomo y limita la capacidad de probar alternativas propias."],
      ["Retirar los tubos inclinados y entregarles fichas encajables prediseñadas para evitar que se frustren con el material.", "Cambiar por fichas prediseñadas elimina el reto constructivo en lugar de acompañar la frustración como oportunidad para observar el equilibrio y el soporte."],
    ],
  },
  ingles: {
    area: "INGLÉS · ENFOQUE COMUNICATIVO", titulo: "¿Traducir palabra por palabra?",
    contexto: "En séptimo, al leer un correo corto en inglés sobre una salida pedagógica, la mayoría del grupo se detiene en la primera frase desconocida y pide traducir cada palabra antes de responder cuándo y dónde será el encuentro.",
    pregunta: "¿Qué estrategia didáctica desarrolla mejor la comprensión lectora comunicativa en este momento?", correcta: 1,
    opciones: [
      ["Leer el texto en voz alta en español desde el inicio para que el grupo comprenda todas las palabras antes de responder.", "Traducir el texto completo quita la oportunidad de procesar pistas en inglés y refuerza la dependencia de la traducción literal para acceder al sentido global."],
      ["Orientar una búsqueda rápida de fechas, lugares y palabras transparentes para inferir el propósito antes de aclarar léxico clave.", "Usar escaneo y claves contextuales permite cumplir la tarea comunicativa real y enseña a tolerar vocabulario desconocido sin bloquear la lectura."],
      ["Copiar en el tablero todas las palabras nuevas con su conjugación y posponer las preguntas del correo para la semana siguiente.", "Aislar listas de vocabulario fuera del propósito del mensaje desconecta la lectura de su sentido comunicativo y frena la comprensión situada."],
    ],
  },
  ciencias: {
    area: "CIENCIAS NATURALES · INDAGACIÓN", titulo: "¿Cuál variable causó el cambio?",
    contexto: "En sexto, un equipo quiere probar si la luz afecta la germinación de fríjoles. Colocan un frasco junto a la ventana con algodón húmedo y otro en un armario oscuro con algodón seco. A los cinco días concluyen que sin luz ninguna semilla germina.",
    pregunta: "¿Qué orientación permite que los estudiantes identifiquen la falla experimental?", correcta: 2,
    opciones: [
      ["Pedirles que repitan el mismo montaje con más semillas en ambos frascos para obtener un promedio más confiable.", "Aumentar el número de semillas mejora el tamaño de la muestra, pero mantiene el error de diseño porque ambos frascos siguen diferenciándose en humedad y luz."],
      ["Sugerirles que busquen en el libro de texto si los fríjoles necesitan luz para germinar y corrijan su conclusión escrita.", "Consultar el libro entrega el dato teórico, pero no enseña a los estudiantes a detectar por qué su experimento no puede respaldar la conclusión que formularon."],
      ["Preguntarles qué condiciones cambiaron entre un frasco y otro y cómo ajustar el montaje para variar únicamente la luz.", "Identificar que variaron luz y humedad al mismo tiempo lleva a controlar variables y comprender por qué solo así la evidencia responde la pregunta planteada."],
    ],
  },
  tecnologia: {
    area: "TECNOLOGÍA E INFORMÁTICA · DISEÑO", titulo: "¿Cambiar el código al azar?",
    contexto: "En décimo, un grupo programa un semáforo simulado con tres tiempos distintos. Al ejecutarlo, la luz amarilla nunca enciende. Antes de revisar la lógica, varios estudiantes empiezan a modificar valores de tiempo al azar en todo el bloque.",
    pregunta: "¿Qué acción promueve el pensamiento computacional y la depuración sistemática?", correcta: 0,
    opciones: [
      ["Trazar paso a paso las condiciones que activan cada estado y probar un cambio aislado a la vez registrando el resultado.", "Seguir el flujo de estados y aislar una hipótesis por prueba enseña a localizar la causa real del fallo y evita introducir errores nuevos al cambiar múltiples líneas."],
      ["Borrar el programa actual y entregarles un código completo funcional para que comparen únicamente la pantalla final.", "Sustituir todo el código por una solución terminada impide que analicen por qué su condición lógica no se activaba y reduce la autonomía para depurar."],
      ["Aumentar la duración de las luces roja y verde para comprobar si la luz amarilla aparecía demasiado rápido para verse.", "Cambiar tiempos al azar sin revisar la condición de encendido mantiene el ensayo no estructurado cuando el fallo puede estar en la transición de estado."],
    ],
  },
  educacion_fisica: {
    area: "EDUCACIÓN FÍSICA · JUEGO Y DEPORTE", titulo: "¿Veintidós jugadores y un balón?",
    contexto: "En séptimo, el curso juega fútbol once contra once en media cancha con un solo balón. Al revisar la clase, la docente cuenta que seis estudiantes no tocaron el balón en veinte minutos y que tres se quedaron conversando cerca de la línea. Quiere que cada estudiante tome decisiones de pase y desmarque.",
    pregunta: "¿Qué ajuste aumenta la participación sin perder el sentido táctico del juego?", correcta: 2,
    opciones: [
      ["Mantener el partido y nombrar capitanes a quienes no tocaron el balón, para que dirijan a su equipo.", "Dar el rol de capitán no cambia la estructura del juego: con veintidós jugadores y un balón, las oportunidades de decidir siguen siendo escasas."],
      ["Reemplazar el partido por ejercicios de pase en filas, para que cada estudiante repita el gesto varias veces.", "Las filas aumentan las repeticiones del gesto, pero quitan la lectura de compañeros y rivales, que es donde se aprende a decidir."],
      ["Organizar juegos de tres contra tres en varios espacios, con una regla que premie el pase al compañero desmarcado.", "Menos jugadores por balón multiplica las decisiones de cada estudiante, y la regla orienta la atención al desmarque y al pase sin abandonar el juego."],
    ],
  },
  sociales: {
    area: "CIENCIAS SOCIALES · FUENTES", titulo: "¿Por qué cuentan distinto el mismo hecho?",
    contexto: "En noveno, al estudiar una huelga histórica regional, el grupo lee un comunicado empresarial y un volante obrero de la misma semana. Un estudiante propone descartar ambos documentos porque se contradicen y concluye que ninguno sirve como fuente.",
    pregunta: "¿Qué orientación docente fortalece el pensamiento histórico frente a fuentes en tensión?", correcta: 1,
    opciones: [
      ["Elegir únicamente el documento que emplee un tono más formal para trabajarlo como la versión objetiva del suceso.", "Asumir que el tono formal equivale a objetividad desconoce que todo actor histórico escribe desde intereses situados y elimina el contraste de perspectivas."],
      ["Analizar quién produjo cada documento, con qué propósito y qué hechos coinciden o se disputan al contrastarlos con otras fuentes.", "Interrogar la autoría, la intención y los puntos de contraste convierte la contradicción en evidencia histórica clave sobre los actores y el conflicto estudiado."],
      ["Reemplazar los documentos originales por una línea de tiempo con fechas y lugares para evitar interpretaciones opuestas.", "Limitar el estudio a una cronología omite el análisis crítico de fuentes primarias y deja sin trabajar cómo se construye el conocimiento histórico."],
    ],
  },
  pedagogia: {
    area: "BASE COMÚN · EVALUACIÓN", titulo: "¿Qué evidencia importa?",
    contexto: "En una actividad de Sociales, el objetivo es comparar dos testimonios sobre un mismo hecho. Un estudiante con baja visión no logra leer uno de los documentos escaneados.",
    pregunta: "¿Cómo puede participar y demostrar el mismo aprendizaje?", correcta: 1,
    opciones: [
      ["Entregarle un resumen de las coincidencias y pedirle que lo exponga al grupo.", "El resumen reduce la barrera de lectura, pero ya entrega la comparación que el estudiante necesita construir con evidencias de los testimonios."],
      ["Entregarle ambos testimonios en un formato accesible y usar el mismo criterio de comparación.", "Un formato accesible elimina la barrera de lectura y permite evaluar el objetivo compartido: identificar coincidencias y diferencias con evidencia de ambas fuentes."],
      ["Asignarle una lectura accesible sobre el hecho y pedirle que ordene los eventos.", "La actividad sería accesible, aunque cambia lo que se evalúa. Ordenar hechos no permite valorar cómo compara dos perspectivas."],
    ],
  },
};

const SLUGS_GUIA = {
  filosofia: "filosofia",
  artistica_escenicas: "artes-escenicas",
  primaria: "primaria",
  fisica: "fisica",
  quimica: "quimica",
  sociales: "ciencias-sociales",
  matematicas: "matematicas",
  lenguaje: "lengua-castellana",
  preescolar: "preescolar",
  ingles: "ingles",
  ciencias: "ciencias-naturales",
  tecnologia: "tecnologia-e-informatica",
  educacion_fisica: "educacion-fisica",
};

const movimiento = window.matchMedia("(prefers-reduced-motion: reduce)");

function emitirEvento(nombre, detail) {
  document.dispatchEvent(new CustomEvent(nombre, { detail, bubbles: true }));
}

function prepararDemo() {
  const cuaderno = document.getElementById("cuaderno");
  const retro = document.getElementById("retro");
  const explicaciones = document.getElementById("explicaciones") ?? document.getElementById("explicaciones-muestra");
  const primeraOpcion = cuaderno?.querySelector("button[data-respuesta]");
  const opciones = document.getElementById("caso-opciones") ?? primeraOpcion?.closest("fieldset");
  if (!cuaderno || !retro || !explicaciones || !opciones) return;

  const alternativas = [...opciones.querySelectorAll('button[data-respuesta], button[role="radio"]')];
  const botonesCaso = [...document.querySelectorAll("button[data-caso]")];
  const siguiente = document.getElementById("demo-siguiente");
  const folio = document.getElementById("caso-folio");
  const tituloCaso = document.getElementById("caso-titulo");
  const orden = Object.keys(casos);
  let claveActiva = "filosofia";
  let animacionMuestra;

  opciones.setAttribute("role", "radiogroup");
  opciones.setAttribute("aria-labelledby", "caso-pregunta");
  if (tituloCaso) tituloCaso.tabIndex = -1;

  function asentarMuestra(elemento, distancia, duracion) {
    animacionMuestra?.cancel();
    if (movimiento.matches || typeof elemento.animate !== "function") return;
    animacionMuestra = elemento.animate(
      [{ transform: `translateY(${distancia}px)`, opacity: .88 }, { transform: "translateY(0)", opacity: 1 }],
      { duration: duracion, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
    );
  }
  movimiento.addEventListener("change", () => { if (movimiento.matches) animacionMuestra?.cancel(); });

  function moverPuntoDeTabulacion(posicion) {
    alternativas.forEach((boton, indice) => { boton.tabIndex = indice === posicion ? 0 : -1; });
  }

  function mostrarCaso(clave) {
    if (!Object.hasOwn(casos, clave) || clave === claveActiva) return;
    claveActiva = clave;
    const resultadoPerfil = document.getElementById("resultado-perfil");
    if (resultadoPerfil) resultadoPerfil.hidden = true;
    const caso = casos[clave];
    if (folio) folio.textContent = `Caso ${orden.indexOf(clave) + 1} de ${orden.length}`;
    for (const campo of ["area", "titulo", "contexto", "pregunta"]) {
      document.getElementById(`caso-${campo}`).textContent = caso[campo];
    }
    botonesCaso.forEach(boton => boton.setAttribute("aria-pressed", String(boton.dataset.caso === clave)));
    alternativas.forEach((boton, posicion) => {
      boton.setAttribute("role", "radio");
      boton.setAttribute("aria-checked", "false");
      boton.removeAttribute("aria-pressed");
      const texto = boton.querySelector("b") ?? boton;
      texto.textContent = caso.opciones[posicion][0];
      delete boton.dataset.correcta;
    });
    moverPuntoDeTabulacion(0);
    retro.textContent = "Elige una alternativa para ver el resultado.";
    delete retro.dataset.resultado;
    explicaciones.hidden = true;
    explicaciones.replaceChildren();
    if (siguiente) siguiente.hidden = true;
    asentarMuestra(cuaderno, 5, 230);
  }

  function responder(posicion) {
    moverPuntoDeTabulacion(posicion);
    const caso = casos[claveActiva];
    if (alternativas[posicion].getAttribute("aria-checked") === "true") return;
    const correcta = caso.correcta === posicion;
    alternativas.forEach((alternativa, indice) => {
      alternativa.setAttribute("aria-checked", String(indice === posicion));
      alternativa.dataset.correcta = String(indice === caso.correcta);
    });
    const titulo = document.createElement("strong");
    const letra = "ABC"[caso.correcta];
    titulo.textContent = correcta ? `Acertaste. La opción ${letra} es correcta.` : `La opción ${letra} es la más adecuada.`;
    retro.dataset.resultado = correcta ? "acierto" : "revision";
    retro.replaceChildren(titulo);
    const tarjetas = caso.opciones.map(([, razon], indice) => {
      const tarjeta = document.createElement("div");
      tarjeta.dataset.correcta = String(indice === caso.correcta);
      const encabezado = document.createElement("p");
      encabezado.className = "explicacion-titulo";
      encabezado.textContent = `Por qué ${"ABC"[indice]} ${indice === caso.correcta ? "es correcta" : "no lo es"}`;
      const detalle = document.createElement("p");
      detalle.textContent = razon;
      tarjeta.append(encabezado, detalle);
      return tarjeta;
    });
    explicaciones.replaceChildren(...tarjetas);
    explicaciones.hidden = false;
    if (siguiente) siguiente.hidden = false;
    asentarMuestra(explicaciones, 6, 260);
    const resultadoPerfil = document.getElementById("resultado-perfil");
    if (claveActiva !== "pedagogia" && !elegida) elegirEspecialidad(claveActiva === "artes" ? "artistica_escenicas" : claveActiva);
    if (resultadoPerfil) resultadoPerfil.hidden = false;
    emitirEvento("demo_case_answered", { case_id: claveActiva });
  }

  function seleccionarCaso(clave) {
    mostrarCaso(clave);
    if (clave !== "pedagogia") elegirEspecialidad(clave === "artes" ? "artistica_escenicas" : clave);
  }

  botonesCaso.forEach(boton => boton.addEventListener("click", () => {
    seleccionarCaso(boton.dataset.caso);
    if (window.matchMedia("(max-width: 700px)").matches) {
      tituloCaso?.focus({ preventScroll: true });
      cuaderno.scrollIntoView({ block: "start" });
    }
  }));
  alternativas.forEach((boton, posicion) => {
    boton.addEventListener("click", () => responder(posicion));
    boton.addEventListener("keydown", evento => {
      const adelante = evento.key === "ArrowRight" || evento.key === "ArrowDown";
      const atras = evento.key === "ArrowLeft" || evento.key === "ArrowUp";
      if (!adelante && !atras) return;
      evento.preventDefault();
      const destino = (posicion + (adelante ? 1 : -1) + alternativas.length) % alternativas.length;
      moverPuntoDeTabulacion(destino);
      alternativas[destino].focus();
    });
  });
  siguiente?.addEventListener("click", () => {
    if (siguiente.hidden) return;
    seleccionarCaso(orden[(orden.indexOf(claveActiva) + 1) % orden.length]);
    tituloCaso?.focus();
  });
  return mostrarCaso;
}

const cambiarCaso = prepararDemo();

const grupos = {
  humanidades: ["Humanidades y ciudadanía", "Practica cómo interpretar fuentes, justificar una decisión y llevar los conceptos al aula."],
  ciencias: ["Ciencias, matemática y tecnología", "Relaciona modelos, representaciones y evidencia para explicar decisiones de aula."],
  infancia: ["Infancia y primeros aprendizajes", "Estudia cómo observar procesos, planear experiencias y acompañar aprendizajes."],
  artes: ["Artes y expresión", "Conecta la técnica, la interpretación y los criterios con los que valorarías una producción."],
};
const temarios = {
  filosofia: ["humanidades", "Argumentación", "Lectura crítica", "Didáctica filosófica"],
  primaria: ["infancia", "Alfabetización inicial y comprensión", "Numeración y operaciones con significado", "Geometría, medida y representación"],
  preescolar: ["infancia", "Desarrollo integral", "Juego, arte, literatura y exploración", "Lenguaje emergente"],
  matematicas: ["ciencias", "Sentido numérico y proporcionalidad", "Álgebra y funciones", "Geometría y demostración"],
  fisica: ["ciencias", "Medición e incertidumbre", "Movimiento y gráficas", "Fuerzas y leyes de Newton"],
  quimica: ["ciencias", "Átomo y periodicidad", "Enlace y propiedades", "Ecuaciones y estequiometría"],
  lenguaje: ["humanidades", "Comprensión inferencial y crítica", "Argumentación", "Escritura como proceso"],
  ingles: ["humanidades", "Enfoque comunicativo", "Estrategias de lectura", "Escucha e inteligibilidad"],
  ciencias: ["ciencias", "Indagación y análisis de evidencias", "Células, herencia y ecosistemas", "Materia, energía y ambiente"],
  tecnologia: ["ciencias", "Uso seguro y crítico de la tecnología", "Diseño y prueba de prototipos", "Pensamiento computacional y programación"],
  educacion_fisica: ["artes", "Competencia motriz y progresión", "Expresión corporal y convivencia", "Autocuidado y evaluación formativa"],
  sociales: ["humanidades", "Tiempo histórico y fuentes", "Territorio y cartografía", "Estado y participación"],
  artistica_escenicas: ["artes", "Acción dramática", "Cuerpo y espacio", "Voz y escucha"],
};

const selector = document.getElementById("selector-perfil");
const perfiles = new Map(Array.from(selector?.options ?? [], opcion => [opcion.value, {
  nombre: opcion.label.trim(), opcion,
}]));
const conteosIds = ["propias-lecciones", "propias-preguntas", "comunes-lecciones", "comunes-preguntas"];
const camposConteo = ["lecciones_propias", "preguntas_propias", "lecciones_comunes", "preguntas_comunes"];
const camposPerfil = ["clave", "nombre", "contexto"];
// Solo se muestran cifras y fechas al confirmar la cobertura del catálogo.
let formatoNumero, formatoFecha;
const numero = valor => (formatoNumero ??= new Intl.NumberFormat("es-CO")).format(valor);
const fechaCatalogo = valor => (formatoFecha ??= new Intl.DateTimeFormat("es-CO", {
  dateStyle: "medium", timeZone: "America/Bogota",
})).format(valor);
const etiquetaCobertura = document.getElementById("cobertura-etiqueta");
const detalleCobertura = document.getElementById("cobertura-detalle");
const conteos = document.getElementById("conteos-perfil");
const ficha = document.getElementById("ficha-perfil");
const grupoPerfil = document.getElementById("grupo-perfil");
const nombrePerfil = document.getElementById("nombre-perfil") ?? document.getElementById("perfil-temas-titulo");
const textoPerfil = document.getElementById("texto-perfil");
const listaTemas = document.getElementById("temas-perfil");
const claveInicial = Array.from(selector?.options ?? []).find(opcion => opcion.defaultSelected)?.value ?? selector?.options[0]?.value;
const fichaInicial = nombrePerfil?.textContent.trim() ? {
  grupo: grupoPerfil?.textContent,
  descripcion: textoPerfil?.textContent,
  temas: Array.from(listaTemas?.children ?? [], item => item.textContent),
} : null;
const vigenciaCatalogo = 7 * 24 * 60 * 60 * 1000;
let ofertas = new Map();
let capturado = null;

function capturaReciente(fecha, ahora = Date.now()) {
  return fecha !== null && fecha <= ahora && ahora - fecha <= vigenciaCatalogo;
}

// Una sola elección para la muestra, el plan y el catálogo. La base común
// no cambia la especialidad y nunca se confirma una compra desde aquí.
const selectorRuta = document.getElementById("selector-ruta-materia");
let elegida = null;

function elegirEspecialidad(clave) {
  if (!perfiles.has(clave) || !selectorRuta) return;
  elegida = clave;
  selector.value = clave;
  if (selectorRuta.value !== clave) {
    selectorRuta.value = clave;
    selectorRuta.dispatchEvent(new Event("input"));
  }
  mostrarPerfil();
  const nombre = perfiles.get(clave).nombre;
  const elegir = document.getElementById("elegir-cobertura");
  if (elegir) elegir.textContent = "Revisar o cambiar especialidad";
  const diagnostico = document.querySelector('[data-cta-location="demostracion"]');
  if (diagnostico) diagnostico.textContent = "Diagnóstico gratis · " + nombre + " y base común";
  for (const enlace of document.querySelectorAll('a[data-cta-location]')) {
    const destino = new URL(enlace.href);
    if (destino.pathname !== "/" || destino.hash !== "#crear") continue;
    destino.searchParams.set("especialidad", clave);
    enlace.href = destino.href;
  }
}

function cambiarDesdeSelector(evento) {
  const clave = evento.target.value;
  if (!perfiles.has(clave)) return;
  cambiarCaso?.(clave === "artistica_escenicas" ? "artes" : clave);
  elegirEspecialidad(clave);
}

function resumirCobertura(oferta, referencia, nombre) {
  const visible = referencia && elegida === selector.value;
  for (const bloque of document.querySelectorAll("[data-resumen-perfil]")) {
    bloque.hidden = !visible;
    bloque.textContent = visible
      ? nombre + " y base común · " + numero(oferta.lecciones_propias + oferta.lecciones_comunes)
        + " lecciones y " + numero(oferta.preguntas_propias + oferta.preguntas_comunes)
        + " preguntas de referencia. Confirma la cobertura de tu plaza antes de pagar."
      : "";
  }
}

function mostrarPerfil() {
  const clave = selector.value;
  const perfil = perfiles.get(clave);
  if (!perfil) return;
  const [grupo, ...temas] = Object.hasOwn(temarios, clave) ? temarios[clave] : ["humanidades"];
  const [etiqueta, descripcion] = temas.length ? grupos[grupo] : ["Tu especialidad", "Consulta las lecciones y practica con casos de tu perfil."];
  const inicial = clave === claveInicial ? fichaInicial : null;
  ficha.dataset.grupo = grupo;
  grupoPerfil.textContent = inicial?.grupo ?? etiqueta.toLocaleUpperCase("es-CO");
  nombrePerfil.textContent = perfil.nombre;
  textoPerfil.textContent = inicial?.descripcion ?? descripcion;
  listaTemas.replaceChildren(...(inicial?.temas ?? temas).map(tema => {
    const li = document.createElement("li");
    li.textContent = tema;
    return li;
  }));
  const enlaceGuia = document.getElementById("perfil-guia");
  if (enlaceGuia && Object.hasOwn(SLUGS_GUIA, clave)) {
    enlaceGuia.setAttribute("href", `./${SLUGS_GUIA[clave]}/`);
    propagarCampanaEnLanding({ doc: enlaceGuia.parentElement });
    enlaceGuia.textContent = `Ver guía de ${perfil.nombre}`;
  }
  ficha.hidden = false;

  const oferta = ofertas.get(clave);
  const referencia = capturaReciente(capturado) && oferta?.contexto === "no_rural";
  etiquetaCobertura.dataset.estado = referencia ? "referencia" : "sin-confirmar";
  etiquetaCobertura.textContent = referencia ? "Cobertura de referencia" : "";
  etiquetaCobertura.hidden = !referencia;
  detalleCobertura.textContent = referencia ? `Datos del ${fechaCatalogo(capturado)}. Consulta la cobertura en tu cuenta.` : "";
  detalleCobertura.hidden = !referencia;
  resumirCobertura(oferta, referencia, perfil.nombre);
  conteos.hidden = !referencia;
  conteosIds.forEach((id, i) => {
    document.getElementById(id).textContent = referencia ? numero(oferta[camposConteo[i]]) : "";
  });
}

function validarFilas(filas, sonOfertas) {
  if (!Array.isArray(filas) || filas.length > 100) return null;
  const campos = sonOfertas ? [...camposPerfil, ...camposConteo] : camposPerfil;
  const validadas = new Map();
  for (const fila of filas) {
    if (!fila || typeof fila !== "object" || Object.keys(fila).length !== campos.length
      || !campos.every(campo => Object.hasOwn(fila, campo))
      || typeof fila.clave !== "string" || !/^[a-z0-9_-]{1,64}$/.test(fila.clave) || validadas.has(fila.clave)
      || typeof fila.nombre !== "string" || !fila.nombre.trim() || fila.nombre.length > 120
      || !["rural", "no_rural"].includes(fila.contexto)) return null;
    if (sonOfertas && (!camposConteo.every(campo => Number.isSafeInteger(fila[campo]) && fila[campo] >= 0 && fila[campo] <= 100000)
      || fila.preguntas_propias < 60 || fila.lecciones_propias < 10)) return null;
    validadas.set(fila.clave, fila);
  }
  return validadas;
}

async function leerCatalogo(ruta) {
  const controlador = new AbortController();
  const limite = setTimeout(() => controlador.abort(), 2000);
  try {
    const respuesta = await fetch(new URL(ruta, location.origin), {
      priority: "low",
      mode: "same-origin",
      credentials: "omit",
      redirect: "error",
      referrerPolicy: "no-referrer",
      signal: controlador.signal,
    });
    if (respuesta.status !== 200 || !/^application\/json(?:\s*;|$)/i.test(respuesta.headers.get("content-type") ?? "") || !respuesta.body) return null;
    const lector = respuesta.body.getReader();
    const decodificador = new TextDecoder("utf-8", { fatal: true });
    let bytes = 0;
    let texto = "";
    try {
      for (;;) {
        const { value, done } = await lector.read();
        if (done) break;
        bytes += value.byteLength;
        if (bytes > 40000) {
          await lector.cancel();
          return null;
        }
        texto += decodificador.decode(value, { stream: true });
      }
      return JSON.parse(texto + decodificador.decode());
    } finally {
      lector.releaseLock();
    }
  } catch {
    return null;
  } finally {
    clearTimeout(limite);
  }
}

async function cargarPerfiles() {
  const ruta = document.documentElement.dataset.catalogo;
  if (!ruta || !ruta.endsWith(".json") || !/^\/datos\/publico\/catalogo-[a-f0-9]{64}\.json$/.test(ruta)) return;
  const copia = await leerCatalogo(ruta);
  if (copia?.version !== 1) return;
  const fecha = instanteISO(copia.capturado);
  if (!capturaReciente(fecha)) return;
  const directorio = validarFilas(copia.perfiles, false);
  const referencias = validarFilas(copia.ofertas, true);
  if (!directorio?.size || !referencias || [...referencias.values()].some(fila => directorio.get(fila.clave)?.contexto !== fila.contexto)) return;

  ofertas = new Map([...referencias].filter(([clave]) => perfiles.has(clave)));
  capturado = fecha;
  mostrarPerfil();
  setTimeout(mostrarPerfil, Math.max(0, fecha + vigenciaCatalogo - Date.now() + 1));
}

if (selector) {
  selector.addEventListener("input", mostrarPerfil);
  selector.addEventListener("change", evento => {
    cambiarDesdeSelector(evento);
    if (perfiles.has(selector.value)) emitirEvento("profile_selected", { profile_id: selector.value });
  });
  window.addEventListener("pageshow", mostrarPerfil);
  document.addEventListener("visibilitychange", mostrarPerfil);
  if (selector.value !== claveInicial) mostrarPerfil();
  selector.disabled = false;
  void cargarPerfiles();
}

document.addEventListener("click", evento => {
  const enlace = evento.target.closest?.("a[href]");
  if (enlace?.pathname !== "/" || enlace.hash !== "#crear"
    || (enlace.origin !== location.origin && enlace.origin !== "https://magisteriostoa.lat")) return;
  const bloque = enlace.closest("#acceso-movil, .acceso-movil, header, main section, footer");
  const source = enlace.dataset.ctaLocation || bloque?.id || bloque?.classList[0] || "landing";
  emitirEvento("signup_cta_click", { source });
});

function prepararInstalacion() {
  const enlace = document.getElementById("instalacion-abrir");
  const dialogo = document.getElementById("instalacion-dialog");
  if (!enlace || typeof dialogo?.showModal !== "function") return;

  const plataformas = [...dialogo.querySelectorAll('button[data-instalar-plataforma]')];
  const paneles = [...dialogo.querySelectorAll("[data-instalar-panel]")];
  function elegirPlataforma(plataforma) {
    plataformas.forEach(boton => boton.setAttribute("aria-pressed", String(boton.dataset.instalarPlataforma === plataforma)));
    paneles.forEach(panel => { panel.hidden = panel.dataset.instalarPanel !== plataforma; });
  }
  const inicial = plataformas.find(boton => boton.getAttribute("aria-pressed") === "true") ?? plataformas[0];
  const agente = navigator.userAgent;
  const esIOS = /iPhone|iPad|iPod/i.test(agente) || (/Macintosh/i.test(agente) && navigator.maxTouchPoints > 1);
  const plataformaInicial = esIOS ? "ios" : /Android/i.test(agente) ? "android" : inicial?.dataset.instalarPlataforma;
  if (plataformaInicial) elegirPlataforma(plataformaInicial);
  plataformas.forEach(boton => boton.addEventListener("click", () => elegirPlataforma(boton.dataset.instalarPlataforma)));

  let solicitudInstalacion;
  let instalando = false;
  const textoGuia = enlace.textContent;
  enlace.setAttribute("aria-haspopup", "dialog");
  function restablecerGuia() {
    solicitudInstalacion = undefined;
    enlace.textContent = textoGuia;
    enlace.setAttribute("aria-haspopup", "dialog");
  }
  window.addEventListener("beforeinstallprompt", evento => {
    if (typeof evento.prompt !== "function") return;
    evento.preventDefault();
    solicitudInstalacion = evento;
    enlace.textContent = "Instalar app";
    enlace.removeAttribute("aria-haspopup");
  });
  window.addEventListener("appinstalled", restablecerGuia);
  enlace.addEventListener("click", async evento => {
    if (evento.defaultPrevented || evento.button !== 0 || evento.ctrlKey || evento.metaKey || evento.shiftKey || evento.altKey) return;
    evento.preventDefault();
    if (instalando) return;
    if (solicitudInstalacion) {
      const solicitud = solicitudInstalacion;
      restablecerGuia();
      instalando = true;
      try { await solicitud.prompt(); return; }
      catch { /* Si el navegador ya no puede instalar, queda disponible la guía. */ }
      finally { instalando = false; }
    }
    if (!dialogo.open) dialogo.showModal();
  });
  dialogo.addEventListener("close", () => { if (!dialogo.open) enlace.focus({ preventScroll: true }); });
}

prepararInstalacion();

function prepararTutorialRegistro() {
  const boton = document.getElementById("tutorial-registro-abrir");
  const dialogo = document.getElementById("tutorial-registro-dialog");
  const video = document.getElementById("tutorial-registro-video");
  if (!boton || !video || typeof dialogo?.showModal !== "function") return;
  boton.addEventListener("click", () => {
    if (!video.getAttribute("src") && video.dataset.src) {
      video.setAttribute("src", video.dataset.src);
    }
    if (!dialogo.open) dialogo.showModal();
    void video.play().catch(() => {});
  });
  dialogo.addEventListener("click", evento => {
    if (evento.target === dialogo) dialogo.close();
  });
  dialogo.addEventListener("close", () => {
    video.pause();
    if (!dialogo.open) boton.focus({ preventScroll: true });
  });
}

prepararTutorialRegistro();

function prepararSelectorDeRutas() {
  const selectorRutas = document.querySelector(".selector-rutas");
  const select = document.getElementById("selector-ruta-materia");
  const ficha = document.getElementById("ruta-ocho-ficha");
  if (!select || !ficha) return;

  const opciones = new Map(Array.from(select.options, opcion => [opcion.value, opcion.textContent.trim()]));
  const titulo = document.getElementById("ruta-ocho-materia");
  const alcance = document.getElementById("ruta-ocho-alcance");
  const anuncio = document.getElementById("ruta-ocho-estado");
  const etapas = [...ficha.querySelectorAll(".ruta-ocho-etapas > li")].map(fila => ({
    titulo: fila.querySelector("h4"),
    actividad: fila.querySelector("p"),
  }));
  const guiada = alcance.textContent;
  const orientativa = "Ejemplo orientativo. Tu cuenta muestra el plan y el contenido disponibles para este perfil.";
  const rutas = new Map([
    ["filosofia", { alcance: guiada, etapas: etapas.map(({titulo, actividad}) => [titulo.textContent, actividad.textContent]) }],
    ["artistica_escenicas", { alcance: guiada, etapas: [
      ["Escena, voz y espacio", "Lee los indicios de una escena y prueba cómo cambia su sentido con la voz, el movimiento y el espacio."],
      ["Composición y recepción", "Compón una acción breve. Observa cómo la interpreta el público y usa esa evidencia para revisar la escena."],
      ["Improvisación y territorio", "Improvisa un giro con una consigna accesible y explora un recurso escénico de tu comunidad."],
      ["Relectura y simulacro", "Retoma una escena, explica qué cambió al revisarla y revisa tus errores del simulacro."],
    ] }],
    ["primaria", { alcance: orientativa, etapas: [
      ["Lectura inicial", "Distingue si la dificultad está en reconocer las palabras o en comprender lo que sucede en la historia."],
      ["Números y operaciones", "Compara dos maneras de resolver un problema y explica qué representa cada cantidad."],
      ["Medida y datos", "Elige una unidad para comparar longitudes y registra los resultados en una tabla."],
      ["Indagación y retroalimentación", "Formula una pregunta que el grupo pueda poner a prueba. Usa sus observaciones para decidir qué enseñar después."],
    ] }],
    ["fisica", { alcance: orientativa, etapas: [
      ["Medición e incertidumbre", "Compara varias mediciones y explica qué diferencias puede distinguir tu instrumento."],
      ["Movimiento y fuerzas", "Interpreta una gráfica de posición y dibuja las fuerzas que actúan sobre el objeto."],
      ["Trabajo y energía", "Explica qué cambia y qué se conserva cuando un objeto se frena."],
      ["Circuitos eléctricos", "Predice cómo cambia la corriente si varía la resistencia y contrasta tu predicción con los datos."],
    ] }],
    ["quimica", { alcance: orientativa, etapas: [
      ["Átomos y periodicidad", "Compara dos elementos y explica qué tendencia ayuda a entender la diferencia."],
      ["Enlace y propiedades", "Relaciona la estructura de dos sustancias con una propiedad que se pueda observar."],
      ["Soluciones y dilución", "Calcula cómo cambia la concentración al añadir agua y explica qué cantidad permanece constante."],
      ["Estequiometría", "Ajusta una ecuación y usa sus proporciones para determinar qué reactivo se agota primero."],
    ] }],
    ["sociales", { alcance: orientativa, etapas: [
      ["Historia y territorio", "Compara un acta con un testimonio y usa un mapa para explicar qué cambia con la escala."],
      ["Participación y desigualdad", "Examina a quién beneficia una decisión colectiva y qué datos faltan para evaluar su alcance."],
      ["Memoria y fuentes", "Contrasta relatos de un mismo hecho y precisa qué sostiene cada registro."],
      ["Investigar y enseñar", "Formula una pregunta sobre un problema del territorio y decide cómo evaluar las explicaciones del curso."],
    ] }],
    ["matematicas", { alcance: orientativa, etapas: [
      ["Números y proporcionalidad", "Compara dos procedimientos y explica qué se conserva cuando cambian las cantidades."],
      ["Álgebra y funciones", "Contrasta una tabla con su modelo y comprueba en qué valores deja de servir."],
      ["Geometría y datos", "Justifica una relación geométrica y revisa qué puede afirmarse con una muestra."],
      ["Modelación y retroalimentación", "Elige un modelo, verifica su resultado y usa el error de un estudiante para planear la siguiente actividad."],
    ] }],
    ["lenguaje", { alcance: orientativa, etapas: [
      ["Lectura y oralidad", "Sustenta una inferencia con pistas del texto y escucha cómo la defiende otra persona."],
      ["Escritura y destinatario", "Revisa un borrador según lo que el lector necesita saber y hacer."],
      ["Literatura y medios", "Compara qué cambia cuando una historia pasa del texto a una imagen o a un relato oral."],
      ["Evaluación del lenguaje", "Escribe una devolución para que el grupo revise cómo sostiene una interpretación."],
    ] }],
    ["preescolar", { alcance: orientativa, etapas: [
      ["Juego y exploración", "Parte de una pregunta de las niñas y los niños para planear una experiencia que puedan transformar."],
      ["Seguimiento y participación", "Recoge evidencia en el juego y ajusta materiales para que más niños puedan intervenir."],
      ["Lenguajes y experiencias", "Relaciona dibujos, gestos y relatos con las ideas que el grupo quiere comunicar."],
      ["Familias y transiciones", "Acuerda qué observaciones compartir para dar continuidad a los aprendizajes al pasar a primero."],
    ] }],
    ["ingles", { alcance: orientativa, etapas: [
      ["Comprensión e interacción", "Interpreta un aviso y formula una pregunta que permita aclarar una condición antes de responder."],
      ["Evaluación y acceso", "Elige evidencias de comprensión y ajusta el canal para que todos puedan mostrar lo aprendido."],
      ["Comunicación intercultural", "Compara testimonios en inglés y atribuye cada relato a quien lo compartió."],
      ["Producción y retroalimentación", "Diseña un intercambio entre dos grupos y usa sus respuestas para ajustar la próxima práctica."],
    ] }],
    ["ciencias", { alcance: orientativa, etapas: [
      ["Indagación y fotosíntesis", "Formula una pregunta sobre la fotosíntesis y decide qué medir para responderla."],
      ["Herencia y ecosistemas", "Usa un modelo para explicar cómo se hereda un rasgo y un diagrama para seguir el flujo de energía en un ecosistema."],
      ["Materia y energía", "Explica una disolución con el modelo de partículas y sigue las transformaciones de energía en el rebote de una pelota."],
      ["Ambiente y evaluación formativa", "Formula una pregunta para el proyecto ambiental escolar. Usa las explicaciones del grupo para decidir qué reforzar."],
    ] }],
    ["tecnologia", { alcance: orientativa, etapas: [
      ["Sistemas y seguridad digital", "Distingue artefactos, procesos y sistemas en el colegio. Decide cómo proteger los datos del grupo."],
      ["Diseño e impacto ambiental", "Prueba un prototipo y compara el impacto de los materiales desde su origen hasta su disposición final."],
      ["Algoritmos y proyectos de aula", "Descompón un problema en pasos y planea cómo probar tu algoritmo con los recursos del colegio."],
      ["Evaluación de procesos y productos", "Revisa la bitácora y el prototipo del grupo. Usa una rúbrica para proponer una mejora."],
    ] }],
    ["educacion_fisica", { alcance: orientativa, etapas: [
      ["Competencia motriz", "Gradúa una tarea de lanzar y recibir para que cada estudiante tenga un reto a su alcance."],
      ["Expresión corporal y convivencia", "Diseña una secuencia sin palabras y acuerda con el grupo cómo responder a una burla."],
      ["Juego, deporte e inclusión", "Ajusta reglas y espacios para que más estudiantes decidan en el juego, con o sin discapacidad."],
      ["Autocuidado y evaluación", "Compara a cada estudiante con su propia marca y usa varias evidencias para retroalimentar."],
    ] }],
  ]);

  let materiaActiva = Array.from(select.options).find(opcion => opcion.defaultSelected)?.value ?? select.options[0]?.value;
  let transicion;
  function mostrarRuta(clave, { animar = true } = {}) {
    const ruta = rutas.get(clave);
    const nombre = opciones.get(clave);
    if (!ruta || !nombre || clave === materiaActiva) return;
    materiaActiva = clave;
    titulo.textContent = nombre;
    alcance.textContent = ruta.alcance;
    etapas.forEach(({ titulo: tituloEtapa, actividad }, indice) => {
      [tituloEtapa.textContent, actividad.textContent] = ruta.etapas[indice];
    });
    if (anuncio) anuncio.textContent = `Ruta de ${nombre}. ${ruta.alcance}`;
    transicion?.cancel();
    if (animar && !movimiento.matches && typeof ficha.animate === "function") {
      transicion = ficha.animate([{ opacity: .86, transform: "translateY(4px)" }, { opacity: 1, transform: "none" }], {
        duration: 240,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
      });
    }
  }

  select.addEventListener("input", () => mostrarRuta(select.value));
  select.addEventListener("change", () => mostrarRuta(select.value));
  window.addEventListener("pageshow", () => mostrarRuta(select.value, { animar: false }));
  movimiento.addEventListener("change", () => { if (movimiento.matches) transicion?.cancel(); });
  if (select.value !== materiaActiva) mostrarRuta(select.value, { animar: false });
  select.disabled = false;
  if (selectorRutas) selectorRutas.hidden = false;
}

prepararSelectorDeRutas();
selectorRuta?.addEventListener("change", cambiarDesdeSelector);
document.querySelectorAll('a[href="#precio-premium"]').forEach(enlace => {
  enlace.addEventListener("click", () => emitirEvento("landing_price_click", {
    source: enlace.closest("header") ? "cabecera" : "portada",
  }));
});

// El contenido permanece visible si no hay animaciones, JavaScript o esta API.
if ("IntersectionObserver" in window) {
  const elementos = [...document.querySelectorAll("[data-reveal], .herramientas > div")];
  const pendientes = new Set(elementos);
  const inicializados = new WeakSet();

  function asentarEntrada(elemento) {
    pendientes.delete(elemento);
    revelar.unobserve(elemento);
    elemento.classList.remove("esta-revelando");
    elemento.classList.add("esta-visto");
    elemento.style.removeProperty("--demora-entrada");
  }

  const revelar = new IntersectionObserver(entradas => {
    const grupos = new Map();
    entradas.sort((a, b) => elementos.indexOf(a.target) - elementos.indexOf(b.target));
    for (const entrada of entradas) {
      const elemento = entrada.target;
      const inicial = !inicializados.has(elemento);
      inicializados.add(elemento);
      if (!pendientes.has(elemento)) continue;
      // El contenido visible al cargar y los bloques ya recorridos quedan en reposo.
      if (entrada.boundingClientRect.bottom <= 0) {
        asentarEntrada(elemento);
        continue;
      }
      if (!entrada.isIntersecting || entrada.intersectionRatio < .12) continue;
      if (inicial || movimiento.matches || elemento.contains(document.activeElement)) {
        asentarEntrada(elemento);
        continue;
      }
      const grupo = elemento.closest(".secuencia, .herramientas, .ruta-ocho-etapas");
      const orden = grupo ? grupos.get(grupo) || 0 : 0;
      if (grupo) grupos.set(grupo, orden + 1);
      // Escalona los hermanos que entran juntos y conserva el ritmo de lectura en móvil.
      elemento.style.setProperty("--demora-entrada", `${Math.min(orden, 3) * 35}ms`);
      pendientes.delete(elemento);
      revelar.unobserve(elemento);
      elemento.classList.add("esta-visto", "esta-revelando");
    }
  }, { threshold: .12 });

  function asentarDestino(hash) {
    const destino = document.getElementById(hash.slice(1));
    if (destino) elementos.filter(elemento => destino.contains(elemento)).forEach(asentarEntrada);
  }
  asentarDestino(location.hash);
  pendientes.forEach(elemento => revelar.observe(elemento));
  document.addEventListener("click", evento => {
    const enlace = evento.target.closest?.('a[href^="#"]');
    if (enlace && !evento.defaultPrevented && !evento.ctrlKey && !evento.metaKey && !evento.shiftKey && !evento.altKey) {
      asentarDestino(enlace.hash);
    }
  });
  window.addEventListener("hashchange", () => asentarDestino(location.hash));

  function terminarEntrada(evento) {
    if (evento.animationName === "entrada-portada" && elementos.includes(evento.target)) asentarEntrada(evento.target);
  }
  document.addEventListener("animationend", terminarEntrada, { passive: true });
  document.addEventListener("animationcancel", terminarEntrada, { passive: true });
  document.addEventListener("focusin", evento => {
    elementos.forEach(elemento => { if (elemento.contains(evento.target)) asentarEntrada(elemento); });
  }, { capture: true, passive: true });
  movimiento.addEventListener("change", () => {
    if (movimiento.matches) elementos.filter(elemento => elemento.classList.contains("esta-revelando")).forEach(asentarEntrada);
  }, { passive: true });

  const secciones = [...document.querySelectorAll("[data-nav-section]")];
  const enlaces = [...document.querySelectorAll("[data-nav]")];
  const visibles = new Set();
  const navegacion = new IntersectionObserver(entradas => {
    entradas.forEach(entrada => entrada.isIntersecting ? visibles.add(entrada.target.id) : visibles.delete(entrada.target.id));
    const actual = secciones.find(seccion => visibles.has(seccion.id));
    enlaces.forEach(enlace => {
      if (actual?.id === enlace.dataset.nav) enlace.setAttribute("aria-current", "location");
      else enlace.removeAttribute("aria-current");
    });
  }, { rootMargin: "-120px 0px -45% 0px", threshold: 0 });
  secciones.forEach(seccion => navegacion.observe(seccion));
}

// La barra móvil complementa los CTA que ya están al alcance.
const pantallaMovil = window.matchMedia("(max-width: 767px)");
const accesoMovil = document.getElementById("acceso-movil") ?? document.querySelector(".acceso-movil");
const cabeceraLanding = document.querySelector(".cabecera");
const portada = document.querySelector(".portada");
const zonasSinBarra = [document.getElementById("premium"), document.querySelector("footer")].filter(Boolean);
const soporteWhatsApp = document.getElementById("soporte-whatsapp");
const controlesPortada = [...(portada?.querySelectorAll("a, button") ?? [])];
const zonasSinSoporte = [...document.querySelectorAll(
  "main a, main button, main input, main select, footer a, [role='alert'], [role='status'], .banner, .vigencia, .medios-wompi, .acceso-movil, .paso-premium, .resumen-cobertura, #caso-pregunta"
)];
let actualizacionMovil = null;
let altoAccesoMovil = 0;
let desplazamientoSoporte = 0;

const gruposSoporte = new Map();
function controlesCercanos(bordeCabecera) {
  if (portada?.getBoundingClientRect().bottom >= innerHeight) return controlesPortada;
  // Agrupar una sola vez al salir de la portada. Los diálogos y la barra fija
  // pueden estar en pantalla aunque su sección quede lejos.
  if (!gruposSoporte.size) for (const control of zonasSinSoporte) {
    const zona = control.closest("main > section, footer, dialog");
    if (!gruposSoporte.has(zona)) gruposSoporte.set(zona, []);
    gruposSoporte.get(zona).push(control);
  }
  const cercanos = [];
  for (const [zona, controles] of gruposSoporte) {
    if (zona?.localName === "dialog") {
      if (!zona.open) continue;
    } else if (zona) {
      const r = zona.getBoundingClientRect();
      // Margen para los 14 px de la animación de entrada.
      if (r.top > innerHeight + 16 || r.bottom < bordeCabecera - 16) continue;
    }
    cercanos.push(...controles);
  }
  return cercanos;
}

function calcularDesplazamientoSoporte(bordeCabecera, enfocado) {
  if (!soporteWhatsApp) return null;
  const caja = soporteWhatsApp.getBoundingClientRect();
  const arribaInicial = caja.top + desplazamientoSoporte;
  const margen = 8;
  const controles = controlesCercanos(bordeCabecera);
  const zonas = [...controles, enfocado].filter(elemento => elemento && elemento !== soporteWhatsApp)
    // Medir un control lejano obligaría a maquetar su sección antes de mostrarla.
    .filter(elemento => elemento.checkVisibility?.({ contentVisibilityAuto: true }) !== false)
    .map(elemento => elemento.getBoundingClientRect())
    .filter(r => r.width && r.height && r.bottom > bordeCabecera && r.top < innerHeight
      && r.left < caja.right + margen && r.right > caja.left - margen)
    .sort((a, b) => b.bottom - a.bottom);
  let arriba = arribaInicial;
  for (const zona of zonas) {
    if (arriba < zona.bottom + margen && arriba + caja.height + margen > zona.top) {
      arriba = zona.top - caja.height - margen;
    }
  }
  return Math.max(0, arribaInicial - Math.max(bordeCabecera + margen, arriba));
}

function actualizarControlesMoviles() {
  actualizacionMovil = null;
  const raiz = document.documentElement;
  const bordeCabecera = Math.ceil(cabeceraLanding?.getBoundingClientRect().height || 0);
  const altoMedido = Math.ceil(accesoMovil?.getBoundingClientRect().height || 0);
  if (altoMedido) altoAccesoMovil = altoMedido;
  const zonaPermitida = pantallaMovil.matches && portada?.getBoundingClientRect().bottom <= 0 && !zonasSinBarra.some(zona => {
    const limites = zona.getBoundingClientRect();
    return limites.top < window.innerHeight && limites.bottom > 0;
  });
  const enfocado = document.activeElement;
  const limitesFoco = zonaPermitida && enfocado?.closest("main") ? enfocado.getBoundingClientRect() : null;
  const tapaFoco = limitesFoco !== null && limitesFoco.top < window.innerHeight
    && limitesFoco.bottom > window.innerHeight - altoAccesoMovil;
  const ocultar = !zonaPermitida || tapaFoco;
  const reserva = ocultar ? 0 : altoAccesoMovil;
  // Leer toda la geometría (incluido el soporte flotante) antes de escribir estilos evita un reflow forzado.
  const nuevoDesplazamiento = accesoMovil ? calcularDesplazamientoSoporte(bordeCabecera, enfocado === document.body ? null : enfocado) : null;
  if (raiz.style.getPropertyValue("--alto-cabecera-landing") !== `${bordeCabecera}px`) {
    raiz.style.setProperty("--alto-cabecera-landing", `${bordeCabecera}px`);
  }
  if (!accesoMovil) return;
  if ((raiz.style.getPropertyValue("--alto-acceso-movil") || "0px") !== `${reserva}px`) {
    raiz.style.setProperty("--alto-acceso-movil", `${reserva}px`);
  }
  const cambioVisibilidad = accesoMovil.hidden !== ocultar;
  if (cambioVisibilidad) {
    accesoMovil.hidden = ocultar;
    programarControlesMoviles();
  }
  if (accesoMovil.dataset.oculto !== String(ocultar)) {
    accesoMovil.dataset.oculto = String(ocultar);
    if (ocultar) accesoMovil.setAttribute("aria-hidden", "true");
    else accesoMovil.removeAttribute("aria-hidden");
  }
  if (nuevoDesplazamiento !== null && nuevoDesplazamiento !== desplazamientoSoporte) {
    soporteWhatsApp.style.setProperty("--desplazamiento-soporte", `${nuevoDesplazamiento}px`);
    desplazamientoSoporte = nuevoDesplazamiento;
  }
}

function programarControlesMoviles() {
  if (actualizacionMovil === null) actualizacionMovil = requestAnimationFrame(actualizarControlesMoviles);
}

document.addEventListener("focusin", programarControlesMoviles);
document.addEventListener("focusout", programarControlesMoviles);
document.addEventListener("toggle", programarControlesMoviles, true);
window.addEventListener("scroll", programarControlesMoviles, { passive: true });
window.addEventListener("resize", programarControlesMoviles, { passive: true });
if ("ResizeObserver" in window) {
  const medidasMoviles = new ResizeObserver(programarControlesMoviles);
  // Una explicación abierta o un cambio de especialidad desplazan los controles
  // aunque el usuario no haga scroll.
  [accesoMovil, cabeceraLanding, portada, document.getElementById("contenido"), ...zonasSinBarra].filter(Boolean)
    .forEach(elemento => medidasMoviles.observe(elemento));
} else {
  // ResizeObserver ya notifica la primera medida y los cambios de tipografía.
  // En navegadores anteriores se necesita una primera medición explícita.
  document.fonts?.ready.then(programarControlesMoviles);
  programarControlesMoviles();
}
if ("IntersectionObserver" in window) {
  const intersecciones = new IntersectionObserver(programarControlesMoviles);
  [portada, ...zonasSinBarra].filter(Boolean).forEach(zona => intersecciones.observe(zona));
}
propagarCampanaEnLanding();
