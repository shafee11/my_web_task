import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../api/authService';

const DashboardPage = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  // useEffect is a React hook that runs after the component renders.
  // We use it here to fetch data when the page loads.
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const token = localStorage.getItem('token');
        if (token) {
          const response = await authService.getMe(token);
          setUser(response.data);
        } else {
          // If no token, redirect to login
          navigate('/auth');
        }
      } catch (error) {
        console.error('Failed to fetch user data:', error);
        // If token is invalid, redirect to login
        navigate('/auth');
      }
    };

    fetchUserData();
  }, [navigate]); // The dependency array includes navigate

  // --- LOGOUT FUNCTIONALITY ---
  const handleLogout = () => {
    // 1. Remove the token from local storage
    localStorage.removeItem('token');
    // 2. Redirect to the login page
    navigate('/auth');
  };

  if (!user) {
    return <h1>Loading...</h1>; // Show a loading message while fetching data
  }

  return (
    <div style={{ padding: '2rem' }}>
      <h1>Welcome, {user.username}!</h1>
      <h3>Your Profile</h3>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Name:</strong> {user.first_name} {user.last_name}</p>
      
      <button 
        onClick={handleLogout} 
        style={{ padding: '10px 20px', marginTop: '20px', cursor: 'pointer' }}
      >
        Logout
      </button>
    </div>
  );
};

export default DashboardPage;