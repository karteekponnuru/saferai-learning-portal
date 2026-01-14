import { Link, useLocation } from "wouter";
import { ReactNode } from "react";

// Amazon-inspired color palette
const colors = {
  orange: "#FF9900",
  orangeHover: "#FFa31a",
  navy: "#232F3E",
  navyLight: "#37475A",
  white: "#FFFFFF",
  gray100: "#F7F8F8",
  gray200: "#EAEDED",
  gray300: "#D5D9D9",
  text: "#0F1111",
  textMuted: "#565959",
  textLight: "#767676",
};

const styles = {
  // Header
  header: {
    background: colors.navy,
    position: "sticky" as const,
    top: 0,
    zIndex: 100,
    boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
  },
  headerTop: {
    maxWidth: "1400px",
    margin: "0 auto",
    padding: "0.75rem 1.5rem",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  },
  logo: {
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
    color: colors.white,
    fontWeight: 700,
    fontSize: "1.5rem",
    textDecoration: "none",
  },
  logoAccent: {
    color: colors.orange,
  },
  headerContact: {
    color: colors.white,
    fontSize: "0.875rem",
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
    opacity: 0.9,
  },
  // Navigation
  nav: {
    background: colors.navyLight,
    borderTop: `1px solid rgba(255,255,255,0.1)`,
  },
  navInner: {
    maxWidth: "1400px",
    margin: "0 auto",
    padding: "0 1.5rem",
    display: "flex",
    gap: "0",
  },
  navLink: {
    padding: "0.75rem 1rem",
    color: colors.white,
    fontSize: "0.875rem",
    fontWeight: 500,
    textDecoration: "none",
    borderBottom: "3px solid transparent",
    transition: "all 0.15s ease",
  },
  navLinkActive: {
    borderBottomColor: colors.orange,
    background: "rgba(255,255,255,0.05)",
  },
  // Main
  main: {
    minHeight: "calc(100vh - 200px)",
  },
  // Footer
  footer: {
    background: colors.navy,
    color: colors.white,
    marginTop: "auto",
  },
  footerTop: {
    background: colors.navyLight,
    padding: "1rem",
    textAlign: "center" as const,
  },
  footerTopLink: {
    color: colors.white,
    fontSize: "0.8125rem",
    cursor: "pointer",
  },
  footerMain: {
    maxWidth: "1400px",
    margin: "0 auto",
    padding: "2.5rem 1.5rem",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "2rem",
  },
  footerSection: {
    display: "flex",
    flexDirection: "column" as const,
    gap: "0.75rem",
  },
  footerTitle: {
    fontWeight: 700,
    fontSize: "1rem",
    marginBottom: "0.25rem",
  },
  footerLink: {
    color: colors.gray300,
    fontSize: "0.875rem",
    textDecoration: "none",
    transition: "color 0.15s",
  },
  footerBottom: {
    borderTop: `1px solid ${colors.navyLight}`,
    padding: "1.5rem",
    textAlign: "center" as const,
  },
  footerCopyright: {
    color: colors.gray300,
    fontSize: "0.75rem",
  },
};

const navItems = [
  { label: "Home", href: "/" },
  { label: "Learning Paths", href: "/paths" },
  { label: "Prompt Security", href: "/prompt-security" },
  { label: "Risk Scoring", href: "/risk-scoring" },
  { label: "How to Answer", href: "/how-to-answer" },
  { label: "Contact", href: "/contact" },
];

export default function Layout({ children }: { children: ReactNode }) {
  const [location] = useLocation();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", background: colors.white }}>
      {/* Header */}
      <header style={styles.header}>
        <div style={styles.headerTop}>
          <Link href="/" style={styles.logo}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={colors.orange} strokeWidth="2.5">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
            </svg>
            Safer<span style={styles.logoAccent}>AI</span>
          </Link>
          <div style={styles.headerContact}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
              <polyline points="22,6 12,13 2,6"/>
            </svg>
            gnss-swat@amazon.com
          </div>
        </div>
        <nav style={styles.nav}>
          <div style={styles.navInner}>
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                style={{
                  ...styles.navLink,
                  ...(location === item.href || (item.href !== "/" && location.startsWith(item.href)) 
                    ? styles.navLinkActive 
                    : {}),
                }}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main style={styles.main}>{children}</main>

      {/* Footer */}
      <footer style={styles.footer}>
        <div style={styles.footerTop} onClick={scrollToTop}>
          <span style={styles.footerTopLink}>Back to top</span>
        </div>
        <div style={styles.footerMain}>
          <div style={styles.footerSection}>
            <h4 style={styles.footerTitle}>Learning Paths</h4>
            <Link href="/paths/builder" style={styles.footerLink}>Builder Path</Link>
            <Link href="/paths/leader" style={styles.footerLink}>Leader Path</Link>
            <Link href="/paths/specialist" style={styles.footerLink}>Security Specialist</Link>
          </div>
          <div style={styles.footerSection}>
            <h4 style={styles.footerTitle}>Resources</h4>
            <Link href="/prompt-security" style={styles.footerLink}>Prompt Security Audit</Link>
            <Link href="/risk-scoring" style={styles.footerLink}>Risk Scoring</Link>
            <Link href="/how-to-answer" style={styles.footerLink}>How to Answer</Link>
          </div>
          <div style={styles.footerSection}>
            <h4 style={styles.footerTitle}>Support</h4>
            <Link href="/contact" style={styles.footerLink}>Contact SWAT Team</Link>
            <Link href="/faq" style={styles.footerLink}>FAQ</Link>
          </div>
          <div style={styles.footerSection}>
            <h4 style={styles.footerTitle}>About</h4>
            <span style={{ ...styles.footerLink, cursor: "default" }}>SaferAI v3.0</span>
            <span style={{ ...styles.footerLink, cursor: "default" }}>GNSS Security Team</span>
          </div>
        </div>
        <div style={styles.footerBottom}>
          <p style={styles.footerCopyright}>
            © 2025 GNSS Security Workspace and Access Team. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

export { colors };
