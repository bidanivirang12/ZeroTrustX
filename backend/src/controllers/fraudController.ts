import { Request, Response } from 'express';
import { FraudDetectionService } from '../services/fraudDetectionService';

export default class FraudController {
    private fraudDetectionService: FraudDetectionService;

    constructor() {
        this.fraudDetectionService = new FraudDetectionService();
    }

    public async detectFraud(req: Request, res: Response): Promise<void> {
        try {
            const transactionData = req.body;
            const result = await this.fraudDetectionService.detect(transactionData);
            res.status(200).json(result);
        } catch (error: any) {
            res.status(500).json({ message: 'Error detecting fraud', error: error.message });
        }
    }

    public async getFraudHistory(req: Request, res: Response): Promise<void> {
        try {
            const userId = req.query.userId as string;
            const history = await this.fraudDetectionService.getHistory(userId);
            res.status(200).json(history);
        } catch (error: any) {
            res.status(500).json({ message: 'Error fetching fraud history', error: error.message });
        }
    }
}