import { useState } from "react";
import MovieList from "../components/MovieList.jsx";

function Home({ movies, loading, onToggleWatch, onUpdateMovie }) {
  const [search, setSearch] = useState("");

  const filteredMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="home">
      <h1>My Watchlist</h1>

      <input
        type="text"
        className="search-bar"
        placeholder="Search movies by title..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {loading ? (
        <p>Loading...</p>
      ) : (
        <MovieList
          movies={filteredMovies}
          onToggleWatch={onToggleWatch}
          onUpdateMovie={onUpdateMovie}
        />
      )}
    </div>
  );
}

export default Home;
