/* 
EJERCICIO 14:
Muestra un array que solo incluya el titulo de la pelicula mejor valorada de cada uno de estos actores:
- Leonardo Dicaprio
- Robert De Niro
- Tom Hanks
*/
import { movies } from "../dataFilms.js";

export function exercise14() {
  function filterByActor(movies, actor) {
    return movies.filter(movie => movie.actors.includes(actor));
  }

  function highestRating(movies) {
    if (!movies || movies.length === 0) return null;
    const resultado = [...movies].sort((a, b) => b.rating - a.rating);
    return resultado[0];
  }

  const result = [];
  ["Leonardo DiCaprio", "Robert De Niro", "Tom Hanks"].forEach(actor => {
    const actorMovies = filterByActor(movies, actor);
    const actorHighest = highestRating(actorMovies);
    if (actorHighest) result.push(actorHighest.title);
  });

  return result;
}
