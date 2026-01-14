import { Link } from "wouter";
import { colors } from "../components/Layout";

const styles = {
  // Hero Section
  hero: {
    background: `linear-gradient(135deg, ${colors.navy} 0%, ${colors.navyLight} 100%)`,
    color: colors.white,
    padding: "4rem 1.5rem",
  },
  heroInner: {
    maxWidth: "1200px",
    margin: "0 auto",
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "3rem",
    alignItems: "center",
  },
  heroContent: {
    maxWidth: "560px",
  },
  heroBadge: {
    display: "inline-flex",
    alignItems: "center",
    gap: "0.5rem",
    background: "rgba(255,153,0,0.15)",
    border: `1px solid ${colors.orange}`,
    color: colors.orange,
    padding: "0.375rem 0.75rem",
    borderRadius: "4px",
    fontSize: "0.75rem",
    fontWeight: 600,
    marginBottom: "1.25rem",
    textTransform: "uppercase" as const,
    letterSpacing: "0.5px",
  },
  heroTitle: {
    fontSize: "2.75rem",
    fontWeight: 800,
    lineHeight: 1.15,
    marginBottom: "1.25rem",
  },
  heroHighlight: {
    color: colors.orange,
  },
  heroDesc: {
    fontSize: "1.125rem",
    color: colors.gray300,
    marginBottom: "2rem",
    lineHeight: 1.7,
  },
  heroButtons: {
    display: "flex",
    gap: "1rem",
    flexWrap: "wrap" as const,
  },
  btnPrimary: {
    display: "inline-flex",
    alignItems: "center",
    gap: "0.5rem",
    background: colors.orange,
    color: colors.text,
    padding: "0.875rem 1.75rem",
    borderRadius: "4px",
    fontWeight: 600,
    fontSize: "0.9375rem",
    border: "none",
    transition: "all 0.15s ease",
    textDecoration: "none",
  },
  btnSecondary: {
    display: "inline-flex",
    alignItems: "center",
    gap: "0.5rem",
    background: "transparent",
    color: colors.white,
    padding: "0.875rem 1.75rem",
    borderRadius: "4px",
    fontWeight: 600,
    fontSize: "0.9375rem",
    border: `1px solid ${colors.gray300}`,
    transition: "all 0.15s ease",
    textDecoration: "none",
  },
  heroVisual: {
    display: "flex",
    justifyContent: "center",
  },
  heroShield: {
    width: "280px",
    height: "280px",
    background: `linear-gradient(135deg, ${colors.orange}20 0%, ${colors.orange}05 100%)`,
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    border: `2px solid ${colors.orange}30`,
  },
  // Stats Section
  stats: {
    background: colors.gray100,
    padding: "2rem 1.5rem",
    borderBottom: `1px solid ${colors.gray200}`,
  },
  statsInner: {
    maxWidth: "1200px",
    margin: "0 auto",
    display: "flex",
    justifyContent: "center",
    gap: "4rem",
    flexWrap: "wrap" as const,
  },
  statItem: {
    textAlign: "center" as const,
  },
  statNumber: {
    fontSize: "2rem",
    fontWeight: 800,
    color: colors.navy,
  },
  statLabel: {
    fontSize: "0.875rem",
    color: colors.textMuted,
    marginTop: "0.25rem",
  },
  // Personas Section
  personas: {
    padding: "4rem 1.5rem",
    background: colors.white,
  },
  personasInner: {
    maxWidth: "1200px",
    margin: "0 auto",
  },
  sectionHeader: {
    textAlign: "center" as const,
    marginBottom: "3rem",
  },
  sectionTitle: {
    fontSize: "2rem",
    fontWeight: 700,
    color: colors.text,
    marginBottom: "0.75rem",
  },
  sectionDesc: {
    fontSize: "1.0625rem",
    color: colors.textMuted,
    maxWidth: "600px",
    margin: "0 auto",
  },
  personaGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "1.5rem",
  },
  personaCard: {
    background: colors.white,
    border: `1px solid ${colors.gray200}`,
    borderRadius: "8px",
    padding: "2rem",
    transition: "all 0.2s ease",
    textDecoration: "none",
    display: "block",
  },
  personaIcon: {
    width: "56px",
    height: "56px",
    borderRadius: "8px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: "1.25rem",
  },
  personaTitle: {
    fontSize: "1.25rem",
    fontWeight: 700,
    color: colors.text,
    marginBottom: "0.5rem",
  },
  personaDesc: {
    fontSize: "0.9375rem",
    color: colors.textMuted,
    marginBottom: "1.25rem",
    lineHeight: 1.6,
  },
  personaTopics: {
    display: "flex",
    flexDirection: "column" as const,
    gap: "0.5rem",
  },
  personaTopic: {
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
    fontSize: "0.8125rem",
    color: colors.textMuted,
  },
  personaCta: {
    display: "inline-flex",
    alignItems: "center",
    gap: "0.375rem",
    marginTop: "1.5rem",
    color: colors.orange,
    fontWeight: 600,
    fontSize: "0.875rem",
  },
  // What You'll Learn
  learn: {
    padding: "4rem 1.5rem",
    background: colors.gray100,
  },
  learnInner: {
    maxWidth: "1200px",
    margin: "0 auto",
  },
  learnGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "1.5rem",
  },
  learnCard: {
    background: colors.white,
    border: `1px solid ${colors.gray200}`,
    borderRadius: "8px",
    padding: "1.5rem",
    textDecoration: "none",
    transition: "all 0.2s ease",
  },
  learnIcon: {
    width: "40px",
    height: "40px",
    borderRadius: "6px",
    background: `${colors.orange}10`,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: "1rem",
  },
  learnTitle: {
    fontSize: "1rem",
    fontWeight: 600,
    color: colors.text,
    marginBottom: "0.5rem",
  },
  learnDesc: {
    fontSize: "0.8125rem",
    color: colors.textMuted,
    lineHeight: 1.5,
  },
  // CTA Section
  cta: {
    padding: "4rem 1.5rem",
    background: colors.navy,
    textAlign: "center" as const,
  },
  ctaInner: {
    maxWidth: "700px",
    margin: "0 auto",
  },
  ctaTitle: {
    fontSize: "1.75rem",
    fontWeight: 700,
    color: colors.white,
    marginBottom: "1rem",
  },
  ctaDesc: {
    color: colors.gray300,
    marginBottom: "2rem",
    fontSize: "1.0625rem",
  },
};

const personas = [
  {
    title: "Builder",
    desc: "Developers and engineers building AI agents. Learn hands-on implementation and secure coding practices.",
    icon: "🛠️",
    color: "#3B82F6",
    href: "/paths/builder",
    topics: ["Prompt Security Audit", "Secure Prompt Writing", "Code Best Practices"],
  },
  {
    title: "Leader",
    desc: "Managers and executives overseeing AI projects. Understand risk assessment and approval workflows.",
    icon: "👔",
    color: "#8B5CF6",
    href: "/paths/leader",
    topics: ["Risk Zones Overview", "Approval Process", "When to Escalate"],
  },
  {
    title: "Security Specialist",
    desc: "Security teams and SWAT members. Deep dive into evaluation criteria and audit processes.",
    icon: "🔒",
    color: "#10B981",
    href: "/paths/specialist",
    topics: ["5 Evaluation Categories", "Scoring Methodology", "Red Flags"],
  },
];

const quickLinks = [
  { title: "Prompt Security", desc: "5 evaluation categories", href: "/prompt-security", icon: "🛡️" },
  { title: "Risk Scoring", desc: "0-40 scoring system", href: "/risk-scoring", icon: "📊" },
  { title: "How to Answer", desc: "Question guidance", href: "/how-to-answer", icon: "💡" },
  { title: "Contact SWAT", desc: "Get expert help", href: "/contact", icon: "📧" },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section style={styles.hero}>
        <div style={styles.heroInner}>
          <div style={styles.heroContent}>
            <div style={styles.heroBadge}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              </svg>
              AI Security Learning Platform
            </div>
            <h1 style={styles.heroTitle}>
              Learn AI Security <span style={styles.heroHighlight}>Your Way</span>
            </h1>
            <p style={styles.heroDesc}>
              SaferAI Learning Portal provides role-based education for everyone building, 
              managing, or securing AI agents. Choose your path and master AI security.
            </p>
            <div style={styles.heroButtons}>
              <Link href="/paths" style={styles.btnPrimary}>
                Choose Your Path
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </Link>
              <Link href="/prompt-security" style={styles.btnSecondary}>
                Explore Resources
              </Link>
            </div>
          </div>
          <div style={styles.heroVisual}>
            <div style={styles.heroShield}>
              <svg width="120" height="120" viewBox="0 0 24 24" fill="none" stroke={colors.orange} strokeWidth="1.5">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                <path d="M9 12l2 2 4-4" strokeWidth="2"/>
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section style={styles.stats}>
        <div style={styles.statsInner}>
          <div style={styles.statItem}>
            <div style={styles.statNumber}>3</div>
            <div style={styles.statLabel}>Learning Paths</div>
          </div>
          <div style={styles.statItem}>
            <div style={styles.statNumber}>5</div>
            <div style={styles.statLabel}>Security Categories</div>
          </div>
          <div style={styles.statItem}>
            <div style={styles.statNumber}>8</div>
            <div style={styles.statLabel}>Risk Factors</div>
          </div>
          <div style={styles.statItem}>
            <div style={styles.statNumber}>~20</div>
            <div style={styles.statLabel}>Min to Complete</div>
          </div>
        </div>
      </section>

      {/* Persona Selection */}
      <section style={styles.personas}>
        <div style={styles.personasInner}>
          <div style={styles.sectionHeader}>
            <h2 style={styles.sectionTitle}>Choose Your Learning Path</h2>
            <p style={styles.sectionDesc}>
              Select the path that matches your role. Each path is tailored with relevant 
              content, examples, and actionable guidance.
            </p>
          </div>
          <div style={styles.personaGrid}>
            {personas.map((persona) => (
              <Link
                key={persona.title}
                href={persona.href}
                style={styles.personaCard}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = persona.color;
                  e.currentTarget.style.boxShadow = `0 4px 12px ${persona.color}20`;
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = colors.gray200;
                  e.currentTarget.style.boxShadow = "none";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div style={{ ...styles.personaIcon, background: `${persona.color}15` }}>
                  <span style={{ fontSize: "1.5rem" }}>{persona.icon}</span>
                </div>
                <h3 style={styles.personaTitle}>{persona.title}</h3>
                <p style={styles.personaDesc}>{persona.desc}</p>
                <div style={styles.personaTopics}>
                  {persona.topics.map((topic) => (
                    <div key={topic} style={styles.personaTopic}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={persona.color} strokeWidth="2.5">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                      {topic}
                    </div>
                  ))}
                </div>
                <div style={styles.personaCta}>
                  Start Learning
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section style={styles.learn}>
        <div style={styles.learnInner}>
          <div style={styles.sectionHeader}>
            <h2 style={styles.sectionTitle}>Quick Access</h2>
            <p style={styles.sectionDesc}>
              Jump directly to the resources you need.
            </p>
          </div>
          <div style={styles.learnGrid}>
            {quickLinks.map((link) => (
              <Link
                key={link.title}
                href={link.href}
                style={styles.learnCard}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = colors.orange;
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = colors.gray200;
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div style={styles.learnIcon}>
                  <span style={{ fontSize: "1.25rem" }}>{link.icon}</span>
                </div>
                <h3 style={styles.learnTitle}>{link.title}</h3>
                <p style={styles.learnDesc}>{link.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={styles.cta}>
        <div style={styles.ctaInner}>
          <h2 style={styles.ctaTitle}>Ready to Build Secure AI?</h2>
          <p style={styles.ctaDesc}>
            Start with your learning path or reach out to the SWAT team for personalized guidance.
          </p>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center" }}>
            <Link href="/paths" style={styles.btnPrimary}>
              Get Started
            </Link>
            <Link href="/contact" style={styles.btnSecondary}>
              Contact SWAT
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
