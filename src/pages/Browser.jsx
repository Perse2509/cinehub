import { useEffect, useState } from "react";
import MovieModal from "../components/MovieModal";
import "./Browser.css";

// Default movie titles 
const defaultMovies = [
  "The Shawshank Redemption",
  "The Godfather",
  "Inception",
  "The Dark Knight",
  "Avengers"
];

export default function Browser() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const API_KEY = import.meta.env.VITE_OMDB_API_KEY;

  // Fetching movies by titles
  const fetchMoviesByTitles = async (titles) => {
    setLoading(true);
    try {
      const promises = titles.map(title =>
        fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${title}&type=movie`)
          .then(res => res.json())
      );
      const data = await Promise.all(promises);
      const allMovies = data.flatMap(d => (d.Search ? d.Search : []));
      setMovies(allMovies);
    } catch (err) {
      console.error(err);
      setMovies([]);
    } finally {
      setLoading(false);
    }
  };

  // Fetch suggestions when user types
  const fetchSuggestions = async (searchTerm) => {
    if (!searchTerm) {
      setSuggestions([]);
      return;
    }
    try {
      const res = await fetch(
        `https://www.omdbapi.com/?apikey=${API_KEY}&s=${searchTerm}&type=movie`
      );
      const data = await res.json();
      if (data.Search) setSuggestions(data.Search.slice(0, 5));
      else setSuggestions([]);
    } catch {
      setSuggestions([]);
    }
  };

  // Load default movies on page load
  useEffect(() => {
    fetchMoviesByTitles(defaultMovies);
  }, []);

  const handleChange = (e) => {
    const value = e.target.value;
    setQuery(value);
    fetchSuggestions(value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    fetchMoviesByTitles([query]);
    setSuggestions([]);
  };

  const handleSuggestionClick = (title) => {
    setQuery(title);
    fetchMoviesByTitles([title]);
    setSuggestions([]);
  };

  const openMovie = async (imdbID) => {
    try {
      const res = await fetch(
        `https://www.omdbapi.com/?apikey=${API_KEY}&i=${imdbID}&plot=full`
      );
      const data = await res.json();
      setSelectedMovie(data);
    } catch (err) {
      console.error(err);
    }
  };

  const closeMovie = () => setSelectedMovie(null);

  return (
    <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "20px" }}>
      <h2 className="browse-header">Browse Movies 🎬</h2>

      {/* Search Bar */}
      <form onSubmit={handleSubmit} className="browse-search">
        <input
          type="text"
          placeholder="Search for a movie..."
          value={query}
          onChange={handleChange}
        />
        <button type="submit">Search</button>

        {suggestions.length > 0 && (
          <ul className="suggestions-list">
            {suggestions.map((movie) => (
              <li
                key={movie.imdbID}
                onClick={() => handleSuggestionClick(movie.Title)}
              >
                {movie.Title} ({movie.Year})
              </li>
            ))}
          </ul>
        )}
      </form>

      {/* Loading */}
      {loading && (
        <p style={{ textAlign: "center", marginTop: "20px" }}>
          Searching the film vault… 🎥
        </p>
      )}

      {/* NO RESULTS MESSAGE  */}
      {!loading && movies.length === 0 && (
        <div className="no-results">
          <h3>🎬 Well… this is awkward</h3>
          <p>
            We searched every popcorn shelf 🍿 and still couldn’t find that movie.
          </p>
          <p>
            Try another title… or blame the multiverse 😄
          </p>
        </div>
      )}

      {/* Movie Grid */}
      <div className="browse-grid">
        {movies.map((movie, index) => (
          <div
            key={`${movie.imdbID}-${index}`}
            className="browse-card"
            onClick={() => openMovie(movie.imdbID)}
          >
            <img
              src={
                movie.Poster !== "N/A"
                  ? movie.Poster
                  : "https://via.placeholder.com/300x450?text=No+Image"
              }
              alt={movie.Title}
            />
            <div className="browse-overlay">
              <p>{movie.Year}</p>
              <p>{movie.Type}</p>
            </div>
            <p className="browse-title">{movie.Title}</p>
          </div>
        ))}
      </div>

      {selectedMovie && (
        <MovieModal movie={selectedMovie} close={closeMovie} />
      )}
    </div>
  );
}



