/* =====================================================================
   Prueba práctica UD4 · Versión B · Ejercicio 3 · CRUD sin mutar y pruebas
   SOLUCIÓN (uso exclusivo del profesorado)
   ===================================================================== */
'use strict';

// ----- 1) Escribe aquí tus funciones (con JSDoc) ----------------------
// marcarPagada(lista, id) · anadirEntrada(lista, datos) · eliminarEntrada(lista, id)
// Apartado e) (sobresaliente): actualizarEntrada(lista, id, cambios)

/**
 * Devuelve una lista nueva con esa compra marcada como pagada (sin mutar).
 * Si el id no existe, devuelve una copia igual.
 * @param {Entrada[]} lista
 * @param {string} id
 * @returns {Entrada[]}
 */
function marcarPagada(lista, id) {
  return lista.map((e) => (e.id === id ? { ...e, pagada: true } : e));
}

/**
 * Añade una compra nueva (id generado, fecha de hoy, sin pagar) y devuelve la lista nueva.
 * @param {Entrada[]} lista
 * @param {{ comprador: string, cantidad: number, precio: number }} datos
 * @returns {Entrada[]}
 * @throws {Error} Si cantidad no es un entero ≥ 1 o precio no es un número positivo.
 */
function anadirEntrada(lista, datos) {
  if (!Number.isInteger(datos.cantidad) || datos.cantidad < 1) {
    throw new Error('La cantidad debe ser un entero mayor o igual que 1');
  }
  if (typeof datos.precio !== 'number' || !(datos.precio > 0)) {
    throw new Error('El precio debe ser un número positivo');
  }
  const nuevo = {
    ...datos,
    id: crypto.randomUUID(),
    pagada: false,
    fecha: new Date().toISOString().slice(0, 10),
  };
  return [...lista, nuevo];
}

/**
 * Devuelve la lista sin la compra indicada.
 * @param {Entrada[]} lista
 * @param {string} id
 * @returns {Entrada[]}
 */
function eliminarEntrada(lista, id) {
  return lista.filter((e) => e.id !== id);
}

/*
 * d) ¿Por qué no hacemos lista[i].cantidad = …?
 * Porque el objeto es una referencia compartida con la lista original: la cambiaríamos fuera
 * de la función. Creamos un objeto nuevo con spread y una lista nueva con map.
 */
/**
 * Devuelve una lista nueva con la compra indicada actualizada; el id no se puede cambiar.
 * Si el id no existe, devuelve una copia igual.
 * @param {Entrada[]} lista
 * @param {string} id
 * @param {Partial<Entrada>} cambios
 * @returns {Entrada[]}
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
probar('marcarPagada marca la compra', () => marcarPagada(L, 'X1').find((e) => e.id === 'X1').pagada === true);
probar('marcarPagada con id inexistente deja todo igual', () => igual(marcarPagada(L, 'NO'), L));
probar('marcarPagada no muta', () => {
  marcarPagada(L, 'X1');
  return JSON.stringify(L) === copiaInicial;
});
probar('anadirEntrada añade una sin pagar', () => {
  const nueva = anadirEntrada(L, datosValidos);
  return nueva.length === 4 && nueva.at(-1).pagada === false && nueva.at(-1).comprador === 'Leo';
});
probar('anadirEntrada con 1 entrada (límite)', () => anadirEntrada(L, { ...datosValidos, cantidad: 1 }).length === 4);
probar('anadirEntrada lanza con 0 entradas', () => lanza(() => anadirEntrada(L, { ...datosValidos, cantidad: 0 })));
probar('anadirEntrada lanza con precio no numérico', () => lanza(() => anadirEntrada(L, { ...datosValidos, precio: '6' })));
probar('anadirEntrada no muta', () => {
  anadirEntrada(L, datosValidos);
  return JSON.stringify(L) === copiaInicial;
});
probar('eliminarEntrada con id inexistente', () => eliminarEntrada(L, 'NO').length === 3);
probar('eliminarEntrada no muta', () => {
  eliminarEntrada(L, 'X1');
  return JSON.stringify(L) === copiaInicial;
});
// d)
probar('actualizarEntrada cambia la cantidad', () => actualizarEntrada(L, 'X2', { cantidad: 5 })[1].cantidad === 5);
probar('actualizarEntrada no deja cambiar el id', () => actualizarEntrada(L, 'X2', { id: 'Z' })[1].id === 'X2');
probar('actualizarEntrada no muta', () => {
  actualizarEntrada(L, 'X2', { cantidad: 5 });
  return JSON.stringify(L) === copiaInicial;
});


console.log(`Pruebas: ${pasadas} pasadas, ${falladas} falladas`);
