import { useState } from "react";

function MovieCard({ movie, onToggleWatch, onUpdateMovie }) {
  const [isEditing, setIsEditing] = useState(false);
  const [tempTitle, setTempTitle] = useState(movie.title);
  const [tempDirector, setTempDirector] = useState(movie.director);
  const [tempYear, setTempYear] = useState(movie.year);

  const handleSave = () => {
    if (!tempTitle.trim() || !tempDirector.trim() || !String(tempYear).trim()) {
      alert("Title, director and year are required");
      return;
    }

    onUpdateMovie(movie.id, {
      title: tempTitle.trim(),
      director: tempDirector.trim(),
      year: Number(tempYear),
    });

    setIsEditing(false);
  };

  const handleCancel = () => {
    setTempTitle(movie.title);
    setTempDirector(movie.director);
    setTempYear(movie.year);
    setIsEditing(false);
  };

  return (
    <div className="movie-card">
      {isEditing ? (
        <>
          <label>
            Movie Name:
            <input
              type="text"
              value={tempTitle}
              onChange={(e) => setTempTitle(e.target.value)}
            />
          </label>

          <label>
            Director:
            <input
              type="text"
              value={tempDirector}
              onChange={(e) => setTempDirector(e.target.value)}
            />
          </label>

          <label>
            Year:
            <input
              type="number"
              value={tempYear}
              onChange={(e) => setTempYear(e.target.value)}
            />
          </label>

          <button onClick={handleSave}>Save</button>
          <button onClick={handleCancel}>Cancel</button>
        </>
      ) : (
        <>
          <h3 data-label="Movie Name:">{movie.title}</h3>
          <h3 data-label="Director:">{movie.director}</h3>
          <h3 data-label="Year:">{movie.year}</h3>
          <button onClick={() => setIsEditing(true)}>Edit Details</button>
        </>
      )}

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
