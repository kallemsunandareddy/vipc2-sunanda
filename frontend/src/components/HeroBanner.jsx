import React from 'react';

const HeroBanner = ({ setCurrentPage }) => {
  return (
    <div className="hero-banner-container" style={{ maxWidth: '1200px', margin: '1.5rem auto', padding: '0 1rem', cursor: 'pointer' }} onClick={() => setCurrentPage('products')}>
      <img 
        src="/banner.png" 
        alt="Massive Sale Banner" 
        style={{ width: '100%', borderRadius: '12px', objectFit: 'cover', boxShadow: '0 4px 10px rgba(0,0,0,0.1)' }} 
      />
    </div>
  );
};

export default HeroBanner;
