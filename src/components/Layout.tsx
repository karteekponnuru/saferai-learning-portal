import { Link, useLocation } from "wouter";
import { ReactNode, useState } from "react";

const styles = {
  header: {
    background: "#0f172a",
    padding: "1rem 0",
    position: "sticky" as const,
    top: 0,
    zIndex: 100,
  },
  headerContainer: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "0 1.5rem",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  },
  logo: {
    display: "flex",
    alignItems: "center",
    gap: "0.75rem",
    color: "#fff",
    fontWeight: 700,
    fontSize: "1.25rem",
  },
  logoIcon: {
    width: "2rem",
    height: "2rem",
    background: "linear-gradient(135deg, #f59e0b, #d97706)",
    borderRadius: "0.5rem",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  nav: {
    display: "flex",
    gap: "0.5rem",
  },
  navLink: {
    padding: "0.5rem 1rem",
    borderRadius: "0.5rem",
    color: "#94a3b8",
    fontSize: "0.875rem",
    fontWeight: 500,
    transition: "all 0.2s",
  },
  navLinkActive: {
    background: "rgba(255,255,255,0.1)",
    color: "#fff",
  },
  mobileMenuBtn: {
    display: "none",
    background: "none",
    border: "none",
    color: "#fff",
    padding: "0.5rem",
  },
  footer: {
    background: "#0f172a",
    color: "#94a3b8",
    padding: "2rem 0",
    marginTop: "auto",
  },
  footerContainer: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "0 1.5rem",
    textAlign: "center" as const,
  },
};

const navItems = [
  { label: "Home", href: "/" },
  { label: "Prompt Security Audit", href: "/prompt-security-audit" },
  { label: "Risk Scoring", href: "/risk-scoring" },
  { label: "Data Classification", href: "/data-classification" },
  { label: "FAQ", href: "/faq" },
];

export default function Layout({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      {/* Header */}
      <header style={styles.header}>
        <div style={styles.headerContainer}>
          <Link href="/" style={styles.logo}>
            <div style={styles.logoIcon}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              </svg>
            </div>
            SaferAI
          </Link>

          {/* Desktop Nav */}
          <nav style={{ ...styles.nav, display: "flex" }}>
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                style={{
                  ...styles.navLink,
                  ...(location === item.href ? styles.navLinkActive : {}),
                }}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button
            style={{ ...styles.mobileMenuBtn, display: "none" }}
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 6h16M4 12h16M4 18h16"/>
            </svg>
          </button>
        </div>

        {/* Mobile Nav */}
        {mobileOpen && (
          <nav style={{ padding: "1rem 1.5rem", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                style={{
                  ...styles.navLink,
                  ...(location === item.href ? styles.navLinkActive : {}),
                }}
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        )}
      </header>

      {/* Main Content */}
      <main style={{ flex: 1 }}>{children}</main>

      {/* Footer */}
      <footer style={styles.footer}>
        <div style={styles.footerContainer}>
          <p style={{ marginBottom: "0.5rem" }}>
            © 2025 GNSS Security Workspace and Access Team. All rights reserved.
          </p>
          <p style={{ fontSize: "0.75rem", color: "#64748b" }}>
            SaferAI Learning Portal • Version 2.0
          </p>
        </div>
      </footer>
    </div>
  );
}
