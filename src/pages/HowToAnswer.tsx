import { Link } from "wouter";
import { colors } from "../components/Layout";
import { useState } from "react";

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
  principlesGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "1.5rem",
    marginBottom: "3rem",
  },
  principleCard: {
    background: colors.white,
    border: `1px solid ${colors.gray200}`,
    borderRadius: "8px",
    padding: "1.5rem",
    textAlign: "center" as const,
  },
  principleIcon: {
    width: "48px",
    height: "48px",
    borderRadius: "12px",
    background: `${colors.orange}15`,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "0 auto 1rem",
    fontSize: "1.5rem",
  },
  principleTitle: {
    fontWeight: 700,
    marginBottom: "0.5rem",
    color: colors.text,
  },
  principleDesc: {
    color: colors.textMuted,
    fontSize: "0.9375rem",
    lineHeight: 1.6,
  },
  questionCard: {
    background: colors.white,
    border: `1px solid ${colors.gray200}`,
    borderRadius: "8px",
    marginBottom: "1rem",
    overflow: "hidden",
  },
  questionHeader: {
    padding: "1.25rem 1.5rem",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    cursor: "pointer",
    background: "transparent",
    border: "none",
    width: "100%",
    textAlign: "left" as const,
  },
  questionTitle: {
    fontWeight: 600,
    color: colors.text,
    fontSize: "1rem",
  },
  questionCategory: {
    fontSize: "0.75rem",
    fontWeight: 600,
    color: colors.orange,
    textTransform: "uppercase" as const,
    letterSpacing: "0.5px",
    marginBottom: "0.25rem",
  },
  questionBody: {
    padding: "0 1.5rem 1.5rem",
    borderTop: `1px solid ${colors.gray100}`,
  },
  answerSection: {
    marginTop: "1rem",
  },
  answerLabel: {
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
    fontWeight: 600,
    fontSize: "0.875rem",
    marginBottom: "0.5rem",
  },
  answerBad: {
    background: "#FEF2F2",
    border: "1px solid #FECACA",
    borderRadius: "6px",
    padding: "0.875rem 1rem",
    marginBottom: "0.75rem",
    color: "#991B1B",
    fontSize: "0.9375rem",
  },
  answerGood: {
    background: "#F0FDF4",
    border: "1px solid #BBF7D0",
    borderRadius: "6px",
    padding: "0.875rem 1rem",
    color: "#166534",
    fontSize: "0.9375rem",
  },
  whyMatters: {
    background: colors.gray100,
    borderRadius: "6px",
    padding: "1rem",
    marginTop: "1rem",
    fontSize: "0.875rem",
    color: colors.textMuted,
    lineHeight: 1.6,
  },
};

const principles = [
  {
    icon: "🎯",
    title: "Be Specific",
    desc: "Vague answers lead to inaccurate risk scores. Provide concrete details about data, systems, and capabilities.",
  },
  {
    icon: "✅",
    title: "Be Honest",
    desc: "Over-reporting is better than under-reporting. The assessment helps you, not catches you.",
  },
  {
    icon: "📋",
    title: "Be Complete",
    desc: "Don't skip questions or answer 'N/A' without explanation. Every detail matters for accurate assessment.",
  },
];

const questions = [
  {
    category: "Data Sensitivity",
    question: "What data does your AI access?",
    bad: "Customer data",
    good: "Customer names, email addresses, and order history from the CRM database. No payment information, SSNs, or passwords.",
    why: "Specific data types help determine the exact classification level and required controls. 'Customer data' could mean anything from public reviews to credit card numbers.",
  },
  {
    category: "Data Sensitivity",
    question: "What is the classification level of the data?",
    bad: "Confidential",
    good: "Level 3 (Confidential) - includes internal business metrics and customer contact information. No Level 4 or 5 data.",
    why: "Explicitly stating what levels are NOT accessed is as important as what IS accessed. It shows you've thought through the data landscape.",
  },
  {
    category: "System Access",
    question: "What systems does your AI connect to?",
    bad: "Internal systems",
    good: "Read-only access to the CRM API (Salesforce) and the product catalog database. No write access to any system.",
    why: "Naming specific systems and access levels (read vs. write) allows accurate risk assessment. 'Internal systems' could mean anything.",
  },
  {
    category: "Automation",
    question: "Can your AI take autonomous actions?",
    bad: "Sometimes",
    good: "Yes - it can send email notifications to customers. All emails are templated and require human approval before sending. It cannot modify customer accounts or process transactions.",
    why: "Autonomous actions are a key risk factor. Specifying what actions are possible AND what controls exist (like human approval) is critical.",
  },
  {
    category: "Output Visibility",
    question: "Who can see the AI's outputs?",
    bad: "Internal users",
    good: "Customer service representatives (approximately 50 users) via the internal support dashboard. Outputs are not visible to customers or external parties.",
    why: "User count and type affect risk. 50 trained internal users is very different from 50,000 external customers.",
  },
  {
    category: "Platform",
    question: "What platform is your AI built on?",
    bad: "AWS",
    good: "Built on Amazon Bedrock using Claude Sonnet. Deployed as a Lambda function with API Gateway. All data stays within our AWS account.",
    why: "Platform choice affects security posture. Approved platforms like Bedrock have built-in guardrails. Custom deployments need more scrutiny.",
  },
];

export default function HowToAnswer() {
  const [openQuestion, setOpenQuestion] = useState<number | null>(0);

  return (
    <>
      {/* Hero */}
      <section style={styles.hero}>
        <div style={styles.heroInner}>
          <div style={styles.breadcrumb}>
            <Link href="/">Home</Link>
            <span>/</span>
            <span>How to Answer</span>
          </div>
          <h1 style={styles.heroTitle}>How to Answer Assessment Questions</h1>
          <p style={styles.heroDesc}>
            Your answers directly impact your risk score. Learn how to provide 
            accurate, detailed responses that lead to appropriate security controls.
          </p>
        </div>
      </section>

      {/* Content */}
      <section style={styles.content}>
        {/* Principles */}
        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={colors.orange} strokeWidth="2">
              <path d="M12 2L2 7l10 5 10-5-10-5z"/>
              <path d="M2 17l10 5 10-5"/>
              <path d="M2 12l10 5 10-5"/>
            </svg>
            The Three Principles
          </h2>
          <div style={styles.principlesGrid}>
            {principles.map((p) => (
              <div key={p.title} style={styles.principleCard}>
                <div style={styles.principleIcon}>{p.icon}</div>
                <h3 style={styles.principleTitle}>{p.title}</h3>
                <p style={styles.principleDesc}>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Question Examples */}
        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={colors.orange} strokeWidth="2">
              <circle cx="12" cy="12" r="10"/>
              <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/>
              <path d="M12 17h.01"/>
            </svg>
            Question-by-Question Guide
          </h2>
          {questions.map((q, idx) => (
            <div key={idx} style={styles.questionCard}>
              <button
                style={styles.questionHeader}
                onClick={() => setOpenQuestion(openQuestion === idx ? null : idx)}
              >
                <div>
                  <div style={styles.questionCategory}>{q.category}</div>
                  <div style={styles.questionTitle}>{q.question}</div>
                </div>
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke={colors.textMuted}
                  strokeWidth="2"
                  style={{
                    transform: openQuestion === idx ? "rotate(180deg)" : "rotate(0)",
                    transition: "transform 0.2s ease",
                  }}
                >
                  <polyline points="6 9 12 15 18 9"/>
                </svg>
              </button>
              {openQuestion === idx && (
                <div style={styles.questionBody}>
                  <div style={styles.answerSection}>
                    <div style={{ ...styles.answerLabel, color: "#DC2626" }}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#DC2626" strokeWidth="2">
                        <circle cx="12" cy="12" r="10"/>
                        <line x1="15" y1="9" x2="9" y2="15"/>
                        <line x1="9" y1="9" x2="15" y2="15"/>
                      </svg>
                      Bad Answer
                    </div>
                    <div style={styles.answerBad}>{q.bad}</div>
                  </div>
                  <div style={styles.answerSection}>
                    <div style={{ ...styles.answerLabel, color: "#16A34A" }}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#16A34A" strokeWidth="2">
                        <circle cx="12" cy="12" r="10"/>
                        <polyline points="16 10 11 15 8 12"/>
                      </svg>
                      Good Answer
                    </div>
                    <div style={styles.answerGood}>{q.good}</div>
                  </div>
                  <div style={styles.whyMatters}>
                    <strong>Why it matters:</strong> {q.why}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
