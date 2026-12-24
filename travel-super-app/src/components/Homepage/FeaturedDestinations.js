import React from 'react';
import '../../css/FeaturedDestinations.css';

const FeaturedDestinations = () => {
  const destinations = [
    { name: 'New York', image: 'new-york.jpg' },
    { name: 'Paris', image: 'paris.jpg' },
    { name: 'Tokyo', image: 'tokyo.jpg' },
    { name: 'London', image: 'london.jpg' },
  ];

  return (
    <div className="featured-destinations">
      <h2>Featured Destinations</h2>
      <div className="destinations-container">
        {destinations.map((destination, index) => (
          <div key={index} className="destination-card">
            <img src={destination.image} alt={destination.name} className="destination-image" />
            <h3>{destination.name}</h3>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeaturedDestinations;