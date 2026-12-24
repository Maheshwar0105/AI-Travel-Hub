import React, { useState } from 'react';
import '../../css/QuickTripPlanner.css';

const QuickTripPlanner = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState('city');

  const cards = {
    city: [
      { src: 'gurugram.jpg', text: 'Gurgaon' },
      { src: 'vrindavan.jpg', text: 'Vrindavan' },
      { src: 'jaipur.jpg', text: 'Jaipur' },
      { src: 'jodhpur.jpg', text: 'Jodhpur' },
      { src: 'Ahmedabad.jpg', text: 'Ahmedabad' }
    ],
    romance: [
      { src: 'Alwar.jpg', text: 'Alwar' },
      { src: 'Nainital.jpg', text: 'Nainital' },
      { src: 'Bhimtal.jpg', text: 'Bhimtal' },
      { src: 'dajeeling.jpeg', text: 'Darjeeling' },
      { src: 'Munnar.jpeg', text: 'Munnar' }
    ],
    outdoors: [
      { src: 'ooty.jpeg', text: 'Ooty' },
      { src: 'kodaikanal.jpg', text: 'Kodaikanal' },
      { src: 'Mahabaleshwar.jpg', text: 'Mahabaleshwar' },
      { src: 'lonavala.jpeg', text: 'Lonavala' },
      { src: 'outdoors5.jpg', text: 'Outdoors 5' }
    ],
    beach: [
      { src: 'Goa.avif', text: 'Goa' },
      { src: 'Lakshadweep.webp', text: 'Lakshadweep' },
      { src: 'Pondicherry.avif', text: 'Pondicherry' },
      { src: 'Udupi.avif', text: 'Udupi' },
      { src: 'beach5.jpg', text: 'Beach 5' }
    ]
  };

  const handlePrevClick = () => {
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? cards[selectedCategory].length - 3 : prevIndex - 1));
  };

  const handleNextClick = () => {
    setCurrentIndex((prevIndex) => (prevIndex === cards[selectedCategory].length - 3 ? 0 : prevIndex + 1));
  };

  const getVisibleCards = () => {
    const visibleCards = [];
    for (let i = 0; i < 3; i++) {
      visibleCards.push(cards[selectedCategory][(currentIndex + i) % cards[selectedCategory].length]);
    }
    return visibleCards;
  };

  return (
    <div className="trip-planner">
      <h2>Quick and easy trip planner</h2>
      <p>Pick a vibe and explore the top destinations in India</p>
      <div className="trip-buttons">
        <button className="trip-button" onClick={() => setSelectedCategory('city')}>City</button>
        <button className="trip-button" onClick={() => setSelectedCategory('romance')}>Romance</button>
        <button className="trip-button" onClick={() => setSelectedCategory('outdoors')}>Outdoors</button>
        <button className="trip-button" onClick={() => setSelectedCategory('beach')}>Beach</button>
      </div>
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
  );
};

export default QuickTripPlanner;