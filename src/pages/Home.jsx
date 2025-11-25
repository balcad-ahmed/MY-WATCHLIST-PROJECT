import MovieList from "../components/MovieList.jsx";

function Home({ movies, loading, onToggleWatch }) {
  return (
    <div className="home">
      <h1>My Watchlist</h1>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <MovieList movies={movies} onToggleWatch={onToggleWatch} />
      )}
    </div>
  );
}

export default Home;
