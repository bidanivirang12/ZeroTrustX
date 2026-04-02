import React, { useState } from 'react';

interface Agent {
    name: string;
    status: 'Active' | 'Inactive' | 'Monitoring';
}

const AgentMonitor: React.FC = () => {
    const [agents] = useState<Agent[]>([
        { name: 'Fraud Detection Agent', status: 'Active' },
        { name: 'Trust Scoring Agent', status: 'Active' },
        { name: 'Risk Analysis Agent', status: 'Monitoring' },
        { name: 'Transaction Monitor', status: 'Active' },
    ]);

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'Active':
                return '#00d084';
            case 'Monitoring':
                return '#ffa500';
            case 'Inactive':
                return '#e94560';
            default:
                return '#666';
        }
    };

    return (
        <div style={containerStyle}>
            <h2>Agent Monitor</h2>
            <div style={agentsGridStyle}>
                {agents.map((agent) => (
                    <div key={agent.name} style={agentCardStyle}>
                        <p><strong>{agent.name}</strong></p>
                        <p style={{ color: getStatusColor(agent.status), fontWeight: 'bold' }}>
                            {agent.status}
                        </p>
                        <div style={{ ...statusIndicatorStyle, backgroundColor: getStatusColor(agent.status) }} />
                    </div>
                ))}
            </div>
        </div>
    );
};

const containerStyle: React.CSSProperties = {
    padding: '20px',
    backgroundColor: '#1a1a2e',
    borderRadius: '8px',
    marginTop: '20px',
    border: '2px solid #0f3460',
};

const agentsGridStyle: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '15px',
    marginTop: '15px',
};

const agentCardStyle: React.CSSProperties = {
    padding: '15px',
    backgroundColor: '#0f3460',
    borderRadius: '6px',
    border: '1px solid #e94560',
};

const statusIndicatorStyle: React.CSSProperties = {
    width: '12px',
    height: '12px',
    borderRadius: '50%',
    marginTop: '10px',
    animation: 'pulse 2s infinite',
};

export default AgentMonitor;