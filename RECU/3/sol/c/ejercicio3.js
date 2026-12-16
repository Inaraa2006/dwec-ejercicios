// SOLUCIÓN · Prueba UD3 · Versión C · Ejercicio 3
'use strict';

const IDIOMA = 'es-ES';
const TITULO_INICIAL = document.title;

// ---------- Reloj (dado) ----------
const formatoHora = new Intl.DateTimeFormat(IDIOMA, {
  hour: '2-digit', minute: '2-digit', second: '2-digit',
});
const reloj = document.getElementById('reloj');

function pintarReloj() {
  reloj.textContent = formatoHora.format(new Date());
}
pintarReloj();
setInterval(pintarReloj, 1000);

// ---------- Temporizador de descanso ----------
const cuenta = document.getElementById('cuenta');
const completados = document.getElementById('completados');
let idDescanso = null;
let restantes = 0;

/**
 * Formatea una cantidad de segundos como MM:SS.
 * @param {number} segundos - Segundos (entero, >= 0).
 * @returns {string} Texto con el formato MM:SS, p. ej. '01:05'.
 */
function formatearMMSS(segundos) {
  const mm = String(Math.trunc(segundos / 60)).padStart(2, '0');
  const ss = String(segundos % 60).padStart(2, '0');
  return `${mm}:${ss}`;
}

/**
 * Lee el contador de descansos completados de localStorage.
 * @returns {number} Descansos completados (0 si no hay o es inválido).
 */
function leerCompletados() {
  const n = Number(localStorage.getItem('descansosCompletados'));
  return Number.isInteger(n) && n >= 0 ? n : 0;
}

/**
 * Lee los minutos del parámetro `minutos` de la URL y los pasa a segundos
 * (1 minuto si falta o no es válido).
 * @returns {number} Segundos del descanso (entero positivo).
 */
function leerSegundosURL() {
  const minutos = Number(new URLSearchParams(location.search).get('minutos') ?? 1);
  const segundos = Math.round(minutos * 60);
  return Number.isFinite(minutos) && minutos > 0 && minutos <= 60 && segundos > 0 ? segundos : 60;
}

/**
 * Inicia (o reinicia) el temporizador de descanso.
 */
function iniciarDescanso() {
  clearInterval(idDescanso); // si ya había uno en marcha, se cancela
  restantes = leerSegundosURL();
  const total0 = restantes;

  cuenta.textContent = formatearMMSS(restantes);
  document.title = `⌛ ${formatearMMSS(restantes)}`;

  idDescanso = setInterval(() => {
    restantes -= 1;
    if (restantes > 0) {
      cuenta.textContent = formatearMMSS(restantes);
      document.title = `⌛ ${formatearMMSS(restantes)}`;
    } else {
      clearInterval(idDescanso);
      idDescanso = null;
      cuenta.textContent = '¡Descanso terminado!';
      document.title = TITULO_INICIAL;
      const total = leerCompletados() + 1;
      localStorage.setItem('descansosCompletados', String(total));
      completados.textContent = total;
      guardarUltimo(total0); // e2
    }
  }, 1000);
}

/**
 * Detiene el temporizador en marcha (si lo hay) sin contarlo como completado.
 */
function detenerDescanso() {
  if (idDescanso === null) {
    return; // no hay nada en marcha
  }
  clearInterval(idDescanso);
  idDescanso = null;
  cuenta.textContent = `Detenido en ${formatearMMSS(restantes)}`;
  document.title = TITULO_INICIAL;
}

// d) Al cargar
completados.textContent = leerCompletados();

document.getElementById('iniciar').addEventListener('click', () => {
  iniciarDescanso();
});
document.getElementById('detener').addEventListener('click', () => {
  detenerDescanso();
});


// ---------- e) PARA SOBRESALIENTE ----------
const saludo = document.getElementById('saludo');
const ultimo = document.getElementById('ultimo');
const formatoFechaHora = new Intl.DateTimeFormat(IDIOMA, { dateStyle: 'short', timeStyle: 'short' });

// e1) Saludo seguro con el parámetro `nombre`
const nombre = new URLSearchParams(location.search).get('nombre')?.trim();
if (nombre) {
  saludo.textContent = `Buen descanso, ${nombre}`; // textContent: '<i>Ada</i>' se ve literal, no se interpreta como HTML
}

/**
 * Guarda en localStorage el último descanso completado como JSON.
 * @param {number} segundos - Duración en segundos.
 */
function guardarUltimo(segundos) {
  try {
    localStorage.setItem('ultimoDescanso', JSON.stringify({ segundos: segundos, fecha: new Date().toISOString() }));
  } catch (error) {
    console.error('No se pudo guardar', error);
  }
  mostrarUltimo();
}

/**
 * Lee 'ultimoDescanso' y lo muestra en #ultimo ('—' si no hay datos o están corruptos).
 */
function mostrarUltimo() {
  try {
    const datos = JSON.parse(localStorage.getItem('ultimoDescanso'));
    if (datos === null || !Number.isInteger(datos.segundos)) {
      ultimo.textContent = '—';
      return;
    }
    const fecha = new Date(datos.fecha); // la fecha vuelve como texto ISO: hay que reconstruirla
    ultimo.textContent = `${formatearMMSS(datos.segundos)} · ${formatoFechaHora.format(fecha)}`;
  } catch (error) {
    console.warn('Historial corrupto', error);
    ultimo.textContent = '—';
  }
}

/**
 * e3) Borra solo las claves de esta página y deja la vista como recién cargada.
 */
function borrarHistorial() {
  localStorage.removeItem('descansosCompletados');
  localStorage.removeItem('ultimoDescanso');
  completados.textContent = 0;
  ultimo.textContent = '—';
}

mostrarUltimo();

document.getElementById('borrar').addEventListener('click', () => {
  borrarHistorial();
});
