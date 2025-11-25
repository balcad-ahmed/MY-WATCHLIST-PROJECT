import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";

import NavBar from "./components/NavBar";

import Home from "./pages/Home";
import About from "./pages/About";
import AddMovie from "./pages/AddMovie";

import "./App.css";

function App() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  // GET movies on first load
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

  // POST + optimistic update
  function handleAddMovie(newMovie) {
    // temporary ID for UI until json-server returns real ID
    const tempId = Date.now();
    const optimisticMovie = { ...newMovie, id: tempId };

    // Update UI first
    setMovies((prev) => [...prev, optimisticMovie]);

    // Save to backend
    fetch("http://localhost:3000/movies", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(optimisticMovie),
    })
      .then((res) => res.json())
      .then((savedMovie) => {
        // Replace temporary movie with real saved movie
        setMovies((prev) =>
          prev.map((m) => (m.id === tempId ? savedMovie : m))
        );
      })
      .catch((err) => console.error("POST error:", err));
  }

  return (
    <div className="App">
      <NavBar />

      <main className="main-content">
        <Routes>
          <Route
            path="/"
            element={<Home movies={movies} loading={loading} />}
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
