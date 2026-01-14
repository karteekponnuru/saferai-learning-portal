import { Link } from "wouter";
import { colors } from "../components/Layout";
import { useState } from "react";

const styles = {
  hero: {
    background: "#8B5CF6",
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
    background: "#8B5CF610",
    color: "#8B5CF6",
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
    background: "#8B5CF6",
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
  zoneCard: {
    borderRadius: "8px",
    padding: "1.25rem",
    marginBottom: "1rem",
  },
  zoneTitle: {
    fontWeight: 700,
    marginBottom: "0.5rem",
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
  },
  tip: {
    background: "#F3E8FF",
    border: "1px solid #C4B5FD",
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
    color: "#5B21B6",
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
    title: "Why AI Security Matters",
    content: (
      <>
        <p style={styles.paragraph}>
          As a leader, you're responsible for the AI projects your team builds. Understanding AI 
          security isn't about becoming technical—it's about asking the right questions and 
          making informed decisions.
        </p>
        <h4 style={styles.subheading}>The Business Case</h4>
        <ul style={styles.list}>
          <li style={styles.listItem}><strong>Reputation Risk:</strong> AI failures make headlines. A single incident can damage customer trust.</li>
          <li style={styles.listItem}><strong>Regulatory Compliance:</strong> AI regulations are increasing. Proactive security keeps you ahead.</li>
          <li style={styles.listItem}><strong>Operational Continuity:</strong> Secure AI is reliable AI. Fewer incidents mean less firefighting.</li>
          <li style={styles.listItem}><strong>Competitive Advantage:</strong> Customers trust companies that take AI security seriously.</li>
        </ul>
        <div style={styles.tip}>
          <span style={styles.tipIcon}>💡</span>
          <div style={styles.tipContent}>
            <strong>Key Insight:</strong> Your role isn't to review code—it's to ensure your team 
            has the right processes, resources, and accountability for AI security.
          </div>
        </div>
      </>
    ),
  },
  {
    id: 2,
    title: "Understanding Risk Zones",
    content: (
      <>
        <p style={styles.paragraph}>
          SaferAI categorizes every AI project into one of three risk zones based on a 0-40 point 
          scoring system. Each zone has different requirements and oversight levels.
        </p>
        <div style={{ ...styles.zoneCard, background: "#F0FDF4", border: "1px solid #BBF7D0" }}>
          <h4 style={{ ...styles.zoneTitle, color: "#16A34A" }}>
            <span>🟢</span> Green Zone (0-15 points)
          </h4>
          <p style={{ color: "#166534", marginBottom: "0.5rem" }}>Low risk. Standard security controls apply.</p>
          <ul style={{ ...styles.list, color: "#166534", marginBottom: 0 }}>
            <li>Annual reassessment</li>
            <li>Standard monitoring</li>
            <li>No special approvals needed</li>
          </ul>
        </div>
        <div style={{ ...styles.zoneCard, background: "#FFFBEB", border: "1px solid #FDE68A" }}>
          <h4 style={{ ...styles.zoneTitle, color: "#D97706" }}>
            <span>🟡</span> Amber Zone (16-25 points)
          </h4>
          <p style={{ color: "#92400E", marginBottom: "0.5rem" }}>Moderate risk. Enhanced controls required.</p>
          <ul style={{ ...styles.list, color: "#92400E", marginBottom: 0 }}>
            <li>Quarterly reassessment</li>
            <li>Active monitoring</li>
            <li><strong>Manager approval required</strong></li>
          </ul>
        </div>
        <div style={{ ...styles.zoneCard, background: "#FEF2F2", border: "1px solid #FECACA" }}>
          <h4 style={{ ...styles.zoneTitle, color: "#DC2626" }}>
            <span>🔴</span> Red Zone (26-40 points)
          </h4>
          <p style={{ color: "#991B1B", marginBottom: "0.5rem" }}>High risk. Maximum oversight required.</p>
          <ul style={{ ...styles.list, color: "#991B1B", marginBottom: 0 }}>
            <li>Monthly reassessment</li>
            <li>Continuous monitoring</li>
            <li><strong>SWAT review + Executive approval required</strong></li>
          </ul>
        </div>
      </>
    ),
  },
  {
    id: 3,
    title: "The Approval Process",
    content: (
      <>
        <p style={styles.paragraph}>
          Your approval authority depends on the risk zone. Here's what you need to know.
        </p>
        <h4 style={styles.subheading}>Green Zone Projects</h4>
        <p style={styles.paragraph}>
          These can proceed with standard team-level approval. Your role: ensure the assessment 
          was completed and the team understands their ongoing monitoring responsibilities.
        </p>
        <h4 style={styles.subheading}>Amber Zone Projects</h4>
        <p style={styles.paragraph}>
          <strong>You must approve these.</strong> Before approving, verify:
        </p>
        <ul style={styles.list}>
          <li style={styles.listItem}>The assessment is complete and accurate</li>
          <li style={styles.listItem}>Enhanced controls are documented and implemented</li>
          <li style={styles.listItem}>Quarterly reassessment is scheduled</li>
          <li style={styles.listItem}>The team understands the monitoring requirements</li>
        </ul>
        <h4 style={styles.subheading}>Red Zone Projects</h4>
        <p style={styles.paragraph}>
          These require SWAT team review first, then executive approval. Your role: ensure the 
          project goes through proper channels and don't approve until SWAT signs off.
        </p>
        <div style={styles.tip}>
          <span style={styles.tipIcon}>💡</span>
          <div style={styles.tipContent}>
            <strong>Pro Tip:</strong> If you're unsure about a project's risk level, ask for a 
            SWAT consultation. It's better to over-escalate than under-escalate.
          </div>
        </div>
      </>
    ),
  },
  {
    id: 4,
    title: "When to Escalate",
    content: (
      <>
        <p style={styles.paragraph}>
          Not every decision needs to go to SWAT, but some definitely should. Here's your guide.
        </p>
        <h4 style={styles.subheading}>Always Escalate When:</h4>
        <ul style={styles.list}>
          <li style={styles.listItem}>The AI accesses <strong>Critical (Level 5)</strong> data</li>
          <li style={styles.listItem}>The AI can take <strong>autonomous actions</strong> affecting customers or finances</li>
          <li style={styles.listItem}>The AI is <strong>customer-facing</strong> with high visibility</li>
          <li style={styles.listItem}>You're <strong>unsure</strong> about the risk level</li>
          <li style={styles.listItem}>The project is <strong>novel</strong> or uses new AI capabilities</li>
        </ul>
        <h4 style={styles.subheading}>Escalation Process</h4>
        <ol style={styles.list}>
          <li style={styles.listItem}>Complete the standard SaferAI assessment</li>
          <li style={styles.listItem}>Document your specific concerns</li>
          <li style={styles.listItem}>Contact SWAT at gnss-swat@amazon.com</li>
          <li style={styles.listItem}>Wait for SWAT review before proceeding</li>
        </ol>
        <div style={{ ...styles.zoneCard, background: "#FEF2F2", border: "1px solid #FECACA" }}>
          <h4 style={{ ...styles.zoneTitle, color: "#DC2626" }}>
            <span>⚠️</span> Red Flag Triggers
          </h4>
          <p style={{ color: "#991B1B" }}>
            If your team mentions any of these, escalate immediately: "It can send emails automatically," 
            "It accesses the production database," "It makes decisions without human review," 
            "We're not sure what data it can see."
          </p>
        </div>
      </>
    ),
  },
  {
    id: 5,
    title: "Questions to Ask Your Team",
    content: (
      <>
        <p style={styles.paragraph}>
          You don't need to understand the technical details, but you should ask these questions 
          to ensure your team has thought through security.
        </p>
        <h4 style={styles.subheading}>Before Development</h4>
        <ul style={styles.list}>
          <li style={styles.listItem}>"What's the worst thing this AI could do if it malfunctions?"</li>
          <li style={styles.listItem}>"What data does it need access to? Is that the minimum necessary?"</li>
          <li style={styles.listItem}>"Who will be using this? Internal only or customer-facing?"</li>
        </ul>
        <h4 style={styles.subheading}>Before Deployment</h4>
        <ul style={styles.list}>
          <li style={styles.listItem}>"Has the SaferAI assessment been completed? What zone are we in?"</li>
          <li style={styles.listItem}>"What controls are in place? How do we monitor for issues?"</li>
          <li style={styles.listItem}>"What's our rollback plan if something goes wrong?"</li>
        </ul>
        <h4 style={styles.subheading}>Ongoing</h4>
        <ul style={styles.list}>
          <li style={styles.listItem}>"When was the last reassessment? Are we still in the same zone?"</li>
          <li style={styles.listItem}>"Have there been any incidents or near-misses?"</li>
          <li style={styles.listItem}>"Has anything changed that would affect our risk profile?"</li>
        </ul>
        <div style={{ ...styles.tip, background: "#DCFCE7", borderColor: "#86EFAC" }}>
          <span style={styles.tipIcon}>✅</span>
          <div style={{ ...styles.tipContent, color: "#166534" }}>
            <strong>You've completed the Leader Path!</strong> You now understand risk zones, 
            your approval responsibilities, and the right questions to ask your team.
          </div>
        </div>
      </>
    ),
  },
];

export default function LeaderPath() {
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
            <span>Leader</span>
          </div>
          <div style={styles.heroTop}>
            <span style={styles.heroIcon}>👔</span>
            <h1 style={styles.heroTitle}>Leader Path</h1>
          </div>
          <p style={styles.heroDesc}>
            Strategic guidance for managers and executives overseeing AI projects.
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
                        background: "#8B5CF6",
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
