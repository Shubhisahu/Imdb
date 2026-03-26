import { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { Star } from 'lucide-react';

const MovieDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [userRating, setUserRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        const { data } = await axios.get(`/api/movies/${id}`);
        setMovie(data);
        if (user) {
          const existingReview = data.reviews.find(r => r.user._id === user._id || r.user === user._id);
          if (existingReview) setUserRating(existingReview.rating);
        }
      } catch (error) {
        console.error('Error fetching movie:', error);
        setMessage('Movie not found');
      } finally {
        setLoading(false);
      }
    };
    fetchMovie();
  }, [id, user]);

  const handleRate = async (rating) => {
    if (!user) {
      navigate('/login');
      return;
    }
    try {
        const { data } = await axios.post(`/api/movies/${id}/rate`, { rating });
        setMovie(data.movie);
        setUserRating(rating);
        setMessage('Rating submitted successfully!');
        setTimeout(() => setMessage(''), 3000);
    } catch (error) {
        setMessage(error.response?.data?.message || 'Error submitting rating');
    }
  };

  if (loading) return <div style={{ textAlign: 'center', marginTop: '2rem' }}>Loading movie details...</div>;
  if (!movie) return <div style={{ textAlign: 'center', marginTop: '2rem' }}>{message}</div>;

  return (
    <div className="flex gap-4" style={{ flexWrap: 'wrap' }}>
      <div style={{ flex: '1 1 300px', maxWidth: '400px' }}>
        <img 
          src={movie.posterImage} 
          alt={movie.title} 
          style={{ width: '100%', borderRadius: '12px', boxShadow: '0 10px 30px rgba(0,0,0,0.5)' }} 
        />
      </div>
      <div style={{ flex: '2 1 400px', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <div>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>{movie.title} <span style={{ color: 'var(--text-secondary)', fontWeight: '400' }}>({movie.releaseYear})</span></h1>
          <div className="flex items-center gap-4" style={{ fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
            <span>{movie.genre}</span>
            <span className="flex items-center gap-1" style={{ color: 'var(--accent)', fontWeight: 'bold' }}>
              <Star fill="var(--accent)" /> {movie.averageRating.toFixed(1)} / 5 ({movie.totalRatings} ratings)
            </span>
          </div>
        </div>

        <div>
          <h3 style={{ marginBottom: '0.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>Plot</h3>
          <p style={{ lineHeight: '1.8', color: 'var(--text-secondary)' }}>{movie.description}</p>
        </div>

        <div className="glass-panel" style={{ padding: '1.5rem', marginTop: 'auto' }}>
          <h3 style={{ marginBottom: '1rem' }}>Rate this movie</h3>
          {message && <p style={{ color: 'var(--accent)', marginBottom: '1rem' }}>{message}</p>}
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                size={32}
                style={{ cursor: 'pointer', transition: 'transform 0.2s' }}
                color={star <= (hoverRating || userRating) ? 'var(--accent)' : 'var(--border-color)'}
                fill={star <= (hoverRating || userRating) ? 'var(--accent)' : 'none'}
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
                onClick={() => handleRate(star)}
                className="hover:scale-110"
              />
            ))}
          </div>
          {!user && <p style={{ marginTop: '1rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>You must be logged in to rate.</p>}
        </div>
      </div>
    </div>
  );
};

export default MovieDetail;
