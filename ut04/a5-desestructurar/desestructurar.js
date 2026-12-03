/**
 * Convierte 'AAAA-MM-DD' en Date local usando desestructuración.
 * @param {string} texto
 * @returns {Date}
 */
function fechaDesdeIso(texto) {
  const [anio, mes, dia] = texto.split('-').map(Number);
  return new Date(anio, mes - 1, dia);
}

/**
 * Devuelve [minimo, maximo] de un array numérico.
 * @param {number[]} numeros
 * @returns {[number, number]}
 */
function minMax(numeros) {
  return [Math.min(...numeros), Math.max(...numeros)];
}

// Intercambio sin variable auxiliar
let x = 10;
let y = 20;
[x, y] = [y, x];

/**
 * Suma un array de forma recursiva separando cabeza y resto.
 * Sirve para reducir el problema a un elemento y el resto de la lista hasta vaciarla.
 * @param {number[]} numeros
 * @returns {number}
 */
function sumarRecursivo([cabeza, ...resto]) {
  if (cabeza === undefined) return 0;
  return cabeza + sumarRecursivo(resto);
}

/**
 * Describe un elemento con valores por defecto desestructurando el parámetro.
 * @param {{ titulo?: string, precio?: number }} item
 * @returns {string}
 */
function describir({ titulo = 'Sin título', precio = 0 } = {}) {
  return `${titulo} (${precio} €)`;
}

/**
 * Devuelve una copia del objeto sin la propiedad id.
 * @param {{ id?: string, [clave: string]: unknown }} item
 * @returns {Record<string, unknown>}
 */
function sinId({ id, ...resto }) {
  return resto;
}

/**
 * Formatea nombre completo a partir de nombre y apellidos.
 * @param {{ nombre: string, apellidos: string }} persona
 * @returns {string}
 */
function nombreCompleto({ nombre, apellidos }) {
  return `${nombre} ${apellidos}`.trim();
}

/**
 * Formatea un importe con Intl y un objeto de opciones con valores por defecto.
 * @param {number} importe
 * @param {{ idioma?: string, moneda?: string, decimales?: number }} [opciones]
 * @returns {string}
 */
function formatearPrecio(importe, { idioma = 'es-ES', moneda = 'EUR', decimales = 2 } = {}) {
  return new Intl.NumberFormat(idioma, {
    style: 'currency',
    currency: moneda,
    minimumFractionDigits: decimales,
    maximumFractionDigits: decimales,
  }).format(importe);
}

/**
 * Devuelve una copia con nuevo precio sin mutar el original.
 * @template T
 * @param {T} elemento
 * @param {number} precio
 * @returns {T & { precio: number }}
 */
function conPrecio(elemento, precio) {
  return { ...elemento, precio };
}

/**
 * Añade una etiqueta sin duplicar ni mutar el array original.
 * @template {{ etiquetas?: string[] }} T
 * @param {T} elemento
 * @param {string} etiqueta
 * @returns {T & { etiquetas: string[] }}
 */
function conEtiqueta(elemento, etiqueta) {
  const actuales = elemento.etiquetas ?? [];
  const etiquetas = actuales.includes(etiqueta) ? [...actuales] : [...actuales, etiqueta];
  return { ...elemento, etiquetas };
}

/**
 * Aplica cambios parciales sin mutar el objeto original.
 * @template T
 * @param {T} elemento
 * @param {Partial<T>} cambios
 * @returns {T}
 */
function actualizar(elemento, cambios) {
  return { ...elemento, ...cambios };
}

/**
 * Fusiona preferencias guardadas filtrando solo claves válidas del objeto por defecto.
 * Si no se filtran, propiedades obsoletas del guardado se colarían en el objeto final.
 * @param {{ tema: string, tamano: number }} porDefecto
 * @param {Record<string, unknown>} guardado
 * @returns {{ tema: string, tamano: number }}
 */
function fusionarPreferencias(porDefecto, guardado) {
  const { tema = porDefecto.tema, tamano = porDefecto.tamano } = guardado;
  return { tema, tamano };
}

// Pruebas A5
console.assert(x === 20 && y === 10, 'intercambio sin auxiliar');
console.assert(sumarRecursivo([1, 2, 3, 4]) === 10 && sumarRecursivo([]) === 0, 'sumarRecursivo');
console.assert(describir({ titulo: 'Libro', precio: 15 }) === 'Libro (15 €)', 'describir');
console.assert(sinId({ id: '1', nombre: 'Ana' }).id === undefined, 'sinId');
console.assert(nombreCompleto({ nombre: 'Inara', apellidos: 'Pérez' }) === 'Inara Pérez', 'nombreCompleto');

formatearPrecio(12.5);
formatearPrecio(12.5, { idioma: 'en-US', moneda: 'USD' });
formatearPrecio(12.5, { decimales: 0 });
formatearPrecio(12.5, {});

const baseItem = { id: '1', precio: 10, etiquetas: ['a'] };
const c1 = conPrecio(baseItem, 20);
const c2 = conEtiqueta(baseItem, 'b');
const c3 = actualizar(baseItem, { precio: 30 });
console.assert(baseItem.precio === 10 && baseItem.etiquetas.length === 1, 'no muta original');
console.assert(c1.precio === 20 && c2.etiquetas.includes('b') && c3.precio === 30, 'cambios aplicados');

const prefs = fusionarPreferencias({ tema: 'claro', tamano: 16 }, { tema: 'oscuro', obsoleta: true });
console.assert(prefs.tema === 'oscuro' && prefs.tamano === 16 && !('obsoleta' in prefs), 'sin clave obsoleta');