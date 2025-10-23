/* 
EJERCICIO 19:
Dada una cadena de texto, crea una función que devuelva un objeto donde
las claves (keys) son cada una de las letras de la cadena y el valor el
número de veces que se repite cada una de ellas.
Ejemplo: "Hello world"
{
    h: 1,
    e: 1,
    l: 3,
    o: 2,
    r: 1,
    d: 1,
}
Nota: siempre letras minúsculas y sin tildes (para simplificar)
*/


export function exercise19(text = "Helo world") {
  if (typeof text !== "string" || text.trim().length === 0) {
    return " Debes introducir una cadena de texto válida.";
  }

  const normalized = text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-zñ]/g, "");

  const letterCount = {};
  for (const char of normalized) {
    letterCount[char] = (letterCount[char] || 0) + 1;
  }

  return letterCount;
}
