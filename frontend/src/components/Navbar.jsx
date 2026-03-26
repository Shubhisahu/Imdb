import { Link, useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Film, User } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="glass-panel" style={{ borderRadius: 0, borderBottom: '1px solid var(--border-color)', marginBottom: '2rem' }}>
      <div className="container flex justify-between items-center" style={{ padding: '1rem' }}>
        <Link to="/" className="flex items-center gap-2" style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--accent)' }}>
          <Film size={28} /> IMDb Clone
        </Link>
        <div className="flex items-center gap-4">
          {user ? (
            <>
              <span className="flex items-center gap-2" style={{ color: 'var(--text-secondary)' }}>
                <User size={20} /> {user.name}
              </span>
              <button onClick={handleLogout} className="btn" style={{ padding: '0.4rem 1rem', background: 'transparent', border: '1px solid var(--border-color)', color: 'white', fontSize: '0.9rem' }}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn" style={{ padding: '0.4rem 1rem', background: 'transparent', border: '1px solid var(--border-color)', color: 'white', fontSize: '0.9rem' }}>Login</Link>
              <Link to="/signup" className="btn btn-accent" style={{ padding: '0.4rem 1rem', fontSize: '0.9rem' }}>Sign Up</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
