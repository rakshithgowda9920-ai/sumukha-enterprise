import React, { useState, useEffect } from "react";
import "./App.css";

const API_BASE_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/+$/, "");

const SOLUTIONS = [
  {
    tag: "PM SURYA GHAR ELIGIBLE",
    title: "Residential Rooftop Solar",
    desc: "High-efficiency monocrystalline TOPCon & bifacial panels tailored for independent homes, villas, and apartment complexes with up to ₹78,000 central subsidy.",
    points: ["3 kW to 15 kW On-Grid Systems", "Net Metering & DISCOM Approval", "25-Year Linear Performance Warranty"],
  },
  {
    tag: "ACCELERATED DEPRECIATION",
    title: "Commercial & Industrial EPC",
    desc: "Turn idle factory, warehouse, school, and hospital rooftops into high-ROI captive power plants with 3–4 year payback periods.",
    points: ["25 kW to 1 MW+ Turnkey Execution", "3D PVsyst Shadow & Yield Simulation", "Zero-Export & Net-Metering Ready"],
  },
  {
    tag: "UNINTERRUPTED POWER",
    title: "Hybrid & Lithium Storage",
    desc: "Seamless solar + LiFePO4 battery backup systems engineered to eliminate diesel generator dependency during grid outages.",
    points: ["Auto-Switchover < 10ms", "Smart App Energy Monitoring", "10-Year Lithium Battery Life"],
  },
];

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Free 3D Rooftop Audit",
    desc: "Our engineers visit your site, measure shadow-free area, and model exact sun-path generation.",
  },
  {
    step: "02",
    title: "Custom Proposal & Subsidy",
    desc: "Transparent BOM with Tier-1 panels/inverters, ROI breakdown, and PM Surya Ghar portal registration.",
  },
  {
    step: "03",
    title: "Precision Installation",
    desc: "Hot-dip galvanized wind-rated mounting structures installed with zero roof leakage.",
  },
  {
    step: "04",
    title: "Net Metering & Commissioning",
    desc: "Complete CEIG/DISCOM inspection, bi-directional meter sync, and live mobile app handover.",
  },
];

export default function SolarHome() {
  const [segment, setSegment] = useState("residential");
  const [monthlyBill, setMonthlyBill] = useState(4500);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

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

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Wake up Render free-tier backend silently when page loads
  useEffect(() => {
    fetch(`${API_BASE_URL}/api/health`).catch(() => {});
  }, []);

  // Solar Estimator Calculations
  const tariff = segment === "residential" ? 7.5 : 9.2;
  const unitsPerMonth = monthlyBill / tariff;
  const rawKw = unitsPerMonth / 120;
  const systemKw = Math.max(1, Math.round(rawKw));
  const roofAreaSqFt = systemKw * 95;
  const annualSavings = Math.round(systemKw * 120 * 12 * tariff * 0.9);

  let subsidy = 0;
  if (segment === "residential") {
    if (systemKw === 1) subsidy = 30000;
    else if (systemKw === 2) subsidy = 60000;
    else subsidy = 78000;
  }

  const openQuoteModal = (preselectedType) => {
    setSubmitStatus({ type: "", message: "" });
    setFormData((prev) => ({
      ...prev,
      propertyType:
        preselectedType ||
        (segment === "residential" ? "Residential Home" : "Commercial / Industrial"),
      monthlyBill: `₹${monthlyBill.toLocaleString("en-IN")}`,
    }));
    setIsModalOpen(true);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleQuoteSubmit = async (e) => {
    e.preventDefault();
    setSubmitStatus({ type: "", message: "" });

    const cleanPhone = formData.phone.replace(/\D/g, "");
    if (!formData.name.trim() || cleanPhone.length < 10) {
      setSubmitStatus({
        type: "error",
        message: "Please enter your full name and a valid 10-digit mobile number.",
      });
      return;
    }

    setSubmitting(true);
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 35000);

    try {
      const response = await fetch(`${API_BASE_URL}/api/solar-quote`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          ...formData,
          phone: cleanPhone,
          estimatedKw: `${systemKw} kW`,
        }),
      });

      clearTimeout(timeoutId);
      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          data.error || "Server could not send the email right now. Please try again."
        );
      }

      setSubmitStatus({
        type: "success",
        message:
          "Thank you! Your rooftop survey request is confirmed. Our solar engineer will call you within 24 hours.",
      });
      setFormData({
        name: "",
        phone: "",
        email: "",
        city: "",
        propertyType: "Residential Home",
        monthlyBill: `₹${monthlyBill.toLocaleString("en-IN")}`,
      });
    } catch (err) {
      clearTimeout(timeoutId);
      const isTimeout = err.name === "AbortError";
      setSubmitStatus({
        type: "error",
        message: isTimeout
          ? "Server took too long to respond (waking up). Please click Submit once more."
          : err.message || "Unable to submit quote request. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const scrollToCalculator = () => {
    document.getElementById("calculator")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="se-page">
      {/* Sticky Solid-Glass Navbar */}
      <header className={`se-navbar ${scrolled ? "se-navbar--scrolled" : ""}`}>
        <div className="se-container se-navbar__inner">
          <a href="#" className="se-brand" aria-label="Sumukha Enterprise Home">
            <img
              src="/logo.png"
              alt="Sumukha Enterprise"
              className="se-brand__logo"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
            <div className="se-brand__text">
              <span className="se-brand__name">SUMUKHA</span>
              <span className="se-brand__sub">ENTERPRISE</span>
            </div>
          </a>

          <nav className="se-nav-links">
            <a href="#calculator">Calculator</a>
            <a href="#solutions">Solutions</a>
            <a href="#process">How It Works</a>
          </nav>

          <button
            type="button"
            className="se-btn se-btn--primary se-nav-cta"
            onClick={() => openQuoteModal()}
          >
            <span>Free Site Survey</span>
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <main>
        <section className="se-hero">
          <div className="se-hero__glow" aria-hidden="true" />
          <div className="se-container se-hero__inner">
            <div className="se-badge">
              <span className="se-badge__dot">☀</span>
              <span>MNRE & DISCOM CERTIFIED ROOFTOP SOLAR EPC</span>
            </div>

            <h1 className="se-hero__title">
              Turn Your Rooftop Into a{" "}
              <span className="se-text-accent">25-Year Power Plant.</span>
            </h1>

            <p className="se-hero__subtitle">
              Sumukha Enterprise engineers high-yield residential and commercial
              rooftop solar systems—handling 3D shadow design, subsidy paperwork,
              installation, and net metering end-to-end.
            </p>

            <div className="se-hero__actions">
              <button
                type="button"
                className="se-btn se-btn--primary se-btn--lg"
                onClick={() => openQuoteModal()}
              >
                Get Free Solar Quote
              </button>
              <button
                type="button"
                className="se-btn se-btn--outline se-btn--lg"
                onClick={scrollToCalculator}
              >
                Calculate My Savings
              </button>
            </div>

            {/* Balanced 3-Column Metrics Strip */}
            <div className="se-stats">
              <div className="se-stat-card">
                <strong className="se-stat-card__value">25 Yrs</strong>
                <span className="se-stat-card__label">Panel Output Warranty</span>
              </div>
              <div className="se-stat-card">
                <strong className="se-stat-card__value">Up to 90%</strong>
                <span className="se-stat-card__label">Monthly Bill Reduction</span>
              </div>
              <div className="se-stat-card">
                <strong className="se-stat-card__value">₹78,000</strong>
                <span className="se-stat-card__label">Max Home Subsidy</span>
              </div>
            </div>
          </div>
        </section>

        {/* Instant Solar Estimator */}
        <section id="calculator" className="se-section">
          <div className="se-container">
            <div className="se-calc-wrapper">
              <div className="se-section-head">
                <span className="se-eyebrow">INSTANT SOLAR ESTIMATOR</span>
                <h2 className="se-section-title">
                  Calculate Your Rooftop Potential
                </h2>
                <p className="se-section-desc">
                  Adjust your average monthly electricity bill to estimate the
                  ideal solar plant size, roof space, and annual savings.
                </p>

                <div className="se-toggle" role="tablist" aria-label="Property segment">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={segment === "residential"}
                    className={`se-toggle__btn ${
                      segment === "residential" ? "is-active" : ""
                    }`}
                    onClick={() => setSegment("residential")}
                  >
                    Residential
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={segment === "commercial"}
                    className={`se-toggle__btn ${
                      segment === "commercial" ? "is-active" : ""
                    }`}
                    onClick={() => setSegment("commercial")}
                  >
                    Commercial
                  </button>
                </div>
              </div>

              <div className="se-calc-grid">
                {/* Left: Slider Control */}
                <div className="se-calc-control">
                  <div className="se-calc-control__top">
                    <span className="se-calc-control__label">
                      Average Monthly Electricity Bill
                    </span>
                    <span className="se-calc-control__amount">
                      ₹{monthlyBill.toLocaleString("en-IN")}
                    </span>
                  </div>

                  <input
                    type="range"
                    min="1500"
                    max="35000"
                    step="500"
                    value={monthlyBill}
                    onChange={(e) => setMonthlyBill(Number(e.target.value))}
                    className="se-slider"
                    aria-label="Average Monthly Electricity Bill"
                  />

                  <div className="se-slider-bounds">
                    <span>₹1,500</span>
                    <span>₹35,000+</span>
                  </div>

                  <div className="se-calc-note">
                    <span>✓ Includes Tier-1 Bifacial / TOPCon Modules</span>
                    <span>✓ Zero-Cost Net Metering Documentation</span>
                  </div>
                </div>

                {/* Right: Live Results */}
                <div className="se-calc-result">
                  <span className="se-calc-result__tag">
                    Recommended System Size
                  </span>
                  <div className="se-calc-result__kw">{systemKw} kW</div>
                  <p className="se-calc-result__roof">
                    Shadow-Free Roof Needed: ~{roofAreaSqFt.toLocaleString("en-IN")} sq.ft
                  </p>

                  <div className="se-calc-metrics">
                    <div className="se-calc-metric">
                      <span>Est. Annual Savings</span>
                      <strong>₹{annualSavings.toLocaleString("en-IN")}</strong>
                    </div>
                    <div className="se-calc-metric">
                      <span>Est. Govt. Subsidy</span>
                      <strong>
                        {subsidy > 0
                          ? `₹${subsidy.toLocaleString("en-IN")}`
                          : "30% Tax Benefit"}
                      </strong>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="se-btn se-btn--primary se-btn--full"
                    onClick={() => openQuoteModal()}
                  >
                    Lock In {systemKw} kW Free Site Survey →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Solar Solutions */}
        <section id="solutions" className="se-section se-section--alt">
          <div className="se-container">
            <div className="se-section-head">
              <span className="se-eyebrow">ENGINEERED FOR PERFORMANCE</span>
              <h2 className="se-section-title">Turnkey Solar EPC Solutions</h2>
              <p className="se-section-desc">
                Built with MNRE-approved ALMM panels, smart string inverters, and
                corrosion-proof structures designed for Indian weather.
              </p>
            </div>

            <div className="se-cards-grid">
              {SOLUTIONS.map((item) => (
                <article key={item.title} className="se-card">
                  <span className="se-card__tag">{item.tag}</span>
                  <h3 className="se-card__title">{item.title}</h3>
                  <p className="se-card__desc">{item.desc}</p>
                  <ul className="se-card__list">
                    {item.points.map((pt) => (
                      <li key={pt}>✓ {pt}</li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    className="se-btn se-btn--outline se-btn--full"
                    onClick={() => openQuoteModal(item.title)}
                  >
                    Request {item.title.split(" ")[0]} Quote
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4-Step Execution Process */}
        <section id="process" className="se-section">
          <div className="se-container">
            <div className="se-section-head">
              <span className="se-eyebrow">HASSLE-FREE EXECUTION</span>
              <h2 className="se-section-title">From Roof Audit to Power On</h2>
            </div>

            <div className="se-steps-grid">
              {PROCESS_STEPS.map((s) => (
                <div key={s.step} className="se-step-card">
                  <span className="se-step-card__num">{s.step}</span>
                  <h3 className="se-step-card__title">{s.title}</h3>
                  <p className="se-step-card__desc">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom CTA Banner */}
        <section className="se-section">
          <div className="se-container">
            <div className="se-cta-banner">
              <div>
                <h2 className="se-cta-banner__title">
                  Ready to Cut Your Electricity Bill by 90%?
                </h2>
                <p className="se-cta-banner__desc">
                  Book a zero-obligation rooftop inspection and get a custom 3D
                  solar generation & subsidy report.
                </p>
              </div>
              <button
                type="button"
                className="se-btn se-btn--primary se-btn--lg"
                onClick={() => openQuoteModal()}
              >
                Book Free Rooftop Survey
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="se-footer">
        <div className="se-container se-footer__inner">
          <div>
            <strong className="se-footer__brand">SUMUKHA ENTERPRISE</strong>
            <p className="se-footer__note">
              MNRE & DISCOM Registered Rooftop Solar EPC Partner
            </p>
          </div>
          <p className="se-footer__copy">
            © {new Date().getFullYear()} Sumukha Enterprise. All rights reserved.
          </p>
        </div>
      </footer>

      {/* Quote Request Modal */}
      {isModalOpen && (
        <div
          className="se-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quote-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget && !submitting) {
              setIsModalOpen(false);
            }
          }}
        >
          <div className="se-modal">
            <div className="se-modal__header">
              <div>
                <span className="se-eyebrow">FREE ROOFTOP CONSULTATION</span>
                <h2 id="quote-modal-title" className="se-modal__title">
                  Get Your Custom Solar Quote
                </h2>
              </div>
              <button
                type="button"
                className="se-modal__close"
                aria-label="Close modal"
                disabled={submitting}
                onClick={() => setIsModalOpen(false)}
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleQuoteSubmit} className="se-form" noValidate>
              <div className="se-form-row">
                <label className="se-label">
                  Full Name *
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="e.g. Rakshith Gowda"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="se-input"
                  />
                </label>

                <label className="se-label">
                  Mobile Number (WhatsApp) *
                  <input
                    type="tel"
                    name="phone"
                    required
                    inputMode="numeric"
                    placeholder="10-digit mobile number"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="se-input"
                  />
                </label>
              </div>

              <div className="se-form-row">
                <label className="se-label">
                  City / Area *
                  <input
                    type="text"
                    name="city"
                    required
                    placeholder="e.g. Bengaluru / Mysuru"
                    value={formData.city}
                    onChange={handleInputChange}
                    className="se-input"
                  />
                </label>

                <label className="se-label">
                  Email Address (Optional)
                  <input
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="se-input"
                  />
                </label>
              </div>

              <div className="se-form-row">
                <label className="se-label">
                  Property Type
                  <select
                    name="propertyType"
                    value={formData.propertyType}
                    onChange={handleInputChange}
                    className="se-input"
                  >
                    <option value="Residential Home">Residential Home</option>
                    <option value="Apartment / Housing Society">
                      Apartment / Housing Society
                    </option>
                    <option value="Commercial / Industrial">
                      Commercial / Industrial
                    </option>
                    <option value="Hybrid + Battery Storage">
                      Hybrid + Battery Storage
                    </option>
                  </select>
                </label>

                <label className="se-label">
                  Avg. Monthly Bill
                  <input
                    type="text"
                    name="monthlyBill"
                    value={formData.monthlyBill}
                    onChange={handleInputChange}
                    className="se-input"
                  />
                </label>
              </div>

              {submitStatus.message && (
                <div
                  className={`se-alert ${
                    submitStatus.type === "success"
                      ? "se-alert--success"
                      : "se-alert--error"
                  }`}
                  role="alert"
                >
                  {submitStatus.message}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="se-btn se-btn--primary se-btn--full se-btn--lg"
              >
                {submitting
                  ? "Sending Request (Please wait)..."
                  : "Submit Free Survey Request →"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}