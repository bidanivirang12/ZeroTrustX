import { Request, Response } from 'express';
import { TrustScoringService } from '../services/trustScoringService';

export default class TrustScoreController {
    private trustScoringService: TrustScoringService;

    constructor() {
        this.trustScoringService = new TrustScoringService();
    }

    public async calculateTrustScore(req: Request, res: Response): Promise<void> {
        try {
            const userData = req.body;
            const trustScore = await this.trustScoringService.calculateTrustScore(userData);
            res.status(200).json({ trustScore });
        } catch (error: any) {
            res.status(500).json({ message: 'Error calculating trust score', error: error.message });
        }
    }

    public async getTrustScoreHistory(req: Request, res: Response): Promise<void> {
        try {
            const userId = req.query.userId as string;
            const scoreHistory = await this.trustScoringService.getTrustScoreHistory(userId);
            res.status(200).json(scoreHistory);
        } catch (error: any) {
            res.status(500).json({ message: 'Error fetching trust score history', error: error.message });
        }
    }
}