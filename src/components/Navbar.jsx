import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Cookies from 'js-cookie';
import { FiLogOut, FiHome } from 'react-icons/fi';

const Navbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    Cookies.remove('jwt_token');
    navigate('/login');
  };

  return (
    <header className="navbar-header">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand" aria-label="Go to dashboard home">
          Go Business
        </Link>
        <div className="navbar-actions">

          <button className="btn-try-free">Try for free</button>
          <button className="btn-logout" onClick={handleLogout}>
           
            <span>Log out</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
