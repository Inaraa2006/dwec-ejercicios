// Recuperación UD3 · Ejercicio 2 f) · Amplía la página
// Cronómetro de estudio
// Nombre y apellidos:
'use strict';

const IDIOMA = 'es-ES';
const CLAVE_TOTAL = 'segundosEstudio';
const TITULO_INICIAL = document.title;

// ---------- Reloj (YA FUNCIONA: no lo modifiques) ----------
const formatoHora = new Intl.DateTimeFormat(IDIOMA, {
  hour: '2-digit', minute: '2-digit', second: '2-digit',
});
const reloj = document.getElementById('reloj');

/**
 * Escribe la hora actual en #reloj.
 * @returns {void}
 */
function pintarReloj() {
  reloj.textContent = formatoHora.format(new Date());
}
pintarReloj();
setInterval(pintarReloj, 1000);

/**
 * Da formato MM:SS a una cantidad de segundos (YA FUNCIONA).
 * @param {number} segundos - Segundos (entero mayor o igual que 0).
 * @returns {string} Tiempo como 'MM:SS'.
 */
function formatearMMSS(segundos) {
  const minutos = String(Math.trunc(segundos / 60)).padStart(2, '0');
  const resto = String(segundos % 60).padStart(2, '0');
  return `${minutos}:${resto}`;
}

// ---------- Cronómetro de estudio (TU TRABAJO) ----------
const crono = document.getElementById('crono');
const total = document.getElementById('total');
let idCrono = null;    // identificador del intervalo del cronómetro (null si está parado)
let transcurridos = 0; // segundos de la sesión en marcha

/**
 * Lee el tiempo total acumulado en segundos desde localStorage (0 si no existe).
 * @returns {number} Segundos acumulados.
 */
function leerTotalGuardado() {
  const guardado = Number(localStorage.getItem(CLAVE_TOTAL));
  return Number.isInteger(guardado) && guardado >= 0 ? guardado : 0;
}

// 1) iniciarCrono()
/**
 * Inicia el cronómetro de estudio si no hay ya uno en marcha.
 * @returns {void}
 */
function iniciarCrono() {
  if (idCrono !== null) {
    return;
  }

  transcurridos = 0;
  const inicial = formatearMMSS(transcurridos);
  crono.textContent = inicial;
  document.title = inicial;

  idCrono = setInterval(() => {
    transcurridos += 1;
    const texto = formatearMMSS(transcurridos);
    crono.textContent = texto;
    document.title = texto;
  }, 1000);
}

// 2) detenerCrono()
/**
 * Detiene el cronómetro si está en marcha, acumula los segundos en localStorage,
 * actualiza #total y restaura el título inicial de la pestaña.
 * @returns {void}
 */
function detenerCrono() {
  if (idCrono === null) {
    return;
  }

  clearInterval(idCrono);
  idCrono = null;

  // Convertimos a Number para sumar numéricamente (localStorage siempre guarda texto)
  const nuevoTotal = leerTotalGuardado() + transcurridos;
  localStorage.setItem(CLAVE_TOTAL, String(nuevoTotal));
  total.textContent = formatearMMSS(nuevoTotal);
  document.title = TITULO_INICIAL;
}

// 3) Al cargar: mostrar en #total el tiempo guardado en localStorage
total.textContent = formatearMMSS(leerTotalGuardado());

// Conexión de los botones (ya está hecha)
document.getElementById('iniciar').addEventListener('click', () => {
  iniciarCrono();
});
document.getElementById('detener').addEventListener('click', () => {
  detenerCrono();
});
