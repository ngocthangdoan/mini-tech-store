import express from 'express';
import { getCartSummary } from '../controllers/cartSummaryController.js';

const router = express.Router();

router.route('/').get(getCartSummary);

export default router;