// Prueba UD3 · Versión C · Ejercicio 3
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

// ---------- Temporizador de descanso (TU TRABAJO) ----------
const cuenta = document.getElementById('cuenta');
const completados = document.getElementById('completados');
let idDescanso = null; // identificador del intervalo del temporizador
let restantes = 0;     // segundos que quedan del descanso en marcha

// a) formatearMMSS(segundos)


// b) iniciarDescanso()


// c) detenerDescanso()


// d) Al cargar: mostrar en #completados el valor guardado en localStorage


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


// e2) Guardar y mostrar el último descanso (objeto JSON en la clave 'ultimoDescanso')


// e3) Borrar historial (la conexión con el botón ya está hecha)
document.getElementById('borrar').addEventListener('click', () => {
  borrarHistorial();
});
