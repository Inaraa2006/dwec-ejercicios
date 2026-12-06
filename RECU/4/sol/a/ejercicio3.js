/* =====================================================================
   Prueba práctica UD4 · Versión A · Ejercicio 3 · CRUD sin mutar y pruebas
   SOLUCIÓN (uso exclusivo del profesorado)
   ===================================================================== */
'use strict';

// ----- 1) Escribe aquí tus funciones (con JSDoc) ----------------------
// marcarPagado(lista, id) · anadirAlquiler(lista, datos) · eliminarAlquiler(lista, id)
// Apartado e) (sobresaliente): actualizarAlquiler(lista, id, cambios)

/**
 * Devuelve una lista nueva con ese alquiler marcado como pagado (sin mutar).
 * Si el id no existe, devuelve una copia igual.
 * @param {Alquiler[]} lista
 * @param {string} id
 * @returns {Alquiler[]}
 */
function marcarPagado(lista, id) {
  return lista.map((a) => (a.id === id ? { ...a, pagado: true } : a));
}

/**
 * Añade un alquiler nuevo (id generado, fecha de hoy, sin pagar) y devuelve la lista nueva.
 * @param {Alquiler[]} lista
 * @param {{ cliente: string, horas: number, precioHora: number }} datos
 * @returns {Alquiler[]}
 * @throws {Error} Si horas no es un entero ≥ 1 o precioHora no es un número positivo.
 */
function anadirAlquiler(lista, datos) {
  if (!Number.isInteger(datos.horas) || datos.horas < 1) {
    throw new Error('Las horas deben ser un entero mayor o igual que 1');
  }
  if (typeof datos.precioHora !== 'number' || !(datos.precioHora > 0)) {
    throw new Error('El precio por hora debe ser un número positivo');
  }
  const nuevo = {
    ...datos,
    id: crypto.randomUUID(),
    pagado: false,
    fecha: new Date().toISOString().slice(0, 10),
  };
  return [...lista, nuevo];
}

/**
 * Devuelve la lista sin el alquiler indicado.
 * @param {Alquiler[]} lista
 * @param {string} id
 * @returns {Alquiler[]}
 */
function eliminarAlquiler(lista, id) {
  return lista.filter((a) => a.id !== id);
}

/*
 * d) ¿Por qué no hacemos lista[i].horas = …?
 * Porque el objeto es una referencia compartida con la lista original: la cambiaríamos fuera
 * de la función. Creamos un objeto nuevo con spread y una lista nueva con map.
 */
/**
 * Devuelve una lista nueva con el alquiler indicado actualizado; el id no se puede cambiar.
 * Si el id no existe, devuelve una copia igual.
 * @param {Alquiler[]} lista
 * @param {string} id
 * @param {Partial<Alquiler>} cambios
 * @returns {Alquiler[]}
 */
function actualizarAlquiler(lista, id, cambios) {
  return lista.map((a) => (a.id === id ? { ...a, ...cambios, id: a.id } : a));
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
  { id: 'X1', cliente: 'Ana', horas: 1, precioHora: 10, pagado: false, fecha: '2026-11-01' },
  { id: 'X2', cliente: 'Eva', horas: 2, precioHora: 5, pagado: true, fecha: '2026-11-02' },
  { id: 'X3', cliente: 'Ana', horas: 3, precioHora: 4, pagado: false, fecha: '2026-11-03' },
];
const copiaInicial = JSON.stringify(L);
const datosValidos = { cliente: 'Leo', horas: 2, precioHora: 6 };

// ----- 4) PRUEBAS ------------------------------------------------------
// Ejemplo (ya hecho):
probar('eliminarAlquiler quita el elemento', () => eliminarAlquiler(L, 'X2').length === 2);

// Escribe aquí tus pruebas:
probar('marcarPagado marca el alquiler', () => marcarPagado(L, 'X1').find((a) => a.id === 'X1').pagado === true);
probar('marcarPagado con id inexistente deja todo igual', () => igual(marcarPagado(L, 'NO'), L));
probar('marcarPagado no muta', () => {
  marcarPagado(L, 'X1');
  return JSON.stringify(L) === copiaInicial;
});
probar('anadirAlquiler añade uno sin pagar', () => {
  const nueva = anadirAlquiler(L, datosValidos);
  return nueva.length === 4 && nueva.at(-1).pagado === false && nueva.at(-1).cliente === 'Leo';
});
probar('anadirAlquiler con 1 hora (límite)', () => anadirAlquiler(L, { ...datosValidos, horas: 1 }).length === 4);
probar('anadirAlquiler lanza con 0 horas', () => lanza(() => anadirAlquiler(L, { ...datosValidos, horas: 0 })));
probar('anadirAlquiler lanza con precio no numérico', () => lanza(() => anadirAlquiler(L, { ...datosValidos, precioHora: '6' })));
probar('anadirAlquiler no muta', () => {
  anadirAlquiler(L, datosValidos);
  return JSON.stringify(L) === copiaInicial;
});
probar('eliminarAlquiler con id inexistente', () => eliminarAlquiler(L, 'NO').length === 3);
probar('eliminarAlquiler no muta', () => {
  eliminarAlquiler(L, 'X1');
  return JSON.stringify(L) === copiaInicial;
});
// d)
probar('actualizarAlquiler cambia las horas', () => actualizarAlquiler(L, 'X2', { horas: 5 })[1].horas === 5);
probar('actualizarAlquiler no deja cambiar el id', () => actualizarAlquiler(L, 'X2', { id: 'Z' })[1].id === 'X2');
probar('actualizarAlquiler no muta', () => {
  actualizarAlquiler(L, 'X2', { horas: 5 });
  return JSON.stringify(L) === copiaInicial;
});


console.log(`Pruebas: ${pasadas} pasadas, ${falladas} falladas`);
