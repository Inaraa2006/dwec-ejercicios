// Prueba UD3 · Versión B · Ejercicio 3
// Nombre y apellidos:
'use strict';

const IDIOMA = 'es-ES';
const TITULO_INICIAL = document.title;

// ---------- Reloj (YA FUNCIONA: no lo modifiques) ----------
const formatoHora = new Intl.DateTimeFormat(IDIOMA, {
  hour: '2-digit', minute: '2-digit', second: '2-digit',
});
const reloj = document.getElementById('reloj');

function pintarReloj() {
  reloj.textContent = formatoHora.format(new Date());
}
pintarReloj();
setInterval(pintarReloj, 1000);

// ---------- Cronómetro (TU TRABAJO) ----------
const crono = document.getElementById('crono');
const completados = document.getElementById('completados');
let idCrono = null; // identificador del intervalo del cronómetro

const CLAVE_COMPLETADOS = 'cronosCompletados';
const CLAVE_ULTIMO = 'ultimoCrono';

/**
 * Convierte un número de segundos al formato MM:SS.
 * @param {number} segundos
 * @returns {string}
 */
// a) formatearMMSS(segundos)
function formatearMMSS(segundos) {
  const total = Math.max(0, Math.trunc(segundos));
  const minutos = Math.trunc(total / 60);
  const segs = total % 60;
  return `${String(minutos).padStart(2, '0')}:${String(segs).padStart(2, '0')}`;
}

/**
 * Lee el contador guardado en localStorage (0 si no existe o no es válido).
 * @returns {number}
 */
function leerCompletados() {
  const valor = Number(localStorage.getItem(CLAVE_COMPLETADOS));
  return Number.isInteger(valor) && valor >= 0 ? valor : 0;
}

/**
 * Inicia o reinicia el cronómetro con límite desde ?limite= en la URL (20 por defecto).
 */
// b) iniciarCrono()
function iniciarCrono() {
  const params = new URLSearchParams(window.location.search);
  const limiteLeido = Number(params.get('limite'));
  const limite = Number.isInteger(limiteLeido) && limiteLeido > 0 ? limiteLeido : 20;

  // Cancela el intervalo anterior si ya había uno en marcha
  if (idCrono !== null) {
    clearInterval(idCrono);
    idCrono = null;
  }

  let segundos = 0;
  crono.textContent = formatearMMSS(0);

  idCrono = setInterval(() => {
    segundos += 1;

    if (segundos < limite) {
      const texto = formatearMMSS(segundos);
      crono.textContent = texto;
      document.title = `⏱ ${texto}`;
      return;
    }

    // Al llegar al límite: limpia intervalo, avisa, restaura título y persiste
    clearInterval(idCrono);
    idCrono = null;
    crono.textContent = `¡Límite! ${formatearMMSS(segundos)}`;
    document.title = TITULO_INICIAL;

    const totalCompletados = leerCompletados() + 1;
    localStorage.setItem(CLAVE_COMPLETADOS, String(totalCompletados));
    completados.textContent = String(totalCompletados);

    localStorage.setItem(
      CLAVE_ULTIMO,
      JSON.stringify({
        duracion: limite,
        fechaHora: new Date().toISOString(),
      })
    );
    mostrarUltima();
  }, 1000);
}

// c) Al cargar: mostrar en #completados el valor guardado en localStorage
completados.textContent = String(leerCompletados());

// Conexión del botón (ya está hecha: «cuando hagan clic, ejecuta iniciarCrono»)
document.getElementById('iniciar').addEventListener('click', () => {
  iniciarCrono();
});


// ---------- d) PARA SOBRESALIENTE ----------
const saludo = document.getElementById('saludo');
const ultima = document.getElementById('ultima');

// d1) Saludo con el parámetro `nombre` de la URL
// textContent escribe el texto literal y NO interpreta etiquetas HTML como <b>Ada</b>.
const nombreParam = new URLSearchParams(window.location.search).get('nombre');
if (nombreParam && nombreParam.trim() !== '') {
  saludo.textContent = `Cronometrando a ${nombreParam.trim()}`;
}

/**
 * Lee y muestra el último crono guardado en localStorage ('—' si no hay o está corrupto).
 */
// d2) Guardar y mostrar el último crono (objeto JSON en la clave 'ultimoCrono')
function mostrarUltima() {
  const raw = localStorage.getItem(CLAVE_ULTIMO);
  if (!raw) {
    ultima.textContent = '—';
    return;
  }

  try {
    const dato = JSON.parse(raw);
    if (!dato || typeof dato.duracion !== 'number' || typeof dato.fechaHora !== 'string') {
      ultima.textContent = '—';
      return;
    }

    const fecha = new Date(dato.fechaHora);
    if (Number.isNaN(fecha.getTime())) {
      ultima.textContent = '—';
      return;
    }

    const duracionStr = formatearMMSS(dato.duracion);
    const fechaStr = new Intl.DateTimeFormat(IDIOMA, {
      dateStyle: 'long',
      timeStyle: 'short',
    }).format(fecha);

    ultima.textContent = `${duracionStr}, el ${fechaStr}`;
  } catch {
    ultima.textContent = '—';
  }
}

mostrarUltima();

/**
 * Borra solo las claves del cronómetro en localStorage y restablece la vista.
 */
// d3) Borrar historial (la conexión con el botón ya está hecha)
function borrarHistorial() {
  localStorage.removeItem(CLAVE_COMPLETADOS);
  localStorage.removeItem(CLAVE_ULTIMO);
  completados.textContent = '0';
  ultima.textContent = '—';
}

document.getElementById('borrar').addEventListener('click', () => {
  borrarHistorial();
});
