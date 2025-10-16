import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../api/authService';

const AuthPage = () => {
  const [isLoginView, setIsLoginView] = useState(true);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    username: '',
    email: '',
    password: '',
  });
  
  const [showPassword, setShowPassword] = useState(false);

  const { first_name, last_name, username, email, password } = formData;

  const onChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await authService.register({ first_name, last_name, username, email, password });
      alert('Registration successful! Please log in.');
      setIsLoginView(true);
    } catch (error) {
       if (error.response && error.response.data && error.response.data.detail) {
        alert(`Registration failed: ${error.response.data.detail}`);
      } else {
        alert('Registration failed: Could not connect to the server. Is it running?');
      }
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await authService.login({ email, password });
      localStorage.setItem('token', response.data.access_token);
      navigate('/dashboard');
    } catch (error) {
       if (error.response && error.response.data && error.response.data.detail) {
        alert(`Login failed: ${error.response.data.detail}`);
      } else {
        alert('Login failed: Could not connect to the server. Is it running?');
      }
    }
  };

  return (
    <div style={{ textAlign: 'center' }}>
      <h1>Welcome</h1>
      
      {isLoginView ? (
        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', width: '300px', margin: 'auto' }}>
          <h3>Login</h3>
          <input type="email" name="email" value={email} onChange={onChange} placeholder="Email" required style={{ margin: '5px 0', padding: '8px' }} />
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
            <input 
              type={showPassword ? 'text' : 'password'}
              name="password" value={password} onChange={onChange} placeholder="Password" required style={{ margin: '5px 0', padding: '8px', width: '100%' }} 
            />
            <button type="button" onClick={() => setShowPassword(!showPassword)} style={{ position: 'absolute', right: '10px' }}>
              {showPassword ? 'Hide' : 'Show'}
            </button>
          </div>
          <button type="submit" style={{ padding: '10px', marginTop: '10px' }}>Login</button>
          <p>First time visitor? <span onClick={() => setIsLoginView(false)} style={{ color: '#bb86fc', cursor: 'pointer' }}>Register here</span></p>
        </form>
      ) : (
        <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', width: '300px', margin: 'auto' }}>
          <h3>Register</h3>
          {/* This is the section with the input fields we are correcting */}
          <input type="text" name="first_name" value={first_name} onChange={onChange} placeholder="First Name" required style={{ margin: '5px 0', padding: '8px' }} />
          <input type="text" name="last_name" value={last_name} onChange={onChange} placeholder="Last Name" required style={{ margin: '5px 0', padding: '8px' }} />
          <input type="text" name="username" value={username} onChange={onChange} placeholder="Username" required style={{ margin: '5px 0', padding: '8px' }} />
          <input type="email" name="email" value={email} onChange={onChange} placeholder="Email" required style={{ margin: '5px 0', padding: '8px' }} />
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
            <input 
              type={showPassword ? 'text' : 'password'}
              name="password" value={password} onChange={onChange} placeholder="Password" required minLength="8" style={{ margin: '5px 0', padding: '8px', width: '100%' }} 
            />
            <button type="button" onClick={() => setShowPassword(!showPassword)} style={{ position: 'absolute', right: '10px' }}>
              {showPassword ? 'Hide' : 'Show'}
            </button>
          </div>
          <button type="submit" style={{ padding: '10px', marginTop: '10px' }}>Register</button>
          <p>Already have an account? <span onClick={() => setIsLoginView(true)} style={{ color: '#bb86fc', cursor: 'pointer' }}>Login here</span></p>
        </form>
      )}
    </div>
  );
};

export default AuthPage;
