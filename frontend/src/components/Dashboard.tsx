import React, { useEffect, useState } from 'react';
import { fetchTrustScore } from '../services/api';
import TrustScoreWidget from './TrustScoreWidget';
import FraudInspector from './FraudInspector';
import AgentMonitor from './AgentMonitor';

interface TrustScoreResponse {
    trustScore: number;
    score?: number;
    status?: string;
    explanations?: string[];
}

const Dashboard: React.FC = () => {
    const [trustScore, setTrustScore] = useState<number | null>(null);
    const [decisionStatus, setDecisionStatus] = useState<string>('Loading...');
    const [explanations, setExplanations] = useState<string[]>([]);
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        const getTrustScore = async () => {
            try {
                const response: TrustScoreResponse = await fetchTrustScore('demo-user');
                const score = response.trustScore || response.score || 75;
                setTrustScore(score);
                setDecisionStatus(response.status || 'System Ready');
                setExplanations(response.explanations || ['Fraud detection active', 'Real-time monitoring enabled']);
            } catch (error) {
                console.error('Error fetching trust score:', error);
                setTrustScore(75);
                setDecisionStatus('Demo Mode');
                setExplanations(['Unable to connect to backend', 'Using demo data']);
            } finally {
                setLoading(false);
            }
        };

        getTrustScore();
    }, []);

    if (loading) {
        return <div className="dashboard"><p>Loading dashboard...</p></div>;
    }

    return (
        <div className="dashboard" style={dashboardStyle}>
            <h1>ZeroTrustX Dashboard</h1>
            <TrustScoreWidget score={trustScore} />
            <div style={statusStyle}>
                <h2>Decision Status: {decisionStatus}</h2>
                <h3>System Insights:</h3>
                <ul>
                    {explanations.map((explanation, index) => (
                        <li key={index}>{explanation}</li>
                    ))}
                </ul>
            </div>
            <FraudInspector />
            <AgentMonitor />
        </div>
    );
};

const dashboardStyle: React.CSSProperties = {
    padding: '20px',
    backgroundColor: '#0f3460',
    minHeight: '100vh',
    color: '#e94560',
};

const statusStyle: React.CSSProperties = {
    backgroundColor: '#1a1a2e',
    padding: '15px',
    borderRadius: '8px',
    marginTop: '20px',
};

export default Dashboard;