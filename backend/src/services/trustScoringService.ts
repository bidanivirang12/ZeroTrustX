import { Score } from '../models/score';
import { User } from '../models/user';
import { Transaction } from '../models/transaction';

export class TrustScoringService {
    private scores: any[] = [];
    private history: any[] = [];

    constructor() {}

    public async calculateTrustScore(userData: any): Promise<number> {
        try {
            let totalScore = 0;
            const transactions = userData.transactions || [];

            if (transactions.length === 0) {
                return 75; // Default score for no transactions
            }

            transactions.forEach((transaction: any) => {
                totalScore += this.evaluateTransaction(transaction);
            });

            const averageScore = totalScore / transactions.length;
            const trustScore = this.normalizeScore(averageScore);

            const entry = {
                userId: userData.userId || 'unknown',
                score: trustScore,
                timestamp: new Date(),
                reasons: this.getScoreReasons(trustScore),
            };
            this.scores.push(entry);
            this.history.push(entry);
            return trustScore;
        } catch (error) {
            throw error;
        }
    }

    public async getTrustScoreHistory(userId: string): Promise<any[]> {
        return this.history.filter(item => item.userId === userId);
    }

    private evaluateTransaction(transaction: any): number {
        // Implement logic to evaluate transaction and return a score
        // For example, higher amounts or unusual locations might lower the score
        let score = 100; // Default score

        if (transaction.amount > 1000) {
            score -= 20; // Penalize for high amounts
        }

        // Add more evaluation criteria as needed

        return score;
    }

    private normalizeScore(score: number): number {
        // Normalize the score to a scale of 0-100
        return Math.max(0, Math.min(100, score));
    }

    private getScoreReasons(score: number): string[] {
        // Provide reasons for the score based on its value
        const reasons: string[] = [];
        if (score < 50) {
            reasons.push('High risk due to suspicious transactions.');
        } else if (score < 75) {
            reasons.push('Moderate risk; monitor transactions closely.');
        } else {
            reasons.push('Low risk; normal transaction patterns.');
        }
        return reasons;
    }
}