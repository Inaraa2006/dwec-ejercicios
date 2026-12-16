// Prueba UD3 · Versión C · Ejercicio 2
// Nombre y apellidos: Inara Mendoza Acosta
'use strict';

const DOMINIO = '@alumnado.daw';

/**
 * Quita tildes/diacríticos y pasa a minúsculas para construir el correo.
 * @param {string} texto
 * @returns {string}
 */
function normalizarCorreo(texto) {
  return texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

/**
 * Devuelve un entero aleatorio entre min y max, ambos incluidos.
 * @param {number} min Límite inferior.
 * @param {number} max Límite superior.
 * @returns {number} Entero aleatorio en [min, max].
 */
function enteroAleatorio(min, max) {
  const desde = Math.ceil(min);
  const hasta = Math.floor(max);
  return Math.floor(Math.random() * (hasta - desde + 1)) + desde;
}

/**
 * Genera una dirección de correo con primera y última palabra sin tildes,
 * en minúsculas, número de 3 cifras y DOMINIO. Devuelve null si no es válido.
 * @param {string} nombreCompleto
 * @param {number} numero
 * @returns {string|null}
 */
function crearCorreo(nombreCompleto, numero) {
  // Validación: nombreCompleto debe ser texto con al menos dos palabras
  if (typeof nombreCompleto !== 'string') {
    return null;
  }

  const palabras = nombreCompleto.trim().split(/\s+/).filter(Boolean);
  if (palabras.length < 2) {
    return null;
  }

  // numero debe ser un entero entre 0 y 999 (un texto como '5' no es válido)
  if (!Number.isInteger(numero) || numero < 0 || numero > 999) {
    return null;
  }

  const primera = normalizarCorreo(palabras[0]);
  const ultima = normalizarCorreo(palabras.at(-1));
  const numFormateado = String(numero).padStart(3, '0');

  return `${primera}.${ultima}${numFormateado}${DOMINIO}`;
}

// Programa principal: pide nombre, genera número aleatorio y escribe en #salida con textContent
const salida = document.getElementById('salida');
const nombreIntroducido = prompt('Introduce tu nombre y apellidos:');
const numeroGenerado = enteroAleatorio(0, 999);
const correo =
  nombreIntroducido === null
    ? null
    : crearCorreo(nombreIntroducido, numeroGenerado);

if (salida) {
  salida.textContent = correo
    ? `Tu correo: ${correo}`
    : 'Datos no válidos';
}

/*
PRUEBAS (completa la columna «obtenido»)
| nombreCompleto          | numero | esperado                     | obtenido                     |
|-------------------------|--------|------------------------------|------------------------------|
| '  Ada LOVELACE byron ' | 7      | 'ada.byron007@alumnado.daw'  | 'ada.byron007@alumnado.daw'  |
| 'José Ángel Pérez'      | 15     | 'jose.perez015@alumnado.daw' | 'jose.perez015@alumnado.daw' |
| 'Ana   Núñez'           | 999    | 'ana.nunez999@alumnado.daw'  | 'ana.nunez999@alumnado.daw'  |
| 'Cher'                  | 3      | null                         | null                         |
| '    '                  | 5      | null                         | null                         |
| 'Ana Núñez'             | 1000   | null                         | null                         |
| 'Ana Núñez'             | '5'    | null                         | null                         |
*/
