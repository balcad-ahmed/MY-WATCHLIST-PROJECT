import AddMovieForm from "../components/AddMovieForm";

function AddMovie({ onAddMovie }) {
  return (
    <div className="add-movie-page">
      <h1>Add a New Movie</h1>
      <AddMovieForm onAddMovie={onAddMovie} />
    </div>
  );
}

export default AddMovie;
