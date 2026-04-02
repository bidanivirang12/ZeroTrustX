import { Router } from 'express';
import FraudController from '../controllers/fraudController';
import TrustScoreController from '../controllers/trustScoreController';

const router = Router();
const fraudController = new FraudController();
const trustScoreController = new TrustScoreController();

// Fraud detection routes
router.post('/fraud/detect', (req, res) => fraudController.detectFraud(req, res));
router.get('/fraud/history', (req, res) => fraudController.getFraudHistory(req, res));

// Trust scoring routes
router.post('/trust/score', (req, res) => trustScoreController.calculateTrustScore(req, res));
router.get('/trust/history', (req, res) => trustScoreController.getTrustScoreHistory(req, res));

export default router;