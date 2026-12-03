import React, { useState } from 'react';
import { FACILITIES_DATA } from '../data/lodgeData';
import './Home.css';

const Home = ({ onQuickSearch, onExploreRooms }) => {
  const [checkIn, setCheckIn] = useState('2026-12-15');
  const [checkOut, setCheckOut] = useState('2026-12-18');
  const [guests, setGuests] = useState(2);

  const handleAvailabilitySubmit = (e) => {
    e.preventDefault();
    if (onQuickSearch) {
      onQuickSearch({ checkIn, checkOut, guests });
    }
  };

  return (
    <div id="home" className="lodge-home">
      {/* Hero Banner */}
      <section className="lodge-hero">
        <div className="lodge-hero__overlay" />
        <div className="lodge-hero__content">
          <span className="lodge-hero__pill">
            🌿 Direct Booking Advantage • Save 15% &amp; Enjoy Complimentary Sundowner Drinks
          </span>
          <h1 className="lodge-hero__title">
            Your Peaceful Bushveld Sanctuary in the Heart of Limpopo
          </h1>
          <p className="lodge-hero__subtitle">
            Wake up to birdsong beneath ancient acacia trees. Enjoy private thatched rondavels,
            luxury tented suites, starlit boma fires, and 24/7 solar comfort — just minutes from
            Polokwane.
          </p>

          <div className="lodge-hero__actions">
            <button
              type="button"
              className="lodge-btn lodge-btn--primary"
              onClick={onExploreRooms}
            >
              Explore Suites &amp; Rates
            </button>
            <a href="#booking-enquiry" className="lodge-btn lodge-btn--ghost">
              Send Direct Enquiry
            </a>
          </div>

          {/* Quick Availability Bar */}
          <form className="lodge-search-bar" onSubmit={handleAvailabilitySubmit}>
            <div className="lodge-search-bar__field">
              <label htmlFor="hero-checkin">Check-In Date</label>
              <input
                id="hero-checkin"
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                required
              />
            </div>

            <div className="lodge-search-bar__field">
              <label htmlFor="hero-checkout">Check-Out Date</label>
              <input
                id="hero-checkout"
                type="date"
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                required
              />
            </div>

            <div className="lodge-search-bar__field">
              <label htmlFor="hero-guests">Guests</label>
              <select
                id="hero-guests"
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
              >
                <option value={1}>1 Adult</option>
                <option value={2}>2 Adults</option>
                <option value={3}>3 Guests</option>
                <option value={4}>4 Guests (Family)</option>
              </select>
            </div>

            <button type="submit" className="lodge-search-bar__submit">
              Check Rates &amp; Enquire
            </button>
          </form>
        </div>
      </section>

      {/* Why Book Direct Strip */}
      <section className="lodge-direct-strip">
        <div className="lodge-direct-strip__container">
          <div className="lodge-direct-strip__item">
            <strong>Save 15% Online</strong>
            <span>No third-party booking commissions</span>
          </div>
          <div className="lodge-direct-strip__item">
            <strong>Flexible Date Changes</strong>
            <span>Free rescheduling up to 7 days prior</span>
          </div>
          <div className="lodge-direct-strip__item">
            <strong>Farmhouse Breakfast Included</strong>
            <span>Freshly prepared every morning</span>
          </div>
          <div className="lodge-direct-strip__item">
            <strong>Instant WhatsApp &amp; Email Confirmation</strong>
            <span>Direct support from our lodge hosts</span>
          </div>
        </div>
      </section>

      {/* Lodge Story & Facilities */}
      <section id="facilities" className="lodge-facilities">
        <div className="lodge-facilities__container">
          <div className="lodge-facilities__intro">
            <span className="section-eyebrow">Hospitality &amp; Lodge Facilities</span>
            <h2 className="section-heading">Designed for Comfort, Serenity &amp; Peace of Mind</h2>
            <p className="section-lead">
              Whether you are planning a romantic bushveld getaway, a family safari holiday, or a
              peaceful overnight stopover in Polokwane, every detail at Lapologang is curated so you
              feel instantly at home.
            </p>
          </div>

          <div className="lodge-facilities__grid">
            {FACILITIES_DATA.map((facility) => (
              <article key={facility.title} className="facility-card">
                <div className="facility-card__icon">{facility.icon}</div>
                <h3 className="facility-card__title">{facility.title}</h3>
                <p className="facility-card__desc">{facility.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;