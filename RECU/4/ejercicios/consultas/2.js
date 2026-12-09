const pedidos = [
  { id: 'P1', producto: 'Teclado', unidades: 2, precioUnitario: 35, enviado: true },
  { id: 'P2', producto: 'Monitor', unidades: 1, precioUnitario: 180, enviado: false },
  { id: 'P3', producto: 'Ratón',   unidades: 3, precioUnitario: 15, enviado: true },
];

// ① Array con el importe de cada pedido (unidades * precioUnitario) usando map:
const importesPedido = pedidos.map((p) => p.unidades * p.precioUnitario);

// ② Suma total de todos los importes usando reduce con valor inicial 0:
const facturacionTotal = importesPedido.reduce((suma, importe) => suma + importe,0);

// ③ ¿Hay algún pedido de más de 2 unidades? usando some:
const hayPedidosGrandes = pedidos.some((p) => p.unidades > 2);

// ④ Copia ordenada por precioUnitario de MENOR a MAYOR sin mutar pedidos usando toSorted:
const porPrecioAsc = pedidos.toSorted((a, b) => a.precioUnitario - b.precioUnitario);

const peliculas = [
  { titulo: 'Dune',       minutos: 155, vista: true },
  { titulo: 'Interestelar', minutos: 169, vista: false },
  { titulo: 'Amélie',     minutos: 122, vista: true },
];

// ① Array solo con los títulos de las películas usando map:
const titulos = peliculas.map((p) => p.titulo);

// ② Suma total de minutos de todas las películas usando reduce con valor inicial 0:
const duracionTotal = peliculas.reduce((suma, pelicula) => suma + pelicula.minutos ,0);

// ③ ¿Hay alguna película que NO esté vista (!p.vista)? usando some:
const hayPendientes = peliculas.some((p) => !p.vista);

// ④ Copia ordenada por minutos de MAYOR a MENOR sin mutar peliculas usando toSorted:
const masLargasPrimero = peliculas.toSorted((a, b) => b.minutos - a.minutos);