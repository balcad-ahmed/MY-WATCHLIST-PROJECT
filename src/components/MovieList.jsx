import MovieCard from "./MovieCard.jsx";

function MovieList({ movies, onToggleWatch }) {
  return (
    <div className="movie-list">
      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          onToggleWatch={onToggleWatch}
        />
      ))}
    </div>
  );
}

export default MovieList;
