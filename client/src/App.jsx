import './App.css';
import { useRef, useState } from 'react';
import MovieCard from './components/MovieCard';
import MovieDetails from './components/MovieDetails';
import SearchBar from './components/SearchBar';

function App() {
  const movies = [
    {
      title: "Batman Begins",
      year: 2005,
      genre: "Action",
      rating: 8.2,
      image: "https://image.tmdb.org/t/p/w500/8RW2runSEc34IwKN2D1aPcJd2UL.jpg",
      backdrop: "https://image.tmdb.org/t/p/original/zfbjgQE1uSd9wiPTX4VzsLi0rGG.jpg"
    },
    {
      title: "Interstellar",
      year: 2014,
      genre: "Sci-Fi",
      rating: 8.7,
      image: "https://image.tmdb.org/t/p/w500/nCbkOyOMTEwlEV0LtCOvCnwEONA.jpg",
      backdrop: "https://image.tmdb.org/t/p/original/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg"
    },
    {
      title: "The Dark Knight",
      year: 2008,
      genre: "Action",
      rating: 9.0,
      image: "https://image.tmdb.org/t/p/w500/1hRoyzDtpgMU7Dz4JF22RANzQO7.jpg",
      backdrop: "https://image.tmdb.org/t/p/w500/1hRoyzDtpgMU7Dz4JF22RANzQO7.jpg"
    }
  ];

  const [selectedMovie, setSelectedMovie] = useState(movies[0]);
  const [filteredMovies, setFilteredMovies] = useState(movies);
  const scrollRef = useRef(null);

  const handleSearch = (query) => {
    const result = movies.filter((movie) =>
      movie.title.toLowerCase().includes(query.toLowerCase())
    );

    setFilteredMovies(result);

    if (result.length > 0) {
      setSelectedMovie(result[0]);
    } else {
      setSelectedMovie(null);
    }
  };

  const scrollLeft = () => {
    scrollRef.current.scrollBy({ left: -300, behavior: 'smooth' });
  };

  const scrollRight = () => {
    scrollRef.current.scrollBy({ left: 300, behavior: 'smooth' });
  };

  return (
    <div
      className="app"
      style={{
        backgroundImage: `url(${selectedMovie?.backdrop || selectedMovie?.image})`
      }}
    >
      <h1 className="title">🎬 Movie App - Khalil</h1>

      <SearchBar onSearch={handleSearch} />

      <MovieDetails movie={selectedMovie} />

      <div className="carousel-buttons">
        <button onClick={scrollLeft}>◀</button>
        <button onClick={scrollRight}>▶</button>
      </div>

      <div className="movies-container" ref={scrollRef}>
        {filteredMovies.map((movie, index) => (
          <MovieCard
            key={index}
            movie={movie}
            onSelect={setSelectedMovie}
          />
        ))}
      </div>
    </div>
  );
}

export default App;