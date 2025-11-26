function MovieCard({ movie, onToggleWatch }) {
  return (
    <div className="movie-card">
      <h3>{movie.title}</h3>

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
