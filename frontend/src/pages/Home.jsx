import { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const { data } = await axios.get('/api/movies');
        setMovies(data);
      } catch (error) {
        console.error('Error fetching movies:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchMovies();
  }, []);

  if (loading) return <div style={{ textAlign: 'center', marginTop: '2rem' }}>Loading movies...</div>;

  return (
    <div>
      <h1 style={{ marginBottom: '2rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
        Trending Movies
      </h1>
      {movies.length === 0 ? (
        <p>No movies found. Please add some from the Admin Panel.</p>
      ) : (
        <div className="movie-grid">
          {movies.map((movie) => (
            <Link to={`/movie/${movie._id}`} key={movie._id} className="movie-card">
              <img src={movie.posterImage} alt={movie.title} className="movie-poster" />
              <div className="movie-info">
                <h3 className="movie-title">{movie.title}</h3>
                <div className="movie-meta">
                  <span>{movie.releaseYear}</span>
                  <div className="rating-badge">
                    <Star size={16} fill="var(--accent)" />
                    {movie.averageRating.toFixed(1)}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
