import { Link } from "wouter";

const styles = {
  hero: {
    background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
    color: "#fff",
    padding: "5rem 1.5rem",
    textAlign: "center" as const,
  },
  heroTitle: {
    fontSize: "2.5rem",
    fontWeight: 700,
    marginBottom: "1rem",
    lineHeight: 1.2,
  },
  heroSubtitle: {
    fontSize: "1.125rem",
    color: "#94a3b8",
    maxWidth: "600px",
    margin: "0 auto 2rem",
  },
  heroBtn: {
    display: "inline-flex",
    alignItems: "center",
    gap: "0.5rem",
    background: "linear-gradient(135deg, #f59e0b, #d97706)",
    color: "#fff",
    padding: "0.875rem 1.75rem",
    borderRadius: "0.5rem",
    fontWeight: 600,
    fontSize: "1rem",
    border: "none",
    transition: "transform 0.2s",
  },
  section: {
    padding: "4rem 1.5rem",
    maxWidth: "1200px",
    margin: "0 auto",
  },
  sectionTitle: {
    fontSize: "1.75rem",
    fontWeight: 700,
    textAlign: "center" as const,
    marginBottom: "0.5rem",
  },
  sectionSubtitle: {
    color: "#64748b",
    textAlign: "center" as const,
    marginBottom: "2.5rem",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "1.5rem",
  },
  card: {
    background: "#fff",
    border: "1px solid #e2e8f0",
    borderRadius: "1rem",
    padding: "1.5rem",
    transition: "all 0.2s",
    cursor: "pointer",
  },
  cardIcon: {
    width: "3rem",
    height: "3rem",
    borderRadius: "0.75rem",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: "1rem",
  },
  cardTitle: {
    fontSize: "1.125rem",
    fontWeight: 600,
    marginBottom: "0.5rem",
  },
  cardDesc: {
    color: "#64748b",
    fontSize: "0.875rem",
    lineHeight: 1.6,
  },
};

const quickLinks = [
  {
    title: "Prompt Security Audit",
    description: "Learn about the 5 evaluation categories for analyzing AI system prompts.",
    href: "/prompt-security-audit",
    color: "#f59e0b",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </svg>
    ),
  },
  {
    title: "Risk Scoring",
    description: "Understand how SaferAI calculates risk scores and assigns risk zones.",
    href: "/risk-scoring",
    color: "#3b82f6",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10"/>
        <circle cx="12" cy="12" r="6"/>
        <circle cx="12" cy="12" r="2"/>
      </svg>
    ),
  },
  {
    title: "Data Classification",
    description: "Learn about the 5-level data classification system and platform guidelines.",
    href: "/data-classification",
    color: "#10b981",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <ellipse cx="12" cy="5" rx="9" ry="3"/>
        <path d="M3 5V19A9 3 0 0 0 21 19V5"/>
        <path d="M3 12A9 3 0 0 0 21 12"/>
      </svg>
    ),
  },
  {
    title: "FAQ",
    description: "Find answers to common questions about SaferAI and security assessments.",
    href: "/faq",
    color: "#8b5cf6",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10"/>
        <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/>
        <path d="M12 17h.01"/>
      </svg>
    ),
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section style={styles.hero}>
        <h1 style={styles.heroTitle}>SaferAI Learning Portal</h1>
        <p style={styles.heroSubtitle}>
          Your one-stop guide to building secure AI agents. Learn about prompt security audits, 
          risk scoring, and data classification.
        </p>
        <Link href="/prompt-security-audit">
          <button style={styles.heroBtn}>
            Get Started
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </button>
        </Link>
      </section>

      {/* Quick Links */}
      <section style={styles.section}>
        <h2 style={styles.sectionTitle}>Quick Navigation</h2>
        <p style={styles.sectionSubtitle}>Choose a topic to start learning</p>
        
        <div style={styles.grid}>
          {quickLinks.map((item) => (
            <Link key={item.href} href={item.href}>
              <div 
                style={styles.card}
                onMouseOver={(e) => {
                  e.currentTarget.style.borderColor = item.color;
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.borderColor = "#e2e8f0";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div style={{ ...styles.cardIcon, background: `${item.color}15`, color: item.color }}>
                  {item.icon}
                </div>
                <h3 style={styles.cardTitle}>{item.title}</h3>
                <p style={styles.cardDesc}>{item.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* What is SaferAI */}
      <section style={{ ...styles.section, background: "#f8fafc", padding: "4rem 1.5rem" }}>
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          <h2 style={{ ...styles.sectionTitle, marginBottom: "1.5rem" }}>What is SaferAI?</h2>
          <p style={{ color: "#475569", marginBottom: "1rem", lineHeight: 1.8 }}>
            SaferAI is a comprehensive security assessment platform designed to help developers 
            build and deploy AI agents securely. It evaluates AI systems across multiple dimensions 
            including prompt security, data handling, and operational boundaries.
          </p>
          <p style={{ color: "#475569", lineHeight: 1.8 }}>
            The platform provides a structured approach to identifying vulnerabilities, calculating 
            risk scores, and implementing appropriate security controls based on your AI's specific 
            use case and data sensitivity.
          </p>
        </div>
      </section>
    </>
  );
}
