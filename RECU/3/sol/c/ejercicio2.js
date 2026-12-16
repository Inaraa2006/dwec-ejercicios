// SOLUCIÓN · Prueba UD3 · Versión C · Ejercicio 2
'use strict';

const DOMINIO = '@alumnado.daw';

/**
 * Devuelve un entero aleatorio entre min y max, ambos incluidos.
 * @param {number} min - Límite inferior (entero).
 * @param {number} max - Límite superior (entero).
 * @returns {number} Entero aleatorio en [min, max].
 */
function enteroAleatorio(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Crea un correo: primera palabra + '.' + última palabra (minúsculas, sin tildes)
 * + número con tres cifras + DOMINIO.
 * @param {string} nombreCompleto - Nombre y apellidos escritos de cualquier forma.
 * @param {number} numero - Entero entre 0 y 999.
 * @returns {string | null} El correo, o null si los datos no son válidos.
 */
function crearCorreo(nombreCompleto, numero) {
  if (typeof nombreCompleto !== 'string' || !Number.isInteger(numero) || numero < 0 || numero > 999) {
    return null;
  }
  const limpio = nombreCompleto
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '');
  let primera = '';
  let ultima = '';
  let cuantas = 0;
  for (const palabra of limpio.split(' ')) { // se saltan los huecos de espacios dobles
    if (palabra === '') continue;
    cuantas += 1;
    if (primera === '') primera = palabra;
    ultima = palabra;
  }
  if (cuantas < 2) {
    return null;
  }
  return `${primera}.${ultima}${String(numero).padStart(3, '0')}${DOMINIO}`;
}

// Programa principal
const salida = document.getElementById('salida');
const nombre = prompt('Nombre y apellidos:');
const correo = crearCorreo(nombre, enteroAleatorio(0, 999));
salida.textContent = correo === null ? 'Datos no válidos' : `Tu correo: ${correo}`;

// Pruebas
console.table([
  ['  Ada LOVELACE byron ', 7], ['José Ángel Pérez', 15], ['Ana   Núñez', 999],
  ['Cher', 3], ['    ', 5], ['Ana Núñez', 1000], ['Ana Núñez', '5'],
].map(([n, k]) => ({ nombre: n, numero: k, obtenido: crearCorreo(n, k) })));
