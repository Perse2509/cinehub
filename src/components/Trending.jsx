import { useEffect, useState } from "react";
import { topMovies } from "../data/topMovies.js";
import "./Trending.css";

const fallbackPoster = "https://via.placeholder.com/300x450?text=No+Image";

export default function Trending() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const API_KEY = import.meta.env.VITE_OMDB_API_KEY;

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const promises = topMovies.map(id =>
          fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}`).then(res => res.json())
        );
        const data = await Promise.all(promises);
        const validMovies = data.filter(movie => movie && movie.Title);
        setMovies(validMovies);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchMovies();
  }, [API_KEY]);

  if (loading) return <p style={{ textAlign: "center", marginTop: "40px" }}>Loading movies...</p>;
  if (movies.length === 0) return <p style={{ textAlign: "center", marginTop: "40px" }}>No movies found</p>;

  return (
    <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
      <h2 className="trending-header">🎬 All-Time Greatest Movies</h2>
      <div className="trending-grid">
        {movies.map((movie, index) => (
          <div key={movie.imdbID || movie.Title + index} className="trending-card">
            <img
              src={movie.Poster !== "N/A" ? movie.Poster : fallbackPoster}
              alt={movie.Title}
            />
            <div>
              <p className="trending-title">{movie.Title}</p>
              <p className="trending-year">{movie.Year}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
