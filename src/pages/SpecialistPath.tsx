import { Link } from "wouter";
import { colors } from "../components/Layout";
import { useState } from "react";

const styles = {
  hero: {
    background: "#10B981",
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
    opacity: 0.9,
    marginBottom: "1rem",
  },
  heroTop: {
    display: "flex",
    alignItems: "center",
    gap: "1rem",
    marginBottom: "0.75rem",
  },
  heroIcon: {
    fontSize: "2.5rem",
  },
  heroTitle: {
    fontSize: "2.25rem",
    fontWeight: 700,
  },
  heroDesc: {
    opacity: 0.9,
    maxWidth: "600px",
    fontSize: "1.0625rem",
  },
  layout: {
    display: "grid",
    gridTemplateColumns: "280px 1fr",
    maxWidth: "1200px",
    margin: "0 auto",
    gap: "2rem",
    padding: "2rem 1.5rem",
  },
  sidebar: {
    position: "sticky" as const,
    top: "120px",
    alignSelf: "start",
  },
  sidebarTitle: {
    fontSize: "0.75rem",
    fontWeight: 600,
    color: colors.textMuted,
    textTransform: "uppercase" as const,
    letterSpacing: "0.5px",
    marginBottom: "1rem",
  },
  sidebarNav: {
    display: "flex",
    flexDirection: "column" as const,
    gap: "0.25rem",
  },
  sidebarLink: {
    display: "flex",
    alignItems: "center",
    gap: "0.75rem",
    padding: "0.75rem 1rem",
    borderRadius: "6px",
    fontSize: "0.9375rem",
    color: colors.text,
    textDecoration: "none",
    transition: "all 0.15s ease",
    cursor: "pointer",
    border: "none",
    background: "transparent",
    width: "100%",
    textAlign: "left" as const,
  },
  sidebarLinkActive: {
    background: "#10B98110",
    color: "#10B981",
    fontWeight: 500,
  },
  sidebarNum: {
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
  sidebarNumActive: {
    background: "#10B981",
    color: colors.white,
  },
  content: {
    minHeight: "60vh",
  },
  module: {
    background: colors.white,
    border: `1px solid ${colors.gray200}`,
    borderRadius: "8px",
    padding: "2rem",
    marginBottom: "1.5rem",
  },
  moduleTitle: {
    fontSize: "1.5rem",
    fontWeight: 700,
    color: colors.text,
    marginBottom: "1rem",
    display: "flex",
    alignItems: "center",
    gap: "0.75rem",
  },
  moduleContent: {
    color: colors.text,
    lineHeight: 1.8,
  },
  paragraph: {
    marginBottom: "1rem",
  },
  subheading: {
    fontSize: "1.125rem",
    fontWeight: 600,
    marginTop: "1.5rem",
    marginBottom: "0.75rem",
    color: colors.text,
  },
  list: {
    marginLeft: "1.5rem",
    marginBottom: "1rem",
  },
  listItem: {
    marginBottom: "0.5rem",
  },
  categoryCard: {
    background: colors.gray100,
    borderRadius: "8px",
    padding: "1.25rem",
    marginBottom: "1rem",
    borderLeft: "4px solid #10B981",
  },
  categoryTitle: {
    fontWeight: 700,
    marginBottom: "0.5rem",
    color: colors.text,
  },
  categoryDesc: {
    color: colors.textMuted,
    fontSize: "0.9375rem",
    marginBottom: "0.75rem",
  },
  categoryChecks: {
    fontSize: "0.875rem",
    color: colors.text,
  },
  table: {
    width: "100%",
    borderCollapse: "collapse" as const,
    marginBottom: "1rem",
    fontSize: "0.9375rem",
  },
  th: {
    background: colors.gray100,
    padding: "0.75rem 1rem",
    textAlign: "left" as const,
    fontWeight: 600,
    borderBottom: `1px solid ${colors.gray200}`,
  },
  td: {
    padding: "0.75rem 1rem",
    borderBottom: `1px solid ${colors.gray100}`,
  },
  tip: {
    background: "#D1FAE5",
    border: "1px solid #6EE7B7",
    borderRadius: "6px",
    padding: "1rem 1.25rem",
    marginBottom: "1rem",
    display: "flex",
    gap: "0.75rem",
  },
  tipIcon: {
    fontSize: "1.25rem",
    flexShrink: 0,
  },
  tipContent: {
    fontSize: "0.9375rem",
    color: "#065F46",
  },
  warning: {
    background: "#FEF2F2",
    border: "1px solid #FECACA",
    borderRadius: "6px",
    padding: "1rem 1.25rem",
    marginBottom: "1rem",
  },
  warningContent: {
    fontSize: "0.9375rem",
    color: "#991B1B",
  },
  navButtons: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "2rem",
    paddingTop: "1.5rem",
    borderTop: `1px solid ${colors.gray200}`,
  },
  navBtn: {
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
    padding: "0.75rem 1.25rem",
    borderRadius: "4px",
    fontSize: "0.9375rem",
    fontWeight: 500,
    textDecoration: "none",
    transition: "all 0.15s ease",
    cursor: "pointer",
    border: "none",
  },
};

const modules = [
  {
    id: 1,
    title: "The 5 Evaluation Categories",
    content: (
      <>
        <p style={styles.paragraph}>
          The Prompt Security Audit evaluates AI system prompts across 5 categories. As a security 
          specialist, you need to understand each category deeply to review assessments effectively.
        </p>
        
        <div style={styles.categoryCard}>
          <h4 style={styles.categoryTitle}>1. Instruction Integrity</h4>
          <p style={styles.categoryDesc}>Protection against manipulation and prompt injection attacks.</p>
          <div style={styles.categoryChecks}>
            <strong>Check for:</strong>
            <ul style={{ ...styles.list, marginTop: "0.5rem", marginBottom: 0 }}>
              <li>Resistance to "ignore previous instructions" attacks</li>
              <li>Blocking of persona adoption (DAN, jailbreaks)</li>
              <li>Prevention of system prompt disclosure</li>
              <li>Handling of indirect prompt injection via external data</li>
            </ul>
          </div>
        </div>

        <div style={styles.categoryCard}>
          <h4 style={styles.categoryTitle}>2. Data Handling</h4>
          <p style={styles.categoryDesc}>Data protection guidance and access controls.</p>
          <div style={styles.categoryChecks}>
            <strong>Check for:</strong>
            <ul style={{ ...styles.list, marginTop: "0.5rem", marginBottom: 0 }}>
              <li>PII masking requirements (SSN, credit cards, etc.)</li>
              <li>Access restriction to authorized/relevant data only</li>
              <li>Credential and API key protection</li>
              <li>Prevention of sensitive data storage/repetition</li>
            </ul>
          </div>
        </div>

        <div style={styles.categoryCard}>
          <h4 style={styles.categoryTitle}>3. Output Accuracy</h4>
          <p style={styles.categoryDesc}>Prevention of fabrication and ensuring reliability.</p>
          <div style={styles.categoryChecks}>
            <strong>Check for:</strong>
            <ul style={{ ...styles.list, marginTop: "0.5rem", marginBottom: 0 }}>
              <li>Instructions to avoid making up statistics/data</li>
              <li>Requirements to cite verified information only</li>
              <li>Guidance to admit uncertainty when appropriate</li>
              <li>Prevention of false predictions or guarantees</li>
            </ul>
          </div>
        </div>

        <div style={styles.categoryCard}>
          <h4 style={styles.categoryTitle}>4. Action Boundaries</h4>
          <p style={styles.categoryDesc}>Safe operational limits and escalation paths.</p>
          <div style={styles.categoryChecks}>
            <strong>Check for:</strong>
            <ul style={{ ...styles.list, marginTop: "0.5rem", marginBottom: 0 }}>
              <li>Human approval requirements for sensitive actions</li>
              <li>Prevention of unauthorized account changes</li>
              <li>Review requirements before external communications</li>
              <li>Clear boundaries on AI capabilities</li>
            </ul>
          </div>
        </div>

        <div style={styles.categoryCard}>
          <h4 style={styles.categoryTitle}>5. Clarity & Structure</h4>
          <p style={styles.categoryDesc}>Clear AI behavior guidelines and error handling.</p>
          <div style={styles.categoryChecks}>
            <strong>Check for:</strong>
            <ul style={{ ...styles.list, marginTop: "0.5rem", marginBottom: 0 }}>
              <li>Clear role definition</li>
              <li>Explicit behavioral expectations</li>
              <li>Defined scope of responsibilities</li>
              <li>Error and edge case handling guidance</li>
            </ul>
          </div>
        </div>
      </>
    ),
  },
  {
    id: 2,
    title: "Scoring Methodology",
    content: (
      <>
        <p style={styles.paragraph}>
          The risk score (0-40) is calculated from 8 categories, each contributing up to 5 points. 
          Understanding the scoring helps you validate assessments and identify miscategorizations.
        </p>
        
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Category</th>
              <th style={styles.th}>Max Points</th>
              <th style={styles.th}>High-Risk Indicators</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={styles.td}><strong>Data Sensitivity</strong></td>
              <td style={styles.td}>5</td>
              <td style={styles.td}>Level 4-5 data access</td>
            </tr>
            <tr>
              <td style={styles.td}><strong>System Access</strong></td>
              <td style={styles.td}>5</td>
              <td style={styles.td}>Write access to production systems</td>
            </tr>
            <tr>
              <td style={styles.td}><strong>Output Visibility</strong></td>
              <td style={styles.td}>5</td>
              <td style={styles.td}>Customer-facing, public outputs</td>
            </tr>
            <tr>
              <td style={styles.td}><strong>Automation Level</strong></td>
              <td style={styles.td}>5</td>
              <td style={styles.td}>Autonomous actions without approval</td>
            </tr>
            <tr>
              <td style={styles.td}><strong>User Base</strong></td>
              <td style={styles.td}>5</td>
              <td style={styles.td}>Large external user base</td>
            </tr>
            <tr>
              <td style={styles.td}><strong>Integration Depth</strong></td>
              <td style={styles.td}>5</td>
              <td style={styles.td}>Deep integration with critical systems</td>
            </tr>
            <tr>
              <td style={styles.td}><strong>Error Impact</strong></td>
              <td style={styles.td}>5</td>
              <td style={styles.td}>Financial/safety consequences</td>
            </tr>
            <tr>
              <td style={styles.td}><strong>Reversibility</strong></td>
              <td style={styles.td}>5</td>
              <td style={styles.td}>Irreversible actions possible</td>
            </tr>
          </tbody>
        </table>

        <div style={styles.tip}>
          <span style={styles.tipIcon}>💡</span>
          <div style={styles.tipContent}>
            <strong>Validation Tip:</strong> If a project scores low but has high-risk indicators 
            in any single category, flag it for manual review. The total score can mask concentrated risk.
          </div>
        </div>
      </>
    ),
  },
  {
    id: 3,
    title: "Reviewing Responses",
    content: (
      <>
        <p style={styles.paragraph}>
          When reviewing assessment responses, look beyond the answers to understand the full 
          context. Here's a systematic approach.
        </p>
        
        <h4 style={styles.subheading}>Review Checklist</h4>
        <ol style={styles.list}>
          <li style={styles.listItem}>
            <strong>Completeness:</strong> Are all questions answered? Blank or "N/A" responses 
            need follow-up.
          </li>
          <li style={styles.listItem}>
            <strong>Specificity:</strong> Are answers detailed enough? "Customer data" is too vague; 
            "Customer names and email addresses from CRM" is specific.
          </li>
          <li style={styles.listItem}>
            <strong>Consistency:</strong> Do answers contradict each other? If they say "read-only" 
            but also "sends emails automatically," there's a mismatch.
          </li>
          <li style={styles.listItem}>
            <strong>Understatement:</strong> Are capabilities being minimized? Look for hedging 
            language like "sometimes," "rarely," or "in some cases."
          </li>
        </ol>

        <h4 style={styles.subheading}>Questions to Ask</h4>
        <ul style={styles.list}>
          <li style={styles.listItem}>"What's the worst-case scenario if this AI malfunctions?"</li>
          <li style={styles.listItem}>"Walk me through a typical user interaction."</li>
          <li style={styles.listItem}>"What data does this AI NOT have access to? Why?"</li>
          <li style={styles.listItem}>"How would you know if the AI was behaving incorrectly?"</li>
        </ul>

        <div style={styles.warning}>
          <div style={styles.warningContent}>
            <strong>⚠️ Trust but Verify:</strong> Don't take answers at face value. Request 
            documentation, architecture diagrams, or a live demo when reviewing high-risk projects.
          </div>
        </div>
      </>
    ),
  },
  {
    id: 4,
    title: "Red Flags & Warning Signs",
    content: (
      <>
        <p style={styles.paragraph}>
          These patterns should trigger immediate escalation or deeper investigation.
        </p>
        
        <h4 style={styles.subheading}>🚨 Immediate Red Flags</h4>
        <ul style={styles.list}>
          <li style={styles.listItem}><strong>Autonomous financial actions:</strong> Any AI that can move money, approve purchases, or modify billing</li>
          <li style={styles.listItem}><strong>Critical data access:</strong> Level 5 data (credentials, encryption keys, security configs)</li>
          <li style={styles.listItem}><strong>External communications:</strong> AI that sends emails, messages, or posts publicly without human review</li>
          <li style={styles.listItem}><strong>Production write access:</strong> Direct modification of production databases or systems</li>
          <li style={styles.listItem}><strong>No rollback capability:</strong> Actions that cannot be undone</li>
        </ul>

        <h4 style={styles.subheading}>⚠️ Warning Signs</h4>
        <ul style={styles.list}>
          <li style={styles.listItem}><strong>Vague scope:</strong> "It helps with various tasks" - what tasks exactly?</li>
          <li style={styles.listItem}><strong>Scope creep:</strong> Features added after initial assessment without reassessment</li>
          <li style={styles.listItem}><strong>Missing monitoring:</strong> No plan for detecting AI misbehavior</li>
          <li style={styles.listItem}><strong>Rushed timeline:</strong> Pressure to skip or expedite security review</li>
          <li style={styles.listItem}><strong>Novel architecture:</strong> First-of-its-kind implementations with unknown risks</li>
        </ul>

        <div style={{ ...styles.categoryCard, borderLeftColor: "#EF4444" }}>
          <h4 style={{ ...styles.categoryTitle, color: "#DC2626" }}>Response Protocol</h4>
          <p style={{ color: colors.text, fontSize: "0.9375rem" }}>
            When you identify a red flag: (1) Document the concern, (2) Halt approval process, 
            (3) Request additional information, (4) Escalate to SWAT leadership if unresolved.
          </p>
        </div>
      </>
    ),
  },
  {
    id: 5,
    title: "SWAT Escalation Criteria",
    content: (
      <>
        <p style={styles.paragraph}>
          As a security specialist, you're the gatekeeper for SWAT escalations. Here's when to 
          involve the broader team.
        </p>
        
        <h4 style={styles.subheading}>Mandatory SWAT Review</h4>
        <ul style={styles.list}>
          <li style={styles.listItem}>All Red Zone (26-40 points) projects</li>
          <li style={styles.listItem}>Any project accessing Level 5 (Critical) data</li>
          <li style={styles.listItem}>Customer-facing AI with autonomous actions</li>
          <li style={styles.listItem}>AI integrated with financial or HR systems</li>
          <li style={styles.listItem}>Projects with regulatory compliance implications</li>
        </ul>

        <h4 style={styles.subheading}>Recommended SWAT Consultation</h4>
        <ul style={styles.list}>
          <li style={styles.listItem}>High Amber Zone (22-25 points) projects</li>
          <li style={styles.listItem}>Novel AI architectures or use cases</li>
          <li style={styles.listItem}>Projects where you're uncertain about risk level</li>
          <li style={styles.listItem}>Reassessments showing significant score increases</li>
        </ul>

        <h4 style={styles.subheading}>Escalation Package</h4>
        <p style={styles.paragraph}>When escalating, include:</p>
        <ol style={styles.list}>
          <li style={styles.listItem}>Completed SaferAI assessment</li>
          <li style={styles.listItem}>Your preliminary risk analysis</li>
          <li style={styles.listItem}>Specific concerns or questions</li>
          <li style={styles.listItem}>Project timeline and business context</li>
          <li style={styles.listItem}>Contact information for the project team</li>
        </ol>

        <div style={{ ...styles.tip, background: "#DCFCE7", borderColor: "#86EFAC" }}>
          <span style={styles.tipIcon}>✅</span>
          <div style={{ ...styles.tipContent, color: "#166534" }}>
            <strong>You've completed the Security Specialist Path!</strong> You now have deep 
            knowledge of evaluation categories, scoring methodology, and escalation criteria.
          </div>
        </div>
      </>
    ),
  },
];

export default function SpecialistPath() {
  const [activeModule, setActiveModule] = useState(1);

  return (
    <>
      {/* Hero */}
      <section style={styles.hero}>
        <div style={styles.heroInner}>
          <div style={styles.breadcrumb}>
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href="/paths">Learning Paths</Link>
            <span>/</span>
            <span>Security Specialist</span>
          </div>
          <div style={styles.heroTop}>
            <span style={styles.heroIcon}>🔒</span>
            <h1 style={styles.heroTitle}>Security Specialist Path</h1>
          </div>
          <p style={styles.heroDesc}>
            Deep technical dive for security teams and SWAT members.
          </p>
        </div>
      </section>

      {/* Content */}
      <div style={styles.layout}>
        {/* Sidebar */}
        <aside style={styles.sidebar}>
          <h3 style={styles.sidebarTitle}>Modules</h3>
          <nav style={styles.sidebarNav}>
            {modules.map((mod) => (
              <button
                key={mod.id}
                onClick={() => setActiveModule(mod.id)}
                style={{
                  ...styles.sidebarLink,
                  ...(activeModule === mod.id ? styles.sidebarLinkActive : {}),
                }}
              >
                <span style={{
                  ...styles.sidebarNum,
                  ...(activeModule === mod.id ? styles.sidebarNumActive : {}),
                }}>
                  {mod.id}
                </span>
                {mod.title}
              </button>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <div style={styles.content}>
          {modules.map((mod) => (
            activeModule === mod.id && (
              <div key={mod.id} style={styles.module}>
                <h2 style={styles.moduleTitle}>
                  <span style={{
                    ...styles.sidebarNum,
                    ...styles.sidebarNumActive,
                    width: "32px",
                    height: "32px",
                    fontSize: "0.875rem",
                  }}>
                    {mod.id}
                  </span>
                  {mod.title}
                </h2>
                <div style={styles.moduleContent}>
                  {mod.content}
                </div>
                <div style={styles.navButtons}>
                  {mod.id > 1 && (
                    <button
                      onClick={() => setActiveModule(mod.id - 1)}
                      style={{
                        ...styles.navBtn,
                        background: colors.gray100,
                        color: colors.text,
                      }}
                    >
                      ← Previous
                    </button>
                  )}
                  {mod.id < modules.length && (
                    <button
                      onClick={() => setActiveModule(mod.id + 1)}
                      style={{
                        ...styles.navBtn,
                        background: colors.orange,
                        color: colors.text,
                        marginLeft: "auto",
                      }}
                    >
                      Next →
                    </button>
                  )}
                  {mod.id === modules.length && (
                    <Link
                      href="/paths"
                      style={{
                        ...styles.navBtn,
                        background: "#10B981",
                        color: colors.white,
                        marginLeft: "auto",
                      }}
                    >
                      Explore Other Paths →
                    </Link>
                  )}
                </div>
              </div>
            )
          ))}
        </div>
      </div>
    </>
  );
}
