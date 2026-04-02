import React from 'react';

interface TrustScoreWidgetProps {
    score: number | null;
    status?: string;
}

const TrustScoreWidget: React.FC<TrustScoreWidgetProps> = ({ score, status }) => {
    const displayScore = score || 75;
    const displayStatus = status || (displayScore > 70 ? 'Secure' : 'At Risk');
    const color = displayScore > 70 ? '#00d084' : '#e94560';

    return (
        <div style={widgetStyle}>
            <h2>Trust Score</h2>
            <div style={scoreDisplayStyle}>
                <h1 style={{ color: color, fontSize: '48px', margin: '10px 0' }}>{displayScore.toFixed(0)}/100</h1>
                <p>Status: {displayStatus}</p>
            </div>
            <div style={{ ...scoreBarStyle, width: '100%', height: '10px', backgroundColor: '#333' }}>
                <div style={{ ...scoreBarStyle, width: `${displayScore}%`, height: '10px', backgroundColor: color, transition: 'width 0.3s' }} />
            </div>
        </div>
    );
};

const widgetStyle: React.CSSProperties = {
    padding: '20px',
    backgroundColor: '#1a1a2e',
    borderRadius: '8px',
    marginTop: '20px',
    border: '2px solid #0f3460',
};

const scoreDisplayStyle: React.CSSProperties = {
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
};

const scoreBarStyle: React.CSSProperties = {
    transition: 'width 0.3s',
};

export default TrustScoreWidget;