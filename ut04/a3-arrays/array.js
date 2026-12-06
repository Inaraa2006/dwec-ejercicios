/**
 * Añade una tarea devolviendo un nuevo array sin mutar el original.
 * @param {string[]} lista
 * @param {string} tarea
 * @returns {string[]}
 */
function anadir(lista, tarea) {
  return [...lista, tarea];
}

/**
 * Elimina el elemento en la posición indicada devolviendo un nuevo array.
 * @param {string[]} lista
 * @param {number} posicion
 * @returns {string[]}
 */
function quitar(lista, posicion) {
  return lista.toSpliced(posicion, 1);
}

/**
 * Mueve un elemento de una posición a otra sin mutar el original.
 * @param {string[]} lista
 * @param {number} desde
 * @param {number} hasta
 * @returns {string[]}
 */
function mover(lista, desde, hasta) {
  const elemento = lista.at(desde);
  if (elemento === undefined) {
    return [...lista];
  }
  const sinElemento = lista.toSpliced(desde, 1);
  return sinElemento.toSpliced(hasta, 0, elemento);
}

/**
 * Reemplaza el elemento en la posición indicada devolviendo un nuevo array.
 * @param {string[]} lista
 * @param {number} posicion
 * @param {string} tarea
 * @returns {string[]}
 */
function reemplazar(lista, posicion, tarea) {
  return lista.with(posicion, tarea);
}

/**
 * Calcula estadísticas de notas usando bucles for...of.
 * @param {number[]} notas
 * @returns {{ maximo: number, minimo: number, media: number, aprobados: number, redondeadas: number[] }}
 */
function estadisticasNotas(notas) {
  let maximo = -Infinity;
  let minimo = Infinity;
  let suma = 0;
  let aprobados = 0;
  const redondeadas = [];

  for (const nota of notas) {
    if (nota > maximo) maximo = nota;
    if (nota < minimo) minimo = nota;
    suma += nota;
    if (nota >= 5) aprobados += 1;
    redondeadas.push(Math.round(nota));
  }

  const media = notas.length > 0 ? suma / notas.length : 0;
  return { maximo, minimo, media, aprobados, redondeadas };
}

/**
 * Comprueba si hay ganador ('X' o 'O') o empate/sin ganador (null) en 3x3.
 * @param {string[][]} tablero
 * @returns {'X'|'O'|null}
 */
function hayGanador(tablero) {
  for (let i = 0; i < 3; i += 1) {
    if (tablero[i][0] !== ' ' && tablero[i][0] === tablero[i][1] && tablero[i][1] === tablero[i][2]) {
      return tablero[i][0];
    }
    if (tablero[0][i] !== ' ' && tablero[0][i] === tablero[1][i] && tablero[1][i] === tablero[2][i]) {
      return tablero[0][i];
    }
  }
  if (tablero[0][0] !== ' ' && tablero[0][0] === tablero[1][1] && tablero[1][1] === tablero[2][2]) {
    return tablero[0][0];
  }
  if (tablero[0][2] !== ' ' && tablero[0][2] === tablero[1][1] && tablero[1][1] === tablero[2][0]) {
    return tablero[0][2];
  }
  return null;
}

/**
 * Devuelve las coordenadas [fila, columna] de las casillas vacías (' ').
 * @param {string[][]} tablero
 * @returns {[number, number][]}
 */
function casillasLibres(tablero) {
  const libres = [];
  for (let f = 0; f < tablero.length; f += 1) {
    for (let c = 0; c < tablero[f].length; c += 1) {
      if (tablero[f][c] === ' ') {
        libres.push([f, c]);
      }
    }
  }
  return libres;
}

/**
 * Coloca una ficha en una copia profunda del tablero sin mutar el original.
 * @param {string[][]} tablero
 * @param {number} fila
 * @param {number} columna
 * @param {string} ficha
 * @returns {string[][]}
 */
function colocar(tablero, fila, columna, ficha) {
  const copia = structuredClone(tablero);
  copia[fila][columna] = ficha;
  return copia;
}

/**
 * Cuenta palabras separadas por espacios ignorando vacías.
 * @param {string} texto
 * @returns {number}
 */
function contarPalabras(texto) {
  const palabras = texto.trim().split(/\s+/).filter(Boolean);
  return palabras.length;
}

/**
 * Devuelve la palabra más larga de un texto.
 * @param {string} texto
 * @returns {string}
 */
function palabraMasLarga(texto) {
  const palabras = texto.trim().split(/\s+/).filter(Boolean);
  let mayor = '';
  for (const palabra of palabras) {
    if (palabra.length > mayor.length) mayor = palabra;
  }
  return mayor;
}

/**
 * Genera acrónimo ignorando palabras de menos de 3 letras.
 * @param {string} texto
 * @returns {string}
 */
function acronimo(texto) {
  return texto
    .trim()
    .split(/\s+/)
    .filter((p) => p.length >= 3)
    .map((p) => p[0].toUpperCase())
    .join('');
}

/**
 * Invierte el orden de las palabras sin mutar arrays.
 * @param {string} texto
 * @returns {string}
 */
function invertirPalabras(texto) {
  return texto.trim().split(/\s+/).filter(Boolean).toReversed().join(' ');
}

// Pruebas A3
const tareas = ['leer', 'programar', 'entregar'];
console.assert(anadir(tareas, 'descansar').length === 4 && tareas.length === 3, 'anadir no muta');
console.assert(quitar(tareas, 1).join(',') === 'leer,entregar' && tareas.length === 3, 'quitar no muta');
console.assert(mover(tareas, 0, 2).join(',') === 'programar,entregar,leer' && tareas.length === 3, 'mover no muta');
console.assert(reemplazar(tareas, 1, 'repasar').join(',') === 'leer,repasar,entregar' && tareas.length === 3, 'reemplazar no muta');

const notas = [7.5, 4, 9, 6.25, 10, 3.5, 8];
const stats = estadisticasNotas(notas);
console.assert(stats.maximo === 10 && stats.minimo === 3.5 && stats.aprobados === 5, 'estadisticasNotas');

const tablero = [
  ['X', 'O', ' '],
  [' ', 'X', 'O'],
  [' ', ' ', 'X'],
];
console.assert(hayGanador(tablero) === 'X', 'hayGanador diagonal');
console.assert(casillasLibres(tablero).length === 4, 'casillasLibres');
const nuevoTablero = colocar(tablero, 0, 2, 'O');
console.assert(nuevoTablero[0][2] === 'O' && tablero[0][2] === ' ', 'colocar copia profunda');

console.assert(contarPalabras('  hola   mundo  ') === 2, 'contarPalabras');
console.assert(palabraMasLarga('sol y programación') === 'programación', 'palabraMasLarga');
console.assert(acronimo('Desarrollo Web en Entorno Cliente') === 'DWEC', 'acronimo');
console.assert(invertirPalabras('hola mundo') === 'mundo hola', 'invertirPalabras');