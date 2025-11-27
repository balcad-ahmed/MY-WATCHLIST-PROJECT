import MovieCard from "./MovieCard.jsx";

function MovieList({ movies, onToggleWatch, onUpdateMovie }) {
  if (!movies.length) return <p>No movies found.</p>;

  return (
    <div className="movie-list">
      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          onToggleWatch={onToggleWatch}
          onUpdateMovie={onUpdateMovie}   
        />
      ))}
    </div>
  );
}

export default MovieList;
