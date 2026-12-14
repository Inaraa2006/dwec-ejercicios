// Prueba UD3 · Versión A · Ejercicio 3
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

// ---------- Cuenta atrás (TU TRABAJO) ----------
const cuenta = document.getElementById('cuenta');
const completadas = document.getElementById('completadas');
let idCuenta = null; // identificador del intervalo de la cuenta atrás

const formatoFechaHora = new Intl.DateTimeFormat(IDIOMA, {
  dateStyle: 'long',
  timeStyle: 'short',
});

// a) formatearMMSS(segundos)
/**
 * Formatea una cantidad de segundos enteros en formato MM:SS.
 * @param {number} segundos - Segundos totales restantes.
 * @returns {string} Tiempo formateado como MM:SS.
 */
function formatearMMSS(segundos) {
  const total = Math.max(0, Math.trunc(segundos));
  const minutos = Math.trunc(total / 60);
  const restoSegundos = total % 60;

  return `${String(minutos).padStart(2, '0')}:${String(restoSegundos).padStart(2, '0')}`;
}

/**
 * Lee el número de completadas desde localStorage (0 si no existe).
 * @returns {number} Cantidad de cuentas completadas.
 */
function leerCompletadas() {
  const valor = Number(localStorage.getItem('cuentasCompletadas'));
  return Number.isInteger(valor) && valor >= 0 ? valor : 0;
}

// b) iniciarCuenta()
/**
 * Inicia o reinicia la cuenta atrás según el parámetro `segundos` de la URL.
 * @returns {void}
 */
function iniciarCuenta() {
  if (idCuenta !== null) {
    clearInterval(idCuenta);
    idCuenta = null;
  }

  const params = new URLSearchParams(window.location.search);
  const paramSegundos = Number(params.get('segundos'));
  const duracionInicial = Number.isInteger(paramSegundos) && paramSegundos > 0
    ? paramSegundos
    : 30;

  let restantes = duracionInicial;
  cuenta.textContent = formatearMMSS(restantes);
  document.title = ` ${formatearMMSS(restantes)} · ${TITULO_INICIAL}`;

  idCuenta = setInterval(() => {
    restantes -= 1;

    if (restantes <= 0) {
      clearInterval(idCuenta);
      idCuenta = null;
      cuenta.textContent = '¡Tiempo!';
      document.title = TITULO_INICIAL;

      const nuevasCompletadas = leerCompletadas() + 1;
      localStorage.setItem('cuentasCompletadas', String(nuevasCompletadas));
      completadas.textContent = String(nuevasCompletadas);

      const registro = {
        duracion: duracionInicial,
        fechaHora: new Date().toISOString(),
      };
      localStorage.setItem('ultimaCuenta', JSON.stringify(registro));
      mostrarUltima();
      return;
    }

    const textoTiempo = formatearMMSS(restantes);
    cuenta.textContent = textoTiempo;
    document.title = `⏳ ${textoTiempo} · ${TITULO_INICIAL}`;
  }, 1000);
}

// c) Al cargar: mostrar en #completadas el valor guardado en localStorage
completadas.textContent = String(leerCompletadas());

// Conexión del botón (ya está hecha: «cuando hagan clic, ejecuta iniciarCuenta»)
document.getElementById('iniciar').addEventListener('click', () => {
  iniciarCuenta();
});

// ---------- d) PARA SOBRESALIENTE ----------
const saludo = document.getElementById('saludo');
const ultima = document.getElementById('ultima');

// d1) Saludo con el parámetro `nombre` de la URL
const paramsUrl = new URLSearchParams(window.location.search);
const nombreParam = (paramsUrl.get('nombre') ?? '').trim();
if (nombreParam.length > 0) {
  // textContent inserta el texto literal sin interpretar etiquetas HTML como <b>...</b>
  saludo.textContent = `¡Ánimo, ${nombreParam}!`;
}

// d2) Guardar y mostrar la última cuenta (objeto JSON en la clave 'ultimaCuenta')
/**
 * Lee y muestra en #ultima el último registro guardado o `—` si no hay datos o falla el JSON.
 * @returns {void}
 */
function mostrarUltima() {
  const raw = localStorage.getItem('ultimaCuenta');
  if (!raw) {
    ultima.textContent = '—';
    return;
  }

  try {
    const datos = JSON.parse(raw);
    if (
      typeof datos !== 'object' ||
      datos === null ||
      typeof datos.duracion !== 'number' ||
      typeof datos.fechaHora !== 'string'
    ) {
      ultima.textContent = '—';
      return;
    }

    const fecha = new Date(datos.fechaHora);
    if (Number.isNaN(fecha.getTime())) {
      ultima.textContent = '—';
      return;
    }

    ultima.textContent = `${formatearMMSS(datos.duracion)}, el ${formatoFechaHora.format(fecha)}`;
  } catch {
    ultima.textContent = '—';
  }
}

mostrarUltima();

// d3) Borrar historial (la conexión con el botón ya está hecha)
/**
 * Elimina las claves del historial en localStorage y restablece la vista inicial.
 * @returns {void}
 */
function borrarHistorial() {
  localStorage.removeItem('cuentasCompletadas');
  localStorage.removeItem('ultimaCuenta');
  completadas.textContent = '0';
  ultima.textContent = '—';
}

document.getElementById('borrar').addEventListener('click', () => {
  borrarHistorial();
});
