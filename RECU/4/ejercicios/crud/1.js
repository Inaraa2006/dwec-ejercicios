'use strict';

// a) completarTarea(lista, id)
// Devuelve una lista nueva con la tarea de ese id marcada como completada: true
// (con map y spread), sin mutar la original. Si el id no existe, devuelve una copia igual.

/**
 * @param {tareas[]} lista
 * @param {string} id
 * @returns {tareas[]}
 */

function completarTarea(lista, id) {
    return lista.map((t) => (t.id === id ? { ...t, completada: true} : t));
}

// b) anadirTarea(lista, datos)
// Devuelve una lista nueva con la tarea añadida al final, con:
// - id: crypto.randomUUID()
// - completada: false
// - creadaEn: new Date().toISOString().slice(0, 10)
// Lanza un Error si prioridad no es un entero >= 1.

/**
 * @param {Array<Object>} lista
 * @param {{titulo: string, prioridad: number, }} datos
 * @returns {Array<Object>}
 * @throws {Error}
 */
function añadirTarea(lista, datos) {
    if (!Number.isInteger(datos.prioridad) || datos.prioridad < 1) {
        throw new Error('La prioridad debe ser un entero mayor o igual que 1');
    }
    const nueva = {
        ...datos,
        id: crypto.randomUUID(),
        completada: false,
        creadaEn: new Data().toISOString().slice(0,10),
    };
    return [...lista, nueva];
}

// c) eliminarTarea(lista, id)
// Devuelve una lista nueva sin la tarea de ese id (con filter), sin mutar.

/**
 * @param {tareas[]} lista
 * @param {string} id
 * @returns {tareas[]}
 */

function eliminarTarea(lista, id) {
    return lista.filter((t) => t.id !== id);
}


// --- ARNÉS DE PRUEBAS ---
let pasadas = 0;
let falladas = 0;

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

const igual = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const lanza = (fn) => {
  try {
    fn();
    return false;
  } catch {
    return true;
  }
};

const tareas = [
  { id: 'T1', titulo: 'Repasar array methods', prioridad: 1, completada: false, creadaEn: '2026-12-08' },
  { id: 'T2', titulo: 'Probar closures', prioridad: 2, completada: true, creadaEn: '2026-12-08' },
];
const copiaInicial = JSON.stringify(tareas);
const datosValidos = { titulo: 'Hacer simulacro', prioridad: 1 };

// d) Escribe al menos 3 pruebas con probar(...):
// - una normal de completarTarea
// - una de que anadirTarea lanza con prioridad no válida (ej. 0)
// - una de no mutación (JSON.stringify(tareas) === copiaInicial)
probar('completarTarea marca T1 como completada', () => {
  const resultado = completarTarea(tareas, 'T1');
  return resultado[0].completada === true;
});

probar('anadirTarea lanza error si prioridad es 0', () => {
  return lanza(() => anadirTarea(tareas, { ...datosValidos, prioridad: 0 }));
});

probar('completarTarea no muta tareas', () => {
  completarTarea(tareas, 'T1');
  return JSON.stringify(tareas) === copiaInicial;
});
