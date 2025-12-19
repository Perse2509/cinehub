// Home.jsx
import React, { useEffect, useState, useRef } from "react";
import MovieCard from "../components/MovieCard";
import FilterPanel from "../components/FilterPanel";
import Footer from "../components/Footer";
import "./Home.css";

export default function Home() {
  const API_KEY = import.meta.env.VITE_OMDB_API_KEY;

  // ----- Hero Section -----
  const topMoviesIDs = [
    "tt0111161", "tt0068646", "tt0071562", "tt0468569",
    "tt0050083", "tt0108052", "tt0167260", "tt0110912",
    "tt0137523", "tt0120737"
  ];
  const [topMovies, setTopMovies] = useState([]);

  // ----- Movie Grid -----
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const loaderRef = useRef(null);

  // ----- Fetch Hero Movies -----
  useEffect(() => {
    async function fetchTopMovies() {
      const promises = topMoviesIDs.map((id) =>
        fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}`).then(res => res.json())
      );
      const data = await Promise.all(promises);
      setTopMovies(data);
    }
    fetchTopMovies();
  }, []);

  // ----- Fetch Movie Grid -----
  useEffect(() => {
    async function fetchMovies() {
      setLoading(true);
      const res = await fetch(
        `https://www.omdbapi.com/?apikey=${API_KEY}&s=movie&type=movie&page=${page}`
      );
      const data = await res.json();
      if (data.Search) setMovies(prev => [...prev, ...data.Search]);
      else setHasMore(false);
      setLoading(false);
    }
    fetchMovies();
  }, [page]);

  // ----- Infinite Scroll Observer -----
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !loading) {
          setPage(p => p + 1);
        }
      },
      { threshold: 1 }
    );
    if (loaderRef.current) observer.observe(loaderRef.current);
    return () => observer.disconnect();
  }, [hasMore, loading]);

  // ----- Recommendations from Favourites -----
  const favourites = JSON.parse(localStorage.getItem("favourites")) || [];
  const recommendedMovies = favourites.length > 0 ? favourites : movies.slice(0, 6); // fallback: first 6 movies if no favourites

  return (
    <div className="home-container">

      {/* HERO SECTION */}
      <section className="hero-section">
        <h2 className="section-title">Must-Watch Movies</h2>
        <div className="carousel-container">
          <div className="carousel">
            {topMovies.map((movie) => (
              <MovieCard key={movie.imdbID} movie={movie} />
            ))}
          </div>
        </div>
      </section>

      {/* MOVIE GRID WITH FILTER */}
      <section className="grid-section">
        <h2 className="section-title">🎞 Watchlist Feed</h2>
        <FilterPanel setMovies={setMovies} />
        <div className="carousel-container">
          <div className="carousel">
            {movies.map((movie, index) => (
              <MovieCard key={`${movie.imdbID}-${index}`} movie={movie} />
            ))}
            <div ref={loaderRef} />
          </div>
        </div>
      </section>

      {/* RECOMMENDATIONS BASED ON FAVOURITES */}
      <section className="recommend-section">
        <h2 className="section-title">🧠 Recommended for You</h2>
        <div className="carousel-container">
          <div className="carousel">
            {recommendedMovies.map((movie) => (
              <MovieCard key={movie.imdbID} movie={movie} />
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <Footer />

    </div>
  );
}

