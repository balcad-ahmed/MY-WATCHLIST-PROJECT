import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";

import NavBar from "./components/NavBar.jsx";
import Home from "./pages/Home.jsx";
import AddMovie from "./pages/AddMovie.jsx";
import About from "./pages/About.jsx";

import "./App.css";

function App() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    fetch("http://localhost:3000/movies")
      .then((res) => res.json())
      .then((data) => {
        setMovies(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching movies:", err);
        setLoading(false);
      });
  }, []);

  function handleToggleWatch(movie) {
    const updatedMovie = { ...movie, watched: !movie.watched };

    setMovies((prev) =>
      prev.map((m) => (m.id === movie.id ? updatedMovie : m))
    );

    fetch(`http://localhost:3000/movies/${movie.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ watched: updatedMovie.watched }),
    }).catch((err) => console.error("Error updating movie:", err));
  }

  function handleAddMovie(newMovie) {
    if (
      !newMovie.title.trim() ||
      !newMovie.director.trim() ||
      !newMovie.year
    ) {
      alert("Please fill all fields");
      return;
    }

    const tempId = Date.now();
    const optimisticMovie = { ...newMovie, id: tempId };

    setMovies((prev) => [...prev, optimisticMovie]);

    fetch("http://localhost:3000/movies", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(optimisticMovie),
    })
      .then((res) => res.json())
      .then((savedMovie) => {
        setMovies((prev) =>
          prev.map((m) => (m.id === tempId ? savedMovie : m))
        );
      })
      .catch((err) => console.error("Error adding movie:", err));
  }

  // edit handler
  function handleUpdateMovie(id, updates) {
    setMovies((prev) =>
      prev.map((movie) =>
        movie.id === id ? { ...movie, ...updates } : movie
      )
    );

    fetch(`http://localhost:3000/movies/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updates),
    }).catch((err) => console.error("Error updating movie:", err));
  }

  function handleToggleTheme() {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  }

  return (
    <div className="App">
      <NavBar theme={theme} onToggleTheme={handleToggleTheme} />

      <main>
        <Routes>
          <Route
            path="/"
            element={
              <Home
                movies={movies}
                loading={loading}
                onToggleWatch={handleToggleWatch}
                onUpdateMovie={handleUpdateMovie}
              />
            }
          />
          <Route
            path="/add"
            element={<AddMovie onAddMovie={handleAddMovie} />}
          />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
