import React, { useState, useEffect } from "react";

import "./App.css";

const API_BASE_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/+$/, "");

const BUSINESS_EMAIL = "info@sumukhaenterprise.com";
const PHONES = ["8050719899", "8951715005"];
const ADDRESS =
  "344, Gangamma Nilaya, Near Gangamma Temple, Hesaraghatta Main Road, Chikkabanavara, Bangalore 560 090, Karnataka";

const NAV_LINKS = [
  { href: "#systems", label: "Solar Systems" },
  { href: "#mobility-agri", label: "EV, Pump & Street" },
  { href: "#how-it-works", label: "How It Works" },
  { href: "#estimator", label: "Estimator" },
  { href: "#faq", label: "FAQ" },
];

const CORE_SYSTEMS = [
  {
    code: "01 · GRID-TIED",
    title: "On-Grid Solar System",
    desc: "Generate clean solar power and stay connected to the grid for reliable, continuous power.",
    badge: "Net Metering Ready",
    accent: "#ff6b1a",
  },
  {
    code: "02 · AUTONOMOUS",
    title: "Off-Grid Solar System",
    desc: "Generate and store your own solar power for complete energy independence.",
    badge: "Battery Backup",
    accent: "#16a34a",
  },
  {
    code: "03 · SMART DUAL",
    title: "Hybrid Solar System",
    desc: "Flexible power from solar, grid, or storage.",
    badge: "Solar + Grid + Storage",
    accent: "#0284c7",
  },
];

const EXTENDED_SOLUTIONS = [
  {
    id: "ev",
    tag: "CLEAN MOBILITY",
    title: "EV Chargers",
    subtitle: "Convenient charging for electric vehicles.",
    desc: "Reliable and efficient EV charging solutions for homes, workplaces and public spaces. Clean mobility for a greener tomorrow.",
    image:
      "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "pump",
    tag: "FARMS & AGRICULTURE",
    title: "Solar Water Pump",
    subtitle: "Solar-powered water pumping.",
    desc: "A sustainable solution for agriculture, farms and remote areas. More water for brighter futures.",
    image:
      "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "street",
    tag: "COMMUNITIES & ROADS",
    title: "Solar Streetlight",
    subtitle: "Reliable lighting for outdoor spaces.",
    desc: "Energy-efficient street lighting for safer, greener and brighter communities.",
    image:
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=900&q=80",
  },
];

const PROCESS_STEPS = [
  {
    step: "STEP 01",
    title: "Site Assessment & Consultation",
    desc: "We evaluate your rooftop or land, daily power/water/charging needs, and budget.",
  },
  {
    step: "STEP 02",
    title: "Custom System Design",
    desc: "Tailored engineering for On-Grid, Off-Grid, Hybrid, EV chargers, water pumps, or streetlights.",
  },
  {
    step: "STEP 03",
    title: "Safe & Clean Installation",
    desc: "Experienced field execution focused on sturdy mounting, clean wiring, and long-term reliability.",
  },
  {
    step: "STEP 04",
    title: "Commissioning & Support",
    desc: "System handover, testing, and dependable ongoing support for years to come.",
  },
];

const WHY_SOLAR_POINTS = [
  {
    metric: "Lower Bills",
    title: "Cut Monthly Power Costs",
    desc: "Offset daytime and evening electricity expenses with dependable clean generation.",
  },
  {
    metric: "Energy Security",
    title: "Power When You Need It",
    desc: "Combine grid export, battery storage, or standalone solar pumping for steady operations.",
  },
  {
    metric: "Versatile Range",
    title: "Homes, Farms & Communities",
    desc: "One trusted team for rooftop solar, EV charging points, agricultural pumps, and streetlights.",
  },
  {
    metric: "Greener Tomorrow",
    title: "Clean & Sustainable Impact",
    desc: "Reduce carbon emissions while building long-term value for your property or organization.",
  },
];

const OFFERINGS = [
  {
    title: "Consultation",
    desc: "Site feasibility, load review, and clear guidance for homes, businesses, farms, and communities.",
  },
  {
    title: "System Design",
    desc: "Tailored engineering across On-Grid, Off-Grid, Hybrid, EV charging, pumping, and lighting.",
  },
  {
    title: "Installation",
    desc: "Clean, safe field execution built for durability and dependable day-to-day performance.",
  },
  {
    title: "Support",
    desc: "Ongoing post-installation assistance so your clean energy setup keeps delivering.",
  },
];

const FAQS = [
  {
    q: "What is the difference between On-Grid, Off-Grid, and Hybrid solar systems?",
    a: "On-Grid connects with the utility grid for continuous power and bill credits, Off-Grid runs independently with battery storage for remote or backup-critical sites, and Hybrid combines solar, storage, and grid flexibility.",
  },
  {
    q: "Do you provide EV chargers, solar water pumps, and solar streetlights as well?",
    a: "Yes. Alongside rooftop solar systems, Sumukha Enterprise offers EV charging solutions for homes and workplaces, solar water pumps for farms and agriculture, and solar streetlights for outdoor and community spaces.",
  },
  {
    q: "Who can benefit from Sumukha Enterprise solutions?",
    a: "We serve homeowners, businesses, farms, and communities—handling consultation, system design, installation, and ongoing support.",
  },
  {
    q: "How do I get a quote or schedule a consultation in Bengaluru?",
    a: `Click any Get Quote button on this page to submit your details, or call us directly at ${PHONES[0]} / ${PHONES[1]} or email ${BUSINESS_EMAIL}.`,
  },
];

export default function SolarHome({ onOpenPrivacy }) {

  const [menuOpen, setMenuOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [segment, setSegment] = useState("residential");
  const [monthlyBill, setMonthlyBill] = useState(5000);
  const [tilt, setTilt] = useState({ x: 8, y: -10 });

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    city: "Bengaluru",
    solutionType: "On-Grid Solar System",
    monthlyBill: "₹5,000",
  });
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" });

  useEffect(() => {
    fetch(`${API_BASE_URL}/api/health`).catch(() => {});
  }, []);

  const tariff = segment === "residential" ? 7.5 : 9.0;
  const estimatedKw = Math.max(1, Math.round(monthlyBill / tariff / 120));
  const annualSavings = Math.round(estimatedKw * 120 * 12 * tariff * 0.88);
  const roofSqFt = estimatedKw * 95;

  const handle3DMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: Number((-py * 18).toFixed(1)), y: Number((px * 20).toFixed(1)) });
  };

  const reset3D = () => setTilt({ x: 8, y: -10 });

  const openQuote = (preselectedSolution = "On-Grid Solar System") => {
    setMenuOpen(false);
    setStatus({ type: "", message: "" });
    setFormData((prev) => ({
      ...prev,
      solutionType: preselectedSolution,
      monthlyBill: `₹${monthlyBill.toLocaleString("en-IN")}`,
    }));
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: "", message: "" });

    const cleanPhone = formData.phone.replace(/\D/g, "");
    if (!formData.name.trim() || cleanPhone.length < 10) {
      setStatus({
        type: "error",
        message: "Please enter your name and a valid 10-digit phone number.",
      });
      return;
    }

    setSubmitting(true);
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 35000);

    try {
      const res = await fetch(`${API_BASE_URL}/api/solar-quote`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          ...formData,
          phone: cleanPhone,
          businessContactTarget: BUSINESS_EMAIL,
          estimatedKw: `${estimatedKw} kW`,
        }),
      });
      clearTimeout(timer);
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(data.error || "Could not submit your request right now.");
      }

      setStatus({
        type: "success",
        message:
          "Thank you! Your inquiry has been sent. Sumukha Enterprise will contact you shortly.",
      });
      setFormData({
        name: "",
        phone: "",
        email: "",
        city: "Bengaluru",
        solutionType: "On-Grid Solar System",
        monthlyBill: `₹${monthlyBill.toLocaleString("en-IN")}`,
      });
    } catch (err) {
      clearTimeout(timer);
      setStatus({
        type: "error",
        message:
          err.name === "AbortError"
            ? "Server is waking up—please tap Submit again."
            : err.message || "Unable to submit quote request. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="se-root">
      {/* Header — Logo Only (No Text Beside Logo) */}
      <header className="se-header">
        <div className="se-wrap se-header__bar">
          <a
            href="#top"
            className="se-logo-only-link"
            aria-label="Sumukha Enterprise Home"
          >
            <img
              src="/logo.png"
              alt="Sumukha Enterprise"
              className="se-logo-only-img"
            />
          </a>

          <nav className="se-desktop-nav" aria-label="Main navigation">
            {NAV_LINKS.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="se-header__actions">
            <button
              type="button"
              className="se-btn se-btn--primary se-btn--sm"
              onClick={() => openQuote()}
            >
              Get Quote
            </button>
            <button
              type="button"
              className="se-burger"
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((o) => !o)}
            >
              {menuOpen ? "✕" : "☰"}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="se-mobile-drawer">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a href={`tel:${PHONES[0]}`} onClick={() => setMenuOpen(false)}>
              Call {PHONES[0]}
            </a>
          </div>
        )}
      </header>

      {/* Instant 3D Graphics Hero */}
      <section id="top" className="se-hero">
        <div className="se-hero__backdrop" aria-hidden="true" />
        <div className="se-wrap se-hero__grid">
          <div className="se-hero__copy">
            <div className="se-pillars">
              <span>RELIABLE</span>
              <span>•</span>
              <span>AFFORDABLE</span>
              <span>•</span>
              <span>SUSTAINABLE</span>
            </div>

            <h1 className="se-hero__h1">
              Clean Energy.{" "}
              <span className="se-gradient-word">Brighter Tomorrows.</span>
            </h1>

            <p className="se-hero__lead">
              Solar solutions for homes, businesses, farms, and communities—from
              On-Grid, Off-Grid, and Hybrid systems to EV chargers, solar water
              pumps, and streetlights.
            </p>

            <div className="se-hero__cta-row">
              <button
                type="button"
                className="se-btn se-btn--primary se-btn--lg"
                onClick={() => openQuote()}
              >
                Request Solar Consultation →
              </button>
              <a href="#systems" className="se-btn se-btn--ghost se-btn--lg">
                Explore Systems
              </a>
            </div>

            <div className="se-hero__meta">
              <div>
                <strong>PEOPLE · PROGRESS</strong>
                <span>A Greener Tomorrow</span>
              </div>
              <div>
                <strong>24/7 Support</strong>
                <span>{PHONES.join(" / ")}</span>
              </div>
            </div>
          </div>

          {/* Pure CSS 3D + SVG Graphic Stage */}
          <div
            className="se-3d-stage"
            onMouseMove={handle3DMove}
            onMouseLeave={reset3D}
          >
            <div
              className="se-3d-card"
              style={{
                transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
              }}
            >
              <div className="se-3d-sun" aria-hidden="true">
                <span className="se-3d-sun__core" />
                <span className="se-3d-sun__ring" />
              </div>

              <svg
                className="se-3d-svg"
                viewBox="0 0 420 320"
                fill="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="panelBlue" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#1d4ed8" />
                    <stop offset="100%" stopColor="#0f172a" />
                  </linearGradient>
                  <linearGradient id="beamOrange" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#ff7b24" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="#ff7b24" stopOpacity="0" />
                  </linearGradient>
                </defs>

                <line
                  x1="315"
                  y1="72"
                  x2="215"
                  y2="155"
                  stroke="url(#beamOrange)"
                  strokeWidth="2.5"
                  strokeDasharray="6 6"
                  className="se-flow-stroke"
                />
                <line
                  x1="315"
                  y1="72"
                  x2="135"
                  y2="235"
                  stroke="#22c55e"
                  strokeWidth="2.5"
                  strokeDasharray="6 6"
                  className="se-flow-stroke"
                />

                <polygon
                  points="105,165 235,105 325,152 195,215"
                  fill="url(#panelBlue)"
                  stroke="#60a5fa"
                  strokeWidth="2"
                />
                <polygon
                  points="105,165 195,215 195,227 105,177"
                  fill="#0b132b"
                />
                <polygon
                  points="195,215 325,152 325,164 195,227"
                  fill="#1e293b"
                />

                <line
                  x1="148"
                  y1="145"
                  x2="238"
                  y2="193"
                  stroke="#93c5fd"
                  strokeWidth="1.2"
                  strokeOpacity="0.65"
                />
                <line
                  x1="191"
                  y1="125"
                  x2="281"
                  y2="173"
                  stroke="#93c5fd"
                  strokeWidth="1.2"
                  strokeOpacity="0.65"
                />
                <line
                  x1="142"
                  y1="185"
                  x2="275"
                  y2="128"
                  stroke="#93c5fd"
                  strokeWidth="1.2"
                  strokeOpacity="0.65"
                />

                <polygon
                  points="52,228 96,207 140,228 96,249"
                  fill="#22c55e"
                />
                <polygon
                  points="52,228 96,249 96,286 52,265"
                  fill="#15803d"
                />
                <polygon
                  points="96,249 140,228 140,265 96,286"
                  fill="#166534"
                />
              </svg>

              <div className="se-float-tag se-float-tag--top">
                <span className="se-dot se-dot--amber" />
                <div>
                  <strong>On-Grid · Off-Grid · Hybrid</strong>
                  <small>Tailored Solar Systems</small>
                </div>
              </div>

              <div className="se-float-tag se-float-tag--bottom">
                <span className="se-dot se-dot--green" />
                <div>
                  <strong>EV · Water Pump · Streetlight</strong>
                  <small>Homes, Farms & Communities</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Solar Systems: On-Grid, Off-Grid, Hybrid */}
      <section id="systems" className="se-section">
        <div className="se-wrap">
          <div className="se-section-head">
            <span className="se-kicker">CORE SOLAR ARCHITECTURE</span>
            <h2>On-Grid, Off-Grid & Hybrid Systems</h2>
            <p>
              Engineered to match how you use power—grid-connected efficiency,
              standalone independence, or smart multi-source flexibility.
            </p>
          </div>

          <div className="se-three-grid">
            {CORE_SYSTEMS.map((sys) => (
              <article key={sys.title} className="se-sys-card">
                <div className="se-sys-card__top">
                  <span className="se-sys-card__code">{sys.code}</span>
                  <span
                    className="se-sys-card__pill"
                    style={{ borderColor: sys.accent, color: sys.accent }}
                  >
                    {sys.badge}
                  </span>
                </div>
                <h3>{sys.title}</h3>
                <p>{sys.desc}</p>
                <button
                  type="button"
                  className="se-link-btn"
                  onClick={() => openQuote(sys.title)}
                >
                  Get {sys.title} Quote →
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* EV Chargers, Solar Water Pumps & Solar Streetlights */}
      <section id="mobility-agri" className="se-section se-section--tinted">
        <div className="se-wrap">
          <div className="se-section-head">
            <span className="se-kicker">
              CLEAN MOBILITY, FARMS & COMMUNITIES
            </span>
            <h2>EV Chargers, Solar Water Pumps & Streetlights</h2>
            <p>
              Practical renewable infrastructure for electric vehicles,
              agricultural irrigation, and safe outdoor community lighting.
            </p>
          </div>

          <div className="se-three-grid">
            {EXTENDED_SOLUTIONS.map((item) => (
              <article key={item.id} className="se-media-card">
                <div className="se-media-card__img-wrap">
                  <img src={item.image} alt={item.title} loading="lazy" />
                  <span className="se-media-card__tag">{item.tag}</span>
                </div>
                <div className="se-media-card__body">
                  <h3>{item.title}</h3>
                  <strong>{item.subtitle}</strong>
                  <p>{item.desc}</p>
                  <button
                    type="button"
                    className="se-btn se-btn--dark se-btn--full"
                    onClick={() => openQuote(item.title)}
                  >
                    Inquire About {item.title}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Added Section 1: Why Go Solar / Key Highlights */}
      <section className="se-section">
        <div className="se-wrap">
          <div className="se-section-head">
            <span className="se-kicker">PRACTICAL VALUE</span>
            <h2>Designed for Everyday Savings & Reliability</h2>
            <p>
              Inspired by leading residential, commercial, and agricultural
              solar EPC standards.
            </p>
          </div>

          <div className="se-four-grid">
            {WHY_SOLAR_POINTS.map((pt) => (
              <div key={pt.title} className="se-benefit-card">
                <span className="se-benefit-card__badge">{pt.metric}</span>
                <h3>{pt.title}</h3>
                <p>{pt.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Added Section 2: 4-Step Execution Process */}
      <section id="how-it-works" className="se-section se-section--tinted">
        <div className="se-wrap">
          <div className="se-section-head">
            <span className="se-kicker">HOW IT WORKS</span>
            <h2>Simple 4-Step Project Execution</h2>
            <p>
              From initial site guidance to commissioning and ongoing support.
            </p>
          </div>

          <div className="se-four-grid">
            {PROCESS_STEPS.map((item) => (
              <div key={item.step} className="se-step-box">
                <span>{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Solar Estimator */}
      <section id="estimator" className="se-section">
        <div className="se-wrap">
          <div className="se-estimator">
            <div className="se-estimator__left">
              <span className="se-kicker">QUICK CAPACITY ESTIMATOR</span>
              <h2>Estimate Your Solar System Size</h2>
              <p>
                Slide your average monthly electricity bill to preview a
                starting plant size and estimated annual savings.
              </p>

              <div className="se-seg-switch">
                <button
                  type="button"
                  className={segment === "residential" ? "is-on" : ""}
                  onClick={() => setSegment("residential")}
                >
                  Home / Farm
                </button>
                <button
                  type="button"
                  className={segment === "commercial" ? "is-on" : ""}
                  onClick={() => setSegment("commercial")}
                >
                  Business / Community
                </button>
              </div>

              <div className="se-slider-box">
                <div className="se-slider-box__row">
                  <span>Monthly Electricity Bill</span>
                  <strong>₹{monthlyBill.toLocaleString("en-IN")}</strong>
                </div>
                <input
                  type="range"
                  min="1500"
                  max="50000"
                  step="500"
                  value={monthlyBill}
                  onChange={(e) => setMonthlyBill(Number(e.target.value))}
                />
                <div className="se-slider-box__ends">
                  <span>₹1,500</span>
                  <span>₹50,000+</span>
                </div>
              </div>
            </div>

            <div className="se-estimator__right">
              <div className="se-kpi-box">
                <span>Suggested Capacity</span>
                <strong>{estimatedKw} kW</strong>
                <small>
                  Approx. {roofSqFt.toLocaleString("en-IN")} sq.ft space
                </small>
              </div>

              <div className="se-kpi-box se-kpi-box--accent">
                <span>Est. Annual Savings</span>
                <strong>₹{annualSavings.toLocaleString("en-IN")}</strong>
                <small>Based on ~88% bill offset</small>
              </div>

              <button
                type="button"
                className="se-btn se-btn--primary se-btn--full"
                onClick={() => openQuote()}
              >
                Book Site Consultation for {estimatedKw} kW →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Company Profile */}
      <section id="profile" className="se-section se-section--tinted">
        <div className="se-wrap">
          <div className="se-profile-top">
            <div className="se-profile-card se-profile-card--featured">
              <span className="se-kicker">COMPANY PROFILE</span>
              <h2>Who We Are</h2>
              <p>
                Sumukha Enterprise provides clean-energy solutions for homes,
                businesses, farms and communities.
              </p>
              <div className="se-commitment">
                <strong>Our Commitment</strong>
                <p>
                  We deliver practical renewable-energy solutions with
                  dependable service and a long-term commitment to a greener
                  tomorrow.
                </p>
              </div>
            </div>

            <div className="se-offerings">
              <h3 className="se-offerings__title">What We Offer</h3>
              <div className="se-offerings__grid">
                {OFFERINGS.map((o, idx) => (
                  <div key={o.title} className="se-offer-item">
                    <span>0{idx + 1}</span>
                    <div>
                      <h4>{o.title}</h4>
                      <p>{o.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="se-contact-strip">
            <div>
              <span className="se-meta-label">PHONE</span>
              <p>
                <a href={`tel:${PHONES[0]}`}>{PHONES[0]}</a> /{" "}
                <a href={`tel:${PHONES[1]}`}>{PHONES[1]}</a>
              </p>
            </div>
            <div>
              <span className="se-meta-label">EMAIL</span>
              <p>
                <a href={`mailto:${BUSINESS_EMAIL}`}>{BUSINESS_EMAIL}</a>
              </p>
            </div>
            <div>
              <span className="se-meta-label">ADDRESS</span>
              <p>{ADDRESS}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Added Section 3: FAQ Accordion */}
      <section id="faq" className="se-section">
        <div className="se-wrap se-faq-wrap">
          <div className="se-section-head">
            <span className="se-kicker">FREQUENTLY ASKED QUESTIONS</span>
            <h2>Common Questions About Solar & Clean Energy</h2>
          </div>

          <div className="se-faq-list">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="se-faq-item">
                  <button
                    type="button"
                    className="se-faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  >
                    <span>{item.q}</span>
                    <strong>{isOpen ? "−" : "+"}</strong>
                  </button>
                  {isOpen && <p className="se-faq-answer">{item.a}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Added Section 4: Final Call-to-Action Banner */}
      <section className="se-section">
        <div className="se-wrap">
          <div className="se-cta-banner">
            <div>
              <span className="se-cta-banner__tag">
                CLEAN ENERGY · BRIGHTER TOMORROWS
              </span>
              <h2>Ready to Plan Your Solar or Clean Energy Setup?</h2>
              <p>
                Speak with Sumukha Enterprise for homes, businesses, farms, and
                communities in and around Bengaluru.
              </p>
            </div>
            <div className="se-cta-banner__actions">
              <button
                type="button"
                className="se-btn se-btn--primary se-btn--lg"
                onClick={() => openQuote()}
              >
                Get Free Quote →
              </button>
              <a href={`tel:${PHONES[0]}`} className="se-btn se-btn--light-outline se-btn--lg">
                Call {PHONES[0]}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="se-footer">
        <div className="se-wrap se-footer__inner">
          <div>
            <div className="se-footer__brand">
              <img
                src="/logo.png"
                alt="Sumukha Enterprise"
                className="se-footer__logo"
              />
              <div>
                <strong>SUMUKHA ENTERPRISE</strong>
                <span>CLEAN ENERGY · BRIGHTER TOMORROWS</span>
              </div>
            </div>
            <p className="se-footer__addr">{ADDRESS}</p>
          </div>

          <div className="se-footer__right">
            <p>
              Phones: {PHONES[0]} / {PHONES[1]}
            </p>
            <p>Email: {BUSINESS_EMAIL}</p>
            <small>
              © {new Date().getFullYear()} Sumukha Enterprise. All rights
              reserved.
            </small>
            <p style={{ marginTop: "8px" }}>
  <a
    href="/privacy-policy"
    onClick={(e) => {
      if (onOpenPrivacy) {
        e.preventDefault();
        onOpenPrivacy();
      }
    }}
    style={{ color: "#93c5fd", textDecoration: "underline" }}
  >
    Privacy Policy
  </a>
</p>

 

          </div>
        </div>
      </footer>

      {/* Quote / Consultation Modal */}
      {modalOpen && (
        <div
          className="se-backdrop"
          onClick={(e) => {
            if (e.target === e.currentTarget && !submitting) setModalOpen(false);
          }}
        >
          <div className="se-modal">
            <div className="se-modal__head">
              <div>
                <span className="se-kicker">SUMUKHA ENTERPRISE</span>
                <h3>Request Solar Consultation</h3>
              </div>
              <button
                type="button"
                className="se-modal__close"
                disabled={submitting}
                onClick={() => setModalOpen(false)}
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit} className="se-form">
              <label>
                Full Name *
                <input
                  type="text"
                  required
                  placeholder="Your full name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                />
              </label>

              <label>
                Mobile Number *
                <input
                  type="tel"
                  required
                  inputMode="numeric"
                  placeholder="10-digit mobile number"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                />
              </label>

              <label>
                Solution Needed
                <select
                  value={formData.solutionType}
                  onChange={(e) =>
                    setFormData({ ...formData, solutionType: e.target.value })
                  }
                >
                  <option value="On-Grid Solar System">
                    On-Grid Solar System
                  </option>
                  <option value="Off-Grid Solar System">
                    Off-Grid Solar System
                  </option>
                  <option value="Hybrid Solar System">
                    Hybrid Solar System
                  </option>
                  <option value="EV Chargers">EV Chargers</option>
                  <option value="Solar Water Pump">Solar Water Pump</option>
                  <option value="Solar Streetlight">Solar Streetlight</option>
                </select>
              </label>

              <label>
                City / Area
                <input
                  type="text"
                  value={formData.city}
                  onChange={(e) =>
                    setFormData({ ...formData, city: e.target.value })
                  }
                />
              </label>

              {status.message && (
                <div
                  className={`se-msg ${
                    status.type === "success" ? "is-ok" : "is-err"
                  }`}
                >
                  {status.message}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="se-btn se-btn--primary se-btn--full"
              >
                {submitting ? "Submitting..." : "Send Inquiry →"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
