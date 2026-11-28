import express from 'express';
import { getCartItem, postCartItem, putCartItem, deleteCartItem, putCartItemDelivery } from '../controllers/cartController.js';

const router = express.Router();

router.route('/').get(getCartItem).post(postCartItem);
router.route('/:id').put(putCartItem).delete(deleteCartItem);
router.route('/:id/delivery-option').put(putCartItemDelivery);

export default router;
