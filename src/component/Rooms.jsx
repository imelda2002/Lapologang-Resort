import React, { useState, useMemo, useEffect } from 'react';
import { SUITES_DATA } from '../data/lodgeData';
import './Rooms.css';

const LODGE_WHATSAPP = '27820009032'; // Replace with lodge's WhatsApp number (no + or spaces)
const LODGE_EMAIL = 'stay@lapologanglodge.co.za';

const Rooms = ({ initialSearch }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeModalSuite, setActiveModalSuite] = useState(null);
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);

  // Booking Enquiry State
  const [selectedSuiteId, setSelectedSuiteId] = useState(SUITES_DATA[0].id);
  const [checkIn, setCheckIn] = useState(initialSearch?.checkIn || '2026-12-15');
  const [checkOut, setCheckOut] = useState(initialSearch?.checkOut || '2026-12-18');
  const [guests, setGuests] = useState(initialSearch?.guests || 2);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [specialRequests, setSpecialRequests] = useState('');
  const [formError, setFormError] = useState('');
  const [enquirySubmitted, setEnquirySubmitted] = useState(false);
  const [bookingRef, setBookingRef] = useState('');

  useEffect(() => {
    if (initialSearch) {
      if (initialSearch.checkIn) setCheckIn(initialSearch.checkIn);
      if (initialSearch.checkOut) setCheckOut(initialSearch.checkOut);
      if (initialSearch.guests) setGuests(initialSearch.guests);
    }
  }, [initialSearch]);

  const categories = ['All', 'Tented Suites', 'Honeymoon Suite', 'Family Villas', 'Guest House Suites'];

  const filteredSuites = useMemo(() => {
    if (selectedCategory === 'All') return SUITES_DATA;
    return SUITES_DATA.filter((suite) => suite.category === selectedCategory);
  }, [selectedCategory]);

  const selectedSuite = useMemo(() => {
    return SUITES_DATA.find((s) => s.id === selectedSuiteId) || SUITES_DATA[0];
  }, [selectedSuiteId]);

  const nightsCount = useMemo(() => {
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diff = Math.round((end - start) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 0;
  }, [checkIn, checkOut]);

  const validNights = nightsCount > 0 ? nightsCount : 1;
  const directTotal = selectedSuite.ratePerNight * validNights;

  const handleOpenGallery = (suite) => {
    setActiveModalSuite(suite);
    setActivePhotoIndex(0);
  };

  const handleSelectSuiteForBooking = (suiteId) => {
    setSelectedSuiteId(suiteId);
    setActiveModalSuite(null);
    setEnquirySubmitted(false);
    setFormError('');
    const enquiryEl = document.getElementById('booking-enquiry');
    if (enquiryEl) {
      enquiryEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const buildEnquirySummary = (refCode) => {
    return (
      `Hello Lapologang Lodge, I would like to make a direct booking enquiry:\n\n` +
      `• Reference: ${refCode}\n` +
      `• Suite: ${selectedSuite.name}\n` +
      `• Check-In: ${checkIn}\n` +
      `• Check-Out: ${checkOut} (${validNights} ${validNights === 1 ? 'night' : 'nights'})\n` +
      `• Guests: ${guests}\n` +
      `• Estimated Direct Total: R ${directTotal.toLocaleString('en-ZA')}\n\n` +
      `Guest Details:\n` +
      `• Name: ${fullName}\n` +
      `• Phone: ${phone}\n` +
      `• Email: ${email}\n` +
      (specialRequests ? `• Special Requests: ${specialRequests}` : '')
    );
  };

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    if (nightsCount <= 0) {
      setFormError('Check-out date must be at least 1 night after check-in.');
      return;
    }
    setFormError('');
    const newRef = `LPG-${Math.floor(1000 + Math.random() * 9000)}`;
    setBookingRef(newRef);
    setEnquirySubmitted(true);
  };

  const handleSendWhatsApp = () => {
    const message = encodeURIComponent(buildEnquirySummary(bookingRef));
    window.open(`https://wa.me/${LODGE_WHATSAPP}?text=${message}`, '_blank', 'noopener,noreferrer');
  };

  const handleSendEmail = () => {
    const subject = encodeURIComponent(`Direct Booking Enquiry (${bookingRef}) - ${selectedSuite.name}`);
    const body = encodeURIComponent(buildEnquirySummary(bookingRef));
    window.location.href = `mailto:${LODGE_EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="rooms" className="rooms-section">
      <div className="rooms-section__container">
        <div className="rooms-section__header">
          <span className="section-eyebrow">Accommodation &amp; Tariffs</span>
          <h2 className="section-heading">Suites, Villas &amp; Guest House Rooms</h2>
          <p className="section-lead">
            All rates include hearty farmhouse breakfast, 24/7 solar power backup, high-speed Wi-Fi,
            and complimentary welcome refreshments upon arrival.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="rooms-filter">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={`rooms-filter__btn ${selectedCategory === category ? 'is-active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Rooms Grid */}
        <div className="rooms-grid">
          {filteredSuites.map((suite) => (
            <article key={suite.id} className="room-card">
              <div className="room-card__media">
                <img src={suite.images[0]} alt={suite.name} loading="lazy" />
                <span className="room-card__badge">{suite.badge}</span>
                <button
                  type="button"
                  className="room-card__gallery-btn"
                  onClick={() => handleOpenGallery(suite)}
                >
                  View Photos ({suite.images.length})
                </button>
              </div>

              <div className="room-card__body">
                <div className="room-card__meta">
                  <span>{suite.category}</span>
                  <span>•</span>
                  <span>Up to {suite.maxGuests} Guests</span>
                  <span>•</span>
                  <span>{suite.size}</span>
                </div>

                <h3 className="room-card__title">{suite.name}</h3>
                <p className="room-card__desc">{suite.shortDesc}</p>

                <ul className="room-card__amenities">
                  {suite.amenities.slice(0, 4).map((item) => (
                    <li key={item}>✓ {item}</li>
                  ))}
                </ul>

                <div className="room-card__footer">
                  <div className="room-card__price">
                    <span className="room-card__amount">
                      R {suite.ratePerNight.toLocaleString('en-ZA')}
                    </span>
                    <span className="room-card__unit">per night (incl. breakfast)</span>
                  </div>

                  <div className="room-card__actions">
                    <button
                      type="button"
                      className="room-card__btn-outline"
                      onClick={() => handleOpenGallery(suite)}
                    >
                      Details
                    </button>
                    <button
                      type="button"
                      className="room-card__btn-solid"
                      onClick={() => handleSelectSuiteForBooking(suite.id)}
                    >
                      Enquire Now
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Direct Booking Enquiry Box */}
        <div id="booking-enquiry" className="booking-box">
          <div className="booking-box__summary">
            <span className="booking-box__tag">Commission-Free Direct Reservation</span>
            <h3>Reserve Your Stay at Lapologang</h3>
            <p>
              Complete your booking enquiry below. Our Polokwane reservations team confirms
              availability within 30 minutes with zero upfront booking fees.
            </p>

            <div className="booking-box__quote-card">
              <div className="quote-row">
                <span>Selected Suite</span>
                <strong>{selectedSuite.name}</strong>
              </div>
              <div className="quote-row">
                <span>Nightly Tariff</span>
                <strong>R {selectedSuite.ratePerNight.toLocaleString('en-ZA')}</strong>
              </div>
              <div className="quote-row">
                <span>Stay Duration</span>
                <strong>
                  {validNights} {validNights === 1 ? 'Night' : 'Nights'} • {guests}{' '}
                  {guests === 1 ? 'Guest' : 'Guests'}
                </strong>
              </div>
              <div className="quote-row quote-row--total">
                <span>Estimated Direct Total</span>
                <strong>R {directTotal.toLocaleString('en-ZA')}</strong>
              </div>
            </div>
          </div>

          <div className="booking-box__form-wrap">
            {enquirySubmitted ? (
              <div className="booking-confirmation">
                <div className="booking-confirmation__icon">✓</div>
                <span className="booking-confirmation__ref">Reference: {bookingRef}</span>
                <h4>Booking Enquiry Ready to Send!</h4>
                <p>
                  Thank you, <strong>{fullName}</strong>. Your provisional quote for{' '}
                  <strong>{selectedSuite.name}</strong> ({checkIn} to {checkOut} •{' '}
                  <strong>R {directTotal.toLocaleString('en-ZA')}</strong>) is prepared. Send it
                  instantly via WhatsApp or Email for immediate confirmation:
                </p>

                <div className="booking-confirmation__actions">
                  <button
                    type="button"
                    className="booking-btn-whatsapp"
                    onClick={handleSendWhatsApp}
                  >
                    Send via WhatsApp
                  </button>
                  <button
                    type="button"
                    className="booking-btn-email"
                    onClick={handleSendEmail}
                  >
                    Send via Email
                  </button>
                </div>

                <button
                  type="button"
                  className="booking-btn-reset"
                  onClick={() => setEnquirySubmitted(false)}
                >
                  ← Edit Dates or Details
                </button>
              </div>
            ) : (
              <form className="booking-form" onSubmit={handleBookingSubmit}>
                {formError && <div className="booking-form__error">{formError}</div>}

                <div className="booking-form__grid">
                  <div className="booking-form__group booking-form__group--full">
                    <label htmlFor="suite-select">Choose Room / Suite</label>
                    <select
                      id="suite-select"
                      value={selectedSuiteId}
                      onChange={(e) => setSelectedSuiteId(e.target.value)}
                    >
                      {SUITES_DATA.map((suite) => (
                        <option key={suite.id} value={suite.id}>
                          {suite.name} — R {suite.ratePerNight.toLocaleString('en-ZA')}/night
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="booking-form__group">
                    <label htmlFor="enquiry-checkin">Check-In</label>
                    <input
                      id="enquiry-checkin"
                      type="date"
                      value={checkIn}
                      onChange={(e) => setCheckIn(e.target.value)}
                      required
                    />
                  </div>

                  <div className="booking-form__group">
                    <label htmlFor="enquiry-checkout">Check-Out</label>
                    <input
                      id="enquiry-checkout"
                      type="date"
                      min={checkIn}
                      value={checkOut}
                      onChange={(e) => setCheckOut(e.target.value)}
                      required
                    />
                  </div>

                  <div className="booking-form__group">
                    <label htmlFor="enquiry-guests">Number of Guests</label>
                    <select
                      id="enquiry-guests"
                      value={guests}
                      onChange={(e) => setGuests(Number(e.target.value))}
                    >
                      <option value={1}>1 Guest</option>
                      <option value={2}>2 Guests</option>
                      <option value={3}>3 Guests</option>
                      <option value={4}>4 Guests</option>
                    </select>
                  </div>

                  <div className="booking-form__group">
                    <label htmlFor="enquiry-name">Full Name</label>
                    <input
                      id="enquiry-name"
                      type="text"
                      placeholder="e.g. Thabo Mokoena"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      required
                    />
                  </div>

                  <div className="booking-form__group">
                    <label htmlFor="enquiry-email">Email Address</label>
                    <input
                      id="enquiry-email"
                      type="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>

                  <div className="booking-form__group">
                    <label htmlFor="enquiry-phone">Phone / WhatsApp Number</label>
                    <input
                      id="enquiry-phone"
                      type="tel"
                      placeholder="+27 82 000 0000"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                    />
                  </div>

                  <div className="booking-form__group booking-form__group--full">
                    <label htmlFor="enquiry-notes">
                      Special Requests (PTG Airport Transfer, Meropa Shuttle, Dietary Needs)
                    </label>
                    <textarea
                      id="enquiry-notes"
                      rows="3"
                      placeholder="Let us know your estimated arrival time or any special occasion..."
                      value={specialRequests}
                      onChange={(e) => setSpecialRequests(e.target.value)}
                    />
                  </div>
                </div>

                <button type="submit" className="booking-form__submit">
                  Submit Direct Booking Enquiry • R {directTotal.toLocaleString('en-ZA')}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Room Details & Photo Gallery Modal */}
      {activeModalSuite && (
        <div
          className="room-modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveModalSuite(null)}
        >
          <div className="room-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="room-modal__close"
              aria-label="Close modal"
              onClick={() => setActiveModalSuite(null)}
            >
              ×
            </button>

            <div className="room-modal__gallery">
              <img
                src={activeModalSuite.images[activePhotoIndex]}
                alt={activeModalSuite.name}
                className="room-modal__main-img"
              />
              <div className="room-modal__thumbs">
                {activeModalSuite.images.map((imgUrl, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className={`room-modal__thumb ${idx === activePhotoIndex ? 'is-active' : ''}`}
                    onClick={() => setActivePhotoIndex(idx)}
                  >
                    <img src={imgUrl} alt={`${activeModalSuite.name} view ${idx + 1}`} />
                  </button>
                ))}
              </div>
            </div>

            <div className="room-modal__details">
              <span className="section-eyebrow">{activeModalSuite.category}</span>
              <h3>{activeModalSuite.name}</h3>
              <p className="room-modal__specs">
                {activeModalSuite.size} • {activeModalSuite.bedType} • Max{' '}
                {activeModalSuite.maxGuests} Guests
              </p>
              <p className="room-modal__desc">{activeModalSuite.shortDesc}</p>

              <h4>Included Room Amenities</h4>
              <ul className="room-modal__amenities">
                {activeModalSuite.amenities.map((amenity) => (
                  <li key={amenity}>✓ {amenity}</li>
                ))}
              </ul>

              <div className="room-modal__bottom">
                <div>
                  <span className="room-card__amount">
                    R {activeModalSuite.ratePerNight.toLocaleString('en-ZA')}
                  </span>
                  <span className="room-card__unit"> / night</span>
                </div>
                <button
                  type="button"
                  className="room-card__btn-solid"
                  onClick={() => handleSelectSuiteForBooking(activeModalSuite.id)}
                >
                  Select Suite to Enquire
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Rooms;