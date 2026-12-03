/* =====================================================================
   alquileres.js · Prueba práctica UD4 · Versión A (proporcionado)
   Alquiler de bicicletas. Se carga ANTES que tus ficheros. No lo modifiques.
   ===================================================================== */
'use strict';

/**
 * @typedef {Object} Alquiler
 * @property {string} id
 * @property {string} cliente
 * @property {number} horas       - Horas de alquiler (entero).
 * @property {number} precioHora  - Euros por hora.
 * @property {boolean} pagado
 * @property {string} fecha       - ISO AAAA-MM-DD.
 */

/** @type {Alquiler[]} */
const alquileres = [
  { id: 'A1', cliente: 'Nayra',  horas: 2, precioHora: 8,   pagado: true,  fecha: '2026-11-03' },
  { id: 'A2', cliente: 'Álvaro', horas: 4, precioHora: 7.5, pagado: false, fecha: '2026-11-05' },
  { id: 'A3', cliente: 'Nayra',  horas: 1, precioHora: 10,  pagado: false, fecha: '2026-10-30' },
  { id: 'A4', cliente: 'Bruno',  horas: 6, precioHora: 6,   pagado: true,  fecha: '2026-11-08' },
  { id: 'A5', cliente: 'Álvaro', horas: 3, precioHora: 9,   pagado: true,  fecha: '2026-11-01' },
  { id: 'A6', cliente: 'Bruno',  horas: 5, precioHora: 6.5, pagado: false, fecha: '2026-11-10' },
];
