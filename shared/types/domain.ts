export type Transaction = {
    id: string;
    amount: number;
    location: string;
    timestamp: Date;
    userId: string;
};

export type User = {
    id: string;
    deviceId: string;
    behavioralBiometrics: Record<string, any>;
};

export type Score = {
    trustScore: number;
    reasons: string[];
};

export type FraudDetectionResult = {
    isFraudulent: boolean;
    confidenceLevel: number;
};

export type TrustScoreResult = {
    trustScore: number;
    breakdown: Record<string, number>;
};