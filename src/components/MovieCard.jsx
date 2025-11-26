function MovieCard({ movie, onToggleWatch }) {
  return (
    <div className="movie-card">
      <h3 data-label="Movie Name:">{movie.title}</h3>
      <h3 data-label="Director:">{movie.director}</h3>
      <h3 data-label="Year:">{movie.year}</h3>      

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
