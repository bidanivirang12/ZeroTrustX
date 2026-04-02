import React, { useEffect, useState } from 'react';
import { fetchTrustScore, fetchFraudHistory } from '../services/api';
import Dashboard from '../components/Dashboard';
import FraudInspector from '../components/FraudInspector';

const Demo: React.FC = () => {
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        const loadDemoData = async () => {
            try {
                await fetchTrustScore('demo-user');
                await fetchFraudHistory('demo-user');
            } catch (error) {
                console.error('Error loading demo data:', error);
            } finally {
                setLoading(false);
            }
        };

        loadDemoData();
    }, []);

    if (loading) {
        return <div style={demoStyle}><p>Preparing demo environment...</p></div>;
    }

    return (
        <div style={demoStyle}>
            <section style={demoHeader}>
                <h1>ZeroTrustX Live Demo</h1>
                <p>Visualizing risk signals and agent analytics in real time.</p>
            </section>
            <Dashboard />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                <FraudInspector />
                <AgentMonitor />
            </div>
        </div>
    );
};

const demoStyle: React.CSSProperties = {
    padding: '24px',
    backgroundColor: '#06123d',
    minHeight: '100vh',
    color: '#d7e4ff',
};

const demoHeader: React.CSSProperties = {
    borderBottom: '1px solid #2a4588',
    paddingBottom: '14px',
    marginBottom: '22px',
};

export default Demo;