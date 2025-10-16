import React from 'react';
import ServiceCard from '../components/ServiceCard';

const HomePage = () => {
  return (
    <div style={{ textAlign: 'center' }}>
      <h1>Find the perfect service for your business</h1>
      <div className="gig-grid">
        <ServiceCard title="I will do this example task" author="user_one" price={50} />
        <ServiceCard title="I will perform this other service" author="user_two" price={200} />
        <ServiceCard title="This is a sample project" author="user_three" price={25} />
        <ServiceCard title="Another task available here" author="user_four" price={75} />
      </div>
    </div>
  );
};

export default HomePage;