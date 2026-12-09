/* =====================================================================
   Prueba práctica UD4 · Versión B · Ejercicio 3 · CRUD sin mutar y pruebas
   Nombre y apellidos:
   ===================================================================== */
'use strict';

// ----- 1) Escribe aquí tus funciones (con JSDoc) ----------------------
// marcarPagada(lista, id) · anadirEntrada(lista, datos) · eliminarEntrada(lista, id)
// Apartado e) (sobresaliente): actualizarEntrada(lista, id, cambios)
/**
 * Devuelve una lista nueva con la compra indicada marcada como pagada.
 * @param {Array<Object>} lista
 * @param {string} id
 * @returns {Array<Object>}
 */
function marcarPagada(lista, id) {
  return lista.map((e) => (e.id === id ? { ...e, pagada: true } : e));
}

/**
 * Añade una compra nueva sin mutar la lista original.
 * @param {Array<Object>} lista
 * @param {{ cantidad: number, precio: number }} datos
 * @returns {Array<Object>}
 * @throws {Error} Si cantidad no es un entero >= 1 o precio no es un número positivo.
 */
function anadirEntrada(lista, datos) {
  if (!Number.isInteger(datos.cantidad) || datos.cantidad < 1) {
    throw new Error('La cantidad debe ser un entero mayor o igual que 1');
  }
  if (typeof datos.precio !== 'number' || !(datos.precio > 0)) {
    throw new Error('El precio debe ser un número positivo');
  }

  const nueva = {
    ...datos,
    id: crypto.randomUUID(),
    pagada: false,
    fecha: new Date().toISOString().slice(0, 10),
  };

  return [...lista, nueva];
}

/**
 * Devuelve una lista nueva sin la compra con el id indicado.
 * @param {Array<Object>} lista
 * @param {string} id
 * @returns {Array<Object>}
 */
function eliminarEntrada(lista, id) {
  return lista.filter((e) => e.id !== id);
}

/*
 * Porque el objeto de la lista es una referencia compartida: mutarlo modificaría
 * el array original fuera de la función. Creamos un objeto nuevo con spread y
 * una lista nueva con map, conservando siempre el id original.
 */
/**
 * Devuelve una lista nueva con la compra actualizada sin permitir cambiar su id.
 * @param {Array<Object>} lista
 * @param {string} id
 * @param {Object} cambios
 * @returns {Array<Object>}
 */
function actualizarEntrada(lista, id, cambios) {
  return lista.map((e) => (e.id === id ? { ...e, ...cambios, id: e.id } : e));
}



// ----- 2) ARNÉS DE PRUEBAS (apuntes, apartado 9.2) · no lo cambies ----
let pasadas = 0;
let falladas = 0;

/**
 * Ejecuta una prueba y registra el resultado.
 * @param {string} nombre
 * @param {() => boolean} comprobacion - Debe devolver true si la prueba pasa.
 */
function probar(nombre, comprobacion) {
  let ok = false;
  try {
    ok = comprobacion() === true;
  } catch (error) {
    console.error(`  ✗ ${nombre} lanzó`, error.message);
  }
  if (ok) {
    pasadas += 1;
  } else {
    falladas += 1;
    console.error(`  ✗ ${nombre}`);
  }
}
/** Compara arrays u objetos por su JSON. */
const igual = (a, b) => JSON.stringify(a) === JSON.stringify(b);
/** true si fn() lanza un error. */
const lanza = (fn) => {
  try {
    fn();
    return false;
  } catch {
    return true;
  }
};

// ----- 3) LISTA DE PRUEBA (pequeña, con valores fáciles) · no la cambies
const L = [
  { id: 'X1', comprador: 'Ana', cantidad: 1, precio: 10, pagada: false, fecha: '2026-11-01' },
  { id: 'X2', comprador: 'Eva', cantidad: 2, precio: 5, pagada: true, fecha: '2026-11-02' },
  { id: 'X3', comprador: 'Ana', cantidad: 3, precio: 4, pagada: false, fecha: '2026-11-03' },
];
const copiaInicial = JSON.stringify(L);
const datosValidos = { comprador: 'Leo', cantidad: 2, precio: 6 };

// ----- 4) PRUEBAS ------------------------------------------------------
// Ejemplo (ya hecho):
probar('eliminarEntrada quita el elemento', () => eliminarEntrada(L, 'X2').length === 2);

// Escribe aquí tus pruebas:


console.log(`Pruebas: ${pasadas} pasadas, ${falladas} falladas`);
