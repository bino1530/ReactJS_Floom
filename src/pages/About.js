import React from 'react';
import Navbar from "../components/nav"
import Footer from "../components/footer"
const About = () => {
  return (
    <>
    <Navbar />
    <div className="about-container">
      <div className="about-hero">
        <h1>About Us</h1>
        <p>We’re passionate about delivering the best experiences to our customers.</p>
      </div>

      <div className="about-content">
        <section>
          <h2>Our Story</h2>
          <p>
            Founded in 2020, our company started with a simple mission: to bring quality and care into everything we do. 
            We’ve grown from a small team to a thriving company serving thousands of satisfied customers.
          </p>
        </section>

        <section>
          <h2>Our Mission</h2>
          <p>
            To inspire trust through our commitment to quality, innovation, and service. 
            We believe in putting people first — whether it's our customers, our team, or our community.
          </p>
        </section>

        <section>
          <h2>Our Team</h2>
          <p>
            Our diverse and dedicated team is the heartbeat of our company. 
            We work together with creativity, care, and a shared goal of excellence.
          </p>
        </section>
      </div>
    </div>
    <Footer />

    </>
  );
};

export default About;
