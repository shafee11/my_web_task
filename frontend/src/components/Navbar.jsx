import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  // Basic styling for the navbar
  const navStyle = {
    display: 'flex',
    justifyContent: 'space-around',
    padding: '1rem',
    background: '#333',
    listStyle: 'none',
  };

  const linkStyle = {
    color: 'white',
    textDecoration: 'none',
    fontSize: '1.2rem',
  };

  return (
    <nav>
      <ul style={navStyle}>
        <li>
          <Link to="/" style={linkStyle}>Home</Link>
        </li>
        <li>
          <Link to="/auth" style={linkStyle}>Login / Register</Link>
        </li>
        <li>
          <Link to="/dashboard" style={linkStyle}>Dashboard</Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;