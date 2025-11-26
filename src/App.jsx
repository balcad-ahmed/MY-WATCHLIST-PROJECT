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
  const [theme, setTheme] = useState("dark"); // "dark" | "light"

  // Attach theme to <html data-theme="...">
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  // GET movies on load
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

  // Toggle watched / not watched
  function handleToggleWatch(movie) {
    const updatedMovie = { ...movie, watched: !movie.watched };

    // optimistic UI
    setMovies((prev) =>
      prev.map((m) => (m.id === movie.id ? updatedMovie : m))
    );

    fetch(`http://localhost:3000/movies/${movie.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ watched: updatedMovie.watched }),
    }).catch((err) => console.error("Error updating movie:", err));
  }

  // Add new movie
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

    // optimistic UI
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

  // Toggle theme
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
              />
            }
          />
          <Route path="/add" element={<AddMovie onAddMovie={handleAddMovie} />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
