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
  zonesGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "1.5rem",
  },
  zoneCard: {
    borderRadius: "8px",
    overflow: "hidden",
    border: "1px solid",
  },
  zoneHeader: {
    padding: "1.5rem",
    color: colors.white,
  },
  zoneIcon: {
    fontSize: "2rem",
    marginBottom: "0.75rem",
  },
  zoneTitle: {
    fontSize: "1.25rem",
    fontWeight: 700,
    marginBottom: "0.25rem",
  },
  zoneRange: {
    fontSize: "0.875rem",
    opacity: 0.9,
  },
  zoneBody: {
    padding: "1.5rem",
    background: colors.white,
  },
  zoneDesc: {
    color: colors.textMuted,
    marginBottom: "1rem",
    lineHeight: 1.6,
    fontSize: "0.9375rem",
  },
  zoneRequirements: {
    display: "flex",
    flexDirection: "column" as const,
    gap: "0.5rem",
  },
  zoneReq: {
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
    fontSize: "0.875rem",
    color: colors.text,
  },
  categoriesSection: {
    background: colors.gray100,
    padding: "3rem 1.5rem",
    marginTop: "2rem",
  },
  categoriesInner: {
    maxWidth: "1200px",
    margin: "0 auto",
  },
  categoriesGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "1rem",
  },
  categoryCard: {
    background: colors.white,
    border: `1px solid ${colors.gray200}`,
    borderRadius: "8px",
    padding: "1.25rem",
  },
  categoryHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: "0.5rem",
  },
  categoryTitle: {
    fontWeight: 600,
    fontSize: "0.9375rem",
    color: colors.text,
  },
  categoryPoints: {
    background: colors.gray100,
    padding: "0.125rem 0.5rem",
    borderRadius: "4px",
    fontSize: "0.75rem",
    fontWeight: 600,
    color: colors.textMuted,
  },
  categoryDesc: {
    color: colors.textMuted,
    fontSize: "0.8125rem",
    lineHeight: 1.5,
  },
  processSection: {
    padding: "3rem 1.5rem",
    maxWidth: "1200px",
    margin: "0 auto",
  },
  processSteps: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "1.5rem",
  },
  processStep: {
    textAlign: "center" as const,
    position: "relative" as const,
  },
  processNum: {
    width: "48px",
    height: "48px",
    borderRadius: "50%",
    background: colors.orange,
    color: colors.text,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: 700,
    fontSize: "1.25rem",
    margin: "0 auto 1rem",
  },
  processTitle: {
    fontWeight: 600,
    marginBottom: "0.5rem",
    color: colors.text,
  },
  processDesc: {
    color: colors.textMuted,
    fontSize: "0.875rem",
    lineHeight: 1.5,
  },
};

const zones = [
  {
    title: "Green Zone",
    range: "0-15 points",
    icon: "🟢",
    color: "#16A34A",
    borderColor: "#BBF7D0",
    desc: "Low risk AI projects with standard security controls. These can proceed with minimal oversight.",
    requirements: [
      "Standard security review",
      "Annual reassessment",
      "Basic monitoring",
    ],
  },
  {
    title: "Amber Zone",
    range: "16-25 points",
    icon: "🟡",
    color: "#D97706",
    borderColor: "#FDE68A",
    desc: "Moderate risk projects requiring enhanced controls and regular review cycles.",
    requirements: [
      "Enhanced security review",
      "Quarterly reassessment",
      "Active monitoring",
      "Manager approval required",
    ],
  },
  {
    title: "Red Zone",
    range: "26-40 points",
    icon: "🔴",
    color: "#DC2626",
    borderColor: "#FECACA",
    desc: "High risk projects requiring SWAT team review and executive approval before deployment.",
    requirements: [
      "SWAT team deep-dive review",
      "Executive approval required",
      "Continuous monitoring",
      "Monthly reassessment",
      "Incident response plan",
    ],
  },
];

const categories = [
  { title: "Data Sensitivity", desc: "Classification level of data accessed", max: 5 },
  { title: "System Access", desc: "Read/write permissions to systems", max: 5 },
  { title: "Output Visibility", desc: "Who can see AI outputs", max: 5 },
  { title: "Automation Level", desc: "Degree of autonomous actions", max: 5 },
  { title: "User Base", desc: "Number and type of users", max: 5 },
  { title: "Integration Depth", desc: "How deeply integrated with systems", max: 5 },
  { title: "Error Impact", desc: "Consequences of AI mistakes", max: 5 },
  { title: "Reversibility", desc: "Can actions be undone", max: 5 },
];

const processSteps = [
  { num: 1, title: "Answer Questions", desc: "Provide detailed information about your AI's capabilities and data access" },
  { num: 2, title: "Automatic Scoring", desc: "Each answer contributes points based on risk factors" },
  { num: 3, title: "Zone Assignment", desc: "Your total score determines which risk zone applies" },
  { num: 4, title: "Apply Controls", desc: "Implement required security controls for your zone" },
];

export default function RiskScoring() {
  return (
    <>
      {/* Hero */}
      <section style={styles.hero}>
        <div style={styles.heroInner}>
          <div style={styles.breadcrumb}>
            <Link href="/">Home</Link>
            <span>/</span>
            <span>Risk Scoring</span>
          </div>
          <h1 style={styles.heroTitle}>Risk Scoring</h1>
          <p style={styles.heroDesc}>
            Understand how SaferAI calculates risk scores and assigns projects to risk zones 
            based on 8 evaluation categories.
          </p>
        </div>
      </section>

      {/* Risk Zones */}
      <section style={styles.content}>
        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={colors.orange} strokeWidth="2">
              <circle cx="12" cy="12" r="10"/>
              <circle cx="12" cy="12" r="6"/>
              <circle cx="12" cy="12" r="2"/>
            </svg>
            Risk Zones
          </h2>
          <div style={styles.zonesGrid}>
            {zones.map((zone) => (
              <div
                key={zone.title}
                style={{
                  ...styles.zoneCard,
                  borderColor: zone.borderColor,
                }}
              >
                <div style={{ ...styles.zoneHeader, background: zone.color }}>
                  <div style={styles.zoneIcon}>{zone.icon}</div>
                  <h3 style={styles.zoneTitle}>{zone.title}</h3>
                  <p style={styles.zoneRange}>{zone.range}</p>
                </div>
                <div style={styles.zoneBody}>
                  <p style={styles.zoneDesc}>{zone.desc}</p>
                  <div style={styles.zoneRequirements}>
                    {zone.requirements.map((req, idx) => (
                      <div key={idx} style={styles.zoneReq}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={zone.color} strokeWidth="2.5">
                          <polyline points="20 6 9 17 4 12"/>
                        </svg>
                        {req}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Scoring Categories */}
      <section style={styles.categoriesSection}>
        <div style={styles.categoriesInner}>
          <h2 style={styles.sectionTitle}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={colors.orange} strokeWidth="2">
              <path d="M3 3v18h18"/>
              <path d="m19 9-5 5-4-4-3 3"/>
            </svg>
            Scoring Categories (Max 40 Points)
          </h2>
          <div style={styles.categoriesGrid}>
            {categories.map((cat) => (
              <div key={cat.title} style={styles.categoryCard}>
                <div style={styles.categoryHeader}>
                  <h4 style={styles.categoryTitle}>{cat.title}</h4>
                  <span style={styles.categoryPoints}>0-{cat.max}</span>
                </div>
                <p style={styles.categoryDesc}>{cat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section style={styles.processSection}>
        <h2 style={styles.sectionTitle}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={colors.orange} strokeWidth="2">
            <circle cx="12" cy="12" r="10"/>
            <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/>
            <path d="M12 17h.01"/>
          </svg>
          How Scoring Works
        </h2>
        <div style={styles.processSteps}>
          {processSteps.map((step) => (
            <div key={step.num} style={styles.processStep}>
              <div style={styles.processNum}>{step.num}</div>
              <h4 style={styles.processTitle}>{step.title}</h4>
              <p style={styles.processDesc}>{step.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
