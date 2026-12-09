'use strict';

const importeReserva = (reserva) => reserva.noches * reserva.precioNoche;

// a) crearCodigo(prefijo) — closure
// Devuelve una función que, cada vez que se llama, genera códigos como
// 'RES-01', 'RES-02'... (2 cifras con padStart). Dos códigos creados por
// separado tienen cuentas independientes. Incluye JSDoc.

/**
 * @param {string} prefijo
 * @returns {() => string}
 */

function crearCodigo(prefijo) {
    let contador = 0;
    return () => {
        contador += 1;
        return `${prefijo}-${String(contador).padStart(2, '0')}`;
    }
}



// b) sumarHasta(n) — recursiva (sin bucles)
// Suma los enteros desde 1 hasta n (si n <= 0, devuelve 0).
// Indica en un comentario cuál es el caso base. Incluye JSDoc.

/**
 * @param {number} n
 * @returns {number}
 */

function sumarHasta(n) {
    if (n < 10) {
        return n;
    }
    return n + sumarHasta(n - 1);
}

// c) ciudadesUnicas(lista)
// Devuelve un array con las ciudades sin repetir (Set), ordenadas
// alfabéticamente en español con localeCompare. Incluye JSDoc.

const reservas = [
  { id: 'R1', ciudad: 'Madrid', pagada: true },
  { id: 'R2', ciudad: 'Ávila',  pagada: false },
  { id: 'R3', ciudad: 'Madrid', pagada: true },
  { id: 'R4', ciudad: 'Córdoba', pagada: true },
];

/**
 * 
 * @param {Array<{ciudad :string}>} lista 
 * @returns {string[]}
 */

function ciudadesUnicas(lista) {
    return [...new Set(lista.map((r) => r.ciudad))].toSorted((a, b) => a.localeCompare(b, 'es'));
}
// d) totalPagadoReservas(lista)
// Suma los importes de las reservas donde pagada === true, usando
// filter, reduce e importeReserva (si está vacía, devuelve 0). Incluye JSDoc.

/**
 * @param {Array <{noches: number, precioNoche: number, pagada: boolean}>} lista
 * @returns {number}
 */

function totalPagadoReservas(lista) {
    return lista
    .filter((r) => r.pagada)
    .reduce((suma, r) => suma + importeReserva(r),0);
}