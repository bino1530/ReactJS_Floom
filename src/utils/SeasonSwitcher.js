import React, { useState } from 'react';
import { seasonalFlowers } from '../data/subscriptionData';

const SeasonSwitcher = () => {
  const [selectedSeason, setSelectedSeason] = useState('evergreen');

  const renderFlowers = (season) => {
    return seasonalFlowers[season].map((imgName, index) => (
      <img
        key={index}
        src={`/images/${imgName}`}
        alt={`${season} flower ${index}`}
        className="flower-img col-lg-2 col-sm-2 col-12"
      />
    ));
  };

  return (
    <div className="season-topic">
      <div className="season-buttons">
        {Object.keys(seasonalFlowers).map((season) => (
          <button
            key={season}
            onClick={() => setSelectedSeason(season)}
            className={selectedSeason === season ? 'active' : ''}
          >
            {season.charAt(0).toUpperCase() + season.slice(1)}
          </button>
        ))}
      </div>
      <div className="season-flowers-row row">
        {renderFlowers(selectedSeason)}
      </div>
    </div>
  );
};

export default SeasonSwitcher;
