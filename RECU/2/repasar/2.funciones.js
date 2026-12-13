'use strict';

// Enunciado c): si edad no es número o está fuera de [0..120], devuelve null (sin consola).
// < 12 -> 'infantil' | 12..17 -> 'juvenil' | 18..64 -> 'adulto' | >= 65 -> 'senior'.
/**
 * Clasifica una edad válida en su categoría correspondiente.
 *
 * @param {number} edad - Edad en años (entre 0 y 120).
 * @returns {string|null} Categoría de edad o null si no es válida.
 */
function categoriaEdad(edad) {
  if (typeof edad !== 'number' || Number.isNaN(edad) || edad < 0 || edad > 120) {
    return null;
  }

  if (edad < 12) {
    return 'infantil';
  } else if (edad <= 17) {
    return 'juvenil';
  } else if (edad <= 64) {
    return 'adulto';
  } else {
    return 'senior';
  }
}

// Enunciado d): normaliza con trim() y toLowerCase(); switch agrupando días:
// lunes/martes -> 0.2 | miercoles -> 0.5 | jueves/viernes -> 0.1 | sabado/domingo -> 0 | resto -> null.
/**
 * Devuelve el descuento aplicable según el día de la semana.
 *
 * @param {string} dia - Nombre del día de la semana.
 * @returns {number|null} Descuento como número decimal o null si el día no es válido.
 */
function descuentoDia(dia) {
  if (typeof dia !== 'string') {
    return null;
  }

  const diaNormalizado = dia.trim().toLowerCase();

  switch (diaNormalizado) {
    case 'lunes':
    case 'martes':
      return 0.2;
    case 'miercoles':
      return 0.5;
    case 'jueves':
    case 'viernes':
      return 0.1;
    case 'sabado':
    case 'domingo':
      return 0;
    default:
      return null;
  }
}

// Enunciado e): si limite o divisor no son enteros >= 1, devuelve null.
// Bucle for de 1 a limite (incluido) contando múltiplos de divisor.
/**
 * Cuenta cuántos números entre 1 y limite (inclusive) son múltiplos de divisor.
 *
 * @param {number} limite - Límite superior entero mayor o igual que 1.
 * @param {number} divisor - Divisor entero mayor o igual que 1.
 * @returns {number|null} Cantidad de múltiplos o null si los parámetros no son válidos.
 */
function contarMultiplos(limite, divisor) {
  if (
    typeof limite !== 'number' ||
    typeof divisor !== 'number' ||
    !Number.isInteger(limite) ||
    !Number.isInteger(divisor) ||
    limite < 1 ||
    divisor < 1
  ) {
    return null;
  }

  let contador = 0;
  for (let i = 1; i <= limite; i += 1) {
    if (i % divisor === 0) {
      contador += 1;
    }
  }

  return contador;
}
