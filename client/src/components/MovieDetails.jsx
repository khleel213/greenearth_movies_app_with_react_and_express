function MovieDetails({ movie }) {
  if (!movie) {
    return <p>No movie selected</p>;
  }

  return (
    <div className="movie-details">
      <h2>{movie.title}</h2>
      <p><strong>Year:</strong> {movie.year}</p>
      <p><strong>Genre:</strong> {movie.genre}</p>
      <p><strong>Rating:</strong> {movie.rating}</p>
    </div>
  );
}

export default MovieDetails;