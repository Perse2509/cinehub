// utils/recommendations.js

export function getTrendingRecommendations(movies) {
  if (!movies || movies.length === 0) return [];

  // Get favourites from localStorage
  const favourites = JSON.parse(localStorage.getItem("favourites")) || [];
  const favIds = favourites.map(m => m.imdbID);

  // Filter out favourites, filter valid ratings, sort by rating descending, take top 10
  return movies
    .filter(movie => movie.imdbID && !favIds.includes(movie.imdbID))
    .filter(movie => movie.imdbRating && movie.imdbRating !== "N/A")
    .sort((a, b) => parseFloat(b.imdbRating) - parseFloat(a.imdbRating))
    .slice(0, 10);
}
