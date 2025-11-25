import MovieList from "../components/MovieList";

function Home({ movies, loading }) {
  return (
    <div className="home">
      <h1>My Watchlist</h1>
      {loading ? <p>Loading...</p> : <MovieList movies={movies} />}
    </div>
  );
}

export default Home;
