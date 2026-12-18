import { useState } from 'react';
import { Link } from 'react-router-dom';
import { LOCATIONS, SERVICES } from '../data/adaData';
import './Footer.css';

export default function Footer() {
  const [sent, setSent] = useState(false);
  return (
    <footer className="ada-footer">
      <div className="ada-container">
        <div className="ada-footer-book-row">
          <div className="ada-footer-book-intro">
            <h2 className="ada-footer-book-title">Advanced heart care. <em>A pioneering legacy.</em></h2>
            <span className="ada-footer-loc-label">Medanta · Gurugram</span>
            <div className="ada-footer-loc-pills">{LOCATIONS.map((loc, i) => <a key={loc.id} className={`ada-loc-pill ${i === 0 ? 'is-active' : ''}`} href={`tel:${loc.phone.replace(/[^0-9+]/g, '')}`}>{loc.name}</a>)}</div>
          </div>
          <form
            className="ada-footer-form"
            aria-label="Enquiry form"
            onSubmit={(event) => {
              event.preventDefault();
              setSent(true);
            }}
          >
            <div className="ada-footer-form-head">
              <span className="ada-footer-form-kicker">Enquiry Form</span>
              <p className="ada-footer-form-note">Have a question about a procedure, report, or consultation? Send an enquiry.</p>
            </div>
            {sent ? <p className="ada-footer-confirm" role="status">Thank you for your enquiry. Our team will get back to you shortly.</p> : <>
              <select aria-label="Choose your location" defaultValue=""><option value="" disabled>Choose a care location</option>{LOCATIONS.map((loc) => <option key={loc.id} value={loc.id}>{loc.name}</option>)}</select>
              <div className="ada-footer-inputs-row"><input aria-label="Name" placeholder="Name" required /><input aria-label="Phone number" placeholder="Phone number" type="tel" required /></div>
              <div className="ada-footer-msg-row"><input aria-label="Message" placeholder="Message" /><button type="submit" className="ada-footer-submit" aria-label="Send">→</button></div>
            </>}
          </form>
        </div>
        <div className="ada-footer-cols">
          <div className="ada-footer-col"><span className="ada-footer-col-title">Procedures</span><ul>{SERVICES.map((service) => <li key={service.slug}><Link to={`/service/${service.slug}`}>{service.title}</Link></li>)}</ul></div>
          <div className="ada-footer-col"><span className="ada-footer-col-title">Dr. Chandra</span><ul><li><Link to="/">Home</Link></li><li><Link to="/about">Biography</Link></li><li><Link to="/technology">Technology</Link></li><li><Link to="/contact">Appointments</Link></li></ul></div>
          <div className="ada-footer-col ada-footer-locations"><span className="ada-footer-col-title">Locations</span><div className="ada-footer-loc-grid">{LOCATIONS.map((loc) => <div key={loc.id} className="ada-footer-loc-card"><h4>{loc.name}</h4><p>{loc.address}</p><a href={`tel:${loc.phone.replace(/[^0-9+]/g, '')}`} className="ada-footer-phone">{loc.phone}</a><div className="ada-footer-hours">{loc.hours.map((hour) => <span key={hour.days}>{hour.days} · {hour.time}</span>)}</div></div>)}</div></div>
        </div>
        <div className="ada-footer-bottom"><p>© {new Date().getFullYear()} Dr. Praveen Chandra · Medanta</p><p><a href="https://www.medanta.org/">Medanta – The Medicity ↗</a></p></div>
      </div>
    </footer>
  );
}
