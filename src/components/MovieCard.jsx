import React, { useState, useEffect } from "react";
import "./MovieCard.css";

export default function MovieCard({ movie }) {
  const [showTrailer, setShowTrailer] = useState(false);
  const [liked, setLiked] = useState(false);

  // ----- This will check if the movie is already in favourites -----
  useEffect(() => {
    const favs = JSON.parse(localStorage.getItem("favourites")) || [];
    setLiked(favs.some((m) => m.imdbID === movie.imdbID));
  }, [movie.imdbID]);

  // ----- Toggle favourite -----
  const toggleFavourite = (e) => {
    e.stopPropagation(); 
    let favs = JSON.parse(localStorage.getItem("favourites")) || [];

    if (liked) {
      favs = favs.filter((m) => m.imdbID !== movie.imdbID);
    } else {
      favs.push(movie);
    }

    localStorage.setItem("favourites", JSON.stringify(favs));
    setLiked(!liked);
  };

  // ----- Tracking viewed movies -----
  const trackViewedMovie = (imdbID) => {
    const viewed = JSON.parse(localStorage.getItem("viewedMovies")) || [];
    if (!viewed.includes(imdbID)) {
      viewed.push(imdbID);
      localStorage.setItem("viewedMovies", JSON.stringify(viewed));
    }
  };

  const handleClick = () => {
    trackViewedMovie(movie.imdbID);
  };

  return (
    <div className="movie-card" onClick={handleClick}>
      <div className="poster-container">
        <img
  src={movie.Poster !== "N/A" ? movie.Poster : "/fallback/no-poster.png"}
  alt={movie.Title}
/>


        {/* Favourite Button */}
        <button
          className={`heart-btn ${liked ? "liked" : ""}`}
          onClick={toggleFavourite}
          title="Add to favourites"
        >
          ♥
        </button>

        <div className="overlay">
          <h3>{movie.Title}</h3>
          <p>
            {movie.Year} {movie.Genre ? `| ${movie.Genre}` : ""}
          </p>
          {movie.imdbRating && <p>⭐ {movie.imdbRating}</p>}
          {movie.Actors && <p>🎭 {movie.Actors}</p>}

          <button
            onClick={(e) => {
              e.stopPropagation();
              setShowTrailer(!showTrailer);
            }}
          >
            {showTrailer ? "Close Trailer" : "Watch Trailer"}
          </button>
        </div>
      </div>

      {showTrailer && (
        <iframe
          title={`${movie.Title}-trailer`}
          src={`https://www.youtube.com/embed?listType=search&list=${encodeURIComponent(
            movie.Title + " trailer"
          )}`}
          frameBorder="0"
          allowFullScreen
        ></iframe>
      )}
    </div>
  );
}








