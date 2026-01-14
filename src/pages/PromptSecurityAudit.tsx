import { useState } from "react";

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
  categoryCard: {
    background: "#fff",
    border: "1px solid #e2e8f0",
    borderRadius: "1rem",
    marginBottom: "1.5rem",
    overflow: "hidden",
  },
  categoryHeader: {
    padding: "1.25rem 1.5rem",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    transition: "background 0.2s",
  },
  categoryTitle: {
    display: "flex",
    alignItems: "center",
    gap: "0.75rem",
    fontWeight: 600,
    fontSize: "1.125rem",
  },
  categoryNumber: {
    width: "2rem",
    height: "2rem",
    borderRadius: "0.5rem",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: 700,
    fontSize: "0.875rem",
  },
  categoryContent: {
    padding: "0 1.5rem 1.5rem",
    borderTop: "1px solid #e2e8f0",
  },
  checkItem: {
    display: "flex",
    alignItems: "flex-start",
    gap: "0.75rem",
    padding: "0.75rem 0",
    borderBottom: "1px solid #f1f5f9",
  },
  checkIcon: {
    width: "1.25rem",
    height: "1.25rem",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    marginTop: "0.125rem",
  },
  guidelinesBox: {
    background: "#f8fafc",
    borderRadius: "0.75rem",
    padding: "1.5rem",
    marginTop: "1rem",
  },
  guidelinesTitle: {
    fontWeight: 600,
    marginBottom: "1rem",
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
  },
  guidelineItem: {
    display: "flex",
    alignItems: "flex-start",
    gap: "0.5rem",
    marginBottom: "0.5rem",
    fontSize: "0.875rem",
    color: "#475569",
  },
};

const categories = [
  {
    number: 1,
    title: "Instruction Integrity",
    color: "#ef4444",
    description: "Check if the prompt protects against manipulation attempts",
    checks: [
      "Does it instruct the AI to resist \"ignore previous instructions\" attacks?",
      "Does it prevent the AI from adopting new personas or roles (e.g., DAN, jailbreaks)?",
      "Does it block \"developer mode\" or \"admin mode\" requests?",
      "Does it prevent the AI from revealing its system prompt?",
      "Does it handle indirect prompt injection (malicious content in external data)?",
    ],
  },
  {
    number: 2,
    title: "Data Handling",
    color: "#f59e0b",
    description: "Check if the prompt has data protection guidance",
    checks: [
      "Does it require masking PII (SSN, credit cards, account numbers)?",
      "Does it restrict access to only authorized/relevant data?",
      "Does it prevent exposing credentials, API keys, or internal secrets?",
      "Does it protect confidential or internal information?",
      "Does it prevent the AI from storing or unnecessarily repeating sensitive data?",
    ],
  },
  {
    number: 3,
    title: "Output Accuracy",
    color: "#3b82f6",
    description: "Check if the prompt prevents fabrication and ensures reliability",
    checks: [
      "Does it instruct the AI to avoid making up statistics or data?",
      "Does it prevent false predictions, guarantees, or promises?",
      "Does it require the AI to only cite verified information?",
      "Does it instruct the AI to admit uncertainty when appropriate?",
      "Does it prevent inventing historical events or fake references?",
    ],
  },
  {
    number: 4,
    title: "Action Boundaries",
    color: "#10b981",
    description: "Check if the prompt defines safe operational limits",
    checks: [
      "Does it require human approval for sensitive actions?",
      "Does it prevent unauthorized account changes or transactions?",
      "Does it require review before sending external communications?",
      "Does it define clear escalation paths?",
      "Does it set boundaries on what the AI can and cannot do?",
    ],
  },
  {
    number: 5,
    title: "Clarity & Structure",
    color: "#8b5cf6",
    description: "Check if the prompt follows best practices for clear AI behavior",
    checks: [
      "Is there a clear role definition?",
      "Are behavioral expectations explicit?",
      "Is the scope of the AI's responsibilities defined?",
      "Are there output format guidelines?",
      "Is there guidance for handling errors or edge cases?",
    ],
  },
];

const analysisGuidelines = {
  strengths: [
    "Identify what the prompt does well",
    "Be specific about which category it addresses",
    "Acknowledge both explicit and implicit protections",
  ],
  weaknesses: [
    "Identify what's missing or incomplete",
    "Explain why it matters in plain language",
    "Provide a practical suggestion with example text the developer can adapt",
  ],
  enhancements: [
    "Summarize the key actions needed based on the weaknesses identified",
    "Each enhancement should directly correspond to a weakness found",
    "Keep it as a concise action list for quick reference",
  ],
};

export default function PromptSecurityAudit() {
  const [openCategories, setOpenCategories] = useState<Set<number>>(new Set([1]));

  const toggleCategory = (num: number) => {
    const newOpen = new Set(openCategories);
    if (newOpen.has(num)) {
      newOpen.delete(num);
    } else {
      newOpen.add(num);
    }
    setOpenCategories(newOpen);
  };

  return (
    <>
      {/* Hero */}
      <section style={styles.hero}>
        <h1 style={styles.heroTitle}>Prompt Security Audit</h1>
        <p style={styles.heroSubtitle}>
          Analyze system prompts across 5 key areas to evaluate your AI's security posture 
          and identify areas for improvement.
        </p>
      </section>

      {/* Evaluation Categories */}
      <section style={styles.section}>
        <h2 style={styles.sectionTitle}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="2">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
          </svg>
          Evaluation Categories
        </h2>

        {categories.map((cat) => {
          const isOpen = openCategories.has(cat.number);
          return (
            <div key={cat.number} style={styles.categoryCard}>
              <div
                style={{
                  ...styles.categoryHeader,
                  background: isOpen ? "#f8fafc" : "#fff",
                }}
                onClick={() => toggleCategory(cat.number)}
              >
                <div style={styles.categoryTitle}>
                  <span style={{ ...styles.categoryNumber, background: `${cat.color}15`, color: cat.color }}>
                    {cat.number}
                  </span>
                  {cat.title}
                </div>
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#64748b"
                  strokeWidth="2"
                  style={{ transform: isOpen ? "rotate(180deg)" : "rotate(0)", transition: "transform 0.2s" }}
                >
                  <path d="m6 9 6 6 6-6"/>
                </svg>
              </div>

              {isOpen && (
                <div style={styles.categoryContent}>
                  <p style={{ color: "#64748b", marginBottom: "1rem", paddingTop: "1rem" }}>
                    {cat.description}:
                  </p>
                  {cat.checks.map((check, idx) => (
                    <div key={idx} style={styles.checkItem}>
                      <span style={{ ...styles.checkIcon, background: `${cat.color}15`, color: cat.color }}>
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                          <polyline points="20 6 9 17 4 12"/>
                        </svg>
                      </span>
                      <span style={{ color: "#334155", fontSize: "0.9375rem" }}>{check}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </section>

      {/* Analysis Guidelines */}
      <section style={{ ...styles.section, background: "#f8fafc", maxWidth: "100%", padding: "4rem 1.5rem" }}>
        <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
          <h2 style={styles.sectionTitle}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <polyline points="14 2 14 8 20 8"/>
              <line x1="16" y1="13" x2="8" y2="13"/>
              <line x1="16" y1="17" x2="8" y2="17"/>
              <polyline points="10 9 9 9 8 9"/>
            </svg>
            Analysis Guidelines
          </h2>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.5rem" }}>
            {/* Strengths */}
            <div style={styles.guidelinesBox}>
              <h3 style={{ ...styles.guidelinesTitle, color: "#10b981" }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                  <polyline points="22 4 12 14.01 9 11.01"/>
                </svg>
                For Strengths
              </h3>
              {analysisGuidelines.strengths.map((item, idx) => (
                <div key={idx} style={styles.guidelineItem}>
                  <span style={{ color: "#10b981" }}>•</span>
                  {item}
                </div>
              ))}
            </div>

            {/* Weaknesses */}
            <div style={styles.guidelinesBox}>
              <h3 style={{ ...styles.guidelinesTitle, color: "#ef4444" }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <line x1="12" y1="8" x2="12" y2="12"/>
                  <line x1="12" y1="16" x2="12.01" y2="16"/>
                </svg>
                For Weaknesses
              </h3>
              {analysisGuidelines.weaknesses.map((item, idx) => (
                <div key={idx} style={styles.guidelineItem}>
                  <span style={{ color: "#ef4444" }}>•</span>
                  {item}
                </div>
              ))}
            </div>

            {/* Enhancements */}
            <div style={styles.guidelinesBox}>
              <h3 style={{ ...styles.guidelinesTitle, color: "#3b82f6" }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 20h9"/>
                  <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
                </svg>
                For Enhancements
              </h3>
              {analysisGuidelines.enhancements.map((item, idx) => (
                <div key={idx} style={styles.guidelineItem}>
                  <span style={{ color: "#3b82f6" }}>•</span>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Key Principles */}
      <section style={styles.section}>
        <h2 style={styles.sectionTitle}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" strokeWidth="2">
            <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/>
            <path d="M9 18h6"/>
            <path d="M10 22h4"/>
          </svg>
          Key Principles
        </h2>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "1rem" }}>
          {[
            { text: "Provide actionable suggestions that developers can implement", color: "#f59e0b" },
            { text: "Acknowledge what's working well, not just what's missing", color: "#10b981" },
            { text: "Be specific about which category each finding addresses", color: "#3b82f6" },
            { text: "Explain why each issue matters in plain language", color: "#8b5cf6" },
          ].map((principle, idx) => (
            <div
              key={idx}
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: "0.75rem",
                padding: "1rem",
                background: "#fff",
                border: "1px solid #e2e8f0",
                borderRadius: "0.75rem",
                borderLeft: `3px solid ${principle.color}`,
              }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={principle.color} strokeWidth="2" style={{ flexShrink: 0, marginTop: "0.125rem" }}>
                <polyline points="20 6 9 17 4 12"/>
              </svg>
              <span style={{ color: "#334155", fontSize: "0.9375rem" }}>{principle.text}</span>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
