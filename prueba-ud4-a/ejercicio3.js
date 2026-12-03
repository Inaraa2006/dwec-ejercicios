/* =====================================================================
   Prueba práctica UD4 · Versión A · Ejercicio 3 · CRUD sin mutar y pruebas
   Nombre y apellidos:
   ===================================================================== */
'use strict';

// ----- 1) Escribe aquí tus funciones (con JSDoc) ----------------------
// marcarPagado(lista, id) · anadirAlquiler(lista, datos) · eliminarAlquiler(lista, id)
// Apartado e) (sobresaliente): actualizarAlquiler(lista, id, cambios)

function marcarPagado(lista, id) {
  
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


console.log(`Pruebas: ${pasadas} pasadas, ${falladas} falladas`);
