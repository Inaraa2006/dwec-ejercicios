// Prueba UD3 · Versión B · Ejercicio 2
// Nombre y apellidos: Inara Mendoza Acosta
'use strict';

/**
 * Quita tildes de un texto (NFD + marca diacrítica) y lo pasa a mayúsculas.
 * @param {string} texto
 * @returns {string}
 */
function normalizarSinTildes(texto) {
  return texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toUpperCase();
}

/**
 * Devuelve un entero aleatorio entre min y max, ambos incluidos.
 * @param {number} min Límite inferior entero.
 * @param {number} max Límite superior entero.
 * @returns {number} Entero aleatorio en [min, max].
 */
function enteroAleatorio(min, max) {
  const minimo = Math.ceil(min);
  const maximo = Math.floor(max);
  // Fórmula estándar para rango inclusivo [minimo, maximo]
  return Math.floor(Math.random() * (maximo - minimo + 1)) + minimo;
}

/**
 * Genera el código de matrícula a partir del nombre, año y número.
 * Devuelve null si algún dato no cumple las reglas de validación.
 * @param {string} nombreCompleto
 * @param {number} anio
 * @param {number} numero
 * @returns {string|null}
 */
function crearMatricula(nombreCompleto, anio, numero) {
  // Validación: nombreCompleto debe ser string con >= 2 palabras y 2.ª palabra de >= 3 letras
  if (typeof nombreCompleto !== 'string') {
    return null;
  }

  const palabras = nombreCompleto.trim().split(/\s+/).filter(Boolean);
  if (palabras.length < 2 || palabras[1].length < 3) {
    return null;
  }

  // anio: entero entre 2000 y 2099
  if (!Number.isInteger(anio) || anio < 2000 || anio > 2099) {
    return null;
  }

  // numero: entero entre 0 y 999
  if (!Number.isInteger(numero) || numero < 0 || numero > 999) {
    return null;
  }

  // 3 primeras letras de la 2.ª palabra + inicial de la 1.ª (sin tildes, mayúsculas)
  const bloqueLetras = normalizarSinTildes(palabras[1].slice(0, 3) + palabras[0].slice(0, 1));
  const dosCifrasAnio = String(anio).slice(-2);
  const tresCifrasNumero = String(numero).padStart(3, '0');

  return `${bloqueLetras}${dosCifrasAnio}-${tresCifrasNumero}`;
}

// Programa principal: pide nombre, usa año actual y número aleatorio de 0 a 999
const salida = document.getElementById('salida');
const nombreIntroducido = prompt('Introduce tu nombre y apellidos:');
const anioActual = new Date().getFullYear();
const numeroAleatorio = enteroAleatorio(0, 999);

const matricula =
  nombreIntroducido === null
    ? null
    : crearMatricula(nombreIntroducido, anioActual, numeroAleatorio);

// Nunca innerHTML ni document.write: siempre textContent
if (salida) {
  salida.textContent = matricula
    ? `Tu matrícula: ${matricula}`
    : 'Datos no válidos';
}

/*
PRUEBAS (completa la columna «obtenido»)
| nombreCompleto          | anio | numero | esperado     | obtenido     |
|-------------------------|------|--------|--------------|--------------|
| '  ada LOVELACE byron ' | 2026 | 7      | 'LOVA26-007' | 'LOVA26-007' |
| 'José Ángel Pérez'      | 2027 | 15     | 'ANGJ27-015' | 'ANGJ27-015' |
| 'Ana Núñez'             | 2026 | 999    | 'NUNA26-999' | 'NUNA26-999' |
| 'Cher'                  | 2026 | 3      | null         | null         |
| 'Ana Li'                | 2026 | 3      | null         | null         |
| 'Ana Núñez'             | 1999 | 5      | null         | null         |
| 'Ana Núñez'             | 2026 | 1000   | null         | null         |
*/
