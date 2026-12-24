import React, { useState } from 'react';
import '../../css/Offers.css';

const Offers = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const cards = {
    trending: [
      { src: 'new_delhi.jpg', text: 'New Delhi' },
      { src: 'jharkhand.jpg', text: 'Jharkhand' },
      { src: 'banglore.jpg', text: 'Bangalore' },
      { src: 'mumbai.jpg', text: 'Mumbai' },
      { src: 'kolkota.jpg', text: 'Kolkata' },
      { src: 'chennai.jpg', text: 'Chennai' }
    ]
  };

  const handlePrevClick = () => {
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? cards.trending.length - 3 : prevIndex - 1));
  };

  const handleNextClick = () => {
    setCurrentIndex((prevIndex) => (prevIndex === cards.trending.length - 3 ? 0 : prevIndex + 1));
  };

  const getVisibleCards = () => {
    const visibleCards = [];
    for (let i = 0; i < 3; i++) {
      visibleCards.push(cards.trending[(currentIndex + i) % cards.trending.length]);
    }
    return visibleCards;
  };

  return (
    <div className="offers">
      <div className="offers-content">
        <div className="offers-text">
          <h2>Save on stays worldwide</h2>
          <p>Start your year with a sense of adventure, saving 15% or more with Early 2025 Deals.</p>
          <button className="offers-button">Save 15% or more</button>
        </div>
        <div className="offers-image">
          <img src="offers.jpg" alt="Offers" />
        </div>
      </div>
      <div className="trending-destinations">
        <h2>Trending destinations</h2>
        <p>Most popular choices for travellers from India</p>
        <div className="cards-wrapper">
          <button className="arrow-button left" onClick={handlePrevClick}>
            <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="arrow-icon">
              <path fill="white" d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" />
            </svg>
          </button>
          <div className="cards-container">
            {getVisibleCards().map((card, index) => (
              <div className="card" key={index}>
                <img src={card.src} alt={card.text} />
                <div className="card-text">{card.text}</div>
              </div>
            ))}
          </div>
          <button className="arrow-button right" onClick={handleNextClick}>
            <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="arrow-icon">
              <path fill="white" d="M4 11h12.17l-5.59 5.59L12 20l8-8-8-8-1.41 1.41L16.17 11H4v2z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Offers;