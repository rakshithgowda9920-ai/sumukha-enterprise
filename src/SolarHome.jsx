import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sun,
  Zap,
  ShieldCheck,
  Calculator,
  Building2,
  Home,
  BatteryCharging,
  CheckCircle2,
  ArrowRight,
  PhoneCall,
  X,
  ClipboardCheck,
  Compass,
  Wrench,
  Gauge,
} from "lucide-react";
import sumukhaLogo from "./assets/sumukha-logo.jpg";
import "./App.css";

const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

const SOLUTIONS = [
  {
    id: "residential",
    icon: <Home size={26} />,
    tag: "PM SURYA GHAR ELIGIBLE",
    title: "Residential On-Grid Rooftop Solar",
    capacity: "2 kW – 10 kW",
    description:
      "Slash up to 90% of your monthly home electricity bill with high-efficiency monocrystalline TOPCon panels, net-metering support, and subsidy documentation.",
    highlights: [
      "Up to ₹78,000 Govt. Subsidy Assistance",
      "25-Year Linear Performance Warranty",
      "Zero-Hassle BESCOM / DISCOM Net Metering",
    ],
  },
  {
    id: "commercial",
    icon: <Building2 size={26} />,
    tag: "FAST 3–4 YR PAYBACK",
    title: "Commercial & Industrial Solar",
    capacity: "15 kW – 500+ kW",
    description:
      "Turn idle factory, hospital, apartment, or office roof space into a predictable energy asset with accelerated depreciation benefits and remote monitoring.",
    highlights: [
      "Custom Elevated / Tin-Shed Mounting",
      "Real-Time Mobile App Generation Tracking",
      "Tax Depreciation & Lower Operating Costs",
    ],
  },
  {
    id: "hybrid",
    icon: <BatteryCharging size={26} />,
    tag: "24/7 POWER BACKUP",
    title: "Hybrid Solar + Lithium Storage",
    capacity: "3 kW – 25 kW",
    description:
      "Combine daytime solar savings with instant lithium battery backup so power cuts never interrupt your home office, appliances, or clinic.",
    highlights: [
      "Seamless <10ms Auto-Switchover",
      "LiFePO4 Long-Life Battery Banks",
      "Exports Excess Power to Grid",
    ],
  },
];

const PROCESS_STEPS = [
  {
    num: "01",
    icon: <Compass size={22} />,
    title: "Free Rooftop Survey",
    desc: "Our engineer visits your site to inspect roof area, structural strength, and electrical load.",
  },
  {
    num: "02",
    icon: <Calculator size={22} />,
    title: "3D Shadow Design & Proposal",
    desc: "We model sun-path shading and share a transparent bill-of-materials with exact ROI numbers.",
  },
  {
    num: "03",
    icon: <Wrench size={22} />,
    title: "Precision Installation",
    desc: "MNRE-approved panels, wind-resistant galvanized structures, and neat DC/AC cabling.",
  },
  {
    num: "04",
    icon: <Gauge size={22} />,
    title: "Net Metering & Commissioning",
    desc: "Complete DISCOM inspection, bi-directional meter sync, and live mobile monitoring setup.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function SolarHome() {
  const [monthlyBill, setMonthlyBill] = useState(4500);
  const [propertyCategory, setPropertyCategory] = useState("Residential");
  const [showModal, setShowModal] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const recommendedKw = Math.max(1, Math.round(monthlyBill / 1100));
  const roofAreaSqFt = recommendedKw * 95;
  const annualSavings = Math.round(recommendedKw * 1200 * 12);
  const subsidyAmount =
    propertyCategory === "Residential"
      ? recommendedKw === 1
        ? 30000
        : recommendedKw === 2
        ? 60000
        : 78000
      : 0;

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    city: "Bengaluru",
    propertyType: "Residential",
    monthlyBill: "4500",
    estimatedKw: "4 kW",
  });

  const openQuoteModal = (presetType = propertyCategory) => {
    setFormData((prev) => ({
      ...prev,
      propertyType: presetType,
      monthlyBill: String(monthlyBill),
      estimatedKw: `${recommendedKw} kW`,
    }));
    setSubmitted(false);
    setShowModal(true);
  };

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSending(true);
    try {
      const response = await fetch(`${API_BASE_URL}/api/solar-quote`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (response.ok) {
        setSubmitted(true);
      } else {
        alert("Unable to submit quote request. Please check your details.");
      }
    } catch (error) {
      console.error("Solar quote submit error:", error);
      alert("Server connection error. Please try again shortly.");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="solar-app">
      {/* --- STICKY NAVBAR WITH SUMUKHA LOGO --- */}
      <motion.nav
        initial={{ y: -70, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7 }}
        className="solar-nav"
      >
        <a href="#top" className="solar-brand">
          <img
            src={sumukhaLogo}
            alt="Sumukha Enterprise Logo"
            className="sumukha-logo-img"
          />
          <div>
            <strong>SUMUKHA</strong>
            <small>ENTERPRISE</small>
          </div>
        </a>

        <div className="solar-nav-links">
          <a href="#calculator">Savings Calculator</a>
          <a href="#solutions">Solutions</a>
          <a href="#process">How It Works</a>
          <a href="#why-us">Why Sumukha</a>
        </div>

        <button
          type="button"
          className="btn-solar-primary"
          onClick={() => openQuoteModal()}
        >
          <span>Free Site Survey</span>
          <ArrowRight size={16} />
        </button>
      </motion.nav>

      {/* --- FULL-SCREEN LIVE SOLAR VIDEO HERO --- */}
      <header id="top" className="solar-hero-video-wrap">
     
        <div className="hero-video-overlay" aria-hidden="true" />

        <div className="solar-hero-content">
          <div className="solar-hero-copy">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0}
              className="hero-pill"
            >
              <Sun size={14} />
              <span>MNRE & DISCOM CERTIFIED ROOFTOP SOLAR EPC</span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={1}
              className="hero-main-title"
            >
              <span className="hero-white-line">
                Turn Your Rooftop Into a{" "}
              </span>
              <span className="solar-gradient-text">
                25-Year Power Plant.
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={2}
              className="solar-hero-sub"
            >
              Sumukha Enterprise engineers high-yield residential and commercial
              rooftop solar systems—handling 3D shadow design, subsidy
              paperwork, installation, and net metering end-to-end.
            </motion.p>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={3}
              className="solar-hero-actions"
            >
              <button
                type="button"
                className="btn-solar-primary lg"
                onClick={() => openQuoteModal()}
              >
                Get Free Solar Quote
              </button>
              <a href="#calculator" className="btn-solar-outline lg">
                Calculate My Savings
              </a>
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={4}
              className="solar-trust-row"
            >
              <div>
                <strong>25 Yrs</strong>
                <span>Panel Output Warranty</span>
              </div>
              <div>
                <strong>Up to 90%</strong>
                <span>Monthly Bill Reduction</span>
              </div>
              <div>
                <strong>₹78,000</strong>
                <span>Max Home Subsidy</span>
              </div>
            </motion.div>
          </div>
        </div>
      </header>

      {/* --- INTERACTIVE SOLAR SAVINGS CALCULATOR --- */}
      <section id="calculator" className="solar-section">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="calculator-shell"
        >
          <div className="calc-controls">
            <span className="eyebrow-tag">INSTANT SOLAR ESTIMATOR</span>
            <h2>Calculate Your Rooftop Potential</h2>
            <p className="muted-copy">
              Adjust your average monthly electricity bill to estimate the ideal
              solar plant size, roof space, and annual savings.
            </p>

            <div className="segment-switch">
              {["Residential", "Commercial"].map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setPropertyCategory(type)}
                  className={
                    propertyCategory === type
                      ? "segment-btn active"
                      : "segment-btn"
                  }
                >
                  {type}
                </button>
              ))}
            </div>

            <div className="slider-box">
              <div className="slider-header">
                <span>Average Monthly Electricity Bill</span>
                <strong>₹{monthlyBill.toLocaleString("en-IN")}</strong>
              </div>
              <input
                type="range"
                min="1500"
                max="35000"
                step="500"
                value={monthlyBill}
                onChange={(e) => setMonthlyBill(Number(e.target.value))}
                className="solar-range"
              />
              <div className="slider-limits">
                <span>₹1,500</span>
                <span>₹35,000+</span>
              </div>
            </div>
          </div>

          <div className="calc-results-card">
            <div className="result-highlight">
              <span>Recommended System Size</span>
              <strong>{recommendedKw} kW</strong>
              <small>Shadow-Free Roof Needed: ~{roofAreaSqFt} sq.ft</small>
            </div>

            <div className="result-metrics-grid">
              <div className="metric-tile">
                <span>Est. Annual Savings</span>
                <strong>₹{annualSavings.toLocaleString("en-IN")}</strong>
              </div>
              <div className="metric-tile">
                <span>
                  {propertyCategory === "Residential"
                    ? "Est. Govt. Subsidy"
                    : "Payback Period"}
                </span>
                <strong>
                  {propertyCategory === "Residential"
                    ? `₹${subsidyAmount.toLocaleString("en-IN")}`
                    : "3.2 Years"}
                </strong>
              </div>
            </div>

            <button
              type="button"
              className="btn-solar-primary full"
              onClick={() => openQuoteModal(propertyCategory)}
            >
              <span>Lock This {recommendedKw} kW Quote & Book Survey</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </motion.div>
      </section>

      {/* --- SOLAR SOLUTIONS --- */}
      <section id="solutions" className="solar-section">
        <div className="section-header-center">
          <span className="eyebrow-tag">TAILORED SOLAR EPC</span>
          <h2>Clean Energy Systems Built for Every Roof</h2>
        </div>

        <div className="solutions-grid">
          {SOLUTIONS.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: idx * 0.12 }}
              whileHover={{ y: -6 }}
              className="solution-card"
            >
              <div className="solution-card-top">
                <span className="solution-icon">{item.icon}</span>
                <span className="solution-badge">{item.tag}</span>
              </div>
              <span className="capacity-label">{item.capacity}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <ul className="solution-list">
                {item.highlights.map((point) => (
                  <li key={point}>
                    <CheckCircle2 size={16} />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                className="solution-cta-link"
                onClick={() =>
                  openQuoteModal(
                    item.id === "commercial" ? "Commercial" : "Residential"
                  )
                }
              >
                <span>Request Proposal</span>
                <ArrowRight size={15} />
              </button>
            </motion.article>
          ))}
        </div>
      </section>

      {/* --- 4-STEP INSTALLATION PROCESS --- */}
      <section id="process" className="solar-section alt-surface">
        <div className="section-header-center">
          <span className="eyebrow-tag">SEAMLESS EXECUTION</span>
          <h2>From Site Visit to Live Solar Power</h2>
        </div>

        <div className="process-4grid">
          {PROCESS_STEPS.map((step, idx) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.1 }}
              className="process-step-card"
            >
              <div className="step-head">
                <span className="step-number">{step.num}</span>
                <span className="step-badge">{step.icon}</span>
              </div>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* --- WHY SUMUKHA ENTERPRISE --- */}
      <section id="why-us" className="solar-section">
        <div className="why-banner">
          <div>
            <span className="eyebrow-tag">WHY SUMUKHA ENTERPRISE</span>
            <h2>Engineered for Safety, Output & Zero Paperwork Stress</h2>
            <p className="muted-copy">
              Every installation uses hot-dip galvanized wind-rated structures,
              weatherproof MC4 connectors, surge protection devices (SPD), and
              dedicated copper earthing pits.
            </p>
          </div>
          <div className="why-checks">
            <div className="why-item">
              <ClipboardCheck size={20} />
              <span>Complete PM Surya Ghar & DISCOM Liaisoning</span>
            </div>
            <div className="why-item">
              <ShieldCheck size={20} />
              <span>120+ km/h Wind-Load Certified Mounting Structures</span>
            </div>
            <div className="why-item">
              <Zap size={20} />
              <span>Dedicated After-Sales Maintenance & Health Checks</span>
            </div>
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="solar-footer">
        <div className="footer-cta">
          <h2>Ready to Cut Your Electricity Bills with Sumukha Enterprise?</h2>
          <p>
            Book a free rooftop assessment and receive a customized 3D solar
            layout & subsidy breakdown.
          </p>
          <button
            type="button"
            className="btn-solar-primary lg"
            onClick={() => openQuoteModal()}
          >
            <PhoneCall size={18} />
            <span>Schedule Free Rooftop Visit</span>
          </button>
        </div>
        <div className="footer-meta">
          <span>
            © {new Date().getFullYear()} Sumukha Enterprise. All Rights Reserved.
          </span>
          <span>Rooftop Solar EPC · Net Metering · Clean Energy</span>
        </div>
      </footer>

      {/* --- FREE QUOTE / SITE SURVEY MODAL --- */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="solar-modal-backdrop"
            onClick={() => setShowModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.96 }}
              transition={{ duration: 0.3 }}
              className="solar-modal-box"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="modal-close-icon"
                onClick={() => setShowModal(false)}
              >
                <X size={20} />
              </button>

              {!submitted ? (
                <form onSubmit={handleSubmit} className="solar-quote-form">
                  <span className="eyebrow-tag">SUMUKHA ENTERPRISE</span>
                  <h3>Book Your Free Rooftop Survey</h3>

                  <input
                    type="text"
                    name="name"
                    placeholder="Your Full Name *"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone / WhatsApp Number *"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                  <input
                    type="email"
                    name="email"
                    placeholder="Email Address (Optional)"
                    value={formData.email}
                    onChange={handleChange}
                  />
                  <input
                    type="text"
                    name="city"
                    placeholder="City / Locality (e.g., Bengaluru)"
                    value={formData.city}
                    onChange={handleChange}
                  />
                  <div className="form-two-col">
                    <select
                      name="propertyType"
                      value={formData.propertyType}
                      onChange={handleChange}
                    >
                      <option value="Residential">Residential</option>
                      <option value="Commercial">Commercial / Industrial</option>
                      <option value="Apartment / Society">
                        Apartment / Housing Society
                      </option>
                    </select>
                    <input
                      type="text"
                      name="estimatedKw"
                      placeholder="System Size (e.g., 4 kW)"
                      value={formData.estimatedKw}
                      onChange={handleChange}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSending}
                    className="btn-solar-primary full"
                  >
                    {isSending ? "Submitting..." : "Get Free Solar Proposal"}
                  </button>
                </form>
              ) : (
                <div className="quote-success-box">
                  <CheckCircle2 size={46} className="emerald-icon" />
                  <h3>Request Received!</h3>
                  <p>
                    Thank you, <strong>{formData.name}</strong>. Our solar
                    engineer at <strong>Sumukha Enterprise</strong> will call
                    you shortly to confirm your free rooftop survey.
                  </p>
                  <button
                    type="button"
                    className="btn-solar-primary"
                    onClick={() => setShowModal(false)}
                  >
                    Done
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}