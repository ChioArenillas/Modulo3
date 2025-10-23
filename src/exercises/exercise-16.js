/* 
EJERCICIO 16:
Dado un año como parámetro (número), devuelve el número del siglo al que pertenece.
*/

export function exercise16(year) {
  if (typeof year !== "number" || !Number.isFinite(year) || year <= 0) {
    return " El año debe ser un número positivo válido";
  }
  const century = Math.ceil(year / 100);
  return `El año ${year} pertenece al siglo ${century}`;
}