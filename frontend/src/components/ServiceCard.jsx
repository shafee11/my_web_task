import React from 'react';
import { useNavigate } from 'react-router-dom';
import { UAParser } from 'ua-parser-js';
import authService from '../api/authService';

const ServiceCard = ({ title, author, price }) => {
  const navigate = useNavigate();

  const handleCardClick = async () => {
    try {
      const parser = new UAParser();
      const result = parser.getResult();
      const browserName = result.browser.name;
      const osName = result.os.name;
      
      const visitData = {
        session_id: `session_${Date.now()}`,
        browser: browserName,
        os_platform: osName,
      };
      
      await authService.trackVisit(visitData);
      console.log('Visit tracked successfully.');

    } catch (error) {
      console.error('Failed to track visit:', error);
    } finally {
      navigate('/auth');
    }
  };

  const cardStyle = {
    border: '1px solid #ddd',
    borderRadius: '5px',
    padding: '1rem',
    margin: '1rem',
    cursor: 'pointer',
    textAlign: 'left',
    boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
    maxWidth: '300px'
  };

  return (
    <div style={cardStyle} onClick={handleCardClick}>
      <img src="https://via.placeholder.com/300x180" alt={title} style={{ width: '100%', borderRadius: '5px' }} />
      <h3 style={{ marginTop: '0.5rem', marginBottom: '0.5rem' }}>{title}</h3>
      <p style={{ margin: 0, color: '#ccc' }}>by {author}</p>
      <p style={{ margin: '0.5rem 0 0', fontWeight: 'bold' }}>From ${price}</p>
    </div>
  );
};

export default ServiceCard;
