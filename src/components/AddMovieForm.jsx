import { useState } from "react";

function AddMovieForm({ onAddMovie }) {
  const [title, setTitle] = useState("");
  const [director, setDirector] = useState("");
  const [year, setYear] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (!title.trim() || !director.trim() || !year.trim()) {
      alert("All fields are required");
      return;
    }

    const newMovie = {
      title,
      director,
      year: Number(year),
      watched: false,
    };

    onAddMovie(newMovie);

    setTitle("");
    setDirector("");
    setYear("");
  }

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <label>
        Title
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Movie title"
        />
      </label>

      <label>
        Director
        <input
          value={director}
          onChange={(e) => setDirector(e.target.value)}
          placeholder="Director name"
        />
      </label>

      <label>
        Year
        <input
          type="number"
          value={year}
          onChange={(e) => setYear(e.target.value)}
          placeholder="Year"
        />
      </label>

      <button type="submit">Add Movie</button>
    </form>
  );
}

export default AddMovieForm;
