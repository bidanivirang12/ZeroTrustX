import React, { useEffect, useState } from 'react';
import { fetchFraudHistory } from '../services/api';

const FraudInspector: React.FC = () => {
    const [suspiciousTransactions, setSuspiciousTransactions] = useState<any[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchSuspiciousTransactions = async () => {
            try {
                const response = await fetchFraudHistory('demo-user');
                setSuspiciousTransactions(Array.isArray(response) ? response : []);
            } catch (err) {
                console.log('Demo mode: No fraud history available');
                setSuspiciousTransactions([
                    { id: 'txn-001', amount: 1500, status: 'Flagged', confidence: 0.92 },
                    { id: 'txn-002', amount: 3200, status: 'Analyzed', confidence: 0.45 },
                ]);
            } finally {
                setLoading(false);
            }
        };

        fetchSuspiciousTransactions();
    }, []);

    if (loading) {
        return <div style={containerStyle}><p>Loading fraud inspector...</p></div>;
    }

    if (error) {
        return <div style={containerStyle}><p>{error}</p></div>;
    }

    return (
        <div style={containerStyle}>
            <h2>Fraud Inspector</h2>
            {suspiciousTransactions.length === 0 ? (
                <p>No suspicious transactions detected</p>
            ) : (
                <ul style={listStyle}>
                    {suspiciousTransactions.map((transaction: any) => (
                        <li key={transaction.id} style={listItemStyle}>
                            <strong>ID:</strong> {transaction.id} | <strong>Amount:</strong> ${transaction.amount} | <strong>Status:</strong> {transaction.status}
                        </li>
                    ))}
                </ul>
            )}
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

const listStyle: React.CSSProperties = {
    listStyle: 'none',
    padding: '0',
};

const listItemStyle: React.CSSProperties = {
    padding: '10px',
    backgroundColor: '#0f3460',
    marginBottom: '10px',
    borderRadius: '4px',
};

export default FraudInspector;