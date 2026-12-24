import React from 'react';
import '../../css/SearchBar.css';

const SearchBar = () => {
  return (
    <div className="search-bar">
      <input type="text" placeholder="Where are you going?" className="search-input" />
      <div className="divider"></div>
      <input type="date" className="search-input" />
      <div className="divider"></div>
      <input type="date" className="search-input" />
      <div className="divider"></div>
      <input type="number" placeholder="Guests" className="search-input" />
      <button className="search-button">Search</button>
    </div>
  );
};

export default SearchBar;