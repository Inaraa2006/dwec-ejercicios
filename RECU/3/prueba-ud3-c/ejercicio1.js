// Prueba UD3 · Versión C · Ejercicio 1
// Nombre y apellidos:
'use strict';

// ===== PARTE A · PREDICE Y JUSTIFICA (antes de ejecutar) =====
// Escribe debajo de cada línea qué muestra la consola y una justificación de una
// línea con el concepto de la unidad que lo explica. Después puedes ejecutarlo.

// P1
console.log('Gran Canaria'.toUpperCase().split(' ').at(-1).lastIndexOf('A'), 'IGIC'.repeat(2).length);
// Muestra:
// Porque:

// P2
console.log(parseInt('12.9kg'), Number('12.9kg'), Math.ceil(-1.2), 0.1 + 0.2 === 0.3);
// Muestra:
// Porque:

// P3
const d1 = new Date(2026, 0, 31);
const d2 = d1;
d2.setMonth(1);
console.log(d1.getMonth(), d1.getDate());
// Muestra:
// Porque:

// P4 (dos líneas de salida, en orden)
let n = 1;
setTimeout(() => console.log('n vale', n), 0);
n = 2;
console.log('fin');
// Muestra:
// Porque:

// ===== PARTE B · COMPLETA LOS HUECOS ① a ⑧ (sin cambiar nada más) =====

const IDIOMA = 'es-ES';
const IGIC = 0.07;
const MS_POR_DIA = 1000 * 60 * 60 * 24;

const precioNoche = Number(prompt('Precio por noche sin IGIC (€):', '58'));
const noches = Number(prompt('Número de noches (1 a 30):', '3'));
const fechaTexto = prompt('Fecha de entrada (AAAA-MM-DD):', '2026-12-24') ?? '';

const anio = Number(fechaTexto.slice(0, 4));
const mes = /* ① */ ; // ¡ojo! los meses empiezan en 0
const dia = Number(fechaTexto.slice(8, 10));
const entrada = /* ② */ ; // fecha LOCAL construida con anio, mes y dia

const salida = document.getElementById('salida');

if ( /* ③ */ ) {
  salida.textContent = 'Datos no válidos: revisa el precio, las noches y la fecha.';
} else {
  const moneda = /* ④ */ ; // UN formateador de euros en IDIOMA
  const formatoFecha = /* ⑤ */ ; // día de la semana, día y mes en IDIOMA: 'jueves, 24 de diciembre'

  const salidaApto = /* ⑥ */ ; // una COPIA de entrada (no la misma fecha)...
  salidaApto.setDate(salidaApto.getDate() + noches); // ...a la que se suman las noches

  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);
  const dias = Math.round((entrada - hoy) / MS_POR_DIA);
  const relativo = /* ⑦ */ ; // 'mañana', 'dentro de 37 días', 'hoy'…

  // ⑧ Escribe en los tres párrafos con textContent:
  //   #importe  → 'Total: 174,00 € (con IGIC: 186,18 €)'
  //   #estancia → 'Del jueves, 24 de diciembre al domingo, 27 de diciembre (3 noches)'
  //   #faltan   → 'Tu estancia empieza dentro de 37 días'
  // y cambia el título de la pestaña a 'Reserva · ' + el total con IGIC formateado.

}
