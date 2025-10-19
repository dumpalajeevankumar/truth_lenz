import React from 'react';

// --- SVG Icons ---
const BrainIcon = ({ size = 32, color = '#22d3ee' }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-2.5 2.5h-1A2.5 2.5 0 0 1 6 19.5v-15A2.5 2.5 0 0 1 8.5 2h1Z" />
    <path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 2.5 2.5h1A2.5 2.5 0 0 0 18 19.5v-15A2.5 2.5 0 0 0 15.5 2h-1Z" />
  </svg>
);

const ShieldIcon = ({ size = 32, color = '#22d3ee' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
  </svg>
);

const ChatIcon = ({ size = 32, color = '#22d3ee' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
  </svg>
);

const FeedsIcon = ({ size = 32, color = '#22d3ee' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 11a9 9 0 0 1 9 9"></path>
    <path d="M4 4a16 16 0 0 1 16 16"></path>
    <circle cx="5" cy="19" r="1"></circle>
  </svg>
);

const SettingsIcon = ({ size = 32, color = '#22d3ee' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19.14,12.94a4,4,0,0,0-4.14-4.14l-1.14-.29a1.76,1.76,0,0,1-1.4-1.4l-.29-1.14a4,4,0,0,0-7.46,0l-.29,1.14a1.76,1.76,0,0,1-1.4,1.4l-1.14.29a4,4,0,0,0,0,7.46l1.14.29a1.76,1.76,0,0,1,1.4,1.4l.29,1.14a4,4,0,0,0,7.46,0l.29-1.14a1.76,1.76,0,0,1,1.4-1.4l1.14-.29A4,4,0,0,0,19.14,12.94Z"></path>
    <circle cx="12" cy="12" r="3"></circle>
  </svg>
);

export default function Dashboard() {
  const styles = {
    container: {
      minHeight: '100vh',
      width: '100vw',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'flex-start',
      padding: '2rem',
      background: 'linear-gradient(135deg, #0f172a 0%, #082f49 100%)',
      fontFamily: "'Inter', sans-serif",
      color: '#e2e8f0',
    },
    card: {
      width: '100%',
      maxWidth: '1400px',
      minHeight: '90vh',
      background: 'rgba(15,23,42,0.95)',
      backdropFilter: 'blur(12px)',
      borderRadius: '24px',
      border: '1px solid rgba(56,189,248,0.2)',
      padding: '3rem 4rem',
      display: 'flex',
      flexDirection: 'column',
      gap: '3rem',
      boxShadow: '0 10px 40px rgba(0,0,0,0.4)',
    },
    header: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      flexWrap: 'wrap',
      borderBottom: '1px solid rgba(56,189,248,0.2)',
      paddingBottom: '1rem',
    },
    logoContainer: { display: 'flex', alignItems: 'center', gap: '12px' },
    logoText: { fontSize: '0.8rem', fontWeight: 'bold', textTransform: 'uppercase', margin: 0 },
    logoSubText: { fontSize: '0.7rem', color: '#94a3b8', margin: 0 },
    nav: { display: 'flex', gap: '2rem', flexWrap: 'wrap' },
    navLink: { color: '#e2e8f0', textDecoration: 'none', fontSize: '0.9rem', fontWeight: '500', transition: 'color 0.3s' },
    heroSection: { textAlign: 'center', marginBottom: '3rem' },
    heroTitle: { fontSize: '3rem', fontWeight: 'bold', color: '#f0f9ff', margin: '0 0 1rem 0' },
    heroSubTitle: { fontSize: '1.2rem', color: '#94a3b8', maxWidth: '800px', margin: '0 auto 2rem auto' },
    buttonGroup: { display: 'flex', justifyContent: 'center', gap: '1.5rem', flexWrap: 'wrap' },
    primaryButton: { background: 'linear-gradient(to right, #22d3ee, #0ea5e9)', color: '#fff', border: 'none', padding: '12px 24px', borderRadius: '9999px', cursor: 'pointer', fontWeight: '600', transition: 'all 0.3s', boxShadow: '0 0 15px rgba(34,211,238,0.3)' },
    secondaryButton: { background: 'rgba(30,41,59,0.5)', color: '#e2e8f0', border: '1px solid #334155', padding: '12px 24px', borderRadius: '9999px', cursor: 'pointer', fontWeight: '600', transition: 'all 0.3s' },
    featuresGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '2rem' },
    featureCard: { background: 'rgba(30,41,59,0.7)', border: '1px solid #334155', borderRadius: '16px', padding: '2rem', textAlign: 'center', cursor: 'pointer', transition: 'all 0.3s' },
    featureTitle: { marginTop: '1rem', fontWeight: '600', color: '#f0f9ff' },
    footer: { display: 'flex', justifyContent: 'center', gap: '2rem', paddingTop: '1.5rem', borderTop: '1px solid rgba(56,189,248,0.2)', fontSize: '0.9rem', flexWrap: 'wrap', flexDirection: 'row' },
    footerLink: { color: '#22d3ee', textDecoration: 'none', transition: 'color 0.3s', fontWeight: '500' },
  };

  return (
    <div style={styles.container}>
      <main style={styles.card}>
        {/* Header */}
        <header style={styles.header}>
          <div style={styles.logoContainer}>
            <BrainIcon size={36} />
            <div>
              <h1 style={styles.logoText}>Agentic AI</h1>
              <p style={styles.logoSubText}>Misinformation System</p>
            </div>
          </div>
          <nav style={styles.nav}>
            <a href="#verify" style={{ ...styles.navLink, color: '#22d3ee' }}>Verify</a>
            <a href="#feeds" style={styles.navLink}>Feeds</a>
            <a href="#factbot" style={styles.navLink}>FactBot</a>
            <a href="#admin" style={styles.navLink}>Admin</a>
          </nav>
        </header>

        {/* Hero Section */}
        <section style={styles.heroSection}>
          <h2 style={styles.heroTitle}>COMBAT MISINFORMATION WITH AI</h2>
          <p style={styles.heroSubTitle}>
            Our AI-powered platform helps you discover and combat fake news across multiple platforms.
          </p>
          <div style={styles.buttonGroup}>
            <button style={styles.primaryButton}>VERIFY A LINK</button>
            <button style={styles.secondaryButton}>EXPLORE VERIFIED FEEDS</button>
          </div>
        </section>

        {/* Features Section */}
        <section style={styles.featuresGrid}>
          <div style={styles.featureCard}>
            <ShieldIcon />
            <p style={styles.featureTitle}>Verify Links</p>
          </div>
          <div style={styles.featureCard}>
            <ChatIcon />
            <p style={styles.featureTitle}>FactBot</p>
          </div>
          <div style={styles.featureCard}>
            <FeedsIcon />
            <p style={styles.featureTitle}>Multi-Platform Feeds</p>
          </div>
          <div style={styles.featureCard}>
            <SettingsIcon />
            <p style={styles.featureTitle}>Admin Control</p>
          </div>
        </section>

        {/* Footer */}
        <footer style={styles.footer}>
          <a href="#about" style={styles.footerLink}>About</a>
          <a href="#contact" style={styles.footerLink}>Contact</a>
          <a href="#privacy" style={styles.footerLink}>Privacy Policy</a>
        </footer>
      </main>
    </div>
  );
}

