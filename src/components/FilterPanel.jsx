import React, { useState } from "react";
import "./FilterPanel.css";

export default function FilterPanel({ setMovies }) {
  const [genre, setGenre] = useState("");
  const [year, setYear] = useState("");
  const [rating, setRating] = useState("");

  const handleSearch = async () => {
    const API_KEY = import.meta.env.VITE_OMDB_API_KEY;
    let query = `https://www.omdbapi.com/?apikey=${API_KEY}&type=movie`;

    if (genre) query += `&genre=${genre}`;
    if (year) query += `&y=${year}`;
    if (rating) query += `&r=${rating}`;

    const res = await fetch(query);
    const data = await res.json();
    if (data.Search) setMovies(data.Search);
    else setMovies([]);
  };

  return (
    <div className="filter-panel">
      <input
        type="text"
        placeholder="Genre (e.g., Action)"
        value={genre}
        onChange={(e) => setGenre(e.target.value)}
      />
      <input
        type="text"
        placeholder="Year"
        value={year}
        onChange={(e) => setYear(e.target.value)}
      />
      <input
        type="text"
        placeholder="Rating (IMDB)"
        value={rating}
        onChange={(e) => setRating(e.target.value)}
      />
      <button className="search-btn" onClick={handleSearch}>
        🔍 Search
      </button>
    </div>
  );
}
