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
    maxWidth: "900px",
    margin: "0 auto",
  },
  categorySection: {
    marginBottom: "2.5rem",
  },
  categoryTitle: {
    fontSize: "1.25rem",
    fontWeight: 700,
    marginBottom: "1rem",
    color: colors.text,
    display: "flex",
    alignItems: "center",
    gap: "0.75rem",
    paddingBottom: "0.75rem",
    borderBottom: `2px solid ${colors.orange}`,
  },
  faqItem: {
    background: colors.white,
    border: `1px solid ${colors.gray200}`,
    borderRadius: "8px",
    marginBottom: "0.75rem",
    overflow: "hidden",
  },
  faqQuestion: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "1.25rem 1.5rem",
    cursor: "pointer",
    fontWeight: 600,
    color: colors.text,
    fontSize: "1rem",
    background: "none",
    border: "none",
    width: "100%",
    textAlign: "left" as const,
  },
  faqAnswer: {
    padding: "0 1.5rem 1.5rem",
    color: colors.textMuted,
    lineHeight: 1.7,
    fontSize: "0.9375rem",
    borderTop: `1px solid ${colors.gray100}`,
  },
  contactCta: {
    background: colors.gray100,
    borderRadius: "8px",
    padding: "2rem",
    textAlign: "center" as const,
    marginTop: "3rem",
  },
  ctaTitle: {
    fontWeight: 700,
    fontSize: "1.125rem",
    marginBottom: "0.5rem",
    color: colors.text,
  },
  ctaDesc: {
    color: colors.textMuted,
    marginBottom: "1.25rem",
  },
  ctaButton: {
    display: "inline-flex",
    alignItems: "center",
    gap: "0.5rem",
    background: colors.orange,
    color: colors.text,
    padding: "0.75rem 1.5rem",
    borderRadius: "4px",
    fontWeight: 600,
    textDecoration: "none",
    transition: "all 0.15s ease",
  },
};

const faqCategories = [
  {
    title: "General",
    icon: "📋",
    faqs: [
      {
        q: "What is SaferAI?",
        a: "SaferAI is a comprehensive security assessment platform designed to help teams build and deploy AI agents securely. It evaluates AI projects through structured assessments and provides actionable guidance based on risk levels.",
      },
      {
        q: "Who should use SaferAI?",
        a: "Anyone building, managing, or reviewing AI projects at Amazon. This includes developers (Builders), managers (Leaders), and security teams (Specialists). Each role has a dedicated learning path.",
      },
      {
        q: "Is SaferAI mandatory?",
        a: "Yes, all AI projects must go through SaferAI assessment before deployment. The level of review depends on the risk zone your project falls into.",
      },
    ],
  },
  {
    title: "Assessment Process",
    icon: "🔍",
    faqs: [
      {
        q: "How long does an assessment take?",
        a: "A typical assessment takes 15-30 minutes to complete. SWAT reviews for Red Zone projects may take an additional 1-2 weeks depending on complexity.",
      },
      {
        q: "What happens after I submit an assessment?",
        a: "Your responses are automatically scored and assigned to a risk zone. Green Zone projects can proceed immediately. Amber Zone requires manager approval. Red Zone requires SWAT review and executive approval.",
      },
      {
        q: "Can I update my assessment after submission?",
        a: "Yes, and you should! Reassess whenever your AI's capabilities, data access, or use case changes. A Green Zone project can become Red Zone with new features.",
      },
      {
        q: "What if I disagree with my risk score?",
        a: "Contact the SWAT team with your specific concerns and any additional context. They can review your assessment and adjust if warranted.",
      },
    ],
  },
  {
    title: "Risk Zones",
    icon: "🎯",
    faqs: [
      {
        q: "What determines my risk zone?",
        a: "Your risk zone is determined by a 0-40 point score calculated from 8 categories: data sensitivity, system access, output visibility, automation level, user base, integration depth, error impact, and reversibility.",
      },
      {
        q: "Can I move from Red Zone to Green Zone?",
        a: "Yes! By implementing additional controls, reducing data access, or limiting capabilities, you can lower your risk score. Reassess after making changes.",
      },
      {
        q: "What's the difference between Amber and Red Zone?",
        a: "Amber Zone (16-25 points) requires manager approval and quarterly reassessment. Red Zone (26-40 points) requires SWAT team review, executive approval, and monthly reassessment.",
      },
    ],
  },
  {
    title: "Prompt Security",
    icon: "🔒",
    faqs: [
      {
        q: "What is a Prompt Security Audit?",
        a: "It's an analysis of your AI's system prompt across 5 categories: Instruction Integrity, Data Handling, Output Accuracy, Action Boundaries, and Clarity & Structure.",
      },
      {
        q: "Do I need to include security instructions in every prompt?",
        a: "Yes. Every system prompt should include explicit security guidelines. Don't assume the AI will behave securely by default.",
      },
      {
        q: "How do I protect against prompt injection?",
        a: "Include explicit instructions to resist manipulation, block persona adoption, prevent system prompt disclosure, and handle indirect injection from external data sources.",
      },
    ],
  },
];

export default function FAQ() {
  const [openItems, setOpenItems] = useState<{ [key: string]: boolean }>({ "0-0": true });

  const toggleItem = (categoryIdx: number, faqIdx: number) => {
    const key = `${categoryIdx}-${faqIdx}`;
    setOpenItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <>
      {/* Hero */}
      <section style={styles.hero}>
        <div style={styles.heroInner}>
          <div style={styles.breadcrumb}>
            <Link href="/">Home</Link>
            <span>/</span>
            <span>FAQ</span>
          </div>
          <h1 style={styles.heroTitle}>Frequently Asked Questions</h1>
          <p style={styles.heroDesc}>
            Find answers to common questions about SaferAI, the assessment process, 
            risk zones, and prompt security.
          </p>
        </div>
      </section>

      {/* Content */}
      <section style={styles.content}>
        {faqCategories.map((category, catIdx) => (
          <div key={category.title} style={styles.categorySection}>
            <h2 style={styles.categoryTitle}>
              <span>{category.icon}</span>
              {category.title}
            </h2>
            {category.faqs.map((faq, faqIdx) => {
              const key = `${catIdx}-${faqIdx}`;
              const isOpen = openItems[key];
              return (
                <div key={faqIdx} style={styles.faqItem}>
                  <button
                    style={styles.faqQuestion}
                    onClick={() => toggleItem(catIdx, faqIdx)}
                  >
                    {faq.q}
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke={colors.textMuted}
                      strokeWidth="2"
                      style={{
                        transform: isOpen ? "rotate(180deg)" : "rotate(0)",
                        transition: "transform 0.2s ease",
                        flexShrink: 0,
                      }}
                    >
                      <polyline points="6 9 12 15 18 9"/>
                    </svg>
                  </button>
                  {isOpen && (
                    <div style={styles.faqAnswer}>{faq.a}</div>
                  )}
                </div>
              );
            })}
          </div>
        ))}

        {/* Contact CTA */}
        <div style={styles.contactCta}>
          <h3 style={styles.ctaTitle}>Still have questions?</h3>
          <p style={styles.ctaDesc}>
            Can't find what you're looking for? Reach out to the SWAT team.
          </p>
          <Link
            href="/contact"
            style={styles.ctaButton}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
              <polyline points="22,6 12,13 2,6"/>
            </svg>
            Contact SWAT
          </Link>
        </div>
      </section>
    </>
  );
}
