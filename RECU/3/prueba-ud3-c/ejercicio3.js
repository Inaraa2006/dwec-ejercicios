// Prueba UD3 · Versión C · Ejercicio 3
// Nombre y apellidos: Inara Mendoza Acosta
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

// ---------- Temporizador de descanso (TU TRABAJO) ----------
const cuenta = document.getElementById('cuenta');
const completados = document.getElementById('completados');
let idDescanso = null; // identificador del intervalo del temporizador
let restantes = 0;     // segundos que quedan del descanso en marcha

const CLAVE_COMPLETADOS = 'descansosCompletados';
const CLAVE_ULTIMO = 'ultimoDescanso';

/**
 * Convierte un número de segundos no negativos al formato MM:SS.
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
 * Obtiene la duración inicial en segundos desde ?minutos= en la URL.
 * Si falta, no es número en (0, 60] o da 0 segundos, devuelve 60 (1 minuto).
 * @returns {number}
 */
function leerDuracionInicial() {
  const params = new URLSearchParams(window.location.search);
  const raw = params.get('minutos');
  if (raw === null || raw.trim() === '') {
    return 60;
  }

  const minutos = Number(raw);
  if (!Number.isFinite(minutos) || minutos <= 0 || minutos > 60) {
    return 60;
  }

  const segundos = Math.round(minutos * 60);
  return segundos > 0 ? segundos : 60;
}

/**
 * Lee el contador de descansos completados desde localStorage (0 si no existe).
 * @returns {number}
 */
function leerCompletados() {
  const n = Number(localStorage.getItem(CLAVE_COMPLETADOS));
  return Number.isInteger(n) && n >= 0 ? n : 0;
}

/**
 * Inicia o reinicia la cuenta atrás del descanso usando la variable `restantes`.
 */
// b) iniciarDescanso()
function iniciarDescanso() {
  // Cancela cualquier intervalo previo para que pulsar dos veces no duplique velocidad
  if (idDescanso !== null) {
    clearInterval(idDescanso);
    idDescanso = null;
  }

  const duracionTotal = leerDuracionInicial();
  restantes = duracionTotal;

  cuenta.textContent = formatearMMSS(restantes);
  document.title = `⌛ ${formatearMMSS(restantes)}`;

  idDescanso = setInterval(() => {
    restantes -= 1;

    if (restantes > 0) {
      const mmss = formatearMMSS(restantes);
      cuenta.textContent = mmss;
      document.title = `⌛ ${mmss}`;
      return;
    }

    // Llega a 0: detiene intervalo, avisa, restaura título y persiste en localStorage
    clearInterval(idDescanso);
    idDescanso = null;
    restantes = 0;

    cuenta.textContent = '¡Descanso terminado!';
    document.title = TITULO_INICIAL;

    const nuevoTotal = leerCompletados() + 1;
    localStorage.setItem(CLAVE_COMPLETADOS, String(nuevoTotal));
    completados.textContent = String(nuevoTotal);

    localStorage.setItem(
      CLAVE_ULTIMO,
      JSON.stringify({
        duracion: duracionTotal,
        fechaHora: new Date().toISOString(),
      })
    );
    mostrarUltimo();
  }, 1000);
}

/**
 * Detiene el temporizador si está en marcha, muestra lo que quedaba y restaura el título.
 * No incrementa el contador de completados.
 */
// c) detenerDescanso()
function detenerDescanso() {
  if (idDescanso === null) {
    return;
  }

  clearInterval(idDescanso);
  idDescanso = null;
  document.title = TITULO_INICIAL;
  cuenta.textContent = `Detenido en ${formatearMMSS(restantes)}`;
}

// d) Al cargar: mostrar en #completados el valor guardado en localStorage
completados.textContent = String(leerCompletados());

// Conexión de los botones (ya está hecha)
document.getElementById('iniciar').addEventListener('click', () => {
  iniciarDescanso();
});
document.getElementById('detener').addEventListener('click', () => {
  detenerDescanso();
});


// ---------- e) PARA SOBRESALIENTE ----------
const saludo = document.getElementById('saludo');
const ultimo = document.getElementById('ultimo');

// e1) Saludo con el parámetro `nombre` de la URL
// Usamos textContent porque inserta el texto tal cual y no interpreta HTML (p. ej. <i>Ada</i> se ve literal).
const nombreParam = new URLSearchParams(window.location.search).get('nombre');
if (nombreParam && nombreParam.trim() !== '') {
  saludo.textContent = `Buen descanso, ${nombreParam.trim()}`;
}

/**
 * Lee y muestra en #ultimo el último descanso guardado ('—' si no existe o está corrupto).
 */
// e2) Guardar y mostrar el último descanso (objeto JSON en la clave 'ultimoDescanso')
function mostrarUltimo() {
  const crudo = localStorage.getItem(CLAVE_ULTIMO);
  if (!crudo) {
    ultimo.textContent = '—';
    return;
  }

  try {
    const registro = JSON.parse(crudo);
    if (
      !registro ||
      typeof registro.duracion !== 'number' ||
      typeof registro.fechaHora !== 'string'
    ) {
      ultimo.textContent = '—';
      return;
    }

    const fecha = new Date(registro.fechaHora);
    if (Number.isNaN(fecha.getTime())) {
      ultimo.textContent = '—';
      return;
    }

    const duracionFmt = formatearMMSS(registro.duracion);
    const fechaFmt = new Intl.DateTimeFormat(IDIOMA, {
      dateStyle: 'short',
      timeStyle: 'short',
    }).format(fecha);

    ultimo.textContent = `${duracionFmt} · ${fechaFmt}`;
  } catch {
    // Si el JSON está malformado (p. ej. falta una llave), no rompe la ejecución
    ultimo.textContent = '—';
  }
}

mostrarUltimo();

/**
 * Elimina solo las claves descansosCompletados y ultimoDescanso y restaura la vista.
 */
// e3) Borrar historial (la conexión con el botón ya está hecha)
function borrarHistorial() {
  localStorage.removeItem(CLAVE_COMPLETADOS);
  localStorage.removeItem(CLAVE_ULTIMO);
  completados.textContent = '0';
  ultimo.textContent = '—';
}

document.getElementById('borrar').addEventListener('click', () => {
  borrarHistorial();
});
