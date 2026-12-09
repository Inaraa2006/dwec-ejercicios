'use strict';

// =====================================================================
// 1. TRANSFORMAR (map) · Siempre devuelven un array nuevo sin mutar
// =====================================================================

/** Extrae solo el título de cada libro. */
function titulos(libros) {
  return libros.map((l) => l.titulo);
}

/** Formatea precio en euros ('es-ES') y devuelve texto por libro. */
function resumenes(libros) {
  const f = new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' });
  return libros.map((l) => `${l.titulo} (${l.anio}) · ${f.format(l.precio)}`);
}

/**
 * Devuelve copia con precio +7% IGIC redondeado a 2 decimales.
 * Truco: {...l} crea un objeto nuevo para no mutar el original.
 */
function conIgic(libros) {
  return libros.map((l) => ({
    ...l,
    precio: Math.round(l.precio * 1.07 * 100) / 100,
  }));
}

/** Convierte cada libro en una fila <tr> y las une en un solo string. */
function filasHtml(libros) {
  return libros
    .map((l) => `<tr><td>${l.titulo}</td><td>${l.autor}</td><td>${l.precio} €</td></tr>`)
    .join('');
}

// =====================================================================
// 2. FILTRAR Y BUSCAR (filter, find, findIndex)
// =====================================================================

/** Filtra libros disponibles (booleano truthy). */
function disponibles(libros) {
  return libros.filter((l) => l.disponible);
}

/** Filtra por igualdad exacta de categoría. */
function porCategoria(libros, categoria) {
  return libros.filter((l) => l.categoria === categoria);
}

/** Filtra por rango cerrado [min, max]. */
function entrePrecios(libros, min, max) {
  return libros.filter((l) => l.precio >= min && l.precio <= max);
}

/**
 * Filtra libros que contengan la etiqueta.
 * Truco: comprobar l.etiquetas antes evita error si algún libro no tiene array.
 */
function conEtiqueta(libros, etiqueta) {
  return libros.filter((l) => l.etiquetas && l.etiquetas.includes(etiqueta));
}

/**
 * Busca en título o autor ignorando mayúsculas y tildes.
 * NFD separa la letra de la tilde; el regex borra las tildes (\u0300-\u036f).
 */
function buscar(libros, texto) {
  const norm = (s) =>
    s
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase();
  const t = norm(texto);
  return libros.filter((l) => norm(l.titulo).includes(t) || norm(l.autor).includes(t));
}

/** Devuelve el PRIMER objeto que cumpla la condición, o undefined si no existe. */
function porId(libros, id) {
  return libros.find((l) => l.id === id);
}

/** Devuelve el índice (0, 1, ...) o -1 si no lo encuentra. */
function posicionDe(libros, id) {
  return libros.findIndex((l) => l.id === id);
}

// =====================================================================
// 3. PREGUNTAS (some, every) · Siempre devuelven true o false
// =====================================================================

/** true si AL MENOS UNO no está disponible. */
function hayAgotados(libros) {
  return libros.some((l) => !l.disponible);
}

/** true si TODOS cumplen que precio es número positivo. */
function todosConPrecio(libros) {
  return libros.every((l) => typeof l.precio === 'number' && l.precio > 0);
}

/** true si existe algún libro con ese id. */
function existeId(libros, id) {
  return libros.some((l) => l.id === id);
}

/** Comprueba si un libro concreto (no el array) incluye la etiqueta. */
function tieneEtiqueta(libro, etiqueta) {
  return Boolean(libro.etiquetas && libro.etiquetas.includes(etiqueta));
}

// =====================================================================
// 4. REDUCIR (reduce) · Acumula un valor, objeto o máximo/mínimo
// =====================================================================

/** Suma precio * stock solo de los disponibles (valor inicial 0). */
function valorInventario(libros) {
  return libros
    .filter((l) => l.disponible)
    .reduce((acc, l) => acc + l.precio * (l.stock || 1), 0);
}

/** Media de precios; si está vacío devuelve 0 para evitar NaN (0 / 0). */
function precioMedio(libros) {
  if (libros.length === 0) return 0;
  return libros.reduce((acc, l) => acc + l.precio, 0) / libros.length;
}

/**
 * Sin valor inicial en reduce: arranca con el primer elemento.
 * Si el array está vacío, devolvemos undefined explícitamente.
 */
function masCaro(libros) {
  if (libros.length === 0) return undefined;
  return libros.reduce((prev, curr) => (curr.precio > prev.precio ? curr : prev));
}

/** Igual que masCaro, pero comparando año menor (<). */
function masAntiguo(libros) {
  if (libros.length === 0) return undefined;
  return libros.reduce((prev, curr) => (curr.anio < prev.anio ? curr : prev));
}

/**
 * Construye un objeto contador { categoria: cantidad } usando reduce.
 * Truco: (acc[clave] || 0) + 1 inicializa a 0 la primera vez.
 */
function contarPorCategoria(libros) {
  return libros.reduce((acc, l) => {
    acc[l.categoria] = (acc[l.categoria] || 0) + 1;
    return acc;
  }, {});
}

/** Convierte un array de objetos en un diccionario { [id]: libro } para acceso rápido. */
function indicePorId(libros) {
  return libros.reduce((acc, l) => {
    acc[l.id] = l;
    return acc;
  }, {});
}

// =====================================================================
// 5. ORDENAR Y AGRUPAR (toSorted, Object.groupBy) · Sin mutar
// =====================================================================

/**
 * Ordena por cualquier campo (texto o número) sin mutar (toSorted).
 * Si descendente es true, invierte el signo con -comp.
 */
function ordenarPor(libros, campo, descendente = false) {
  return libros.toSorted((a, b) => {
    const va = a[campo];
    const vb = b[campo];
    const comp = typeof va === 'string' ? va.localeCompare(vb, 'es') : va - vb;
    return descendente ? -comp : comp;
  });
}

/**
 * Los n mayores por un campo numérico.
 * Truco: toSorted (mayor a menor con b - a) + slice(0, n) para cortar los n primeros.
 */
function topN(libros, n, campo) {
  return libros.toSorted((a, b) => b[campo] - a[campo]).slice(0, n);
}

/** Agrupa en un objeto por categoría usando Object.groupBy. */
function agruparPorCategoria(libros) {
  return Object.groupBy(libros, (l) => l.categoria);
}

/** Agrupa por década (ej. 1998 -> '1990s'). */
function agruparPorDecada(libros) {
  return Object.groupBy(libros, (l) => `${Math.floor(l.anio / 10) * 10}s`);
}

/**
 * Agrupa por categoría y calcula métricas por grupo sin bucles for:
 * Object.entries convierte el objeto en pares [clave, array], map transforma cada par
 * y Object.fromEntries reconstruye el objeto final.
 */
function estadisticasPorCategoria(libros) {
  const grupos = Object.groupBy(libros, (l) => l.categoria);
  return Object.fromEntries(
    Object.entries(grupos).map(([cat, lista]) => [
      cat,
      {
        cantidad: lista.length,
        precioMedio: lista.reduce((acc, l) => acc + l.precio, 0) / lista.length,
        paginasTotales: lista.reduce((acc, l) => acc + l.paginas, 0),
      },
    ])
  );
}

// =====================================================================
// 6. ENCADENAR OPERACIONES (filter -> toSorted -> map / flatMap + Set)
// =====================================================================

/** Títulos de libros técnicos disponibles de < 30 €, ordenados por páginas. */
function consulta1(libros) {
  return libros
    .filter((l) => l.categoria === 'tecnico' && l.disponible && l.precio < 30)
    .toSorted((a, b) => a.paginas - b.paginas)
    .map((l) => l.titulo);
}

/**
 * Etiquetas únicas de novelas ordenadas alfabéticamente.
 * flatMap aplana los arrays de etiquetas en uno solo; Set elimina repetidos.
 */
function consulta2(libros) {
  return [
    ...new Set(
      libros
        .filter((l) => l.categoria === 'novela')
        .flatMap((l) => l.etiquetas || [])
    ),
  ].toSorted((a, b) => a.localeCompare(b, 'es'));
}

/** Autor con más libros: contamos con reduce y buscamos el máximo en Object.entries. */
function consulta3(libros) {
  const cont = libros.reduce((acc, l) => {
    acc[l.autor] = (acc[l.autor] || 0) + 1;
    return acc;
  }, {});
  return Object.entries(cont).reduce(
    (max, curr) => (curr[1] > max[1] ? curr : max),
    ['', 0]
  )[0];
}

// =====================================================================
// 7. COMPARACIÓN CON ARRAYS NUMÉRICOS (reduce, filter, map)
// =====================================================================

const notas = [7.5, 4, 9, 6.25, 10, 3.5, 8];
const maximo = notas.reduce((m, n) => (n > m ? n : m), notas[0]); // Mayor valor
const minimo = notas.reduce((m, n) => (n < m ? n : m), notas[0]); // Menor valor
const media = notas.reduce((a, n) => a + n, 0) / notas.length; // Promedio
const aprobados = notas.filter((n) => n >= 5).length; // Cantidad que cumplen condición
const redondeadas = notas.map((n) => Math.round(n)); // Nuevo array redondeado

console.assert(titulos(libros).length === 20, 'titulos');
console.assert(disponibles(libros).length === 17, 'disponibles');
console.assert(aprobados === 5, 'aprobados');
