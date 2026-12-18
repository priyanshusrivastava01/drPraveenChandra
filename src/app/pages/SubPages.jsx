import { Link } from 'react-router-dom';
import AdaImage from '../components/AdaImage';
import { LOCATIONS, PATIENT_FORM_URL, REF_ASSETS, SERVICES } from '../data/adaData';
import './SubPages.css';

import TechnologyPage from './TechnologyPage';
export { default as AboutPage } from './AboutPage';
export { default as ServiceDetailPage } from './ServiceDetailPage';
export { default as BlogsPage } from './BlogsPage';
export { default as BlogDetailPage } from './BlogDetailPage';
export { TechnologyPage };

function Locations() {
  return <div className="ada-contact-loc-grid">{LOCATIONS.map((loc) => <article key={loc.id} className="ada-contact-loc-card"><h2>{loc.name}</h2><p>{loc.address}</p><a href={`tel:${loc.phone.replace(/[^0-9+]/g, '')}`} className="ada-contact-phone">{loc.phone}</a><div className="ada-contact-hours">{loc.hours.map((h) => <p key={h.days}>{h.days} · {h.time}</p>)}</div></article>)}</div>;
}

export function LaboratoryPage() { return <TechnologyPage />; }

export function TreatmentsPage({ onOpenBookModal }) {
  return <div className="ada-subpage"><section className="ada-sub-hero ada-sub-hero--light"><div className="ada-container"><span className="ada-meta-kicker">Interventional Cardiology · Medanta</span><h1>Advanced procedures<br /><em>for complex heart conditions</em></h1><p className="ada-sub-lead">Explore minimally invasive structural heart and coronary procedures led by Dr. Praveen Chandra.</p></div></section><section className="ada-sub-section ada-sub-section--dark"><div className="ada-container ada-article-grid">{SERVICES.map((service, index) => <Link key={service.slug} to={`/service/${service.slug}`} className="ada-article-card"><div className="ada-article-image"><AdaImage src={service.image} alt={service.title} /></div><span className="ada-meta-kicker ada-meta-kicker--light">0{index + 1} · Cardiac Care</span><h2>{service.title}</h2><p>{service.shortDesc}</p><span className="ada-article-link">Explore procedure →</span></Link>)}</div><div className="ada-container"><button type="button" className="ada-pill-btn ada-pill-btn--light ada-page-cta" onClick={onOpenBookModal}><span>Book an Appointment</span><span className="ada-pill-icon">→</span></button></div></section></div>;
}

export function MediaPage() { return <TechnologyPage />; }
export function BlogPage() { return <TreatmentsPage />; }

export function ContactPage({ onOpenBookModal }) {
  return <div className="ada-subpage"><section className="ada-sub-hero ada-sub-hero--light"><div className="ada-container"><span className="ada-meta-kicker">Appointments · Medanta Gurugram</span><h1>Connect with the team<br /><em>for expert heart care</em></h1><p className="ada-sub-lead">Contact Medanta – The Medicity to request an appointment with Dr. Praveen Chandra.</p><Locations /><div className="ada-contact-actions"><button type="button" className="ada-pill-btn ada-pill-btn--dark" onClick={onOpenBookModal}><span>Book Appointment</span><span className="ada-pill-icon">→</span></button><a className="ada-pill-btn ada-pill-btn--dark" href={PATIENT_FORM_URL} target="_blank" rel="noreferrer"><span>Medanta Appointments</span><span className="ada-pill-icon">↗</span></a></div><div className="ada-sub-wide-img"><AdaImage src={REF_ASSETS.preFooterDesktop} alt="Dr. Praveen Chandra at Medanta" /></div></div></section></div>;
}
