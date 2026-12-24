import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../../css/Header.css';

const Header = () => {
  const navigate = useNavigate();

  const handleSignInClick = () => {
    navigate('/signin');
  };

  const handleAboutClick = () => {
    navigate('/about');
  };

  return (
    <header className="header">
      <div className="header-container">
        <div className="header-logo">
          <h1>Booking.com</h1>
        </div>
        <nav className="header-nav">
          <button className="header-button" onClick={handleAboutClick}>About</button>
          <button className="header-button" onClick={handleSignInClick}>SignIn</button>
        </nav>
      </div>
    </header>
  );
};

export default Header;