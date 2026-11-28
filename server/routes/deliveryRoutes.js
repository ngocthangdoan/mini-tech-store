import express from 'express';
import { getDeliveryOptions } from '../controllers/deliveryController.js';

const router = express.Router();

router.route('/').get(getDeliveryOptions);

export default router;