// Prueba UD3 · Versión A · Ejercicio 2
// Nombre y apellidos: Inara Mendoza Acosta
'use strict';

/**
 * Devuelve un entero aleatorio entre min y max, ambos incluidos.
 * @param {number} min - Valor mínimo.
 * @param {number} max - Valor máximo.
 * @returns {number} Entero aleatorio entre min y max.
 */
function enteroAleatorio(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Genera un login con inicial de la 1.ª palabra + 2.ª palabra + número de 2 cifras.
 * @param {string} nombreCompleto - Nombre y apellidos.
 * @param {number} numero - Entero entre 1 y 99.
 * @returns {string|null} Login generado o null si los datos no son válidos.
 */
function crearLogin(nombreCompleto, numero) {
  if (typeof nombreCompleto !== 'string') {
    return null;
  }

  const limpio = nombreCompleto
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .trim();

  // Separa por espacios y quita huecos vacíos si hubo espacios dobles
  const partes = limpio.split(' ').filter((p) => p.length > 0);

  if (partes.length < 2) {
    return null;
  }

  if (!Number.isInteger(numero) || numero < 1 || numero > 99) {
    return null;
  }

  const inicial = partes[0].at(0);
  const segundaPalabra = partes[1];
  const numeroDosCifras = String(numero).padStart(2, '0');

  return `${inicial}${segundaPalabra}${numeroDosCifras}`;
}

const entradaNombre = prompt('Nombre y apellidos:');
const numAleatorio = enteroAleatorio(1, 99);
const login = crearLogin(entradaNombre, numAleatorio);

const salida = document.getElementById('salida');
salida.textContent = login ? `Tu usuario: ${login}` : 'Datos no válidos';

console.table([
  { caso: 1, obtenido: crearLogin('  Ada LOVELACE byron ', 7) },
  { caso: 2, obtenido: crearLogin('José Ángel Pérez', 15) },
  { caso: 3, obtenido: crearLogin('Ana Núñez', 99) },
  { caso: 4, obtenido: crearLogin('Cher', 3) },
  { caso: 5, obtenido: crearLogin('    ', 5) },
  { caso: 6, obtenido: crearLogin('Ana Núñez', 100) },
  { caso: 7, obtenido: crearLogin('Ana Núñez', 2.5) },
]);

/*
PRUEBAS (completa la columna «obtenido»)
| nombreCompleto          | numero | esperado      | obtenido      |
|-------------------------|--------|---------------|---------------|
| '  Ada LOVELACE byron ' | 7      | 'alovelace07' | 'alovelace07' |
| 'José Ángel Pérez'      | 15     | 'jangel15'    | 'jangel15'    |
| 'Ana Núñez'             | 99     | 'anunez99'    | 'anunez99'    |
| 'Cher'                  | 3      | null          | null          |
| '    '                  | 5      | null          | null          |
| 'Ana Núñez'             | 100    | null          | null          |
| 'Ana Núñez'             | 2.5    | null          | null          |
*/
/*a) Escribe enteroAleatorio(min, max), que devuelve un entero aleatorio entre min
 y max, ambos incluidos. 
b) Escribe crearLogin(nombreCompleto, numero), que genera un nombre de usuario: 
• Validación (cláusula de guarda): nombreCompleto debe ser texto con al menos dos
palabras (ignorando espacios de sobra al principio, al final y entre palabras) y 
numero un entero entre 1 y 99.Si algo no es válido, devuelve null. 
• Login: la inicial de la primera palabra + la segunda palabra completa, todo en 
minúsculas y sin tildes (normalize('NFD') y el patrón de los apuntes, apartado 2.2), seguido del número 
con dos cifras (padStart). • Ejemplo: crearLogin('  Ada LOVELACE byron ', 7) → 'alovelace07'. 
c) Programa: pide el nombre con prompt, llama a crearLogin con un número de 
enteroAleatorio(1, 99) y escribe en #salida, con un ternario y textContent, 
Tu usuario: … o Datos no válidos (también si se cancela). 
d) Documenta las dos funciones con JSDoc y completa la tabla de pruebas del final 
del fichero llamando a crearLogin con esos valores fijos (por ejemplo, con 
console.log o console.table*/