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
    maxWidth: "800px",
    margin: "0 auto",
  },
  searchBox: {
    marginBottom: "2rem",
  },
  searchInput: {
    width: "100%",
    padding: "1rem 1rem 1rem 3rem",
    border: "1px solid #e2e8f0",
    borderRadius: "0.75rem",
    fontSize: "1rem",
    outline: "none",
    transition: "border-color 0.2s",
  },
  faqItem: {
    background: "#fff",
    border: "1px solid #e2e8f0",
    borderRadius: "0.75rem",
    marginBottom: "0.75rem",
    overflow: "hidden",
  },
  faqQuestion: {
    width: "100%",
    padding: "1.25rem",
    background: "none",
    border: "none",
    textAlign: "left" as const,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    fontWeight: 500,
    fontSize: "1rem",
    color: "#1a1a2e",
    cursor: "pointer",
  },
  faqAnswer: {
    padding: "0 1.25rem 1.25rem",
    color: "#64748b",
    lineHeight: 1.7,
    borderTop: "1px solid #f1f5f9",
    paddingTop: "1rem",
  },
};

const faqs = [
  {
    question: "What is SaferAI?",
    answer: "SaferAI is a comprehensive security assessment platform designed to help developers build and deploy AI agents securely. It evaluates AI systems through prompt security audits, risk scoring, and provides guidance on data classification and platform selection.",
  },
  {
    question: "What is a Prompt Security Audit?",
    answer: "A Prompt Security Audit analyzes your AI's system prompt across 5 key categories: Instruction Integrity, Data Handling, Output Accuracy, Action Boundaries, and Clarity & Structure. It identifies strengths, weaknesses, and provides actionable enhancement recommendations.",
  },
  {
    question: "How is the risk score calculated?",
    answer: "The risk score is calculated by evaluating your AI across 8 categories: Data Sensitivity, System Access, Output Visibility, Automation Level, User Base, Integration Depth, Error Impact, and Reversibility. Each category contributes up to 5 points for a maximum score of 40.",
  },
  {
    question: "What are the three risk zones?",
    answer: "Green Zone (0-15 points): Low risk with standard controls. Amber Zone (16-25 points): Moderate risk requiring enhanced controls and manager approval. Red Zone (26-40 points): High risk requiring SWAT team review and executive approval.",
  },
  {
    question: "Which platform should I use for my AI?",
    answer: "Platform selection depends on your data classification level. Party Rock: Public data only (Level 1). Amazon Q/Mentor: Up to Confidential (Level 3). Bedrock: Up to Highly Confidential (Level 4). Critical data (Level 5) requires special SWAT approval.",
  },
  {
    question: "What is the SWAT team?",
    answer: "SWAT (Security Workspace and Access Team) is the specialized security team that reviews high-risk AI projects. They provide guidance, conduct deep-dive assessments, and approve Red Zone projects before deployment.",
  },
  {
    question: "How often should I reassess my AI?",
    answer: "Green Zone: Annual review. Amber Zone: Quarterly review. Red Zone: Monthly reassessment with continuous monitoring. Additionally, reassess whenever your AI's capabilities, data access, or user base changes significantly.",
  },
  {
    question: "What are the 5 evaluation categories in a Prompt Security Audit?",
    answer: "1) Instruction Integrity - protection against manipulation. 2) Data Handling - data protection guidance. 3) Output Accuracy - preventing fabrication. 4) Action Boundaries - safe operational limits. 5) Clarity & Structure - clear AI behavior guidelines.",
  },
  {
    question: "How do I contact the SWAT team?",
    answer: "You can reach the SWAT team through the internal ticketing system or by emailing swat-team@amazon.com. Include your project name, assessment ID, and specific questions.",
  },
];

export default function FAQ() {
  const [searchTerm, setSearchTerm] = useState("");
  const [openItems, setOpenItems] = useState<Set<number>>(new Set([0]));

  const filteredFaqs = faqs.filter(
    (faq) =>
      faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleItem = (index: number) => {
    const newOpen = new Set(openItems);
    if (newOpen.has(index)) {
      newOpen.delete(index);
    } else {
      newOpen.add(index);
    }
    setOpenItems(newOpen);
  };

  return (
    <>
      {/* Hero */}
      <section style={styles.hero}>
        <h1 style={styles.heroTitle}>Frequently Asked Questions</h1>
        <p style={styles.heroSubtitle}>
          Find answers to common questions about SaferAI assessments, risk scoring, 
          and security best practices.
        </p>
      </section>

      {/* FAQ Section */}
      <section style={styles.section}>
        {/* Search */}
        <div style={styles.searchBox}>
          <div style={{ position: "relative" }}>
            <svg 
              width="20" 
              height="20" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="#94a3b8" 
              strokeWidth="2"
              style={{ position: "absolute", left: "1rem", top: "50%", transform: "translateY(-50%)" }}
            >
              <circle cx="11" cy="11" r="8"/>
              <path d="m21 21-4.3-4.3"/>
            </svg>
            <input
              type="text"
              placeholder="Search questions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={styles.searchInput}
              onFocus={(e) => e.target.style.borderColor = "#f59e0b"}
              onBlur={(e) => e.target.style.borderColor = "#e2e8f0"}
            />
          </div>
        </div>

        {/* FAQ Items */}
        {filteredFaqs.map((faq, index) => {
          const isOpen = openItems.has(index);
          return (
            <div key={index} style={styles.faqItem}>
              <button
                style={styles.faqQuestion}
                onClick={() => toggleItem(index)}
              >
                {faq.question}
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#64748b"
                  strokeWidth="2"
                  style={{ 
                    transform: isOpen ? "rotate(180deg)" : "rotate(0)", 
                    transition: "transform 0.2s",
                    flexShrink: 0,
                  }}
                >
                  <path d="m6 9 6 6 6-6"/>
                </svg>
              </button>
              {isOpen && (
                <div style={styles.faqAnswer}>
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}

        {filteredFaqs.length === 0 && (
          <div style={{ textAlign: "center", padding: "2rem", color: "#64748b" }}>
            No questions found matching "{searchTerm}"
          </div>
        )}
      </section>
    </>
  );
}
