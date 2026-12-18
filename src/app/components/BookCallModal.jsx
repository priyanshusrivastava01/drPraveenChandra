import { useEffect, useState } from 'react';
import { LOCATIONS, PATIENT_FORM_URL } from '../data/adaData';
import './BookCallModal.css';

export default function BookCallModal({ open, onClose }) {
  const [sent, setSent] = useState(false);
  useEffect(() => {
    if (!open) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="ada-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Appointment details">
      <div className="ada-modal-card" onClick={(event) => event.stopPropagation()}>
        <button type="button" className="ada-modal-close" onClick={onClose} aria-label="Close appointment details">✕</button>
        <div className="ada-modal-body">
          <span className="ada-meta-kicker">Medanta · The Medicity</span>
          <h2>Appointment with <em>Dr. Chandra</em></h2>
          <p className="ada-modal-sub">Request an appointment with the Interventional Cardiology team.</p>
          {sent ? <div className="ada-modal-thanks" role="status"><h2>Thank you</h2><p>For appointment confirmation, please contact Medanta using the appointment link below.</p></div> : <form className="ada-modal-form" onSubmit={(event) => { event.preventDefault(); setSent(true); }}>
            <select aria-label="Choose your location" defaultValue=""><option value="" disabled>Care location</option>{LOCATIONS.map((loc) => <option key={loc.id} value={loc.id}>{loc.name}</option>)}</select>
            <input aria-label="Name" placeholder="Name" required />
            <input aria-label="Phone number" type="tel" placeholder="Phone number" required />
            <input aria-label="Message" placeholder="Message" />
            <button type="submit" className="ada-pill-btn ada-pill-btn--light"><span>Send</span><span className="ada-pill-icon">→</span></button>
          </form>}
          <div className="ada-modal-contact-list">{LOCATIONS.map((loc) => <a key={loc.id} href={`tel:${loc.phone.replace(/[^0-9+]/g, '')}`}>{loc.name} · {loc.phone}</a>)}</div>
          <a className="ada-modal-sub" href={PATIENT_FORM_URL} target="_blank" rel="noreferrer">Book through Medanta ↗</a>
        </div>
      </div>
    </div>
  );
}
