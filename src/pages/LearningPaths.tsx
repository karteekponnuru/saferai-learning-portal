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
    background: colors.gray100,
    minHeight: "60vh",
  },
  contentInner: {
    maxWidth: "1200px",
    margin: "0 auto",
  },
  pathsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "2rem",
  },
  pathCard: {
    background: colors.white,
    borderRadius: "8px",
    overflow: "hidden",
    border: `1px solid ${colors.gray200}`,
    transition: "all 0.2s ease",
  },
  pathHeader: {
    padding: "2rem",
    color: colors.white,
  },
  pathIcon: {
    fontSize: "2.5rem",
    marginBottom: "1rem",
  },
  pathTitle: {
    fontSize: "1.5rem",
    fontWeight: 700,
    marginBottom: "0.5rem",
  },
  pathSubtitle: {
    fontSize: "0.9375rem",
    opacity: 0.9,
  },
  pathBody: {
    padding: "1.5rem 2rem 2rem",
  },
  pathDesc: {
    color: colors.textMuted,
    fontSize: "0.9375rem",
    marginBottom: "1.5rem",
    lineHeight: 1.6,
  },
  pathModules: {
    marginBottom: "1.5rem",
  },
  pathModulesTitle: {
    fontSize: "0.75rem",
    fontWeight: 600,
    color: colors.textMuted,
    textTransform: "uppercase" as const,
    letterSpacing: "0.5px",
    marginBottom: "0.75rem",
  },
  pathModule: {
    display: "flex",
    alignItems: "center",
    gap: "0.75rem",
    padding: "0.625rem 0",
    borderBottom: `1px solid ${colors.gray100}`,
    fontSize: "0.9375rem",
    color: colors.text,
  },
  pathModuleNum: {
    width: "24px",
    height: "24px",
    borderRadius: "50%",
    background: colors.gray100,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "0.75rem",
    fontWeight: 600,
    color: colors.textMuted,
  },
  pathMeta: {
    display: "flex",
    gap: "1.5rem",
    marginBottom: "1.5rem",
  },
  pathMetaItem: {
    display: "flex",
    alignItems: "center",
    gap: "0.375rem",
    fontSize: "0.8125rem",
    color: colors.textMuted,
  },
  pathBtn: {
    display: "block",
    width: "100%",
    padding: "0.875rem",
    background: colors.orange,
    color: colors.text,
    border: "none",
    borderRadius: "4px",
    fontWeight: 600,
    fontSize: "0.9375rem",
    textAlign: "center" as const,
    textDecoration: "none",
    transition: "background 0.15s ease",
  },
};

const paths = [
  {
    title: "Builder",
    subtitle: "For Developers & Engineers",
    icon: "🛠️",
    color: "#3B82F6",
    href: "/paths/builder",
    desc: "Hands-on guidance for implementing secure AI agents. Learn prompt security, code best practices, and how to answer assessment questions.",
    time: "8 min",
    modules: 5,
    content: [
      "What is SaferAI?",
      "Prompt Security Audit",
      "Writing Secure Prompts",
      "Answering Assessment Questions",
      "Common Mistakes to Avoid",
    ],
  },
  {
    title: "Leader",
    subtitle: "For Managers & Executives",
    icon: "👔",
    color: "#8B5CF6",
    href: "/paths/leader",
    desc: "Strategic overview of AI risk management. Understand risk zones, approval workflows, and your role in the security process.",
    time: "6 min",
    modules: 5,
    content: [
      "Why AI Security Matters",
      "Understanding Risk Zones",
      "The Approval Process",
      "When to Escalate",
      "Questions to Ask Your Team",
    ],
  },
  {
    title: "Security Specialist",
    subtitle: "For Security Teams & SWAT",
    icon: "🔒",
    color: "#10B981",
    href: "/paths/specialist",
    desc: "Deep technical dive into security evaluation. Master the 5 categories, scoring methodology, and how to identify red flags.",
    time: "12 min",
    modules: 5,
    content: [
      "The 5 Evaluation Categories",
      "Scoring Methodology",
      "Reviewing Responses",
      "Red Flags & Warning Signs",
      "SWAT Escalation Criteria",
    ],
  },
];

export default function LearningPaths() {
  return (
    <>
      {/* Hero */}
      <section style={styles.hero}>
        <div style={styles.heroInner}>
          <div style={styles.breadcrumb}>
            <Link href="/" style={{ color: colors.gray300 }}>Home</Link>
            <span>/</span>
            <span style={{ color: colors.white }}>Learning Paths</span>
          </div>
          <h1 style={styles.heroTitle}>Learning Paths</h1>
          <p style={styles.heroDesc}>
            Choose the path that matches your role. Each path is designed with relevant 
            content, practical examples, and clear guidance.
          </p>
        </div>
      </section>

      {/* Paths */}
      <section style={styles.content}>
        <div style={styles.contentInner}>
          <div style={styles.pathsGrid}>
            {paths.map((path) => (
              <div
                key={path.title}
                style={styles.pathCard}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow = "0 8px 24px rgba(0,0,0,0.12)";
                  e.currentTarget.style.transform = "translateY(-4px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = "none";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div style={{ ...styles.pathHeader, background: path.color }}>
                  <div style={styles.pathIcon}>{path.icon}</div>
                  <h2 style={styles.pathTitle}>{path.title}</h2>
                  <p style={styles.pathSubtitle}>{path.subtitle}</p>
                </div>
                <div style={styles.pathBody}>
                  <p style={styles.pathDesc}>{path.desc}</p>
                  <div style={styles.pathMeta}>
                    <div style={styles.pathMetaItem}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="12" r="10"/>
                        <polyline points="12 6 12 12 16 14"/>
                      </svg>
                      {path.time}
                    </div>
                    <div style={styles.pathMetaItem}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
                        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
                      </svg>
                      {path.modules} modules
                    </div>
                  </div>
                  <div style={styles.pathModules}>
                    <h4 style={styles.pathModulesTitle}>What You'll Learn</h4>
                    {path.content.map((item, idx) => (
                      <div key={item} style={styles.pathModule}>
                        <span style={styles.pathModuleNum}>{idx + 1}</span>
                        {item}
                      </div>
                    ))}
                  </div>
                  <Link
                    href={path.href}
                    style={styles.pathBtn}
                    onMouseEnter={(e) => e.currentTarget.style.background = colors.orangeHover}
                    onMouseLeave={(e) => e.currentTarget.style.background = colors.orange}
                  >
                    Start This Path →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
