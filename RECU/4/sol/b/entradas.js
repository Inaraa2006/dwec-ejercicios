/* =====================================================================
   entradas.js · Prueba práctica UD4 · Versión B (proporcionado)
   Compras de entradas de un festival. Se carga ANTES que tus ficheros. No lo modifiques.
   ===================================================================== */
'use strict';

/**
 * @typedef {Object} Entrada
 * @property {string} id
 * @property {string} comprador
 * @property {number} cantidad  - Número de entradas (entero).
 * @property {number} precio    - Euros por entrada.
 * @property {boolean} pagada
 * @property {string} fecha     - ISO AAAA-MM-DD.
 */

/** @type {Entrada[]} */
const entradas = [
  { id: 'E1', comprador: 'Jonay',  cantidad: 2, precio: 12,  pagada: true,  fecha: '2026-11-12' },
  { id: 'E2', comprador: 'Ángela', cantidad: 4, precio: 9.5, pagada: false, fecha: '2026-11-15' },
  { id: 'E3', comprador: 'Jonay',  cantidad: 1, precio: 15,  pagada: false, fecha: '2026-11-09' },
  { id: 'E4', comprador: 'Carmen', cantidad: 6, precio: 8,   pagada: true,  fecha: '2026-11-18' },
  { id: 'E5', comprador: 'Ángela', cantidad: 3, precio: 11,  pagada: true,  fecha: '2026-11-11' },
  { id: 'E6', comprador: 'Carmen', cantidad: 5, precio: 7.5, pagada: false, fecha: '2026-11-20' },
];
