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

// a) formatearMMSS(segundos)


// b) iniciarCrono()


// c) Al cargar: mostrar en #completados el valor guardado en localStorage


// Conexión del botón (ya está hecha: «cuando hagan clic, ejecuta iniciarCrono»)
document.getElementById('iniciar').addEventListener('click', () => {
  iniciarCrono();
});


// ---------- d) PARA SOBRESALIENTE ----------
const saludo = document.getElementById('saludo');
const ultima = document.getElementById('ultima');

// d1) Saludo con el parámetro `nombre` de la URL


// d2) Guardar y mostrar la último crono (objeto JSON en la clave 'ultimoCrono')


// d3) Borrar historial (la conexión con el botón ya está hecha)
document.getElementById('borrar').addEventListener('click', () => {
  borrarHistorial();
});
