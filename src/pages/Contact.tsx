import { Link } from "wouter";
import { colors } from "../components/Layout";
import { useState } from "react";

const styles = {
  hero: {
    background: colors.navy,
    color: colors.white,
    padding: "3rem 1.5rem",
  },
  heroInner: {
    maxWidth: "1200px",
    margin: "0 auto",
  },
  breadcrumb: {
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
    fontSize: "0.875rem",
    color: colors.gray300,
    marginBottom: "1rem",
  },
  heroTitle: {
    fontSize: "2.25rem",
    fontWeight: 700,
    marginBottom: "0.75rem",
  },
  heroDesc: {
    color: colors.gray300,
    maxWidth: "600px",
    fontSize: "1.0625rem",
  },
  content: {
    padding: "3rem 1.5rem",
    maxWidth: "1200px",
    margin: "0 auto",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "3rem",
  },
  section: {
    marginBottom: "2rem",
  },
  sectionTitle: {
    fontSize: "1.25rem",
    fontWeight: 700,
    marginBottom: "1rem",
    color: colors.text,
    display: "flex",
    alignItems: "center",
    gap: "0.75rem",
  },
  contactCard: {
    background: colors.white,
    border: `1px solid ${colors.gray200}`,
    borderRadius: "8px",
    padding: "2rem",
    marginBottom: "1.5rem",
  },
  contactIcon: {
    width: "56px",
    height: "56px",
    borderRadius: "12px",
    background: `${colors.orange}15`,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: "1.25rem",
  },
  contactTitle: {
    fontSize: "1.125rem",
    fontWeight: 700,
    marginBottom: "0.5rem",
    color: colors.text,
  },
  contactDesc: {
    color: colors.textMuted,
    marginBottom: "1rem",
    lineHeight: 1.6,
  },
  emailLink: {
    display: "inline-flex",
    alignItems: "center",
    gap: "0.5rem",
    color: colors.navy,
    fontWeight: 600,
    fontSize: "1rem",
    textDecoration: "none",
    padding: "0.75rem 1.25rem",
    background: colors.gray100,
    borderRadius: "6px",
    transition: "all 0.15s ease",
  },
  responseTime: {
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
    marginTop: "1rem",
    fontSize: "0.875rem",
    color: colors.textMuted,
  },
  faqSection: {
    marginTop: "2rem",
  },
  faqItem: {
    borderBottom: `1px solid ${colors.gray200}`,
    padding: "1rem 0",
  },
  faqQuestion: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    cursor: "pointer",
    fontWeight: 600,
    color: colors.text,
    fontSize: "0.9375rem",
    background: "none",
    border: "none",
    width: "100%",
    textAlign: "left" as const,
    padding: 0,
  },
  faqAnswer: {
    color: colors.textMuted,
    marginTop: "0.75rem",
    lineHeight: 1.7,
    fontSize: "0.9375rem",
  },
  includeList: {
    background: colors.gray100,
    borderRadius: "8px",
    padding: "1.5rem",
    marginTop: "1.5rem",
  },
  includeTitle: {
    fontWeight: 600,
    marginBottom: "1rem",
    color: colors.text,
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
  },
  includeItems: {
    display: "flex",
    flexDirection: "column" as const,
    gap: "0.625rem",
  },
  includeItem: {
    display: "flex",
    alignItems: "flex-start",
    gap: "0.625rem",
    fontSize: "0.9375rem",
    color: colors.text,
  },
};

const faqs = [
  {
    q: "When should I contact SWAT?",
    a: "Contact SWAT for Red Zone projects, when you're unsure about risk classification, for novel AI use cases, or when you need guidance on complex security requirements.",
  },
  {
    q: "What's the typical response time?",
    a: "For standard inquiries, expect a response within 1-2 business days. For urgent security concerns, responses are typically within 4 hours during business hours.",
  },
  {
    q: "Can I request a consultation before starting development?",
    a: "Yes! We encourage early consultation. It's much easier to build security in from the start than to retrofit it later.",
  },
  {
    q: "What if I disagree with my risk assessment?",
    a: "You can request a review by emailing SWAT with your specific concerns and any additional context that might affect the assessment.",
  },
];

export default function Contact() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <>
      {/* Hero */}
      <section style={styles.hero}>
        <div style={styles.heroInner}>
          <div style={styles.breadcrumb}>
            <Link href="/">Home</Link>
            <span>/</span>
            <span>Contact</span>
          </div>
          <h1 style={styles.heroTitle}>Get Help</h1>
          <p style={styles.heroDesc}>
            Have questions about SaferAI or need help with your AI security assessment? 
            We're here to help.
          </p>
        </div>
      </section>

      {/* Content */}
      <section style={styles.content}>
        <div style={styles.grid}>
          {/* Left Column - Contact Info */}
          <div>
            <div style={styles.contactCard}>
              <div style={styles.contactIcon}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={colors.orange} strokeWidth="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
              </div>
              <h3 style={styles.contactTitle}>Email the SWAT Team</h3>
              <p style={styles.contactDesc}>
                For security assessments, escalations, consultations, or general questions 
                about AI security at Amazon.
              </p>
              <a
                href="mailto:gnss-swat@amazon.com"
                style={styles.emailLink}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = colors.orange;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = colors.gray100;
                }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
                gnss-swat@amazon.com
              </a>
              <div style={styles.responseTime}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={colors.textMuted} strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <polyline points="12 6 12 12 16 14"/>
                </svg>
                Typical response: 1-2 business days
              </div>
            </div>

            <div style={styles.includeList}>
              <h4 style={styles.includeTitle}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={colors.orange} strokeWidth="2">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                  <polyline points="14 2 14 8 20 8"/>
                  <line x1="16" y1="13" x2="8" y2="13"/>
                  <line x1="16" y1="17" x2="8" y2="17"/>
                </svg>
                What to Include in Your Request
              </h4>
              <div style={styles.includeItems}>
                <div style={styles.includeItem}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#16A34A" strokeWidth="2.5">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                  Project name and brief description
                </div>
                <div style={styles.includeItem}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#16A34A" strokeWidth="2.5">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                  Current risk zone (if assessed)
                </div>
                <div style={styles.includeItem}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#16A34A" strokeWidth="2.5">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                  Specific questions or concerns
                </div>
                <div style={styles.includeItem}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#16A34A" strokeWidth="2.5">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                  Timeline or urgency level
                </div>
                <div style={styles.includeItem}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#16A34A" strokeWidth="2.5">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                  Your team and contact information
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - FAQ */}
          <div>
            <h2 style={styles.sectionTitle}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={colors.orange} strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/>
                <path d="M12 17h.01"/>
              </svg>
              Frequently Asked Questions
            </h2>
            <div style={styles.faqSection}>
              {faqs.map((faq, idx) => (
                <div key={idx} style={styles.faqItem}>
                  <button
                    style={styles.faqQuestion}
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  >
                    {faq.q}
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke={colors.textMuted}
                      strokeWidth="2"
                      style={{
                        transform: openFaq === idx ? "rotate(180deg)" : "rotate(0)",
                        transition: "transform 0.2s ease",
                      }}
                    >
                      <polyline points="6 9 12 15 18 9"/>
                    </svg>
                  </button>
                  {openFaq === idx && (
                    <p style={styles.faqAnswer}>{faq.a}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
