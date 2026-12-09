import { CSSProperties, FormEvent, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  ArrowDownToLine,
  BriefcaseBusiness,
  Check,
  Handshake,
  MapPin,
  Menu,
  Search,
  ShieldCheck,
  Sparkles,
  Users,
  X,
  Mail,
  Phone,
  Instagram,
  Music2,
} from 'lucide-react';
import { getSupabaseClient } from '@/lib/supabase';
import { AmbientCanvas } from '@/components/AmbientCanvas';
import {
  usePrefersReducedMotion,
  useScrollChoreography,
  useScrollHeader,
} from '@/hooks/useMotion';

const heroImage = 'https://images.pexels.com/photos/1181738/pexels-photo-1181738.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';

const services = [
  {
    number: '01',
    icon: Search,
    title: 'International recruitment & placement',
    description: 'We connect qualified Kenyan candidates with skilled, semi-skilled, and general workforce roles abroad.',
    details: [
      'Agree role requirements, candidate profile, and recruitment terms with the employer.',
      'Connect suitable Kenyan candidates with opportunities that match the agreed requirements.',
      'Coordinate communication through the recruitment and placement process.',
    ],
  },
  {
    number: '02',
    icon: Handshake,
    title: 'Employer partnerships',
    description: 'We work with international employers and recruitment agencies to understand workforce needs.',
    details: [
      'Discuss the roles, experience, and workforce numbers an organisation needs.',
      'Align on candidate requirements, timelines, and the agreed recruitment scope.',
      'Keep communication moving between the employer and SAAJ throughout recruitment.',
    ],
  },
  {
    number: '03',
    icon: Users,
    title: 'Talent sourcing & screening',
    description: 'We identify candidates, review CVs, and screen and match applicants against job requirements.',
    details: [
      'Review candidate applications and CVs against the employer’s stated requirements.',
      'Conduct preliminary screening and identify candidates whose experience fits the role.',
      'Share a suitable shortlist for the employer’s review and selection.',
    ],
  },
  {
    number: '04',
    icon: BriefcaseBusiness,
    title: 'International opportunities',
    description: 'We facilitate access to vacancies across sectors in line with employer demand.',
    details: [
      'Focus on opportunities where there is an identified employer requirement.',
      'Share relevant vacancy information with candidates where suitable roles are available.',
      'Help candidates understand the recruitment steps before they decide to proceed.',
    ],
  },
  {
    number: '05',
    icon: Check,
    title: 'Candidate support & coordination',
    description: 'We coordinate recruitment communication, documentation, and candidate preparation within the agreed placement scope.',
    details: [
      'Coordinate recruitment updates and documentation within the agreed placement scope.',
      'Help selected candidates understand the next steps and prepare for their role.',
      'Keep communication open with candidates and employers through the process.',
    ],
  },
];

const steps = [
  {
    number: '01',
    title: 'Understand the requirement',
    description: 'We start by getting clear on the role, the people needed, and the timeline.',
    details: [
      'The employer shares job specifications, candidate numbers, terms, and timelines.',
      'SAAJ clarifies the agreed recruitment scope before sourcing begins.',
      'Candidates can ask questions and understand the opportunity before moving forward.',
    ],
  },
  {
    number: '02',
    title: 'Source & attract',
    description: 'We look for candidates whose skills and experience fit the agreed role.',
    details: [
      'Candidate sourcing follows the employer’s agreed role requirements.',
      'Relevant opportunities are shared with candidates who may be a suitable match.',
      'Candidates can review the role details before choosing whether to apply.',
    ],
  },
  {
    number: '03',
    title: 'Screen & shortlist',
    description: 'We review applications and match candidates against the employer’s criteria.',
    details: [
      'Applications and CVs are reviewed against the stated job requirements.',
      'Preliminary screening helps identify relevant experience and suitability.',
      'A shortlist is shared with the employer for consideration.',
    ],
  },
  {
    number: '04',
    title: 'Employer selection',
    description: 'Shortlisted candidates meet the employer for interviews and final selection.',
    details: [
      'The employer reviews shortlisted candidates and conducts interviews.',
      'The employer makes the final hiring decision.',
      'SAAJ coordinates recruitment communication between the parties.',
    ],
  },
  {
    number: '05',
    title: 'Documentation & preparation',
    description: 'We coordinate agreed paperwork and help selected candidates prepare.',
    details: [
      'SAAJ coordinates documentation within the agreed placement scope.',
      'Selected candidates are briefed on the next steps for their role.',
      'Preparation and timing are discussed with the employer and candidate.',
    ],
  },
  {
    number: '06',
    title: 'Deployment & follow-up',
    description: 'After placement, we keep communication open with candidates and employers.',
    details: [
      'Deployment follows the agreed placement arrangements.',
      'Candidates and employers can stay in touch with SAAJ after placement.',
      'Follow-up keeps communication open as the new role gets underway.',
    ],
  },
];

interface ExplainerContent {
  eyebrow: string;
  title: string;
  description: string;
  details: string[];
}

const sectors = ['Hospitality', 'Domestic services', 'Education', 'Transport', 'Logistics', 'Warehousing', 'Construction', 'Cleaning', 'Sales & marketing', 'Security', 'Healthcare & caregiving'];
const values = ['Integrity', 'Professionalism', 'Partnership', 'Opportunity', 'Accountability'];
const hrServices = [
  'Human resource planning',
  'Recruitment and selection',
  'Onboarding and employee integration',
  'Employee records and HR administration',
  'Compensation and benefits administration',
  'Performance management',
  'Training and development',
  'Employee relations and engagement',
  'Labour laws and regulatory compliance',
  'Leave and absence management',
  'Employee welfare, health and safety',
  'Talent management and career development',
  'Disciplinary and grievance management',
  'Separation and exit management',
  'HR strategy and reporting',
  'HR policy development',
];
const targetMarkets = [
  ['Local market', 'Kenya', 'Recruitment, placement and full HR support for Kenyan businesses and organisations across all sectors.'],
  ['International', 'Saudi Arabia', 'Domestic services, transport, logistics and other employer-driven workforce opportunities.'],
  ['International', 'Qatar', 'Education, cleaning, hospitality and other employment opportunities.'],
  ['International', 'United Arab Emirates', 'Construction, warehousing, cleaning and other workforce opportunities.'],
];

type EnquiryType = 'Employer' | 'Candidate' | 'General enquiry';

function delayStyle(ms: number): CSSProperties {
  return { '--reveal-delay': `${ms}ms` } as CSSProperties;
}

function heroDelayStyle(ms: number): CSSProperties {
  return { '--hero-delay': `${ms}ms` } as CSSProperties;
}

function BrandMark({ variant = 'gold' }: { variant?: 'gold' | 'charcoal' }) {
  const icon = variant === 'gold' ? 'saaj-icon-gold.png' : 'saaj-icon-charcoal.png';

  return (
    <span className={`brand-mark ${variant}`}>
      <img className="brand-icon" src={`/assets/images/${icon}`} alt="" />
      <span className="brand-wordmark">SAAJ<small>RECRUITMENT LIMITED</small></span>
    </span>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [enquiryType, setEnquiryType] = useState<EnquiryType>('Employer');
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [activeExplainer, setActiveExplainer] = useState<ExplainerContent | null>(null);
  const explainerDialogRef = useRef<HTMLDialogElement | null>(null);

  const reducedMotion = usePrefersReducedMotion();
  const { scrolled, hidden, progress } = useScrollHeader(menuOpen);
  useScrollChoreography(reducedMotion);

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const dialog = explainerDialogRef.current;
    if (!dialog) return;

    if (activeExplainer && !dialog.open) {
      dialog.showModal();
    } else if (!activeExplainer && dialog.open) {
      dialog.close();
    }
  }, [activeExplainer]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setError('');

    const formElement = event.currentTarget;
    const form = new FormData(formElement);

    try {
      const enquiry = {
        name: form.get('name')?.toString() ?? '',
        email: form.get('email')?.toString() ?? '',
        phone: form.get('phone')?.toString() || null,
        enquiry_type: enquiryType,
        message: form.get('message')?.toString() ?? '',
      };

      if (import.meta.env.DEV) {
        const response = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(enquiry),
        });

        if (!response.ok) {
          throw new Error(`Local contact API returned HTTP ${response.status}.`);
        }
      } else {
        const { error: insertError } = await getSupabaseClient().from('contact_enquiries').insert(enquiry);

        if (insertError) {
          console.error('Failed to submit contact enquiry:', insertError);
          setError('We could not send your enquiry just now. Please try again.');
          return;
        }
      }

      setSubmitted(true);
      formElement.reset();
    } catch (submissionError) {
      console.error('Failed to submit contact enquiry:', submissionError);
      setError('We could not send your enquiry just now. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const headerClasses = [
    'site-header',
    scrolled ? 'is-scrolled' : '',
    hidden ? 'is-hidden' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className="site-shell">
      <div
        className="scroll-progress"
        style={{ transform: `scaleX(${progress})` }}
        aria-hidden="true"
      />

      <header className={headerClasses}>
        <a className="brand" href="#top" onClick={closeMenu} aria-label="SAAJ RECRUITMENT LIMITED home">
          <BrandMark variant="gold" />
        </a>
        <button
          className="menu-toggle"
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
          <a href="#about" onClick={closeMenu}>About us</a>
          <a href="#services" onClick={closeMenu}>What we do</a>
          <a href="#hr-solutions" onClick={closeMenu}>HR solutions</a>
          <a href="#leadership" onClick={closeMenu}>Leadership</a>
          <a href="#process" onClick={closeMenu}>Our approach</a>
          <a href="https://careers.saajrecruitment.co.ke/" rel="noreferrer" onClick={closeMenu}>Careers</a>
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Start a conversation <ArrowRight size={15} /></a>
        </nav>
      </header>

      <main id="top">
        <section className="hero section-pad">
          <AmbientCanvas reducedMotion={reducedMotion} />
          <div className="hero-copy">
            <p className="eyebrow hero-animate" style={heroDelayStyle(0)}><span /> International recruitment & human capital solutions</p>
            <h1 className="hero-animate" style={heroDelayStyle(90)}>Connecting Kenyan skills<br /><em>to the world.</em></h1>
            <p className="hero-intro hero-animate" style={heroDelayStyle(190)}>SAAJ RECRUITMENT LIMITED is a Kenyan recruitment and human capital solutions company connecting Kenyan talent with employment opportunities across international markets.</p>
            <div className="hero-actions hero-animate" style={heroDelayStyle(280)}>
              <a className="button button-dark" href="#contact">Partner with SAAJ RECRUITMENT <ArrowRight size={17} /></a>
              <a className="text-link" href="/assets/SAAJ_Connect_Company_Profile_2026.pdf" download>Download company profile <ArrowDownToLine size={16} /></a>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-image-wrap" data-scroll-progress>
              <img
                src={heroImage}
                alt="Professionals collaborating around a table in a modern office"
                loading="eager"
                fetchPriority="high"
                decoding="async"
              />
              <div className="gold-stamp"><Sparkles size={17} /><span>Kenyan talent<br />Global opportunity</span></div>
            </div>
            <div className="hero-note"><span>01</span><p>People-first<br />by design</p></div>
          </div>
        </section>

        <section className="trust-bar">
          <p data-reveal>Kenyan talent. Global opportunities.</p>
          <div className="trust-items">
            <span data-reveal style={delayStyle(70)}><ShieldCheck size={16} /> Ethical recruitment</span>
            <span data-reveal style={delayStyle(140)}><Users size={16} /> Candidate-focused</span>
            <span data-reveal style={delayStyle(210)}><Handshake size={16} /> Partnership-driven</span>
          </div>
        </section>

        <section className="about section-pad" id="about">
          <div className="section-label" data-reveal>02 <span>Company overview</span></div>
          <div className="about-grid">
            <h2 data-reveal style={delayStyle(60)}>Local talent.<br /><em>Global opportunity.</em></h2>
            <div className="about-copy" data-reveal style={delayStyle(140)}>
              <p>SAAJ RECRUITMENT bridges employers seeking capable, reliable workers and Kenyans looking to develop their careers, improve their livelihoods, and gain international work experience.</p>
              <p>With a strategic focus on Saudi Arabia and the wider Gulf, we build partnerships that expand access to global employment through professionalism, integrity, and effective communication.</p>
            </div>
          </div>
          <div className="purpose-grid">
            <article data-reveal style={delayStyle(80)}>
              <span>Our vision</span>
              <p>To become a trusted international recruitment and human capital partner connecting Kenyan talent to meaningful employment worldwide.</p>
            </article>
            <article data-reveal style={delayStyle(170)}>
              <span>Our mission</span>
              <p>To connect employers with suitable Kenyan talent through professional recruitment, strategic partnerships, and responsible talent mobility.</p>
            </article>
          </div>
          <div className="values-strip" data-reveal style={delayStyle(120)}>
            <span>What we stand for</span>
            {values.map((value, index) => (
              <strong key={value} data-reveal style={delayStyle(160 + index * 55)}>{value}</strong>
            ))}
          </div>
        </section>

        <section className="director section-pad" id="leadership">
          <div className="section-label" data-reveal>03 <span>A message from our director</span></div>
          <div className="about-image-grid" data-reveal="scale" data-scroll-progress data-scroll-surface>
            <div className="director-profile">
              <img
                src="/assets/images/director.png"
                alt="A team sharing ideas in a bright office"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="quote-card">
              <p>“Talent has no borders — and every great journey begins with the right connection.”</p>
              <span>Sharon · Managing Director</span>
            </div>
          </div>
          <div className="director-grid">
            <div className="director-profile" data-reveal style={delayStyle(60)}>
              <div>
                <p className="director-kicker">Managing Director, SAAJ RECRUITMENT LIMITED</p>
                <h2>Sharon</h2>
              </div>
            </div>
            <div className="director-copy" data-reveal style={delayStyle(140)}>
              <p>SAAJ RECRUITMENT LIMITED was founded on a simple conviction: Kenya’s people are among its greatest assets, and with the right opportunity, Kenyan talent can thrive anywhere in the world.</p>
              <p>We take that responsibility seriously through clear terms, honest communication, careful screening, and respect for every candidate and client.</p>
              <a className="text-link" href="mailto:saajconnect@gmail.com">Contact our team <ArrowRight size={16} /></a>
            </div>
          </div>
        </section>

        <section className="services section-pad" id="services">
          <div className="section-label" data-reveal>04 <span>Core services</span></div>
          <div className="section-heading-row">
            <h2 data-reveal style={delayStyle(60)}>End-to-end<br /><em>recruitment support.</em></h2>
            <p data-reveal style={delayStyle(130)}>From the first workforce requirement to final placement, we support employers and candidates through a coordinated recruitment process. Select a service to see how we can help.</p>
          </div>
          <div className="services-grid">
            {services.map(({ number, icon: Icon, title, description, details }, index) => (
              <button
                className="service-card"
                key={number}
                type="button"
                aria-haspopup="dialog"
                onClick={() => setActiveExplainer({
                  eyebrow: `Service ${number}`,
                  title,
                  description,
                  details,
                })}
                data-reveal="scale"
                style={delayStyle(index * 75)}
              >
                <div className="service-top"><span>{number}</span><Icon size={24} strokeWidth={1.5} /></div>
                <h3>{title}</h3>
                <p>{description}</p>
                <span className="service-card-action">Explore service <ArrowRight size={16} /></span>
              </button>
            ))}
          </div>
          <div className="reach-panel" data-reveal>
            <div className="sectors-list">
              <div className="reach-heading">
                <span>Our expertise</span>
                <h3>Sectors we serve</h3>
              </div>
              <ul className="sector-tags" aria-label="Sectors we serve">
                {sectors.map((sector, index) => (
                  <li key={sector} data-reveal style={delayStyle(index * 35)}>{sector}</li>
                ))}
              </ul>
            </div>
            <div className="markets-note">
              <div className="market-origin">
                <span>Talent source</span>
                <strong><MapPin size={16} strokeWidth={1.7} /> Kenya</strong>
              </div>
              <span className="market-direction" aria-hidden="true"><ArrowRight size={18} /></span>
              <div className="market-destinations">
                <span>Initial markets</span>
                <ul>
                  <li>Saudi Arabia</li>
                  <li>Qatar</li>
                  <li>United Arab Emirates</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="hr-solutions section-pad" id="hr-solutions">
          <div className="section-label" data-reveal>05 <span>Human resource solutions</span></div>
          <div className="section-heading-row">
            <h2 data-reveal style={delayStyle(60)}>Complete HR,<br /><em>your way.</em></h2>
            <p data-reveal style={delayStyle(130)}>Choose a single service or a complete outsourced HR function. Every package is tailored to your organisation, team size and budget.</p>
          </div>
          <div className="hr-grid">
            {hrServices.map((service, index) => (
              <article
                key={service}
                data-reveal
                style={delayStyle((index % 2) * 65 + Math.floor(index / 2) * 35)}
              >
                <span>{String(index + 1).padStart(2, '0')}</span>
                <p>{service}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="markets section-pad" id="markets">
          <div className="section-label" data-reveal>06 <span>Target markets</span></div>
          <div className="section-heading-row">
            <h2 data-reveal style={delayStyle(60)}>Where we<br /><em>connect.</em></h2>
            <p data-reveal style={delayStyle(130)}>Our market strategy is guided by employer demand, candidate suitability and applicable recruitment and employment regulations.</p>
          </div>
          <div className="market-grid" data-scroll-progress data-scroll-surface>
            {targetMarkets.map(([scope, market, description], index) => (
              <article key={market} data-reveal="scale" style={delayStyle(index * 85)}>
                <span>{scope}</span>
                <h3>{market}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="process section-pad" id="process">
          <div className="process-intro" data-reveal>
            <div className="section-label light">07 <span>Our process</span></div>
            <h2>Responsible<br /><em>talent mobility.</em></h2>
            <p>From the first conversation to placement and follow-up, each step is guided by employer demand, candidate suitability, and clear communication. Select a step to see what to expect.</p>
          </div>
          <ol className="steps" aria-label="Recruitment journey" data-scroll-progress data-scroll-surface>
            {steps.map(({ number, title, description, details }, index) => (
              <li className="step-item" key={number} data-reveal style={delayStyle(index * 70)}>
                <button
                  className="step"
                  type="button"
                  aria-haspopup="dialog"
                  onClick={() => setActiveExplainer({
                    eyebrow: `Journey step ${number} of 06`,
                    title,
                    description,
                    details,
                  })}
                >
                  <span className="step-number">{number}</span>
                  <span className="step-copy"><h3>{title}</h3><span className="step-description">{description}</span><span className="step-action">See what to expect <ArrowRight size={14} /></span></span>
                </button>
              </li>
            ))}
          </ol>
        </section>

        <section className="contact section-pad" id="contact">
          <div className="contact-copy">
            <div className="section-label" data-reveal>
              08 <span>Partner with us</span>
            </div>

            <h2 data-reveal style={delayStyle(60)}>
              Let’s build
              <br />
              <em>something lasting.</em>
            </h2>

            <p data-reveal style={delayStyle(120)}>
              We welcome international employers, recruitment agencies, workforce
              partners, and organisations seeking access to Kenyan talent.
            </p>

            <div className="contact-detail" data-reveal style={delayStyle(150)}>
              <BriefcaseBusiness size={18} />
              <div>
                <span>For employers</span>
                <a href="#contact-form">
                  Share your workforce needs <ArrowUpRight size={15} />
                </a>
              </div>
            </div>

            <div className="location-detail" data-reveal style={delayStyle(190)}>
              <MapPin size={18} />
              <div>
                <span>Location</span>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Ruaka%20Landmark%2C%20Ruaka%2C%20Kenya"
                  target="_blank"
                  rel="noreferrer"
                >
                  Ruaka Landmark · Ruaka, Kenya
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </div>

            <div className="location-detail" data-reveal style={delayStyle(230)}>
              <Mail size={18} />
              <div>
                <span>Email</span>
                <a href="mailto:saajconnect@gmail.com">
                  saajconnect@gmail.com <ArrowUpRight size={15} />
                </a>
              </div>
            </div>

            <div className="location-detail" data-reveal style={delayStyle(270)}>
              <Phone size={18} />
              <div>
                <span>Telephone</span>
                <a href="tel:+254184280029">
                  018 4280029 <ArrowUpRight size={15} />
                </a>
              </div>
            </div>

            <div className="social-links" aria-label="SAAJ RECRUITMENT LIMITED social channels" data-reveal style={delayStyle(310)}>
              <a href="https://www.instagram.com/saaj_recruitment_" target="_blank" rel="noreferrer" aria-label="SAAJ Recruitment on Instagram">
                <Instagram size={17} />
                @saaj_recruitment_
              </a>
              <a href="https://www.tiktok.com/@saaj_recruitment_" target="_blank" rel="noreferrer" aria-label="SAAJ Recruitment on TikTok">
                <Music2 size={17} />
                @saaj_recruitment_
              </a>
              <a href="https://saaj-connect-limited-app.vercel.app/careers" target="_blank" rel="noreferrer">
                Careers
                <ArrowUpRight size={15} />
              </a>
            </div>

            <div className="location-map" data-reveal="scale" style={delayStyle(180)}>
              <div className="location-map-fallback" aria-hidden="true">
                <MapPin size={20} />
                <strong>Ruaka Landmark · Ruaka, Kenya</strong>
                <span>SAAJ RECRUITMENT LIMITED</span>
              </div>
              <iframe
                title="Map showing SAAJ RECRUITMENT LIMITED in Ruaka, Kenya"
                src="https://www.google.com/maps?q=Ruaka%20Landmark%2C%20Ruaka%2C%20Kenya&output=embed"
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
          </div>

          <div className="form-card" id="contact-form" data-reveal="scale" style={delayStyle(140)}>
            {submitted ? (
              <div className="success-state">
                <div className="success-icon"><Check size={26} /></div>
                <h3>Thank you for reaching out.</h3>
                <p>Your enquiry is with our team. We will be in touch soon.</p>
                <button className="button button-outline" type="button" onClick={() => setSubmitted(false)}>Send another enquiry</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="form-type">
                  <span>I am looking for</span>
                  <div className="type-options">
                    {(['Employer', 'Candidate', 'General enquiry'] as EnquiryType[]).map((type) => (
                      <button
                        className={enquiryType === type ? 'type-option active' : 'type-option'}
                        key={type}
                        type="button"
                        onClick={() => setEnquiryType(type)}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>
                <label>Name<input required name="name" type="text" placeholder="Your full name" /></label>
                <div className="form-row">
                  <label>Email<input required name="email" type="email" placeholder="you@example.com" /></label>
                  <label><span className="field-label">Phone <span>(optional)</span></span><input name="phone" type="tel" placeholder="+44 ..." /></label>
                </div>
                <label>How can we help?<textarea required name="message" rows={4} placeholder="Tell us a little about your goals..." /></label>
                {error && <p className="form-error">{error}</p>}
                <button className="button button-dark form-submit" disabled={submitting} type="submit">{submitting ? 'Sending...' : 'Send enquiry'} <ArrowRight size={17} /></button>
              </form>
            )}
          </div>
        </section>
      </main>

      <dialog
        className="explainer-dialog"
        ref={explainerDialogRef}
        aria-labelledby="explainer-title"
        aria-describedby="explainer-description"
        onClose={() => setActiveExplainer(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            explainerDialogRef.current?.close();
          }
        }}
      >
        {activeExplainer && (
          <div className="explainer-content">
            <button
              className="explainer-close"
              type="button"
              aria-label="Close explanation"
              onClick={() => explainerDialogRef.current?.close()}
            >
              <X size={20} />
            </button>
            <span className="explainer-eyebrow">{activeExplainer.eyebrow}</span>
            <h2 id="explainer-title">{activeExplainer.title}</h2>
            <p className="explainer-description" id="explainer-description">{activeExplainer.description}</p>
            <ul>
              {activeExplainer.details.map((detail) => <li key={detail}>{detail}</li>)}
            </ul>
            <a className="button button-dark explainer-cta" href="#contact" onClick={() => explainerDialogRef.current?.close()}>
              Talk to our team <ArrowRight size={17} />
            </a>
          </div>
        )}
      </dialog>

      <footer className="site-footer" data-reveal="fade">
        <a className="brand footer-brand" href="#top" aria-label="SAAJ RECRUITMENT LIMITED home"><BrandMark variant="charcoal" /></a>
        <p>Kenyan talent · Global opportunities · Lasting impact</p>
        <a className="profile-download" href="/assets/SAAJ_Connect_Company_Profile_2026.pdf" download>Download company profile <ArrowDownToLine size={15} /></a>
        <div className="footer-links">
          <a href="https://www.instagram.com/saaj_recruitment_" target="_blank" rel="noreferrer">Instagram</a>
          <a href="https://www.tiktok.com/@saaj_recruitment_" target="_blank" rel="noreferrer">TikTok</a>
          <a href="https://saaj-connect-limited-app.vercel.app/careers" target="_blank" rel="noreferrer">Careers</a>
        </div>
        <span>© {new Date().getFullYear()} SAAJ RECRUITMENT LIMITED</span>
      </footer>
    </div>
  );
}

export default App;
