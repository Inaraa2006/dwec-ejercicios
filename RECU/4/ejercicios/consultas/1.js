'use strict';
/*P1 · Referencia: asignar un array u objeto copia la referencia en memoria; mutar uno afecta al otro y === da true.
P2 · toSorted() sin comparador: ordena como texto (UTF-16), no por valor numérico.
P3 · Closure: cada llamada crea un entorno propio con estado independiente.
P4 · {} sin return: un bloque con llaves en función flecha exige return explícito o devuelve undefined.
P5 · Copia superficial (spread): duplica solo el nivel exterior; los objetos internos siguen compartiendo referencia.*/
// --- BLOQUE A: Predice la salida y dime en una línea el concepto clave ---

// 1.
const nums = [10, 2, 5];
const copia = nums;
copia.push(8);
// ¿Qué muestra console.log(nums.length, nums === copia)? ¿Por qué?

// 2.
// ¿Qué muestra console.log([2, 10, 1].toSorted())? ¿Por qué?

// 3.
function hacerContador() {
  let c = 10;
  return () => {
    c -= 2;
    return c;
  };
}
const x = hacerContador();
const y = hacerContador();
x();
// ¿Qué muestra console.log(x(), y())? ¿Por qué?

// 4.
// ¿Qué muestra console.log([1, 2, 3].map((n) => { n * 2; }))? ¿Por qué?


// --- BLOQUE B: Completa con el método indicado (sin mutar) ---
const reservas = [
  { id: 'R1', cliente: 'Lucía', noches: 2, precioNoche: 50, pagada: true },
  { id: 'R2', cliente: 'Mateo', noches: 4, precioNoche: 40, pagada: false },
  { id: 'R3', cliente: 'Lucía', noches: 1, precioNoche: 60, pagada: true },
];

// ① Array con el importe de cada reserva (noches * precioNoche) usando map:
const importes = reservas.map((r) => r.noches * r.precioNoche);

// ② Suma total de importes usando reduce con valor inicial 0:
const total = importes.reduce((suma, importe) => suma + importe, 0);

// ③ ¿Hay alguna reserva de más de 3 noches? usando some:
const hayEstanciasLargas = reservas.some((a) => a.noches > 3);

// ④ Copia ordenada por noches de MAYOR a MENOR sin mutar reservas usando toSorted:
const porNoches = reservas.toSorted((a, b) => b.noches - a.noches);

console.log('Importes:', importes);
console.log('Total facturado:', total);
console.log('¿Alguno de más de 5 h?:', hayEstanciasLargas);
console.log('El más largo:', porNoches[0].id, '· primero original:', reservas[0].id);