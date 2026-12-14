// Prueba UD3 · Versión B · Ejercicio 1
// Nombre y apellidos:
'use strict';

// ===== PARTE A · PREDICE Y JUSTIFICA (antes de ejecutar) =====
// Escribe debajo de cada línea qué muestra la consola y una justificación de una
// línea con el concepto de la unidad que lo explica. Después puedes ejecutarlo.

// P1
console.log('Puerto de la Cruz'.split(' ').length, 'Puerto de la Cruz'.at(-1), 'Puerto de la Cruz'.indexOf('la'));
// Muestra:
// Porque:

// P2
console.log(Math.ceil(-1.2), Math.trunc(-1.8), parseInt('12.9px', 10), Number('12.9px'));
// Muestra:
// Porque:

// P3
console.log(new Date(2026, 11, 32).getFullYear(), new Date(2026, 11, 32).getMonth());
// Muestra:
// Porque:

// P4 (cuatro líneas de salida, en orden)
console.log('1');
setTimeout(() => console.log('2'), 50);
console.log('3');
setTimeout(() => console.log('4'), 0);
// Muestra:
// Porque:

// ===== PARTE B · COMPLETA LOS HUECOS ① a ⑧ (sin cambiar nada más) =====

const IDIOMA = 'es-ES';
const DESCUENTO = 0.15;
const DIAS_ENVIO = 5;
const MS_POR_DIA = 1000 * 60 * 60 * 24;

const importe = Number(prompt('Importe del pedido (€):', '80'));
const fechaTexto = prompt('Fecha del pedido (AAAA-MM-DD):', '2026-11-18') ?? '';

const anio = Number(fechaTexto.slice(0, 4));
const mes = Number(fechaTexto.slice(5, 7)) - 1;
const dia = /* ① */ ;
const fechaPedido = /* ② */ ; // fecha LOCAL construida con anio, mes y dia

const salida = document.getElementById('salida');

if ( /* ③ */ ) {
  salida.textContent = 'Datos no válidos: revisa el importe y la fecha.';
} else {
  const moneda = /* ④ */ ; // UN formateador de euros en IDIOMA
  const formatoFecha = /* ⑤ */ ; // formateador con dateStyle 'long' en IDIOMA

  const entrega = new Date(fechaPedido.getTime()); // copia de la fecha del pedido
  /* ⑥ */ ; // suma DIAS_ENVIO días a entrega (el mes cambia solo si se pasa)

  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);
  const dias = Math.round((entrega - hoy) / MS_POR_DIA);
  const relativo = /* ⑦ */ ; // 'mañana', 'dentro de 12 días', 'hace 2 días'…

  // ⑧ Escribe en los tres párrafos con textContent:
  //   #importe → 'Importe: 80,00 € (con descuento: 68,00 €)'
  //   #entrega → 'Entrega prevista: 23 de noviembre de 2026'
  //   #faltan  → 'Te llega dentro de 12 días'
  // y cambia el título de la pestaña a 'Pedido · ' + el importe con descuento formateado.

}
