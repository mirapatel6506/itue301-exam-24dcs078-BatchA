
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Package, LayoutDashboard, Truck, LogOut, UserCircle } from 'lucide-react';

export default function NavBar() {
  const { token, role, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        <span className="brand-icon">
          <Package size={25} />
        </span>
        <span>Swift<span className="brand-highlight">Parcel</span></span>
      </Link>

      <div className="navbar-links">
        {token ? (
          <>
            <NavLink to="/book" className="nav-link">
              <Truck size={17} />
              Book Parcel
            </NavLink>

            <NavLink to="/my-parcels" className="nav-link">
              <LayoutDashboard size={17} />
              My Parcels
            </NavLink>

            {role === 'agent' && (
              <NavLink to="/agent" className="nav-link">
                <UserCircle size={17} />
                Agent Panel
              </NavLink>
            )}

            <button className="logout-btn" onClick={handleLogout}>
              <LogOut size={17} />
              Logout
            </button>
          </>
        ) : (
          <Link to="/" className="login-btn">
            Login
          </Link>
        )}
      </div>
    </nav>
  );
}
