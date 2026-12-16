// SOLUCIÓN · Prueba UD3 · Versión C · Ejercicio 1
'use strict';

// ===== PARTE A · PREDICE Y JUSTIFICA (antes de ejecutar) =====
// Escribe debajo de cada línea qué muestra la consola y una justificación de una
// línea con el concepto de la unidad que lo explica. Después puedes ejecutarlo.

// P1
console.log('Gran Canaria'.toUpperCase().split(' ').at(-1).lastIndexOf('A'), 'IGIC'.repeat(2).length);
// Muestra / porque: 6 8 → split da ['GRAN','CANARIA'], at(-1) toma la última; la última 'A' de 'CANARIA' está en la posición 6 (se cuenta desde 0). repeat(2) da 'IGICIGIC' (8 caracteres).

// P2
console.log(parseInt('12.9kg'), Number('12.9kg'), Math.ceil(-1.2), 0.1 + 0.2 === 0.3);
// Muestra / porque: 12 NaN -1 false → parseInt lee hasta donde puede y se queda con el entero; Number exige que TODO el texto sea número; ceil sube hacia +∞ (-1); 0.1 + 0.2 da 0.30000000000000004 (coma flotante).

// P3
const d1 = new Date(2026, 0, 31);
const d2 = d1;
d2.setMonth(1);
console.log(d1.getMonth(), d1.getDate());
// Muestra / porque: 2 3 → d2 NO es una copia: es la misma fecha (referencia), así que cambiar d2 cambia d1. Además, el 31 de febrero no existe y desborda al 3 de marzo (mes 2).

// P4 (dos líneas de salida, en orden)
let n = 1;
setTimeout(() => console.log('n vale', n), 0);
n = 2;
console.log('fin');
// Muestra / porque: fin / n vale 2 → el temporizador (aunque sea de 0 ms) se ejecuta cuando termina el programa, por el bucle de eventos; para entonces n ya vale 2.

// ===== PARTE B · COMPLETA LOS HUECOS ① a ⑧ (sin cambiar nada más) =====

const IDIOMA = 'es-ES';
const IGIC = 0.07;
const MS_POR_DIA = 1000 * 60 * 60 * 24;

const precioNoche = Number(prompt('Precio por noche sin IGIC (€):', '58'));
const noches = Number(prompt('Número de noches (1 a 30):', '3'));
const fechaTexto = prompt('Fecha de entrada (AAAA-MM-DD):', '2026-12-24') ?? '';

const anio = Number(fechaTexto.slice(0, 4));
const mes = Number(fechaTexto.slice(5, 7)) - 1; // ① // ¡ojo! los meses empiezan en 0
const dia = Number(fechaTexto.slice(8, 10));
const entrada = new Date(anio, mes, dia); // ② // fecha LOCAL construida con anio, mes y dia

const salida = document.getElementById('salida');

// ③ precio positivo, noches enteras 1-30 y fecha sin «desbordar» (2026-02-29 no existe)
if (!(precioNoche > 0) || !Number.isInteger(noches) || noches < 1 || noches > 30
    || entrada.getMonth() !== mes || entrada.getDate() !== dia) {
  salida.textContent = 'Datos no válidos: revisa el precio, las noches y la fecha.';
} else {
  const moneda = new Intl.NumberFormat(IDIOMA, { style: 'currency', currency: 'EUR' }); // ④ // UN formateador de euros en IDIOMA
  const formatoFecha = new Intl.DateTimeFormat(IDIOMA, { weekday: 'long', day: 'numeric', month: 'long' }); // ⑤ // día de la semana, día y mes en IDIOMA: 'jueves, 24 de diciembre'

  const salidaApto = new Date(entrada); // ⑥ (también: new Date(entrada.getTime())) // una COPIA de entrada (no la misma fecha)...
  salidaApto.setDate(salidaApto.getDate() + noches); // ...a la que se suman las noches

  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);
  const dias = Math.round((entrada - hoy) / MS_POR_DIA);
  const relativo = new Intl.RelativeTimeFormat(IDIOMA, { numeric: 'auto' }).format(dias, 'day'); // ⑦ // 'mañana', 'dentro de 37 días', 'hoy'…

  // ⑧ Escribe en los tres párrafos con textContent:
  //   #importe  → 'Total: 174,00 € (con IGIC: 186,18 €)'
  //   #estancia → 'Del jueves, 24 de diciembre al domingo, 27 de diciembre (3 noches)'
  //   #faltan   → 'Tu estancia empieza dentro de 37 días'
  // y cambia el título de la pestaña a 'Reserva · ' + el total con IGIC formateado.
  const total = precioNoche * noches;
  const conIgic = moneda.format(total * (1 + IGIC));
  document.getElementById('importe').textContent = `Total: ${moneda.format(total)} (con IGIC: ${conIgic})`;
  document.getElementById('estancia').textContent =
    `Del ${formatoFecha.format(entrada)} al ${formatoFecha.format(salidaApto)} (${noches} noches)`;
  document.getElementById('faltan').textContent = `Tu estancia empieza ${relativo}`;
  document.title = `Reserva · ${conIgic}`;
}
