export interface TransactionRequest {
    userId: string;
    amount: number;
    location: string;
    timestamp: string;
}

export interface TransactionResponse {
    success: boolean;
    message: string;
    transactionId?: string;
}

export interface TrustScoreRequest {
    userId: string;
}

export interface TrustScoreResponse {
    success: boolean;
    trustScore: number;
    reasons: string[];
}

export interface FraudDetectionResponse {
    success: boolean;
    isFraudulent: boolean;
    details?: string;
}

export interface AgentStatus {
    agentId: string;
    status: string;
    lastUpdated: string;
}

export interface AgentStatusResponse {
    success: boolean;
    agents: AgentStatus[];
}