// Prueba UD3 · Versión B · Ejercicio 1
// Nombre y apellidos:
'use strict';

// ===== PARTE A · PREDICE Y JUSTIFICA (antes de ejecutar) =====
// Escribe debajo de cada línea qué muestra la consola y una justificación de una
// línea con el concepto de la unidad que lo explica. Después puedes ejecutarlo.

// P1
console.log('Puerto de la Cruz'.split(' ').length, 'Puerto de la Cruz'.at(-1), 'Puerto de la Cruz'.indexOf('la'));
// Muestra: 4 'z' 10
// Porque: split(' ') separa en 4 palabras, at(-1) toma el último carácter ('z') e indexOf('la') devuelve la posición inicial 10.

// P2
console.log(Math.ceil(-1.2), Math.trunc(-1.8), parseInt('12.9px', 10), Number('12.9px'));
// Muestra: -1 -1 12 NaN
// Porque: ceil redondea hacia +∞ (-1), trunc corta decimales (-1), parseInt lee enteros hasta 'p' (12) y Number exige texto numérico válido (NaN).

// P3
console.log(new Date(2026, 11, 32).getFullYear(), new Date(2026, 11, 32).getMonth());
// Muestra: 2027 0
// Porque: el día 32 de diciembre (mes 11 en base 0) desborda Date y pasa al 1 de enero de 2027 (mes 0).

// P4 (cuatro líneas de salida, en orden)
console.log('1');
setTimeout(() => console.log('2'), 50);
console.log('3');
setTimeout(() => console.log('4'), 0);
// Muestra: 1 / 3 / 4 / 2 (en cuatro líneas)
// Porque: el código síncrono ('1', '3') corre primero y el bucle de eventos atiende los temporizadores vencidos según su turno ('4' con 0 ms antes que '2' con 50 ms).


// ===== PARTE B · COMPLETA LOS HUECOS ① a ⑧ (sin cambiar nada más) =====

const IDIOMA = 'es-ES';
const DESCUENTO = 0.15;
const DIAS_ENVIO = 5;
const MS_POR_DIA = 1000 * 60 * 60 * 24;

const importe = Number(prompt('Importe del pedido (€):', '80'));
const fechaTexto = prompt('Fecha del pedido (AAAA-MM-DD):', '2026-11-18') ?? '';

const anio = Number(fechaTexto.slice(0, 4));
const mes = Number(fechaTexto.slice(5, 7)) - 1;
const dia = Number(fechaTexto.slice(8,10));/* ① */ ;
const fechaPedido = new Date(anio, mes, dia);/* ② */ ; // fecha LOCAL construida con anio, mes y dia

const salida = document.getElementById('salida');

if (  !(importe > 0) || Number.isNaN(fechaPedido.getTime()) ||
  fechaPedido.getFullYear() !== anio ||fechaPedido.getMonth() !== mes ||
  fechaPedido.getDate() !== dia/* ③ */ ) {
  salida.textContent = 'Datos no válidos: revisa el importe y la fecha.';
} else {
  const moneda = new Intl.NumberFormat(IDIOMA, { style: 'currency', currency: 'EUR' }); // UN formateador de euros en IDIOMA
  const formatoFecha = new Intl.DateTimeFormat(IDIOMA, { dateStyle: 'full' });/* ⑤ */ ; // formateador con dateStyle 'long' en IDIOMA

  const entrega = new Date(fechaPedido.getTime()); // copia de la fecha del pedido
  entrega.setDate(entrega.getDate() + DIAS_ENVIO);/* ⑥ */ ; // suma DIAS_ENVIO días a entrega (el mes cambia solo si se pasa)

  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);
  const dias = Math.round((entrega - hoy) / MS_POR_DIA);
  const relativo = new Intl.RelativeTimeFormat(IDIOMA, { numeric: 'auto' }).format(dias, 'day');/* ⑦ */ ; // 'mañana', 'dentro de 12 días', 'hace 2 días'…

  // ⑧ Escribe en los tres párrafos con textContent:
  //   #importe → 'Importe: 80,00 € (con descuento: 68,00 €)'
  //   #entrega → 'Entrega prevista: 23 de noviembre de 2026'
  //   #faltan  → 'Te llega dentro de 12 días'
  // y cambia el título de la pestaña a 'Pedido · ' + el importe con descuento formateado.
  const importeConDescuento = importe * (1 - DESCUENTO);
  const precioOriginalFmt = moneda.format(importe);
  const precioFinalFmt = moneda.format(importeConDescuento);

  document.getElementById('importe').textContent =
    `Importe: ${precioOriginalFmt} (con descuento: ${precioFinalFmt})`;
  document.getElementById('entrega').textContent =
    `Entrega prevista: ${formatoFecha.format(entrega)}`;
  document.getElementById('faltan').textContent = `Te llega ${relativo}`;
  document.title = `Pedido · ${precioFinalFmt}`;

}
