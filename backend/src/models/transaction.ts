export interface Transaction {
    id: string;
    userId: string;
    amount: number;
    location: string;
    timestamp: Date;
    status: 'pending' | 'completed' | 'failed';
    fraudDetected: boolean;
}