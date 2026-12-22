import React from "react";
import "./App.css";

const BUSINESS_EMAIL = "info@sumukhaenterprise.com";
const PHONES = ["8050719899", "8951715005"];
const ADDRESS =
  "344, Gangamma Nilaya, Near Gangamma Temple, Hesaraghatta Main Road, Chikkabanavara, Bangalore 560 090, Karnataka";

export default function PrivacyPolicy({ onBack }) {
  return (
    <div className="se-root">
      {/* Simple Top Bar */}
      <header className="se-header">
        <div className="se-wrap se-header__bar">
          <a
            href="#top"
            className="se-logo-only-link"
            onClick={(e) => {
              if (onBack) {
                e.preventDefault();
                onBack();
              }
            }}
            aria-label="Back to Sumukha Enterprise Home"
          >
            <img
              src="/logo.png"
              alt="Sumukha Enterprise"
              className="se-logo-only-img"
            />
          </a>

          <button
            type="button"
            className="se-btn se-btn--ghost se-btn--sm"
            onClick={() => (onBack ? onBack() : (window.location.href = "/"))}
          >
            ← Back to Home
          </button>
        </div>
      </header>

      <main className="se-section">
        <div className="se-wrap se-faq-wrap">
          <div className="se-section-head" style={{ textAlign: "left", marginLeft: 0 }}>
            <span className="se-kicker">LEGAL & DATA PROTECTION</span>
            <h1 style={{ margin: "0 0 8px", color: "var(--navy)" }}>
              Privacy Policy
            </h1>
            <p>
              <strong>Last Updated:</strong> December 22, 2026  | {" "}
              <strong>Sumukha Enterprise</strong>
            </p>
          </div>

          <div
            className="se-profile-card"
            style={{ display: "flex", flexDirection: "column", gap: "20px" }}
          >
            <section>
              <h3>1. Who We Are</h3>
              <p>
                Sumukha Enterprise provides clean-energy solutions—including
                On-Grid, Off-Grid, and Hybrid solar systems, EV chargers, solar
                water pumps, and solar streetlights—for homes, businesses,
                farms, and communities. This Privacy Policy explains how we
                collect, use, and protect your personal information in
                accordance with applicable Indian laws, including the{" "}
                <strong>Digital Personal Data Protection Act, 2023 (DPDP Act)</strong>.
              </p>
            </section>

            <section>
              <h3>2. Information We Collect</h3>
              <p>We only collect information you voluntarily provide when you request a quote or contact us:</p>
              <ul>
                <li>Full name, mobile number, and email address (optional).</li>
                <li>City/area and general installation site details.</li>
                <li>Solution of interest (e.g., On-Grid, Off-Grid, Hybrid, EV Charger, Solar Water Pump, or Streetlight).</li>
                <li>Estimated monthly electricity bill (used purely for system sizing).</li>
                <li>
                  If you proceed with an installation or subsidy/DISCOM application,
                  additional documents such as electricity bills, rooftop photos,
                  or identity proofs may be collected offline or with your explicit consent.
                </li>
              </ul>
            </section>

            <section>
              <h3>3. How We Use Your Information</h3>
              <ul>
                <li>To respond to your inquiry, call you back, and prepare a solar quotation.</li>
                <li>To schedule site consultations, system design, installation, and after-sales support.</li>
                <li>To assist with DISCOM net-metering or government subsidy processes when requested by you.</li>
                <li>To maintain records required by law and prevent fraud or misuse.</li>
              </ul>
            </section>

            <section>
              <h3>4. Our Strict Promises: No Data Selling & No OTP Misuse</h3>
              <div className="se-commitment">
                <strong>Clear Commitment to Your Safety</strong>
                <p style={{ marginTop: "6px" }}>
                  • <strong>We DO NOT sell or rent your personal data</strong> to third-party marketers, brokers, or advertisers.
                  <br />• <strong>We DO NOT ask for, store, or misuse your bank/UPI OTPs, PINs, or passwords.</strong> Sumukha Enterprise will never call or message you asking for confidential banking OTPs.
                </p>
              </div>
            </section>

            <section>
              <h3>5. When We Share Information</h3>
              <p>
                We only share information when strictly necessary to deliver the
                service you requested—such as with our installation engineers,
                relevant equipment/warranty partners, or official electricity
                distribution companies (DISCOMs) / government portals (like PM
                Surya Ghar) when you opt to apply for net metering or subsidies.
              </p>
            </section>

            <section>
              <h3>6. Data Security & Retention</h3>
              <p>
                Our website uses HTTPS encryption to protect form submissions in
                transit. We retain your inquiry details only as long as needed
                to respond to your request, complete your project, or comply
                with legal and tax requirements.
              </p>
            </section>

            <section>
              <h3>7. Your Rights Under the DPDP Act</h3>
              <p>
                You may request to access, correct, update, or delete your
                personal information, or withdraw your consent for us to contact
                you, by emailing us at{" "}
                <a href={`mailto:${BUSINESS_EMAIL}`}>{BUSINESS_EMAIL}</a>.
              </p>
            </section>

            <section>
              <h3>8. Children’s Privacy</h3>
              <p>
                Our services are intended for adults and businesses. We do not
                knowingly collect personal data from individuals under 18 years
                of age.
              </p>
            </section>

            <section>
              <h3>9. Grievance Officer & Contact Details</h3>
              <p>
                If you have any questions, privacy concerns, or data deletion
                requests, please contact:
              </p>
              <p style={{ margin: 0 }}>
                <strong>Sumukha Enterprise</strong>
                <br />
                Email: <a href={`mailto:${BUSINESS_EMAIL}`}>{BUSINESS_EMAIL}</a>
                <br />
                Phone: {PHONES[0]} / {PHONES[1]}
                <br />
                Address: {ADDRESS}
              </p>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
