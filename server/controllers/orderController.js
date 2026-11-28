import express from "express";
import { calculateCartTotals, loadCart } from "../utils/utils.js";
import { getCollections } from "../models/collections.js";


const getOrder = async (req, res) => {
  const { orders } = getCollections();
  const ordersArray = await orders.find().toArray();
  console.log(ordersArray);
  res.json(ordersArray);
};

const postOrder = async (req, res) => {
  const { cart, orders } = getCollections();
  const detailTotals = await calculateCartTotals();

  if (detailTotals.itemCount === 0) {
    return res.status(404).json({ message: "Cart is empty" });
  }

  const itemsWithProduct = await loadCart();

  const newOrder = {
    id: `order-${Date.now()}`,
    createdAt: new Date().toISOString(),
    items: itemsWithProduct,
    detailTotals,
  };

  // Insert into MongoDB
  const result = await orders.insertOne(newOrder);

  // Clear cart
  await cart.deleteMany({});
  const cartsWithProducts = await loadCart();

  res.status(201).json({ message: "Order created", cart: cartsWithProducts });
};

export { getOrder, postOrder };
