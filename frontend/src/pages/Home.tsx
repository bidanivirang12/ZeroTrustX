import React from 'react';
import { Link } from 'react-router-dom';
import Dashboard from '../components/Dashboard';

const Home: React.FC = () => {
    return (
        <main style={homeStyle}>
            <section style={heroStyle}>
                <div>
                    <h1>ZeroTrustX</h1>
                    <p>Enterprise-grade fintech security and trust intelligence platform.</p>
                    <p>Real-time fraud detection. Adaptive trust scoring. Autonomous decisioning.</p>
                    <div style={heroCtaGroup}>
                        <Link to="/dashboard" style={primaryButton}>View Dashboard</Link>
                        <Link to="/demo" style={secondaryButton}>Launch Demo</Link>
                    </div>
                </div>
                <div style={heroStats}> 
                    <div style={statCard}><strong>99.97%</strong> Detection accuracy</div>
                    <div style={statCard}><strong>0.8s</strong> Avg. decision latency</div>
                    <div style={statCard}><strong>24/7</strong> threat coverage</div>
                </div>
            </section>

            <section style={featureGrid}>
                <div style={featureCard}>
                    <h3>Intelligent Fraud Analytics</h3>
                    <p>Deep learning models and behavior graphs detect abnormal patterns instantly.</p>
                </div>
                <div style={featureCard}>
                    <h3>Trust Score Engine</h3>
                    <p>Comprehensive scoring based on core banking signals and risk indicators.</p>
                </div>
                <div style={featureCard}>
                    <h3>Audit & Compliance</h3>
                    <p>Fully traceable decisions with explainable risk factors for regulators.</p>
                </div>
            </section>
        </main>
    );
};

const homeStyle: React.CSSProperties = {
    backgroundColor: '#070f2b',
    minHeight: '100vh',
    color: '#f2f5fa',
    padding: '50px',
    fontFamily: 'Inter, system-ui, -apple-system, Segoe UI, sans-serif',
};

const heroStyle: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '24px',
    alignItems: 'center',
    marginBottom: '40px',
    padding: '36px',
    borderRadius: '18px',
    background: 'radial-gradient(circle at top right, rgba(9,32,95,0.8), #070f2b 60%)',
    border: '1px solid rgba(133, 176, 255, 0.18)',
};

const heroCtaGroup: React.CSSProperties = {
    marginTop: '24px',
    display: 'flex',
    gap: '14px',
};

const primaryButton: React.CSSProperties = {
    backgroundColor: '#1bbc9b',
    color: '#062a3d',
    border: 'none',
    borderRadius: '8px',
    padding: '12px 26px',
    textTransform: 'uppercase',
    letterSpacing: '0.06em',
    fontWeight: 700,
    textDecoration: 'none',
};

const secondaryButton: React.CSSProperties = {
    backgroundColor: 'transparent',
    color: '#a7d5ff',
    border: '1px solid #3b77cc',
    borderRadius: '8px',
    padding: '12px 26px',
    textTransform: 'uppercase',
    letterSpacing: '0.06em',
    fontWeight: 700,
    textDecoration: 'none',
};

const heroStats: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
};

const statCard: React.CSSProperties = {
    backgroundColor: '#0d1f4f',
    padding: '14px',
    borderRadius: '8px',
    border: '1px solid rgba(79, 148, 255, 0.24)',
    fontWeight: 600,
    color: '#e1efff',
};

const featureGrid: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
    gap: '18px',
};

const featureCard: React.CSSProperties = {
    backgroundColor: '#101e48',
    borderRadius: '12px',
    padding: '22px',
    border: '1px solid rgba(164, 197, 255, 0.2)',
    boxShadow: '0 14px 32px rgba(6, 20, 56, 0.3)',
};

export default Home;