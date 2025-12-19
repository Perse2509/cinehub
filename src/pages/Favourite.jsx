import React, { useEffect, useState } from "react";
import MovieCard from "../components/MovieCard";

export default function Favourite() {
  const [favourites, setFavourites] = useState([]);

  useEffect(() => {
    const storedFavourites = JSON.parse(localStorage.getItem("favourites")) || [];
    setFavourites(storedFavourites);
  }, []);

  if (favourites.length === 0) {
    return <p style={{ textAlign: "center", marginTop: "50px" }}>💔 You haven’t hearted any movies yet!</p>;
  }

  return (
    <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "20px" }}>
      <h2 className="section-title">❤️ Your Favourite Movies</h2>
      <div className="movie-grid">
        {favourites.map(movie => (
          <MovieCard key={movie.imdbID} movie={movie} />
        ))}
      </div>
    </div>
  );
}
