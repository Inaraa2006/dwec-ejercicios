/**
 * Devuelve etiquetas únicas ordenadas alfabéticamente.
 * @param {{ etiquetas?: string[] }[]} libros
 * @returns {string[]}
 */
function etiquetasUnicas(libros) {
  const todas = libros.flatMap((l) => l.etiquetas ?? []);
  return [...new Set(todas)].toSorted((a, b) => a.localeCompare(b, 'es'));
}

/**
 * Devuelve autores únicos.
 * @param {{ autor: string }[]} libros
 * @returns {string[]}
 */
function autoresUnicos(libros) {
  return [...new Set(libros.map((l) => l.autor))];
}

/**
 * Devuelve categorías únicas.
 * @param {{ categoria: string }[]} libros
 * @returns {string[]}
 */
function categoriasUnicas(libros) {
  return [...new Set(libros.map((l) => l.categoria))];
}

/**
 * Elimina duplicados preservando el orden.
 * @template T
 * @param {T[]} array
 * @returns {T[]}
 */
function sinDuplicados(array) {
  return [...new Set(array)];
}

/**
 * Indica si un array tiene elementos duplicados.
 * @param {unknown[]} array
 * @returns {boolean}
 */
function tieneDuplicados(array) {
  return new Set(array).size !== array.length;
}

/**
 * Calcula intersección, diferencia (A - B) y unión de dos colecciones.
 * @template T
 * @param {Iterable<T>} a
 * @param {Iterable<T>} b
 * @returns {{ comunes: T[], soloEnA: T[], union: T[] }}
 */
function operacionesConjuntos(a, b) {
  const setA = new Set(a);
  const setB = new Set(b);
  return {
    comunes: [...setA].filter((x) => setB.has(x)),
    soloEnA: [...setA].filter((x) => !setB.has(x)),
    union: [...new Set([...setA, ...setB])],
  };
}

/**
 * Devuelve libros que comparten al menos 2 etiquetas (excluyendo el propio libro), ordenados por coincidencias.
 * @param {{ id: string, etiquetas?: string[] }[]} libros
 * @param {{ id: string, etiquetas?: string[] }} libro
 * @returns {{ id: string, etiquetas?: string[] }[]}
 */
function similares(libros, libro) {
  const base = new Set(libro.etiquetas ?? []);
  return libros
    .filter((item) => item.id !== libro.id)
    .map((item) => {
      const coincidencias = (item.etiquetas ?? []).filter((et) => base.has(et)).length;
      return { item, coincidencias };
    })
    .filter((entry) => entry.coincidencias >= 2)
    .toSorted((a, b) => b.coincidencias - a.coincidencias)
    .map((entry) => entry.item);
}

/**
 * Cuenta frecuencia de palabras y devuelve un Map ordenado de mayor a menor.
 * @param {string} texto
 * @returns {Map<string, number>}
 */
function contarPalabras(texto) {
  const conteo = new Map();
  for (const palabra of texto.toLowerCase().split(/\W+/).filter(Boolean)) {
    conteo.set(palabra, (conteo.get(palabra) ?? 0) + 1);
  }
  return new Map([...conteo.entries()].toSorted((a, b) => b[1] - a[1]));
}

/**
 * Cuenta apariciones de cada etiqueta en un Map.
 * @param {{ etiquetas?: string[] }[]} libros
 * @returns {Map<string, number>}
 */
function contarEtiquetas(libros) {
  const mapa = new Map();
  for (const et of libros.flatMap((l) => l.etiquetas ?? [])) {
    mapa.set(et, (mapa.get(et) ?? 0) + 1);
  }
  return mapa;
}

/**
 * Devuelve la letra más frecuente de un texto.
 * @param {string} texto
 * @returns {string|null}
 */
function letraMasFrecuente(texto) {
  const letras = new Map();
  for (const ch of texto.toLowerCase()) {
    if (/[a-zñáéíóúü]/i.test(ch)) {
      letras.set(ch, (letras.get(ch) ?? 0) + 1);
    }
  }
  let mejor = null;
  let max = 0;
  for (const [letra, veces] of letras) {
    if (veces > max) {
      max = veces;
      mejor = letra;
    }
  }
  return mejor;
}

/**
 * Crea un índice Map por id.
 * @template {{ id: string }} T
 * @param {T[]} elementos
 * @returns {Map<string, T>}
 */
function indicePorId(elementos) {
  return new Map(elementos.map((el) => [el.id, el]));
}

/**
 * Obtiene un elemento del Map por id.
 * @template T
 * @param {Map<string, T>} indice
 * @param {string} id
 * @returns {T|undefined}
 */
function obtener(indice, id) {
  return indice.get(id);
}

// Serialización JSON de Map:
// JSON.stringify(mapa) devuelve '{}' porque un Map no tiene propiedades propias enumerables
// en su objeto literal; hay que convertirlo a array de pares con [...mapa].
function serializarMapa(mapa) {
  return JSON.stringify([...mapa]);
}

function deserializarMapa(jsonTexto) {
  return new Map(JSON.parse(jsonTexto));
}

// Carrito inmutable con Map (id -> unidades)
function anadirAlCarrito(carrito, id, unidades = 1) {
  const copia = new Map(carrito);
  copia.set(id, (copia.get(id) ?? 0) + unidades);
  return copia;
}

function quitarDelCarrito(carrito, id) {
  const copia = new Map(carrito);
  copia.delete(id);
  return copia;
}

function totalCarrito(carrito, libros) {
  const precios = new Map(libros.map((l) => [l.id, l.precio]));
  let total = 0;
  for (const [id, uds] of carrito) {
    total += (precios.get(id) ?? 0) * uds;
  }
  return total;
}

function resumenCarrito(carrito, libros) {
  const porId = indicePorId(libros);
  return [...carrito.entries()].map(([id, unidades]) => {
    const libro = porId.get(id);
    const precio = libro ? libro.precio : 0;
    return {
      titulo: libro ? libro.titulo : id,
      unidades,
      subtotal: precio * unidades,
    };
  });
}

// Pruebas A7
console.assert(tieneDuplicados([1, 2, 2, 3]) === true && tieneDuplicados([1, 2, 3]) === false, 'tieneDuplicados');
console.assert(sinDuplicados([1, 2, 2, 3]).length === 3, 'sinDuplicados');

const conj = operacionesConjuntos(['a', 'b', 'c'], ['b', 'c', 'd']);
console.assert(conj.comunes.join(',') === 'b,c' && conj.soloEnA.join(',') === 'a' && conj.union.length === 4, 'operacionesConjuntos');

const mapaTest = new Map([['novela', 3], ['ensayo', 1]]);
const jsonMapa = serializarMapa(mapaTest);
const mapaRecuperado = deserializarMapa(jsonMapa);
console.assert(JSON.stringify(mapaTest) === '{}' && mapaRecuperado.get('novela') === 3, 'JSON Map');

// Comparativa 100.000 búsquedas con 2.000 elementos clonados
const muestraBase = [
  { id: '1', titulo: 'Obra A', autor: 'Autor 1', categoria: 'novela', precio: 10, etiquetas: ['x', 'y'] },
  { id: '2', titulo: 'Obra B', autor: 'Autor 2', categoria: 'ensayo', precio: 20, etiquetas: ['x', 'z'] },
];
const grande = Array.from({ length: 2000 }, (_, i) => ({
  ...structuredClone(muestraBase[i % 2]),
  id: String(i + 1),
}));
const idxGrande = indicePorId(grande);

console.time('find 100k');
for (let i = 0; i < 100_000; i += 1) {
  grande.find((x) => x.id === '1999');
}
console.timeEnd('find 100k');

console.time('Map.get 100k');
for (let i = 0; i < 100_000; i += 1) {
  obtener(idxGrande, '1999');
}
console.timeEnd('Map.get 100k');