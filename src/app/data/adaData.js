import {
  DOCTOR,
  VERIFIED_METRICS,
  ANATOMY_HOTSPOTS as RAW_ANATOMY_HOTSPOTS,
  DEVICES_SHOWCASE as RAW_DEVICES_SHOWCASE,
  TREATMENTS,
  ACHIEVEMENTS,
  CAREER_TIMELINE,
  MEDIA_VIDEOS,
  PUBLICATIONS_ARTICLES,
  CONTACT_INFO,
  QUALIFICATIONS,
  FELLOWSHIPS,
} from '../../data/doctorData';

const CLINICAL_IMAGE_MAP = {
  '/images/illustrations/mitraclip-repair-diagram.webp': '/images/illustrations/mitraclip-clinical.jpg',
  '/images/illustrations/coronary-stent-ivl.webp': '/images/illustrations/coronary-ivl-clinical.jpg',
  '/images/medical/acute-mi-heart-care.webp': '/images/illustrations/acute-mi-clinical.jpg',
};

const upgradeImg = (src) => CLINICAL_IMAGE_MAP[src] || src;

// Keep the reference site composition while filling it with the existing,
// reviewed Dr. Chandra content and locally stored project images.
export const DOCTOR_PROFILE = DOCTOR;
export const LOCATIONS = [{
  id: 'medanta', name: 'Medanta · Gurugram', phone: CONTACT_INFO.phones[0],
  address: CONTACT_INFO.address, hours: [{ days: 'Appointments', time: 'Contact Medanta' }],
}];
export const PATIENT_FORM_URL = CONTACT_INFO.appointmentUrl;

export const ALL_SERVICES = TREATMENTS.map((treatment) => {
  const words = treatment.name.split(' ');
  return {
    slug: treatment.id,
    title: treatment.name,
    fullName: treatment.fullName,
    category: treatment.category,
    pioneer: Boolean(treatment.pioneer),
    pioneerLabel: treatment.pioneerLabel || '',
    titleMain: words.slice(0, -1).join(' ') || treatment.name,
    titleItalic: words.length > 1 ? words.at(-1) : '',
    shortDesc: treatment.description,
    solutions: treatment.details,
    image: upgradeImg(treatment.image),
  };
});

export const SERVICES = ALL_SERVICES.slice(0, 5);

export const DEVICES_SHOWCASE = RAW_DEVICES_SHOWCASE.map((d) => ({
  ...d,
  image: upgradeImg(d.image),
}));

export const ANATOMY_HOTSPOTS = RAW_ANATOMY_HOTSPOTS.map((h) => ({
  ...h,
  image: upgradeImg(h.image),
}));

export const TECHNOLOGIES = DEVICES_SHOWCASE.slice(0, 6).map((device, i) => ({
  id: device.id,
  index: String(i + 1).padStart(2, '0'),
  name: device.name,
  summary: `${device.mechanism} ${device.benefit}`,
  image: device.image,
}));

export const DOCTORS = [{
  name: DOCTOR.name,
  role: DOCTOR.title,
  bio: DOCTOR.bio,
  image: DOCTOR.images.profile,
}];

export const CAREER_HIGHLIGHTS = [
  {
    name: 'Padma Shri (2016)',
    role: 'National Civilian Honor · Rashtrapati Bhavan',
    bio: 'Conferred India’s fourth-highest civilian honor by the President of India for distinguished service to cardiovascular medicine.',
    image: DOCTOR.images.awardPodium,
  },
  {
    name: DOCTOR.name,
    role: DOCTOR.title,
    bio: 'Leading Interventional & Structural Cardiology at Medanta – The Medicity, Gurugram with over three decades of clinical excellence.',
    image: DOCTOR.images.profile,
  },
  {
    name: 'Cath Lab & Valve Pioneer',
    role: 'TAVI · MitraClip · Complex PCI',
    bio: 'Performed India’s first Transcatheter Aortic Valve Implantation (TAVI), first MitraClip repair, and authored 100+ scientific papers.',
    image: DOCTOR.images.cathLab,
  },
];

const TESTIMONIAL_IMAGES = [
  DOCTOR.images.awardPodium,
  DOCTOR.images.cathLab,
  DOCTOR.images.speaking,
  DOCTOR.images.consultation,
  DOCTOR.images.profileAlt,
  DOCTOR.images.hero,
];

export const TESTIMONIALS = ACHIEVEMENTS.slice(0, 6).map((achievement, i) => ({
  category: achievement.category,
  quote: achievement.description,
  author: `${achievement.year} · ${achievement.title}`,
  image: TESTIMONIAL_IMAGES[i % TESTIMONIAL_IMAGES.length],
}));

export const HOSPITAL_PRACTICE = {
  ...CONTACT_INFO,
  highlights: [
    {
      id: 'cath-lab',
      label: 'Cardiac Catheterization Lab',
      kicker: 'Structural Heart & Coronary Suite',
      title: 'High-Precision Interventional Cath Lab',
      description:
        'Performing India’s pioneering transcatheter valve replacements (TAVI), MitraClip repairs, and complex angioplasty procedures at Medanta – The Medicity.',
      image: DOCTOR.images.cathLab,
    },
    {
      id: 'consultation',
      label: 'Outpatient Consultation',
      kicker: 'Heart Team Evaluation',
      title: 'Comprehensive Cardiac Assessment',
      description:
        'Reviewing coronary angiograms, 3D echocardiography, and diagnostic records directly with patients and families to plan minimally invasive care.',
      image: DOCTOR.images.consultation,
    },
    {
      id: 'campus',
      label: 'Sector 38, Gurugram Campus',
      kicker: 'Medanta – The Medicity',
      title: 'Chairman, Interventional Cardiology',
      description:
        'Based at CH Baktawar Singh Rd, Medicity, Sector 38, Gurugram, Haryana 122001 — providing round-the-clock tertiary cardiac care.',
      image: DOCTOR.images.hero,
    },
  ],
};

export const WHY_CHOOSE_PILLARS = VERIFIED_METRICS.map((metric, i) => ({
  index: String(i + 1).padStart(2, '0'),
  title: metric.value,
  desc: `${metric.label} — ${metric.detail}`,
}));

export const REF_ASSETS = {
  bannerPatients: DOCTOR.images.cathLab,
  expertsComposite: DOCTOR.images.speaking,
  preFooterDesktop: DOCTOR.images.consultation,
  preFooterMobile: DOCTOR.images.hero,
  heroRightPortrait: DOCTOR.images.hero,
  anatomy: '/images/illustrations/cardiac-anatomy-clinical.jpg',
};

export const ARTICLE_CARDS = PUBLICATIONS_ARTICLES.slice(0, 8);
export const VIDEO_CARDS = MEDIA_VIDEOS.slice(0, 8);
export const CLINICAL_MILESTONES = CAREER_TIMELINE;
export { VERIFIED_METRICS, QUALIFICATIONS, FELLOWSHIPS };

export const DR_CHANDRA_BLOGS_PAGE2 = [
  {
    id: 'blog-p2-1',
    title: 'What Role Does Multidisciplinary Planning Play for the Best TAVI Operator or Surgeon in Gurgaon During Complex Valve Replacement',
    category: 'TAVI & Valves',
    readTime: '4 min read',
    image: '/images/publications/tavi-multidisciplinary-planning.webp',
    summary: 'How coordinated Heart Team planning across interventional cardiology, imaging, and cardiac surgery shapes complex TAVI valve replacement.',
    url: 'https://drpraveenchandra.com/what-role-does-multidisciplinary-planning-play-for-the-best-tavi-operator-or-surgeon-in-gurgaon-during-complex-valve-replacement/',
  },
  {
    id: 'blog-p2-2',
    title: 'How Does the Best Cardiologist in Delhi Differentiate Complex Coronary Disease From Less Severe Cardiac Conditions',
    category: 'Complex PCI',
    readTime: '4 min read',
    image: '/images/publications/complex-coronary-disease.webp',
    summary: 'Clinical evaluation and physiology-guided diagnostics used to distinguish complex multi-vessel coronary disease from milder cardiac conditions.',
    url: 'https://drpraveenchandra.com/how-does-the-best-cardiologist-in-delhi-differentiate-complex-coronary-disease-from-less-severe-cardiac-conditions/',
  },
  {
    id: 'blog-p2-3',
    title: 'Which Clinical Factors Should Be Reviewed Before Consulting the Best Cardiologist in Gurgaon for Complex Heart Disease',
    category: 'Diagnostics',
    readTime: '4 min read',
    image: '/images/publications/clinical-factors-heart-disease.webp',
    summary: 'Key medical records, imaging studies, and clinical parameters patients should prepare before a specialist consultation for complex heart disease.',
    url: 'https://drpraveenchandra.com/which-clinical-factors-should-be-reviewed-before-consulting-the-best-cardiologist-in-gurgaon-for-complex-heart-disease/',
  },
  {
    id: 'blog-p2-4',
    title: 'How Does the Best Cardiologist in Delhi NCR Assess Cardiovascular Risk Before an Advanced Interventional Procedure?',
    category: 'Diagnostics',
    readTime: '5 min read',
    image: '/images/publications/diagnostic-interventional-procedures.webp',
    summary: 'Pre-procedural cardiovascular risk stratification, imaging review, and patient safety planning prior to complex catheter interventions.',
    url: 'https://drpraveenchandra.com/how-does-the-best-cardiologist-in-delhi-ncr-assess-cardiovascular-risk-before-an-advanced-interventional-procedure/',
  },
  {
    id: 'blog-p2-5',
    title: 'What Diagnostic Approach Can the Best Cardiologist in Delhi NCR Use for Patients With Persistent Symptoms Despite Normal Initial Tests?',
    category: 'Diagnostics',
    readTime: '4 min read',
    image: '/images/publications/heart-care-insights.webp',
    summary: 'Next-step specialized cardiac investigations when chest discomfort or breathlessness persists despite normal baseline screening tests.',
    url: 'https://drpraveenchandra.com/what-diagnostic-approach-can-the-best-cardiologist-in-delhi-ncr-use-for-patients-with-persistent-symptoms-despite-normal-initial-tests/',
  },
  {
    id: 'blog-p2-6',
    title: 'What Factors Influence Device Selection for the Best Complex Angioplast Operator in Gurgaon During High-Risk PCI?',
    category: 'Complex PCI',
    readTime: '5 min read',
    image: '/images/publications/coronary-care-modern.webp',
    summary: 'Anatomical, calcium, and hemodynamic considerations guiding catheter, atherectomy, and stent selection during high-risk PCI.',
    url: 'https://drpraveenchandra.com/what-factors-influence-device-selection-for-the-best-complex-angioplast-operator-in-gurgaon-during-high-risk-pci/',
  },
];
export const CARDIAC_HOTSPOTS = ANATOMY_HOTSPOTS;
export const CARDIOLOGY_CONTACT = CONTACT_INFO;
export const CARDIOLOGY_SERVICES = SERVICES;
