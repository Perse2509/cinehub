import "./MovieModal.css";

export default function MovieModal({ movie, close }) {
  if (!movie) return null;

  return (
    <div className="modal-backdrop" onClick={close}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        
        <button className="modal-close" onClick={close}>✖</button>

        <div className="modal-body">
          
          {/* Poster */}
          <img
            src={
              movie.Poster !== "N/A"
                ? movie.Poster
                : "https://via.placeholder.com/300x450?text=No+Image"
            }
            alt={movie.Title}
          />

          {/* Movie Information */}
          <div className="modal-info">
            <h2>{movie.Title}</h2>

            <p><strong>🎭 Genre:</strong> {movie.Genre}</p>
            <p><strong>🎬 Director:</strong> {movie.Director}</p>
            <p><strong>👥 Cast:</strong> {movie.Actors}</p>
            <p><strong>⭐ IMDb Rating:</strong> {movie.imdbRating}</p>

            <p className="plot">
              <strong>📝 Plot:</strong><br />
              {movie.Plot}
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}

