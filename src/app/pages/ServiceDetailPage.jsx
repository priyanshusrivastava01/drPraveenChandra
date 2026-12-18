import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import AdaImage from '../components/AdaImage';
import {
  ALL_SERVICES,
  ANATOMY_HOTSPOTS,
  DEVICES_SHOWCASE,
  DOCTOR_PROFILE,
  HOSPITAL_PRACTICE,
} from '../data/adaData';
import './ServiceDetailPage.css';

gsap.registerPlugin(ScrollTrigger);

const SERVICE_TO_DEVICE = {
  tavi: 'dev-tavi',
  mitraclip: 'dev-mitraclip',
  angioplasty: 'dev-ivl',
  'acute-mi': 'dev-angiojet',
  pacemaker: 'dev-leadless',
  peripheral: 'dev-leadless',
  bmv: 'dev-mitraclip',
};

const PROCEDURE_EXPLAINERS = {
  tavi: {
    targetLabel: 'Aortic Valve Root',
    accessLabel: 'Femoral Artery Access',
    approachTitle: 'Catheter TAVI vs. Open-Heart Surgery',
    approachPoints: [
      { label: 'Access', value: 'Small groin puncture (no chest opening)' },
      { label: 'Anesthesia', value: 'Local anesthesia with twilight sedation' },
      { label: 'Heart-Lung Bypass', value: 'Avoided — deployed on a beating heart' },
      { label: 'Hospital Stay', value: 'Typical 48 to 72-hour mobilization' },
    ],
    steps: [
      {
        title: 'Femoral Access & Valve Sizing',
        detail: 'Performed via a small groin puncture under local anesthesia with twilight sedation—no open-chest incision is required.',
        metric: 'No Sternotomy',
      },
      {
        title: 'Transcatheter Valve Deployment',
        detail: 'A crimped bioprosthetic valve is guided via micro-catheter up the aorta and expanded inside the narrowed native aortic valve.',
        metric: 'Beating-Heart Delivery',
      },
      {
        title: 'Immediate Flow & Rapid Mobilization',
        detail: 'The new valve restores unobstructed forward blood flow without heart-lung bypass, enabling typical 48 to 72-hour hospital recovery.',
        metric: '48–72 Hr Recovery',
      },
    ],
  },
  mitraclip: {
    targetLabel: 'Mitral / Tricuspid Leaflets',
    accessLabel: 'Femoral Venous Access',
    approachTitle: 'Edge-to-Edge Clipping Approach',
    approachPoints: [
      { label: 'Guidance', value: 'Continuous 3D echocardiography' },
      { label: 'Mechanism', value: 'Cobalt-chromium micro-clip approximates leaflets' },
      { label: 'Heart State', value: 'Beating-heart repair without open surgery' },
      { label: 'Milestone', value: 'India’s first percutaneous MitraClip by Dr. Chandra' },
    ],
    steps: [
      {
        title: '3D Echo-Guided Venous Entry',
        detail: 'A steerable catheter enters via the femoral vein and crosses into the left atrium under continuous 3D echocardiographic guidance.',
        metric: '3D Echo Guidance',
      },
      {
        title: 'Edge-to-Edge Leaflet Clipping',
        detail: 'A cobalt-chromium micro-clip grasps and approximates the leaking mitral or tricuspid leaflets on a beating heart.',
        metric: 'Catheter Clip Repair',
      },
      {
        title: 'Reduced Regurgitation',
        detail: 'Restores forward blood flow and reduces breathlessness and heart-failure hospitalizations for high-surgical-risk patients.',
        metric: 'First in India',
      },
    ],
  },
  angioplasty: {
    targetLabel: 'Calcified / CTO Coronary Segment',
    accessLabel: 'Radial / Femoral Catheter',
    approachTitle: 'Physiology & Calcium Modification Strategy',
    approachPoints: [
      { label: 'Physiology', value: 'Fractional Flow Reserve (FFR) confirms flow-limiting lesions' },
      { label: 'Imaging', value: 'Intravascular Ultrasound (IVUS) & OCT guidance' },
      { label: 'Calcium Prep', value: 'Intravascular Lithotripsy (IVL) sonic waves & Rotablation' },
      { label: 'Target Lesions', value: 'Left Main, bifurcations & 100% Chronic Total Occlusions' },
    ],
    steps: [
      {
        title: 'Physiology & Intravascular Imaging',
        detail: 'Fractional Flow Reserve (FFR) pressure sensors and IVUS / OCT imaging map flow-limiting blockages and deep arterial calcium.',
        metric: 'FFR + IVUS / OCT',
      },
      {
        title: 'Sonic Calcium Fracture & CTO Crossing',
        detail: 'Intravascular Lithotripsy (IVL) sonic waves or rotablation safely modify rock-hard calcium so complex & 100% CTO lesions can open.',
        metric: 'IVL & Rotablation',
      },
      {
        title: 'Full Stent Expansion',
        detail: 'Allows complete, symmetric stent expansion in Left Main, bifurcation, and multi-vessel arteries without vessel trauma.',
        metric: 'Restored Perfusion',
      },
    ],
  },
  'acute-mi': {
    targetLabel: 'Thrombus-Occluded Coronary',
    accessLabel: '24/7 Emergency Cath Lab',
    approachTitle: '24/7 Acute Heart Attack Clot Clearance',
    approachPoints: [
      { label: 'Activation', value: 'Round-the-clock emergency primary angioplasty pathway' },
      { label: 'Thrombectomy', value: 'AngioJet high-velocity saline jet clot aspiration' },
      { label: 'Protection', value: 'Distal protection safeguards downstream perfusion' },
      { label: 'Milestone', value: 'First to introduce AngioJet thrombectomy in India' },
    ],
    steps: [
      {
        title: 'Rapid Cath Lab Activation',
        detail: 'Immediate 24/7 emergency angiography identifies the exact clot-blocked coronary artery causing an acute heart attack.',
        metric: '24×7 Emergency PCI',
      },
      {
        title: 'AngioJet Mechanical Clot Extraction',
        detail: 'High-velocity saline jets aspirate heavy thrombus while distal protection devices safeguard downstream blood flow.',
        metric: 'First AngioJet in India',
      },
      {
        title: 'Myocardial Salvage',
        detail: 'Immediate restoration of coronary perfusion minimizes permanent heart muscle damage during acute myocardial infarction.',
        metric: 'Muscle Preservation',
      },
    ],
  },
  bmv: {
    targetLabel: 'Fused Rheumatic Mitral Valve',
    accessLabel: 'Transvenous Balloon Catheter',
    approachTitle: 'Native Valve Preservation vs. Replacement',
    approachPoints: [
      { label: 'Tissue Kept', value: 'Preserves natural valve without prosthetic implant' },
      { label: 'Technique', value: 'Percutaneous transvenous balloon commissurotomy' },
      { label: 'Anticoagulation', value: 'Avoids lifelong prosthetic valve blood thinners' },
      { label: 'Recovery', value: 'Minimal hospital recovery time' },
    ],
    steps: [
      {
        title: 'Percutaneous Venous Positioning',
        detail: 'A specialized balloon catheter is guided via the femoral vein across the atrial septum to the narrowed mitral valve.',
        metric: 'Minimally Invasive',
      },
      {
        title: 'Controlled Balloon Commissurotomy',
        detail: 'Gentle balloon inflation separates fused rheumatic valve leaflets, widening the valve orifice.',
        metric: 'Native Valve Kept',
      },
      {
        title: 'Lifelong Anticoagulation Avoided',
        detail: 'Preserves natural valve tissue without prosthetic replacement and requires minimal hospital recovery time.',
        metric: 'Rapid Recovery',
      },
    ],
  },
  peripheral: {
    targetLabel: 'Carotid, Renal & Aortic Vessels',
    accessLabel: 'Endovascular Catheter Access',
    approachTitle: 'Endovascular & Embolic Protection Suite',
    approachPoints: [
      { label: 'Carotid Protection', value: 'Kensey Nash DPD embolic filter guards cerebral flow' },
      { label: 'Aortic Repair', value: 'Endovascular stent-graft for Abdominal Aortic Aneurysm (AAA)' },
      { label: 'Atherectomy', value: 'Rotarex mechanical plaque & thrombus clearance' },
      { label: 'Goal', value: 'Stroke prevention, renal & limb-salvage revascularization' },
    ],
    steps: [
      {
        title: 'Targeted Vascular Mapping',
        detail: 'High-resolution angiography evaluates carotid stenosis, renal artery narrowing, peripheral occlusions, or aortic aneurysms.',
        metric: 'Vascular Precision',
      },
      {
        title: 'Embolic Protection & Endovascular Repair',
        detail: 'Kensey Nash DPD filters protect cerebral flow during carotid stenting; Rotarex atherectomy or AAA stent-grafts restore lumen patency.',
        metric: 'DPD & AAA Grafts',
      },
      {
        title: 'Organ & Limb Salvage',
        detail: 'Reduces stroke risk, controls renal hypertension, and achieves minimally invasive limb-salvage revascularization.',
        metric: 'No Open Surgery',
      },
    ],
  },
  pacemaker: {
    targetLabel: 'Right Ventricle Chamber',
    accessLabel: 'Femoral Vein Catheter',
    approachTitle: 'Leadless Capsule vs. Surgical Pocket Pacemaker',
    approachPoints: [
      { label: 'Chest Incision', value: 'Zero chest pocket or surgical scar' },
      { label: 'Wires / Leads', value: 'Completely leadless — eliminates lead complications' },
      { label: 'Delivery', value: 'Implanted via femoral vein catheter directly into right ventricle' },
      { label: 'Device', value: 'Self-contained miniature cardiac pacemaker capsule' },
    ],
    steps: [
      {
        title: 'Femoral Vein Delivery',
        detail: 'Guided through a femoral vein catheter directly to the right ventricle—avoiding surgical chest pockets.',
        metric: 'No Chest Incision',
      },
      {
        title: 'Leadless Capsule Anchoring',
        detail: 'The miniature self-contained pacemaker capsule is anchored directly inside the heart chamber without leads or wires.',
        metric: 'Zero Leads',
      },
      {
        title: 'Scar-Free Rhythm Stabilization',
        detail: 'Delivers reliable cardiac pacing with zero chest scar and elimination of lead-related complications.',
        metric: 'Zero Chest Scar',
      },
    ],
  },
};

function ProcedureDiagram({ slug, activeStep }) {
  return (
    <div className="srv-diagram-box" aria-hidden="true">
      <svg viewBox="0 0 460 280" fill="none" className="srv-diagram-svg">
        <defs>
          <pattern id="srvGrid" width="28" height="28" patternUnits="userSpaceOnUse">
            <path d="M 28 0 L 0 0 0 28" fill="none" stroke="rgba(126,200,240,0.08)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="460" height="280" fill="url(#srvGrid)" rx="12" />

        {/* 1. TAVI — Aortic Arch + Expanding Bioprosthetic Valve Cage */}
        {slug === 'tavi' && (
          <>
            <path d="M70 240 C100 185, 165 160, 225 135 C270 115, 295 75, 245 55 C200 40, 170 72, 175 110" stroke="rgba(227,240,250,0.22)" strokeWidth="30" strokeLinecap="round" />
            <motion.path d="M70 240 C105 185, 165 160, 225 135" stroke="#f0c975" strokeWidth="3" strokeLinecap="round" animate={{ pathLength: activeStep === 0 ? 0.65 : 1 }} transition={{ duration: 0.5 }} />
            <motion.rect x="208" y="114" width="34" height={activeStep >= 1 ? 42 : 20} rx="6" stroke="#f0c975" strokeWidth="2.5" fill="rgba(240,201,117,0.18)" animate={{ height: activeStep >= 1 ? 42 : 20, y: activeStep >= 1 ? 114 : 125 }} transition={{ duration: 0.45 }} />
            <motion.path d="M235 128 C275 112, 290 78, 250 56" stroke="#7ec8f0" strokeWidth="3" strokeDasharray="6 5" animate={{ opacity: activeStep === 2 ? 1 : 0.25 }} />
            <text x="260" y="142" fill="#f0c975" fontSize="11" fontWeight="700">Bioprosthetic Valve Frame</text>
            <text x="86" y="252" fill="rgba(227,240,250,0.8)" fontSize="11">Femoral Artery → Aortic Root</text>
          </>
        )}

        {/* 2. MITRACLIP — Mitral Leaflets + Center Clip + Double-Orifice Flow */}
        {slug === 'mitraclip' && (
          <>
            <path d="M120 75 C175 95, 210 130, 226 142" stroke="rgba(227,240,250,0.55)" strokeWidth="6" strokeLinecap="round" />
            <path d="M340 75 C285 95, 250 130, 234 142" stroke="rgba(227,240,250,0.55)" strokeWidth="6" strokeLinecap="round" />
            <motion.path d="M70 240 C125 215, 175 180, 230 144" stroke="#f0c975" strokeWidth="3" strokeLinecap="round" animate={{ pathLength: activeStep === 0 ? 0.7 : 1 }} transition={{ duration: 0.5 }} />
            <motion.rect x="218" y="130" width="24" height="24" rx="4" fill={activeStep >= 1 ? '#f0c975' : 'rgba(240,201,117,0.25)'} stroke="#ffffff" strokeWidth="2" animate={{ scale: activeStep === 1 ? [1, 1.15, 1] : 1 }} transition={{ duration: 1.2, repeat: activeStep === 1 ? Infinity : 0 }} />
            <motion.path d="M195 100 C180 145, 185 190, 200 225" stroke="#7ec8f0" strokeWidth="3" strokeDasharray="5 5" animate={{ opacity: activeStep === 2 ? 1 : 0.25 }} />
            <motion.path d="M265 100 C280 145, 275 190, 260 225" stroke="#7ec8f0" strokeWidth="3" strokeDasharray="5 5" animate={{ opacity: activeStep === 2 ? 1 : 0.25 }} />
            <text x="256" y="146" fill="#f0c975" fontSize="11" fontWeight="700">MitraClip Coaptation</text>
            <text x="155" y="48" fill="#7ec8f0" fontSize="11">3D Echo-Guided Double Orifice Flow</text>
          </>
        )}

        {/* 3. COMPLEX & CTO ANGIOPLASTY — Calcium Rings + IVL Sonic Waves + Stent */}
        {slug === 'angioplasty' && (
          <>
            <path d="M55 150 L405 150" stroke="rgba(227,240,250,0.2)" strokeWidth="42" strokeLinecap="round" />
            <rect x="195" y="128" width="70" height="10" rx="4" fill={activeStep >= 1 ? 'rgba(240,201,117,0.4)' : 'rgba(227,240,250,0.65)'} />
            <rect x="195" y="162" width="70" height="10" rx="4" fill={activeStep >= 1 ? 'rgba(240,201,117,0.4)' : 'rgba(227,240,250,0.65)'} />
            <motion.path d="M55 150 L375 150" stroke="#f0c975" strokeWidth="2.5" animate={{ pathLength: activeStep === 0 ? 0.55 : 1 }} />
            {activeStep === 1 && (
              <motion.circle cx="230" cy="150" r="32" stroke="#7ec8f0" strokeWidth="2" strokeDasharray="4 4" animate={{ scale: [0.85, 1.25], opacity: [0.9, 0.2] }} transition={{ duration: 1.1, repeat: Infinity }} />
            )}
            <motion.rect x="188" y="133" width="84" height="34" rx="5" stroke="#7ec8f0" strokeWidth="2" strokeDasharray="6 4" fill="rgba(126,200,240,0.12)" animate={{ opacity: activeStep === 2 ? 1 : 0.2 }} />
            <text x="148" y="96" fill="#f0c975" fontSize="11" fontWeight="700">FFR Wire + IVL Sonic Calcium Fracture</text>
            <text x="172" y="218" fill="#7ec8f0" fontSize="11">Full Symmetric Stent Expansion</text>
          </>
        )}

        {/* 4. ACUTE MI — Thrombus Clot + AngioJet Aspiration */}
        {slug === 'acute-mi' && (
          <>
            <path d="M55 155 C140 155, 195 140, 245 140 C295 140, 355 125, 405 125" stroke="rgba(227,240,250,0.22)" strokeWidth="36" strokeLinecap="round" />
            <motion.ellipse cx="235" cy="142" rx={activeStep === 2 ? 5 : 24} ry={activeStep === 2 ? 3 : 13} fill={activeStep === 2 ? 'rgba(126,200,240,0.35)' : 'rgba(235,98,82,0.72)'} transition={{ duration: 0.45 }} />
            <motion.path d="M60 155 C135 155, 180 144, 215 142" stroke="#f0c975" strokeWidth="3.5" strokeLinecap="round" animate={{ pathLength: activeStep === 0 ? 0.65 : 1 }} />
            <motion.path d="M250 140 C305 138, 355 126, 398 125" stroke="#7ec8f0" strokeWidth="3" strokeDasharray="6 5" animate={{ opacity: activeStep === 2 ? 1 : 0.2 }} />
            <text x="155" y="96" fill="#f0c975" fontSize="11" fontWeight="700">AngioJet High-Velocity Clot Extraction</text>
            <text x="160" y="215" fill="#7ec8f0" fontSize="11">Immediate Coronary Reperfusion</text>
          </>
        )}

        {/* 5. BMV — Fused Rheumatic Leaflets + Balloon Dilation */}
        {slug === 'bmv' && (
          <>
            <path d="M125 85 C180 108, 210 132, 224 142" stroke="rgba(227,240,250,0.55)" strokeWidth="6" strokeLinecap="round" />
            <path d="M335 85 C280 108, 250 132, 236 142" stroke="rgba(227,240,250,0.55)" strokeWidth="6" strokeLinecap="round" />
            <motion.path d="M75 235 C135 200, 185 170, 230 140" stroke="#f0c975" strokeWidth="3" animate={{ pathLength: activeStep === 0 ? 0.6 : 1 }} />
            <motion.ellipse cx="230" cy="142" rx={activeStep >= 1 ? 30 : 12} ry={activeStep >= 1 ? 18 : 8} fill="rgba(126,200,240,0.28)" stroke="#7ec8f0" strokeWidth="2.5" transition={{ duration: 0.45 }} />
            <text x="148" y="54" fill="#f0c975" fontSize="11" fontWeight="700">Balloon Commissurotomy (Native Valve Kept)</text>
            <text x="152" y="246" fill="#7ec8f0" fontSize="11">No Prosthetic Implant Required</text>
          </>
        )}

        {/* 6. PERIPHERAL / CAROTID / AAA — Endovascular Graft + DPD Filter */}
        {slug === 'peripheral' && (
          <>
            <path d="M60 145 L175 145 C205 105, 255 105, 285 145 L400 145" stroke="rgba(227,240,250,0.22)" strokeWidth="24" strokeLinecap="round" />
            <path d="M175 145 C205 185, 255 185, 285 145" stroke="rgba(227,240,250,0.22)" strokeWidth="24" strokeLinecap="round" />
            <motion.rect x="165" y="133" width="130" height="24" rx="10" stroke="#f0c975" strokeWidth="2.5" fill="rgba(240,201,117,0.16)" animate={{ opacity: activeStep >= 1 ? 1 : 0.25 }} />
            <motion.polygon points="340,145 368,131 368,159" stroke="#7ec8f0" strokeWidth="2" fill="rgba(126,200,240,0.22)" animate={{ opacity: activeStep >= 1 ? 1 : 0.3 }} />
            <text x="135" y="78" fill="#f0c975" fontSize="11" fontWeight="700">Endovascular AAA Stent-Graft &amp; DPD Filter</text>
            <text x="145" y="232" fill="#7ec8f0" fontSize="11">Protected Cerebral &amp; Vascular Flow</text>
          </>
        )}

        {/* 7. LEADLESS PACEMAKER — Heart Chamber + Miniature Capsule */}
        {slug === 'pacemaker' && (
          <>
            <path d="M210 75 C265 45, 345 75, 338 145 C332 205, 265 235, 222 190 C188 154, 178 96, 210 75 Z" stroke="rgba(126,200,240,0.3)" strokeWidth="2.5" fill="rgba(126,200,240,0.06)" />
            <motion.path d="M68 238 C130 198, 185 168, 255 145" stroke="#f0c975" strokeWidth="3" strokeDasharray="5 4" animate={{ pathLength: activeStep === 0 ? 0.65 : 1 }} />
            <motion.rect x="252" y="134" width="32" height="14" rx="7" fill="#f0c975" stroke="#ffffff" strokeWidth="2" animate={{ scale: activeStep === 1 ? [1, 1.15, 1] : 1 }} transition={{ duration: 1.2, repeat: activeStep === 1 ? Infinity : 0 }} />
            {activeStep === 2 && (
              <motion.circle cx="268" cy="141" r="24" stroke="#7ec8f0" strokeWidth="2" animate={{ scale: [0.8, 1.4], opacity: [0.9, 0] }} transition={{ duration: 1.3, repeat: Infinity }} />
            )}
            <text x="165" y="46" fill="#f0c975" fontSize="11" fontWeight="700">Self-Contained Capsule in Right Ventricle</text>
            <text x="72" y="256" fill="#7ec8f0" fontSize="11">Femoral Vein Delivery · Zero Chest Scar or Leads</text>
          </>
        )}
      </svg>
    </div>
  );
}

export default function ServiceDetailPage({ onOpenBookModal }) {
  const { slug } = useParams();
  const normalizedSlug = slug === 'complex-pci' ? 'angioplasty' : slug;
  const service = ALL_SERVICES.find((item) => item.slug === normalizedSlug) || ALL_SERVICES[0];
  const matchedDevice =
    DEVICES_SHOWCASE.find((d) => d.id === SERVICE_TO_DEVICE[service.slug]) || DEVICES_SHOWCASE[0];
  const matchedAnatomy =
    ANATOMY_HOTSPOTS.find((a) => a.id === service.slug || (service.slug === 'angioplasty' && a.id === 'complex-pci'));
  const explainer = PROCEDURE_EXPLAINERS[service.slug] || PROCEDURE_EXPLAINERS.tavi;
  const otherServices = ALL_SERVICES.filter((item) => item.slug !== service.slug);

  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const pageRef = useRef(null);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: pageRef,
    offset: ['start start', 'end end'],
  });
  const barScaleX = useTransform(scrollYProgress, [0, 1], [0.06, 1]);

  useEffect(() => {
    setActiveStepIdx(0);
  }, [service.slug]);

  useEffect(() => {
    const root = pageRef.current;
    if (!root) return undefined;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          '.srv-enter',
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.08,
            duration: 0.7,
            ease: 'power3.out',
            clearProps: 'transform',
          }
        );

        const heroImg = root.querySelector('.srv-hero-frame img');
        if (heroImg) {
          gsap.fromTo(
            heroImg,
            { scale: 1.08, y: 0 },
            {
              scale: 1,
              y: -20,
              ease: 'none',
              scrollTrigger: {
                trigger: '.srv-hero-section',
                start: 'top top',
                end: 'bottom top',
                scrub: 0.55,
              },
            }
          );
        }

        gsap.fromTo(
          '.srv-detail-card',
          { y: 26, opacity: 0.2 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.srv-details-grid',
              start: 'top 84%',
              end: 'center 52%',
              scrub: 0.5,
            },
          }
        );

        const techMedia = root.querySelector('.srv-tech-media');
        if (techMedia) {
          gsap.fromTo(
            techMedia,
            { clipPath: 'inset(12% 0% 12% 0% round 16px)', scale: 0.96 },
            {
              clipPath: 'inset(0% 0% 0% 0% round 16px)',
              scale: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: '.srv-tech-section',
                start: 'top 82%',
                end: 'top 35%',
                scrub: 0.55,
              },
            }
          );
        }

        gsap.fromTo(
          '.srv-other-card',
          { y: 24, opacity: 0.25 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.08,
            ease: 'none',
            scrollTrigger: {
              trigger: '.srv-other-grid',
              start: 'top 86%',
              end: 'center 56%',
              scrub: 0.5,
            },
          }
        );
      }, root);

      requestAnimationFrame(() => ScrollTrigger.refresh());
      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [service.slug]);

  const activeStep = explainer.steps[activeStepIdx] || explainer.steps[0];

  return (
    <div ref={pageRef} className="ada-srv-page">
      <div className="srv-scroll-bar" aria-hidden="true">
        <motion.span style={reducedMotion ? undefined : { scaleX: barScaleX }} />
      </div>

      {/* ── 1. EDITORIAL PROCEDURE HERO ── */}
      <section className="srv-hero-section" aria-label={service.title}>
        <div className="ada-container">
          <div className="srv-breadcrumb srv-enter">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/treatments">Procedures</Link>
            <span aria-hidden="true">/</span>
            <span>{service.title}</span>
          </div>

          <div className="srv-hero-grid">
            <div className="srv-hero-copy">
              <div className="srv-badges srv-enter">
                <span className="ada-meta-kicker ada-meta-kicker--light">{service.category}</span>
                {service.pioneer && service.pioneerLabel && (
                  <span className="srv-pioneer-pill">{service.pioneerLabel}</span>
                )}
              </div>

              <h1 className="ada-serif srv-hero-title srv-enter">
                {service.titleMain} <em>{service.titleItalic}</em>
              </h1>
              <p className="srv-full-name srv-enter">{service.fullName}</p>
              <p className="srv-hero-desc srv-enter">{service.shortDesc}</p>

              <div className="srv-hero-actions srv-enter">
                <button
                  type="button"
                  className="ada-pill-btn ada-pill-btn--light"
                  onClick={onOpenBookModal}
                >
                  <span>Book Consultation</span>
                  <span className="ada-pill-icon">→</span>
                </button>
                <Link to="/treatments" className="ada-pill-btn ada-pill-btn--outline-light">
                  <span>All Procedures</span>
                  <span className="ada-pill-icon">←</span>
                </Link>
              </div>
            </div>

            <div className="srv-hero-visual srv-enter">
              <div className="srv-hero-frame">
                <AdaImage src={service.image} alt={service.title} loading="eager" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. CLINICAL HIGHLIGHTS & PROCEDURE-SPECIFIC APPROACH ── */}
      <section className="srv-details-section" aria-label="Clinical procedure highlights">
        <div className="ada-container srv-details-layout">
          <div>
            <span className="ada-meta-kicker">Procedure Overview</span>
            <h2 className="ada-serif srv-section-h2">
              Key Clinical <em>Highlights</em>
            </h2>

            <div className="srv-details-grid">
              {service.solutions.map((item, idx) => (
                <article key={item} className="srv-detail-card">
                  <span className="srv-detail-idx">0{idx + 1}</span>
                  <p>{item}</p>
                </article>
              ))}
            </div>
          </div>

          <aside className="srv-care-card" aria-label={explainer.approachTitle}>
            <span className="srv-care-kicker">{service.title} · Clinical Profile</span>
            <h3 className="ada-serif">{explainer.approachTitle}</h3>
            <p className="srv-care-role">{DOCTOR_PROFILE.name} · {HOSPITAL_PRACTICE.hospital}</p>
            <dl className="srv-care-facts">
              {explainer.approachPoints.map((pt) => (
                <div key={pt.label}>
                  <dt>{pt.label}</dt>
                  <dd>{pt.value}</dd>
                </div>
              ))}
            </dl>
            <div className="srv-care-actions">
              <button
                type="button"
                className="ada-pill-btn ada-pill-btn--dark"
                onClick={onOpenBookModal}
              >
                <span>Request Appointment</span>
                <span className="ada-pill-icon">→</span>
              </button>
            </div>
          </aside>
        </div>
      </section>

      {/* ── 3. GRAPHICAL STEP-BY-STEP PROCEDURE EXPLAINER ── */}
      <section className="srv-explainer-section" aria-label="How the procedure works">
        <div className="ada-container">
          <div className="srv-explainer-head">
            <div>
              <span className="ada-meta-kicker ada-meta-kicker--light">Visual Pathway · {service.title}</span>
              <h2 className="ada-serif srv-explainer-h2">
                How {service.title} <em>Works</em>
              </h2>
            </div>
            <span className="srv-explainer-step-count">
              Stage 0{activeStepIdx + 1} / 0{explainer.steps.length}
            </span>
          </div>

          <div className="srv-explainer-grid">
            <div className="srv-explainer-steps" role="tablist" aria-label="Procedure stages">
              {explainer.steps.map((step, idx) => (
                <button
                  key={step.title}
                  type="button"
                  role="tab"
                  aria-selected={activeStepIdx === idx}
                  className={`srv-step-btn ${activeStepIdx === idx ? 'is-active' : ''}`}
                  onClick={() => setActiveStepIdx(idx)}
                >
                  <div className="srv-step-top">
                    <span>Stage 0{idx + 1}</span>
                    <small>{step.metric}</small>
                  </div>
                  <strong className="ada-serif">{step.title}</strong>
                  <p>{step.detail}</p>
                </button>
              ))}
            </div>

            <div className="srv-explainer-visual">
              <ProcedureDiagram slug={service.slug} activeStep={activeStepIdx} />

              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={`${service.slug}-${activeStepIdx}`}
                  className="srv-explainer-callout"
                  initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: reducedMotion ? 0.01 : 0.25 }}
                >
                  <span>{activeStep.metric}</span>
                  <p>{activeStep.detail}</p>
                </motion.div>
              </AnimatePresence>

              {matchedAnatomy && (
                <div className="srv-anatomy-mini">
                  <AdaImage src={matchedAnatomy.image} alt={matchedAnatomy.zone} />
                  <div>
                    <small>Target Anatomy · {matchedAnatomy.zone}</small>
                    <p>{matchedAnatomy.device}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. SUPPORTING CATH LAB SYSTEM ── */}
      {matchedDevice && (
        <section className="srv-tech-section" aria-label="Supporting catheter technology">
          <div className="ada-container srv-tech-grid">
            <div className="srv-tech-media">
              <AdaImage src={matchedDevice.image} alt={matchedDevice.name} />
            </div>
            <div className="srv-tech-copy">
              <span className="ada-meta-kicker ada-meta-kicker--light">
                Cath Lab Platform · {matchedDevice.tag}
              </span>
              <h2 className="ada-serif srv-tech-h2">{matchedDevice.name}</h2>
              <div className="srv-tech-spec">
                <span>Mechanism</span>
                <p>{matchedDevice.mechanism}</p>
              </div>
              <div className="srv-tech-spec">
                <span>Patient Benefit</span>
                <p>{matchedDevice.benefit}</p>
              </div>
              <Link to="/technology" className="ada-pill-btn ada-pill-btn--light srv-tech-btn">
                <span>Explore Cath Lab Systems</span>
                <span className="ada-pill-icon">→</span>
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* ── 5. OTHER PROCEDURES ── */}
      <section className="srv-other-section" aria-label="Other interventional procedures">
        <div className="ada-container">
          <div className="srv-other-head">
            <div>
              <span className="ada-meta-kicker">Continue Exploring</span>
              <h2 className="ada-serif srv-section-h2">
                Related <em>Procedures</em>
              </h2>
            </div>
            <Link to="/treatments" className="ada-pill-btn">
              <span>All Procedures</span>
              <span className="ada-pill-icon">→</span>
            </Link>
          </div>

          <div className="srv-other-grid">
            {otherServices.map((item) => (
              <Link key={item.slug} to={`/service/${item.slug}`} className="srv-other-card">
                <div className="srv-other-img">
                  <AdaImage src={item.image} alt={item.title} />
                </div>
                <span className="srv-other-cat">{item.category}</span>
                <h3 className="ada-serif">{item.title}</h3>
                <p>{item.shortDesc}</p>
                <span className="srv-other-link">View Procedure →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
