import React, { useState, useEffect, useRef } from "react";
import "./App.css";

const API_BASE_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/+$/, "");

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "features", label: "Features" },
  { id: "solutions", label: "Solutions" },
  { id: "dashboard", label: "Dashboard" },
];

const FEATURE_CARDS = [
  {
    title: "Live Solar Monitoring",
    desc: "See what your panels are making right now, and where every bit of it goes.",
    image:
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=900&q=80",
    offset: false,
  },
  {
    title: "Home Battery Storage",
    desc: "Save the afternoon sun for dinner, movie night and the odd power cut.",
    image:
      "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=900&q=80",
    offset: true,
  },
  {
    title: "Energy Use Insights",
    desc: "Find out what's pushing your bill up, by the day, week or month.",
    image:
      "https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=900&q=80",
    offset: true,
  },
  {
    title: "Early Fault Alerts",
    desc: "If a panel starts slipping, you'll hear about it before it costs you.",
    image:
      "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=900&q=80",
    offset: false,
  },
];

const GUESSWORK_ITEMS = [
  {
    title: "See the whole picture",
    subtitle: "Solar, battery and grid at a glance.",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80",
    badgeText: "Live dashboard tracking every watt produced and saved.",
  },
  {
    title: "Waste less power",
    subtitle: "Spot the appliances that cost you most.",
    image:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=80",
    badgeText: "Find the hungry appliances and move them to sunny hours.",
  },
  {
    title: "Trust your panels",
    subtitle: "Know they're doing their job.",
    image:
      "https://images.unsplash.com/photo-1558449028-b53a39d100fc?auto=format&fit=crop&w=1000&q=80",
    badgeText: "Automated health checks catch shading or dips immediately.",
  },
  {
    title: "Get the timing right",
    subtitle: "Run things while the sun's out.",
    image:
      "https://images.unsplash.com/photo-1613665813446-82a78c468a1d?auto=format&fit=crop&w=1000&q=80",
    badgeText: "Sun forecasts tell you when to use power, store it or export it.",
  },
];

const TESTIMONIALS = [
  {
    quote:
      "We put off going solar for years because it felt complicated. It wasn't. We should have done it sooner.",
    name: "Marcus Bell",
    role: "Homeowner, Solar + EV",
    since: "2024",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
  },
  {
    quote:
      "I check it every morning with my coffee. Watching the numbers climb when the sun comes out never gets old.",
    name: "Nora Fitzgerald",
    role: "First-time Solar Owner",
    since: "2024",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80",
  },
  {
    quote:
      "I'm a retired engineer, so I wanted real numbers. Sumukha Enterprise delivered clean hardware and honest output.",
    name: "James Whitaker",
    role: "Homeowner, 11.2 kW System",
    since: "2023",
    avatar:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80",
  },
];

const DASH_TABS = ["Overview", "Energy", "Panels", "Battery", "Analysis"];
const DASH_BARS = [42, 58, 76, 88, 95, 92, 84, 71, 55, 68, 80, 94];

export default function SolarHome() {
  const [activeNav, setActiveNav] = useState("home");
  const [activeGuesswork, setActiveGuesswork] = useState(0);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [activeDashTab, setActiveDashTab] = useState("Overview");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    city: "",
    propertyType: "Residential Home",
    monthlyBill: "₹4,500",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState({ type: "", message: "" });

  const sectionRefs = useRef({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveNav(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0.05 }
    );

    NAV_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const revealEls = document.querySelectorAll(".reveal");
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      { threshold: 0.12 }
    );

    revealEls.forEach((el) => revealObserver.observe(el));
    return () => revealObserver.disconnect();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveGuesswork((prev) => (prev + 1) % GUESSWORK_ITEMS.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    fetch(`${API_BASE_URL}/api/health`).catch(() => {});
  }, []);

  const scrollToSection = (id) => {
    setActiveNav(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const openModal = () => {
    setSubmitStatus({ type: "", message: "" });
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitStatus({ type: "", message: "" });

    const cleanPhone = formData.phone.replace(/\D/g, "");
    if (!formData.name.trim() || cleanPhone.length < 10) {
      setSubmitStatus({
        type: "error",
        message: "Please enter your name and a valid 10-digit mobile number.",
      });
      return;
    }

    setSubmitting(true);
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 35000);

    try {
      const res = await fetch(`${API_BASE_URL}/api/solar-quote`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({ ...formData, phone: cleanPhone }),
      });
      clearTimeout(timeoutId);
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(data.error || "Unable to send request right now.");
      }

      setSubmitStatus({
        type: "success",
        message:
          "Request received! Our solar engineer will reach out within 24 hours.",
      });
      setFormData({
        name: "",
        phone: "",
        email: "",
        city: "",
        propertyType: "Residential Home",
        monthlyBill: "₹4,500",
      });
    } catch (err) {
      clearTimeout(timeoutId);
      setSubmitStatus({
        type: "error",
        message:
          err.name === "AbortError"
            ? "Server is waking up—please tap Submit once more."
            : err.message || "Unable to submit quote request. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const currentGuesswork = GUESSWORK_ITEMS[activeGuesswork];
  const currentReview = TESTIMONIALS[activeTestimonial];

  return (
    <div className="sl-page">
      {/* Floating Sticky Navbar with Your Logo */}
      <header className="sl-header">
        <div className="sl-header__inner">
          <a
            href="#home"
            className="sl-brand-logo-link"
            aria-label="Sumukha Enterprise Home"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("home");
            }}
          >
            <img
              src="/logo.png"
              alt="Sumukha Enterprise"
              className="sl-header-logo"
            />
          </a>

          <nav className="sl-nav" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`sl-nav__link ${
                  activeNav === item.id ? "is-active" : ""
                }`}
                onClick={() => scrollToSection(item.id)}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <button type="button" className="sl-btn-dark" onClick={openModal}>
            Contact Us
          </button>
        </div>
      </header>

      {/* Modern Animated Graphic Hero Section */}
      <section
        id="home"
        ref={(el) => (sectionRefs.current.home = el)}
        className="sl-hero"
      >
        <div className="sl-hero-bg-grid" aria-hidden="true" />
        <div className="sl-hero-orb sl-hero-orb--one" aria-hidden="true" />
        <div className="sl-hero-orb sl-hero-orb--two" aria-hidden="true" />

        <div className="sl-container sl-hero-layout">
          {/* Left Copy */}
          <div className="sl-hero-copy reveal is-visible">
            <div className="sl-hero-pill">
              <span className="sl-dot-orange sl-pulse-dot" />
              <span>Smart Rooftop Solar EPC · PM Surya Ghar</span>
            </div>

            <h1 className="sl-hero__title">
              Home Solar That Shows You{" "}
              <span className="sl-text-orange">Exactly What You Save</span>
            </h1>

            <p className="sl-hero__desc">
              Turn your rooftop into a clean, intelligent 25-year power plant
              with real-time monitoring, zero-leak installation, and up to
              ₹78,000 subsidy support.
            </p>

            <div className="sl-hero-actions">
              <button
                type="button"
                className="sl-btn-orange sl-btn-orange--inline"
                onClick={openModal}
              >
                Get Free Solar Plan →
              </button>
              <button
                type="button"
                className="sl-btn-outline"
                onClick={() => scrollToSection("dashboard")}
              >
                Explore Dashboard
              </button>
            </div>
          </div>

          {/* Right Animated Vector Graphic Stage */}
          <div className="sl-hero-stage reveal is-visible">
            <div className="sl-graphic-card">
              {/* Rotating Orbit Rings */}
              <div className="sl-orbit sl-orbit--outer" aria-hidden="true" />
              <div className="sl-orbit sl-orbit--inner" aria-hidden="true" />

              {/* Center Glowing Solar Core */}
              <div className="sl-solar-core">
                <span className="sl-solar-core__sun" aria-hidden="true">
                  ☀
                </span>
                <strong>4.47 kW</strong>
                <small>Generating Live</small>
              </div>

              {/* Animated SVG Energy Flow Lines */}
              <svg
                className="sl-flow-svg"
                viewBox="0 0 400 340"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M200 170 L95 78"
                  stroke="url(#gradOrange)"
                  strokeWidth="3"
                  strokeDasharray="8 8"
                  className="sl-dash-anim"
                />
                <path
                  d="M200 170 L308 82"
                  stroke="url(#gradGreen)"
                  strokeWidth="3"
                  strokeDasharray="8 8"
                  className="sl-dash-anim-reverse"
                />
                <path
                  d="M200 170 L105 268"
                  stroke="url(#gradGreen)"
                  strokeWidth="3"
                  strokeDasharray="8 8"
                  className="sl-dash-anim"
                />
                <path
                  d="M200 170 L300 264"
                  stroke="url(#gradOrange)"
                  strokeWidth="3"
                  strokeDasharray="8 8"
                  className="sl-dash-anim-reverse"
                />
                <defs>
                  <linearGradient id="gradOrange" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#ff6b1a" />
                    <stop offset="100%" stopColor="#ffb37a" />
                  </linearGradient>
                  <linearGradient id="gradGreen" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#22c55e" />
                    <stop offset="100%" stopColor="#86efac" />
                  </linearGradient>
                </defs>
              </svg>

              {/* Floating Graphic Nodes */}
              <div className="sl-node sl-node--tl">
                <span className="sl-dot-orange" />
                <div>
                  <strong>91%</strong>
                  <small>Self-Powered</small>
                </div>
              </div>

              <div className="sl-node sl-node--tr">
                <span className="sl-dot-green" />
                <div>
                  <strong>86%</strong>
                  <small>Battery Full</small>
                </div>
              </div>

              <div className="sl-node sl-node--bl">
                <span className="sl-dot-green" />
                <div>
                  <strong>₹78,000</strong>
                  <small>Max Subsidy</small>
                </div>
              </div>

              <div className="sl-node sl-node--br">
                <span className="sl-dot-orange" />
                <div>
                  <strong>25 Yrs</strong>
                  <small>Warranty</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Staggered Grid */}
      <section
        id="features"
        ref={(el) => (sectionRefs.current.features = el)}
        className="sl-section"
      >
        <div className="sl-container">
          <h2 className="sl-heading-center reveal">
            Solar Monitoring That's
            <br />
            Easy to Live With
          </h2>

          <div className="sl-features-grid">
            {FEATURE_CARDS.map((card, i) => (
              <article
                key={card.title}
                className={`sl-feature-card reveal ${
                  card.offset ? "sl-feature-card--offset" : ""
                }`}
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <img
                  src={card.image}
                  alt={card.title}
                  className="sl-feature-card__img"
                  loading="lazy"
                />
                <div className="sl-feature-card__overlay" />
                <div className="sl-feature-card__content">
                  <h3>{card.title}</h3>
                  <p>{card.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Split Showcase */}
      <section className="sl-section">
        <div className="sl-container sl-split reveal">
          <div className="sl-split__left">
            <h2 className="sl-heading-left">
              Lower Energy Bills,
              <br />
              Without the
              <br />
              Guesswork.
            </h2>

            <div className="sl-accordion">
              {GUESSWORK_ITEMS.map((item, idx) => {
                const isActive = idx === activeGuesswork;
                return (
                  <button
                    key={item.title}
                    type="button"
                    className={`sl-accordion__item ${
                      isActive ? "is-active" : ""
                    }`}
                    onClick={() => setActiveGuesswork(idx)}
                  >
                    <span className="sl-accordion__bar" />
                    <div>
                      <strong>{item.title}</strong>
                      <p>{item.subtitle}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="sl-split__right">
            <div className="sl-showcase-card">
              <img
                key={currentGuesswork.image}
                src={currentGuesswork.image}
                alt={currentGuesswork.title}
                className="sl-showcase-card__img sl-fade-in"
              />
              <div className="sl-showcase-badge">
                <div className="sl-showcase-badge__head">
                  <span className="sl-showcase-badge__dot" />
                  <strong>{currentGuesswork.title}</strong>
                </div>
                <p>{currentGuesswork.badgeText}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="sl-section sl-section--quote">
        <div className="sl-container sl-quote-wrap reveal">
          <div className="sl-quote-profile">
            <img
              key={currentReview.avatar}
              src={currentReview.avatar}
              alt={currentReview.name}
              className="sl-quote-avatar sl-fade-in"
            />
            <div className="sl-quote-since">
              <span>Solar since</span>
              <strong>{currentReview.since}</strong>
            </div>
          </div>

          <div className="sl-quote-body">
            <span className="sl-quote-mark" aria-hidden="true">
              “
            </span>
            <div>
              <blockquote
                key={currentReview.quote}
                className="sl-quote-text sl-fade-in"
              >
                {currentReview.quote}
              </blockquote>
              <div className="sl-quote-author">
                <strong>{currentReview.name}</strong>
                <span>{currentReview.role}</span>
              </div>

              <div className="sl-quote-dots">
                {TESTIMONIALS.map((t, idx) => (
                  <button
                    key={t.name}
                    type="button"
                    aria-label={`View review by ${t.name}`}
                    className={`sl-dot-btn ${
                      idx === activeTestimonial ? "is-active" : ""
                    }`}
                    onClick={() => setActiveTestimonial(idx)}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Solutions Bento Section */}
      <section
        id="solutions"
        ref={(el) => (sectionRefs.current.solutions = el)}
        className="sl-section"
      >
        <div className="sl-container">
          <h2 className="sl-heading-center reveal">
            Everything Your Home Needs
            <br />
            to Run on Sunshine
          </h2>

          <div className="sl-bento reveal">
            <div className="sl-bento__card">
              <h3>Solar Panels</h3>
              <p>Put your roof to work every day</p>
              <img
                src="https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=600&q=80"
                alt="Solar panels"
              />
            </div>

            <div className="sl-bento__card">
              <h3>Battery Storage</h3>
              <p>Keep the lights on after dark</p>
              <img
                src="https://images.unsplash.com/photo-1620714223084-8fcacc6dfd8d?auto=format&fit=crop&w=600&q=80"
                alt="Battery storage"
              />
            </div>

            <div className="sl-bento__dark">
              <div className="sl-bento__sun">☀</div>
              <p>
                The sun comes up anyway. Put it to{" "}
                <span className="sl-text-orange">work.</span>
              </p>
            </div>

            <div className="sl-bento__savings">
              <span className="sl-savings-label">What you could save</span>
              <strong className="sl-savings-num">₹1,45,000</strong>
              <span className="sl-savings-sub">A year, example home</span>

              <div className="sl-savings-bar">
                <span style={{ width: "60%", background: "#ff6b1a" }} />
                <span style={{ width: "24%", background: "#22c55e" }} />
                <span style={{ width: "16%", background: "#1e293b" }} />
              </div>

              <ul className="sl-savings-list">
                <li>
                  <span>Solar Panels</span>
                  <strong>₹94,000</strong>
                </li>
                <li>
                  <span>Battery</span>
                  <strong>₹32,000</strong>
                </li>
                <li>
                  <span>Smart Controls</span>
                  <strong>₹19,000</strong>
                </li>
              </ul>
            </div>

            <div className="sl-bento__card">
              <h3>Smart Controls</h3>
              <p>Let your home do the timing</p>
              <img
                src="https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=600&q=80"
                alt="Smart home controls"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Tablet Dashboard Showcase */}
      <section
        id="dashboard"
        ref={(el) => (sectionRefs.current.dashboard = el)}
        className="sl-section"
      >
        <div className="sl-container">
          <div className="sl-dash-head reveal">
            <h2 className="sl-heading-center">
              Your Whole Solar System,
              <br />
              On One Screen
            </h2>
            <p className="sl-subtext">
              Here's the Sumukha solar dashboard. Have a play and see how
              your home could run.
            </p>
          </div>

          <div className="sl-tablet reveal">
            <div className="sl-tablet__bar">
              <div className="sl-brand sl-brand--sm">
                <span className="sl-sun-icon">☀</span>
                <span>Sumukha</span>
              </div>

              <div className="sl-tablet__tabs">
                {DASH_TABS.map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    className={`sl-tablet__tab ${
                      activeDashTab === tab ? "is-active" : ""
                    }`}
                    onClick={() => setActiveDashTab(tab)}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="sl-tablet__body">
              <div className="sl-dash-top">
                <div className="sl-dash-kpi-card">
                  <h3>Solar Energy Management</h3>
                  <p>Mode: {activeDashTab} · Live Telemetry</p>
                  <div className="sl-kpis">
                    <div>
                      <span>Production</span>
                      <strong>
                        {activeDashTab === "Battery" ? "3.82 kW" : "4.47 kW"}
                      </strong>
                    </div>
                    <div>
                      <span>Consumption</span>
                      <strong>2.04 kW</strong>
                    </div>
                    <div>
                      <span>Battery</span>
                      <strong>86%</strong>
                    </div>
                  </div>
                </div>

                <div className="sl-dash-weather">
                  <span>Today's Conditions</span>
                  <strong>28°C</strong>
                  <small>Sunny · High solar yield expected</small>
                </div>
              </div>

              <div className="sl-dash-bottom">
                <div className="sl-dash-chart">
                  <div className="sl-dash-chart__head">
                    <span>Total Energy Efficiency</span>
                    <strong>94.8%</strong>
                  </div>
                  <div className="sl-bars">
                    {DASH_BARS.map((h, i) => (
                      <span
                        key={i}
                        className="sl-bar"
                        style={{
                          height: `${
                            activeDashTab === "Analysis"
                              ? Math.min(100, h + (i % 3) * 6)
                              : h
                          }%`,
                        }}
                      />
                    ))}
                  </div>
                </div>

                <div className="sl-dash-balance">
                  <span>Energy Balance</span>
                  <div className="sl-ring">
                    <strong>20.6</strong>
                    <small>kWh</small>
                  </div>
                  <p>Net surplus exported to grid</p>
                </div>
              </div>
            </div>
          </div>

          <p className="sl-dash-hint">
            Tap any tab above. You can't break anything.
          </p>
        </div>
      </section>

      {/* Vibrant Orange CTA Banner with Phone Mockup */}
      <section className="sl-section">
        <div className="sl-container">
          <div className="sl-cta reveal">
            <div className="sl-cta__left">
              <h2>
                Find Out What Solar Could
                <br />
                Save Your Home
              </h2>
              <p>
                Tell us a little about your place and we'll put together a
                free solar plan. It takes about a minute.
              </p>

              <div className="sl-cta__buttons">
                <button
                  type="button"
                  className="sl-btn-dark sl-btn-dark--lg"
                  onClick={openModal}
                >
                  <small>Free, no obligation</small>
                  <span>Get My Solar Plan</span>
                </button>
                <button
                  type="button"
                  className="sl-btn-dark-ghost sl-btn-dark--lg"
                  onClick={() => scrollToSection("dashboard")}
                >
                  <small>Have a look first</small>
                  <span>Try the Dashboard</span>
                </button>
              </div>
            </div>

            <div className="sl-phone">
              <div className="sl-phone__notch" />
              <div className="sl-phone__screen">
                <div className="sl-phone__head">
                  <span>Energy Flow</span>
                  <small className="sl-live-pill">LIVE</small>
                </div>
                <div className="sl-phone__flow">
                  <div className="sl-flow-node">
                    <span className="sl-dot-orange" />
                    <strong>4.23 kW</strong>
                    <small>Solar</small>
                  </div>
                  <div className="sl-flow-line" />
                  <div className="sl-flow-node">
                    <span className="sl-dot-green" />
                    <strong>1.52 kW</strong>
                    <small>Home</small>
                  </div>
                </div>
                <div className="sl-phone__stat">
                  <span>Self-powered today</span>
                  <strong>91%</strong>
                  <div className="sl-phone__bars">
                    <span style={{ height: "50%" }} />
                    <span style={{ height: "72%" }} />
                    <span style={{ height: "85%" }} />
                    <span style={{ height: "94%" }} />
                    <span style={{ height: "68%" }} />
                    <span style={{ height: "91%" }} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dark Footer */}
      <footer className="sl-footer">
        <div className="sl-container sl-footer__inner">
          <div className="sl-footer__left">
            <img
              src="/logo.png"
              alt="Sumukha Enterprise"
              className="sl-footer-logo"
            />
            <h2>
              Good things come
              <br />
              from your roof.
            </h2>
          </div>

          <div className="sl-footer__links">
            <div>
              <button type="button" onClick={() => scrollToSection("features")}>
                Features
              </button>
              <button
                type="button"
                onClick={() => scrollToSection("dashboard")}
              >
                Dashboard
              </button>
              <button
                type="button"
                onClick={() => scrollToSection("solutions")}
              >
                Solutions
              </button>
            </div>
            <div>
              <button type="button" onClick={() => scrollToSection("home")}>
                Why Sumukha
              </button>
              <button type="button" onClick={openModal}>
                Get a plan
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Quote Request Modal */}
      {isModalOpen && (
        <div
          className="sl-modal-backdrop"
          onClick={(e) => {
            if (e.target === e.currentTarget && !submitting) {
              setIsModalOpen(false);
            }
          }}
        >
          <div className="sl-modal">
            <div className="sl-modal__head">
              <div>
                <span className="sl-eyebrow">FREE SOLAR PLAN</span>
                <h3>Get Your Custom Quote</h3>
              </div>
              <button
                type="button"
                className="sl-modal__close"
                onClick={() => setIsModalOpen(false)}
                disabled={submitting}
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit} className="sl-form">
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
                  placeholder="10-digit WhatsApp number"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                />
              </label>

              <label>
                City / Area
                <input
                  type="text"
                  placeholder="e.g. Bengaluru"
                  value={formData.city}
                  onChange={(e) =>
                    setFormData({ ...formData, city: e.target.value })
                  }
                />
              </label>

              <label>
                Average Monthly Bill
                <input
                  type="text"
                  value={formData.monthlyBill}
                  onChange={(e) =>
                    setFormData({ ...formData, monthlyBill: e.target.value })
                  }
                />
              </label>

              {submitStatus.message && (
                <div
                  className={`sl-alert ${
                    submitStatus.type === "success" ? "is-success" : "is-error"
                  }`}
                >
                  {submitStatus.message}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="sl-btn-orange"
              >
                {submitting ? "Sending Request..." : "Submit Free Solar Plan →"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
