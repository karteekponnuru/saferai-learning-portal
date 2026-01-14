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
  zoneCard: {
    borderRadius: "1rem",
    padding: "1.5rem",
    marginBottom: "1.5rem",
  },
  zoneHeader: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: "1rem",
  },
  zoneTitle: {
    fontSize: "1.25rem",
    fontWeight: 700,
  },
  zoneBadge: {
    padding: "0.25rem 0.75rem",
    borderRadius: "1rem",
    fontSize: "0.75rem",
    fontWeight: 600,
  },
  zoneDesc: {
    marginBottom: "1rem",
    lineHeight: 1.6,
  },
  zoneRequirement: {
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
    marginBottom: "0.5rem",
    fontSize: "0.875rem",
  },
  categoryGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "1rem",
  },
  categoryCard: {
    background: "#fff",
    border: "1px solid #e2e8f0",
    borderRadius: "0.75rem",
    padding: "1rem",
  },
  categoryTitle: {
    fontWeight: 600,
    marginBottom: "0.25rem",
    fontSize: "0.9375rem",
  },
  categoryDesc: {
    color: "#64748b",
    fontSize: "0.8125rem",
  },
};

const riskZones = [
  {
    name: "Green Zone",
    range: "0-15 points",
    color: "#22c55e",
    bgColor: "#f0fdf4",
    borderColor: "#bbf7d0",
    description: "Low risk AI projects with standard security controls. These can proceed with minimal oversight.",
    requirements: [
      "Standard security review",
      "Annual reassessment",
      "Basic monitoring",
    ],
  },
  {
    name: "Amber Zone",
    range: "16-25 points",
    color: "#f59e0b",
    bgColor: "#fffbeb",
    borderColor: "#fde68a",
    description: "Moderate risk projects requiring enhanced controls and regular review cycles.",
    requirements: [
      "Enhanced security review",
      "Quarterly reassessment",
      "Active monitoring",
      "Manager approval required",
    ],
  },
  {
    name: "Red Zone",
    range: "26-40 points",
    color: "#ef4444",
    bgColor: "#fef2f2",
    borderColor: "#fecaca",
    description: "High risk projects requiring SWAT team review and executive approval before deployment.",
    requirements: [
      "SWAT team deep-dive review",
      "Executive approval required",
      "Continuous monitoring",
      "Monthly reassessment",
      "Incident response plan",
    ],
  },
];

const riskCategories = [
  { name: "Data Sensitivity", desc: "Classification level of data accessed", max: 5 },
  { name: "System Access", desc: "Read/write permissions to systems", max: 5 },
  { name: "Output Visibility", desc: "Who can see AI outputs", max: 5 },
  { name: "Automation Level", desc: "Degree of autonomous actions", max: 5 },
  { name: "User Base", desc: "Number and type of users", max: 5 },
  { name: "Integration Depth", desc: "How deeply integrated with systems", max: 5 },
  { name: "Error Impact", desc: "Consequences of AI mistakes", max: 5 },
  { name: "Reversibility", desc: "Can actions be undone", max: 5 },
];

export default function RiskScoring() {
  return (
    <>
      {/* Hero */}
      <section style={styles.hero}>
        <h1 style={styles.heroTitle}>Risk Scoring</h1>
        <p style={styles.heroSubtitle}>
          Understand how SaferAI calculates risk scores and assigns projects to risk zones 
          based on 8 evaluation categories.
        </p>
      </section>

      {/* Risk Zones */}
      <section style={styles.section}>
        <h2 style={styles.sectionTitle}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="2">
            <circle cx="12" cy="12" r="10"/>
            <circle cx="12" cy="12" r="6"/>
            <circle cx="12" cy="12" r="2"/>
          </svg>
          Risk Zones
        </h2>

        {riskZones.map((zone) => (
          <div
            key={zone.name}
            style={{
              ...styles.zoneCard,
              background: zone.bgColor,
              border: `1px solid ${zone.borderColor}`,
            }}
          >
            <div style={styles.zoneHeader}>
              <h3 style={{ ...styles.zoneTitle, color: zone.color }}>{zone.name}</h3>
              <span style={{ ...styles.zoneBadge, background: zone.color, color: "#fff" }}>
                {zone.range}
              </span>
            </div>
            <p style={{ ...styles.zoneDesc, color: "#334155" }}>{zone.description}</p>
            <div>
              {zone.requirements.map((req, idx) => (
                <div key={idx} style={styles.zoneRequirement}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={zone.color} strokeWidth="2">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                  <span style={{ color: "#475569" }}>{req}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* Scoring Categories */}
      <section style={{ ...styles.section, background: "#f8fafc", maxWidth: "100%", padding: "4rem 1.5rem" }}>
        <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
          <h2 style={styles.sectionTitle}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2">
              <path d="M3 3v18h18"/>
              <path d="m19 9-5 5-4-4-3 3"/>
            </svg>
            Scoring Categories (Max 40 Points)
          </h2>

          <div style={styles.categoryGrid}>
            {riskCategories.map((cat) => (
              <div key={cat.name} style={styles.categoryCard}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <h4 style={styles.categoryTitle}>{cat.name}</h4>
                  <span style={{ 
                    background: "#f1f5f9", 
                    padding: "0.125rem 0.5rem", 
                    borderRadius: "0.25rem",
                    fontSize: "0.75rem",
                    fontWeight: 600,
                    color: "#64748b",
                  }}>
                    0-{cat.max}
                  </span>
                </div>
                <p style={styles.categoryDesc}>{cat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How Scoring Works */}
      <section style={styles.section}>
        <h2 style={styles.sectionTitle}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" strokeWidth="2">
            <circle cx="12" cy="12" r="10"/>
            <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/>
            <path d="M12 17h.01"/>
          </svg>
          How Scoring Works
        </h2>

        <div style={{ 
          background: "#fff", 
          border: "1px solid #e2e8f0", 
          borderRadius: "1rem", 
          padding: "1.5rem",
        }}>
          <ol style={{ paddingLeft: "1.25rem", color: "#334155" }}>
            <li style={{ marginBottom: "1rem", lineHeight: 1.6 }}>
              <strong>Answer Assessment Questions:</strong> Provide detailed information about your AI's 
              data access, capabilities, and intended use.
            </li>
            <li style={{ marginBottom: "1rem", lineHeight: 1.6 }}>
              <strong>Automatic Scoring:</strong> Each answer contributes points based on risk factors. 
              Higher risk answers add more points.
            </li>
            <li style={{ marginBottom: "1rem", lineHeight: 1.6 }}>
              <strong>Zone Assignment:</strong> Your total score (0-40) determines which risk zone 
              your project falls into.
            </li>
            <li style={{ lineHeight: 1.6 }}>
              <strong>Control Requirements:</strong> Based on your zone, specific security controls 
              and approval processes are required.
            </li>
          </ol>
        </div>
      </section>
    </>
  );
}
