function MovieCard({ movie, onToggleWatch }) {
  return (
    <div className="movie-card">
      <h3>{movie.title}</h3>
      <p><strong>Director:</strong> {movie.director}</p>
      <p><strong>Year:</strong> {movie.year}</p>

      <p className={movie.watched ? "watched" : "not-watched"}>
        {movie.watched ? "Watched ✔" : "Not Watched"}
      </p>

      <button onClick={() => onToggleWatch(movie)}>
        {movie.watched ? "Mark Unwatched" : "Mark Watched"}
      </button>
    </div>
  );
}

export default MovieCard;
