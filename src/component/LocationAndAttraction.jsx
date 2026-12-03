import React from 'react';
import { ATTRACTIONS_DATA } from '../data/lodgeData';
import './LocationAndAttraction.css';

const LocationAndAttraction = () => {
  return (
    <section id="location" className="location-section">
      <div className="location-section__container">
        <div className="location-section__header">
          <span className="section-eyebrow">Location &amp; Nearby Experiences</span>
          <h2 className="section-heading">Heart of Polokwane &amp; Gateway to Limpopo</h2>
          <p className="section-lead">
            Positioned in the tranquil bushveld outskirts east of Polokwane along the R71 corridor,
            Lapologang offers effortless tarred-road access for self-drive guests, nearby
            entertainment at Meropa Casino, and easy transfers from Polokwane International Airport.
          </p>
        </div>

        {/* Nearby Attractions Grid */}
        <div className="attractions-grid">
          {ATTRACTIONS_DATA.map((item) => (
            <article key={item.name} className="attraction-card">
              <div className="attraction-card__img-wrap">
                <img src={item.image} alt={item.name} loading="lazy" />
                <span className="attraction-card__tag">{item.tag}</span>
              </div>
              <div className="attraction-card__body">
                <span className="attraction-card__distance">{item.distance}</span>
                <h3 className="attraction-card__title">{item.name}</h3>
                <p className="attraction-card__desc">{item.desc}</p>
              </div>
            </article>
          ))}
        </div>

        {/* Getting Here & Contact Card */}
        <div className="location-card">
          <div className="location-card__info">
            <h3>Getting Here &amp; Direct Host Contact</h3>
            <p>
              <strong>Physical Address:</strong> Portion 98 (Demo Site), Mankweng-R71 Bushveld
              Corridor, Polokwane Rural, Limpopo, 0700, South Africa
            </p>
            <p>
              <strong>GPS Coordinates:</strong> 23°53&apos;48.5&quot;S 29°33&apos;14.2&quot;E
            </p>
            <div className="location-card__contacts">
              <div>
                <span>Reservations Desk</span>
                <strong>+27 (0)15 000 4820</strong>
              </div>
              <div>
                <span>WhatsApp Concierge</span>
                <strong>+27 (0)82 000 9032</strong>
              </div>
              <div>
                <span>Direct Email</span>
                <strong>stay@lapologanglodge.co.za</strong>
              </div>
            </div>
          </div>

          <div className="location-card__directions">
            <h4>Travel Times at a Glance</h4>
            <ul>
              <li>
                <span>Meropa Casino &amp; Entertainment World</span>
                <strong>12 mins</strong>
              </li>
              <li>
                <span>Polokwane International Airport (PTG)</span>
                <strong>15 mins</strong>
              </li>
              <li>
                <span>Polokwane Game Reserve &amp; Mall of the North</span>
                <strong>10 – 15 mins</strong>
              </li>
              <li>
                <span>Magoebaskloof Canopy Tour &amp; Waterfalls</span>
                <strong>50 mins</strong>
              </li>
              <li>
                <span>Pretoria / Johannesburg (via N1 North)</span>
                <strong>3 hrs 15 mins</strong>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="lodge-footer">
        <div className="lodge-footer__container">
          <div>
            <strong>Lapologang Bush Lodge &amp; Guest House</strong>
            <p>Authentic Limpopo Hospitality • Direct Online Reservations</p>
          </div>
          <p className="lodge-footer__copy">
            © {new Date().getFullYear()} Lapologang Lodge. All Rights Reserved.
          </p>
        </div>
      </footer>
    </section>
  );
};

export default LocationAndAttraction;