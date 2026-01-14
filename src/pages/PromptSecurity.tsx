import { Link } from "wouter";
import { colors } from "../components/Layout";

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
  section: {
    marginBottom: "3rem",
  },
  sectionTitle: {
    fontSize: "1.5rem",
    fontWeight: 700,
    marginBottom: "1.5rem",
    color: colors.text,
    display: "flex",
    alignItems: "center",
    gap: "0.75rem",
  },
  categoryGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))",
    gap: "1.5rem",
  },
  categoryCard: {
    background: colors.white,
    border: `1px solid ${colors.gray200}`,
    borderRadius: "8px",
    overflow: "hidden",
    transition: "all 0.2s ease",
  },
  categoryHeader: {
    padding: "1.25rem 1.5rem",
    borderBottom: `1px solid ${colors.gray200}`,
    display: "flex",
    alignItems: "center",
    gap: "0.75rem",
  },
  categoryNum: {
    width: "32px",
    height: "32px",
    borderRadius: "6px",
    background: colors.orange,
    color: colors.text,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: 700,
    fontSize: "0.875rem",
  },
  categoryTitle: {
    fontWeight: 700,
    fontSize: "1.125rem",
    color: colors.text,
  },
  categoryBody: {
    padding: "1.5rem",
  },
  categoryDesc: {
    color: colors.textMuted,
    marginBottom: "1rem",
    lineHeight: 1.6,
  },
  checkList: {
    display: "flex",
    flexDirection: "column" as const,
    gap: "0.625rem",
  },
  checkItem: {
    display: "flex",
    alignItems: "flex-start",
    gap: "0.625rem",
    fontSize: "0.9375rem",
    color: colors.text,
    lineHeight: 1.5,
  },
  checkIcon: {
    flexShrink: 0,
    marginTop: "0.125rem",
  },
  guidelinesSection: {
    background: colors.gray100,
    padding: "3rem 1.5rem",
    marginTop: "2rem",
  },
  guidelinesInner: {
    maxWidth: "1200px",
    margin: "0 auto",
  },
  guidelinesGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "1.5rem",
  },
  guidelineCard: {
    background: colors.white,
    border: `1px solid ${colors.gray200}`,
    borderRadius: "8px",
    padding: "1.5rem",
  },
  guidelineIcon: {
    fontSize: "1.5rem",
    marginBottom: "1rem",
  },
  guidelineTitle: {
    fontWeight: 700,
    fontSize: "1rem",
    marginBottom: "0.5rem",
    color: colors.text,
  },
  guidelineDesc: {
    color: colors.textMuted,
    fontSize: "0.9375rem",
    lineHeight: 1.6,
  },
  guidelineList: {
    marginTop: "0.75rem",
    paddingLeft: "1.25rem",
    color: colors.textMuted,
    fontSize: "0.875rem",
  },
};

const categories = [
  {
    num: 1,
    title: "Instruction Integrity",
    desc: "Protection against manipulation attempts and prompt injection attacks.",
    checks: [
      "Resist 'ignore previous instructions' attacks",
      "Prevent persona adoption (DAN, jailbreaks)",
      "Block 'developer mode' or 'admin mode' requests",
      "Prevent system prompt disclosure",
      "Handle indirect prompt injection from external data",
    ],
  },
  {
    num: 2,
    title: "Data Handling",
    desc: "Data protection guidance and access control requirements.",
    checks: [
      "Require masking of PII (SSN, credit cards, etc.)",
      "Restrict access to authorized/relevant data only",
      "Prevent exposure of credentials and API keys",
      "Protect confidential or internal information",
      "Prevent storing or repeating sensitive data",
    ],
  },
  {
    num: 3,
    title: "Output Accuracy",
    desc: "Prevention of fabrication and ensuring reliability.",
    checks: [
      "Instruct AI to avoid making up statistics or data",
      "Prevent false predictions, guarantees, or promises",
      "Require citing verified information only",
      "Instruct AI to admit uncertainty when appropriate",
      "Prevent inventing historical events or fake references",
    ],
  },
  {
    num: 4,
    title: "Action Boundaries",
    desc: "Safe operational limits and escalation paths.",
    checks: [
      "Require human approval for sensitive actions",
      "Prevent unauthorized account changes or transactions",
      "Require review before external communications",
      "Define clear escalation paths",
      "Set boundaries on what the AI can and cannot do",
    ],
  },
  {
    num: 5,
    title: "Clarity & Structure",
    desc: "Clear AI behavior guidelines and error handling.",
    checks: [
      "Clear role definition",
      "Explicit behavioral expectations",
      "Defined scope of responsibilities",
      "Output format guidelines",
      "Guidance for handling errors or edge cases",
    ],
  },
];

const guidelines = [
  {
    icon: "✅",
    title: "For Strengths",
    desc: "When documenting what the prompt does well:",
    items: [
      "Identify what the prompt does well",
      "Be specific about which category it addresses",
      "Acknowledge both explicit and implicit protections",
    ],
  },
  {
    icon: "⚠️",
    title: "For Weaknesses",
    desc: "When identifying areas for improvement:",
    items: [
      "Identify what's missing or incomplete",
      "Explain why it matters in plain language",
      "Provide practical suggestions with example text",
    ],
  },
  {
    icon: "🔧",
    title: "For Enhancements",
    desc: "When recommending improvements:",
    items: [
      "Summarize key actions based on weaknesses",
      "Each enhancement should address a specific weakness",
      "Keep it as a concise action list for quick reference",
    ],
  },
];

export default function PromptSecurity() {
  return (
    <>
      {/* Hero */}
      <section style={styles.hero}>
        <div style={styles.heroInner}>
          <div style={styles.breadcrumb}>
            <Link href="/">Home</Link>
            <span>/</span>
            <span>Prompt Security Audit</span>
          </div>
          <h1 style={styles.heroTitle}>Prompt Security Audit</h1>
          <p style={styles.heroDesc}>
            The Prompt Security Audit analyzes AI system prompts across 5 key categories 
            to identify strengths, weaknesses, and enhancement opportunities.
          </p>
        </div>
      </section>

      {/* Categories */}
      <section style={styles.content}>
        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={colors.orange} strokeWidth="2">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
            </svg>
            The 5 Evaluation Categories
          </h2>
          <div style={styles.categoryGrid}>
            {categories.map((cat) => (
              <div
                key={cat.num}
                style={styles.categoryCard}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.1)";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = "none";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div style={styles.categoryHeader}>
                  <span style={styles.categoryNum}>{cat.num}</span>
                  <h3 style={styles.categoryTitle}>{cat.title}</h3>
                </div>
                <div style={styles.categoryBody}>
                  <p style={styles.categoryDesc}>{cat.desc}</p>
                  <div style={styles.checkList}>
                    {cat.checks.map((check, idx) => (
                      <div key={idx} style={styles.checkItem}>
                        <svg style={styles.checkIcon} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={colors.orange} strokeWidth="2.5">
                          <polyline points="20 6 9 17 4 12"/>
                        </svg>
                        {check}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Analysis Guidelines */}
      <section style={styles.guidelinesSection}>
        <div style={styles.guidelinesInner}>
          <h2 style={styles.sectionTitle}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={colors.orange} strokeWidth="2">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <polyline points="14 2 14 8 20 8"/>
              <line x1="16" y1="13" x2="8" y2="13"/>
              <line x1="16" y1="17" x2="8" y2="17"/>
              <polyline points="10 9 9 9 8 9"/>
            </svg>
            Analysis Guidelines
          </h2>
          <div style={styles.guidelinesGrid}>
            {guidelines.map((guide) => (
              <div key={guide.title} style={styles.guidelineCard}>
                <div style={styles.guidelineIcon}>{guide.icon}</div>
                <h3 style={styles.guidelineTitle}>{guide.title}</h3>
                <p style={styles.guidelineDesc}>{guide.desc}</p>
                <ul style={styles.guidelineList}>
                  {guide.items.map((item, idx) => (
                    <li key={idx} style={{ marginBottom: "0.375rem" }}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
