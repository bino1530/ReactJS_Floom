import React, { useState } from 'react';
import {
  bannerFeatures,
  brandLogos,
  subsFeatures,
  seasonalFlowers,
} from '../data/subscriptionData';
import Navbar from '../components/nav';
import Footer from '../components/footer';
const Subscription = () => {
  const [selectedSeason, setSelectedSeason] = useState('evergreen');

  return (
    <main>
      <Navbar />
      <div className="banner">
        <div className="banner-img">
          <img src="/images/background_subs.avif" alt="Background" />
        </div>
        <div className="banner-content">
          <p>Keep happiness blooming month after month.</p>
          <h2>Farm-Fresh Flower Subscriptions</h2>
          {bannerFeatures.map((item, index) => (
            <div className="infomation" key={index}>
              <img src={`/images/${item.img}`} alt={item.text} />
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid">
        <div className="oversub topicofsubs">
          <h2>Over 300,000 Subscribers and Blooming</h2>
        </div>
        <div className="brand-row row">
          <div className="brand-col col-lg-6 col-sm-6 col-12">
            <strong><p>AS SEEN IN</p></strong>
            <div className="brand-logo">
              {brandLogos.map((logo, i) => (
                <img key={i} src={`/images/${logo}`} alt="Brand Logo" />
              ))}
            </div>
          </div>
          <div className="brand-col col-lg-6 col-sm-6 col-12">
            <strong><p>Best Flower Delivery Service Overall</p></strong>
            <hr />
            <div className="brand-logo-deli">
              <img src="/images/deli-logo.avif" alt="Delivery Logo" />
            </div>
          </div>
        </div>
      </div>

      <div className="subcriptions">
        <div className="subs-row row">
          {subsFeatures.map((item, index) => (
            <div className="subs-col col-lg-3 col-sm-3 col-12" key={index}>
              <div className="subs-img">
                <img src={`/images/${item.img}`} alt={item.title} />
              </div>
              <div className="subs-topic">
                <h3>{item.title}</h3>
              </div>
              <div className="subs-content">
                <p>{item.content}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid">
        <div className="season topicofsubs">
          <h2>New Floom Every Season</h2>
          <p>
            Get access to our Subscription Collection of 50+ farm-fresh Bouqs with everything from seasonal arrangements to tried and true classics, plants and premium upgrades.
          </p>
        </div>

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
            {seasonalFlowers[selectedSeason].map((img, index) => (

              <img
                key={index}
                className="flower-img col-lg-2 col-sm-2 col-12"
                src={`/images/${img}`}
                alt={`${selectedSeason} flower ${index}`}
              />
            ))}
          </div>
        </div>
      <Footer />

      </div>
    </main>
  );
};

export default Subscription;
