const styles = {
  hero: {
    background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
    color: "#fff",
    padding: "4rem 1.5rem",
    textAlign: "center" as const,
  },
  heroTitle: {
    fontSize: "2.25rem",
    fontWeight: 700,
    marginBottom: "1rem",
  },
  heroSubtitle: {
    color: "#94a3b8",
    maxWidth: "600px",
    margin: "0 auto",
  },
  section: {
    padding: "4rem 1.5rem",
    maxWidth: "1000px",
    margin: "0 auto",
  },
  sectionTitle: {
    fontSize: "1.5rem",
    fontWeight: 700,
    marginBottom: "1.5rem",
    display: "flex",
    alignItems: "center",
    gap: "0.75rem",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse" as const,
    background: "#fff",
    borderRadius: "1rem",
    overflow: "hidden",
    boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
  },
  th: {
    background: "#f8fafc",
    padding: "1rem",
    textAlign: "left" as const,
    fontWeight: 600,
    fontSize: "0.875rem",
    color: "#475569",
    borderBottom: "1px solid #e2e8f0",
  },
  td: {
    padding: "1rem",
    borderBottom: "1px solid #f1f5f9",
    fontSize: "0.875rem",
    color: "#334155",
  },
  levelBadge: {
    display: "inline-flex",
    alignItems: "center",
    gap: "0.5rem",
    fontWeight: 600,
  },
  levelDot: {
    width: "0.625rem",
    height: "0.625rem",
    borderRadius: "50%",
  },
  platformCard: {
    background: "#fff",
    border: "1px solid #e2e8f0",
    borderRadius: "1rem",
    padding: "1.5rem",
    marginBottom: "1rem",
  },
  platformHeader: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: "0.75rem",
  },
  platformTitle: {
    fontWeight: 600,
    fontSize: "1.125rem",
  },
  platformBadge: {
    padding: "0.25rem 0.75rem",
    borderRadius: "1rem",
    fontSize: "0.75rem",
    fontWeight: 600,
  },
  platformDesc: {
    color: "#64748b",
    fontSize: "0.875rem",
    lineHeight: 1.6,
  },
};

const dataLevels = [
  {
    level: 1,
    name: "Public",
    color: "#22c55e",
    description: "Information intended for public release",
    examples: "Marketing materials, public announcements",
  },
  {
    level: 2,
    name: "Internal",
    color: "#3b82f6",
    description: "General business information for internal use",
    examples: "Internal wikis, team documentation",
  },
  {
    level: 3,
    name: "Confidential",
    color: "#f59e0b",
    description: "Sensitive business information requiring protection",
    examples: "Financial reports, customer lists",
  },
  {
    level: 4,
    name: "Highly Confidential",
    color: "#f97316",
    description: "Highly sensitive with strict access controls",
    examples: "PII data, trade secrets, legal documents",
  },
  {
    level: 5,
    name: "Critical",
    color: "#ef4444",
    description: "Most sensitive data requiring maximum protection",
    examples: "Credentials, encryption keys, security configs",
  },
];

const platforms = [
  {
    name: "Party Rock",
    maxLevel: 1,
    color: "#22c55e",
    description: "Public-facing AI playground. Only suitable for public data with no sensitive information.",
  },
  {
    name: "Amazon Q",
    maxLevel: 3,
    color: "#3b82f6",
    description: "Internal AI assistant with enterprise security controls and SSO authentication.",
  },
  {
    name: "Mentor",
    maxLevel: 3,
    color: "#8b5cf6",
    description: "Internal AI platform with audit logging and access controls for business data.",
  },
  {
    name: "Bedrock",
    maxLevel: 4,
    color: "#f59e0b",
    description: "Full AWS Bedrock access with VPC isolation and custom guardrails for sensitive workloads.",
  },
];

export default function DataClassification() {
  return (
    <>
      {/* Hero */}
      <section style={styles.hero}>
        <h1 style={styles.heroTitle}>Data Classification</h1>
        <p style={styles.heroSubtitle}>
          Understand the 5-level data classification system and which AI platforms 
          are approved for each level of data sensitivity.
        </p>
      </section>

      {/* Classification Levels */}
      <section style={styles.section}>
        <h2 style={styles.sectionTitle}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="2">
            <ellipse cx="12" cy="5" rx="9" ry="3"/>
            <path d="M3 5V19A9 3 0 0 0 21 19V5"/>
            <path d="M3 12A9 3 0 0 0 21 12"/>
          </svg>
          Classification Levels
        </h2>

        <div style={{ overflowX: "auto" }}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Level</th>
                <th style={styles.th}>Classification</th>
                <th style={styles.th}>Description</th>
                <th style={styles.th}>Examples</th>
              </tr>
            </thead>
            <tbody>
              {dataLevels.map((level) => (
                <tr key={level.level}>
                  <td style={styles.td}>
                    <span style={styles.levelBadge}>
                      <span style={{ ...styles.levelDot, background: level.color }} />
                      Level {level.level}
                    </span>
                  </td>
                  <td style={{ ...styles.td, fontWeight: 600, color: level.color }}>
                    {level.name}
                  </td>
                  <td style={styles.td}>{level.description}</td>
                  <td style={{ ...styles.td, color: "#64748b" }}>{level.examples}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Platform Guidelines */}
      <section style={{ ...styles.section, background: "#f8fafc", maxWidth: "100%", padding: "4rem 1.5rem" }}>
        <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
          <h2 style={styles.sectionTitle}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2">
              <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
              <line x1="8" y1="21" x2="16" y2="21"/>
              <line x1="12" y1="17" x2="12" y2="21"/>
            </svg>
            Platform Guidelines
          </h2>

          {platforms.map((platform) => (
            <div key={platform.name} style={styles.platformCard}>
              <div style={styles.platformHeader}>
                <h3 style={styles.platformTitle}>{platform.name}</h3>
                <span style={{ 
                  ...styles.platformBadge, 
                  background: `${platform.color}15`, 
                  color: platform.color 
                }}>
                  Up to Level {platform.maxLevel}
                </span>
              </div>
              <p style={styles.platformDesc}>{platform.description}</p>
            </div>
          ))}

          <div style={{ 
            background: "#fef2f2", 
            border: "1px solid #fecaca", 
            borderRadius: "0.75rem", 
            padding: "1rem",
            marginTop: "1.5rem",
          }}>
            <p style={{ color: "#991b1b", fontSize: "0.875rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <line x1="12" y1="8" x2="12" y2="12"/>
                <line x1="12" y1="16" x2="12.01" y2="16"/>
              </svg>
              <strong>Level 5 (Critical) data</strong> requires special SWAT team approval before any AI processing.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
