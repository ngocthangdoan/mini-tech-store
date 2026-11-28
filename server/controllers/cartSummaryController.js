import express from 'express';
import { calculateCartTotals } from '../utils/utils.js';

const getCartSummary = async (req, res) => {
  const detailTotals = await calculateCartTotals();
  res.json(detailTotals);
}

export { getCartSummary};