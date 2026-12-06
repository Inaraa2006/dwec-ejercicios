/* =====================================================================
   Prueba práctica UD4 · Versión B · Ejercicio 1 · Predice y completa
   SOLUCIÓN (uso exclusivo del profesorado)
   ===================================================================== */
'use strict';

/* ---------------------------------------------------------------------
   PARTE A · PREDICE Y JUSTIFICA
   Debajo de cada fragmento escribe QUÉ MUESTRA la consola y POR QUÉ
   (una línea con el concepto: referencia, copia con spread,
   orden como texto, closure, return olvidado…).
   Mientras la parte B tenga huecos este fichero no se ejecuta: si quieres
   comprobarlo, pega el fragmento en la consola de las DevTools.
   --------------------------------------------------------------------- */

// P1
{
  const a = [5, 6];
  const b = a;
  b.push(7);
  console.log(a.length, a === b);
}
// Salida: 3 true
// Porque: b no es una copia, es otra referencia al mismo array; push lo modifica para los dos.

// P2
{
  const c = [1, 2, 3];
  const d = [...c];
  d.pop();
  console.log(c.length, c === d);
}
// Salida: 3 false
// Porque: [...c] crea un array nuevo (copia superficial); modificar d no afecta a c.

// P3
{
  console.log([5, 40, 100].toSorted());
}
// Salida: [ 100, 40, 5 ]
// Porque: sin comparador ordena como texto ('100' < '40' < '5').

// P4
{
  function crear() {
    let n = 10;
    return () => {
      n += 5;
      return n;
    };
  }
  const s = crear();
  const t = crear();
  s();
  s();
  console.log(s(), t());
}
// Salida: 25 15
// Porque: closure: cada llamada a crear() tiene su propia n; s va por 25 y t empieza en 15.

// P5
{
  console.log([2, 4, 6].map((x) => { x / 2; }));
}
// Salida: [ undefined, undefined, undefined ]
// Porque: flecha con llaves sin return devuelve undefined en cada elemento.

/* ---------------------------------------------------------------------
   PARTE B · COMPLETA LOS HUECOS
   Sustituye cada hueco ① … ⑤ por el código que falta, SIN cambiar
   nada más. Usa el método de array que se indica. Sin bucles for.
   Datos: entradas.js (importe de una compra = cantidad × precio).
   --------------------------------------------------------------------- */

// ① Array con el importe de cada compra (map)
const importes = entradas.map((e) => e.cantidad * e.precio);

// ② Suma de todos los importes (reduce, con valor inicial)
const totalFacturado = importes.reduce((suma, importe) => suma + importe, 0);

// ③ Solo las compras pagadas (filter)
const pagadas = entradas.filter((e) => e.pagada);

// ④ ¿Hay alguna compra de más de 5 entradas? (some)
const hayGrandes = entradas.some((e) => e.cantidad > 5);

// ⑤ Copia ordenada por cantidad, de más a menos, SIN mutar entradas (toSorted)
const porCantidad = entradas.toSorted((a, b) => b.cantidad - a.cantidad);

console.log('Importes:', importes);
console.log('Total facturado:', totalFacturado);
console.log('Pagadas:', pagadas.length);
console.log('¿Alguna de más de 5 entradas?:', hayGrandes);
console.log('La mayor:', porCantidad[0].id, '· primera original:', entradas[0].id);
