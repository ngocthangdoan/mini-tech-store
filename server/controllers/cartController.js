import { getCollections } from "../models/collections.js";
import { loadCart, calculateCartTotals } from "../utils/utils.js";
import { ObjectId } from "mongodb";

//===================== 
const getCartItem = async (req, res) => {
  const { cart, deliveryOptions } = getCollections();
  const detailCart = await loadCart();
  res.json(detailCart);
};
//=====================
const postCartItem = async (req, res) => {
  const { cart, deliveryOptions } = getCollections();
  const { productId, quantity } = req.body;

  if (!quantity || quantity < 1) {
    return res.status(400).json({ mesaage: "Quantity must be at least 1" });
  }

  const existCartItem = await cart.findOne({
    productId: new ObjectId(productId),
  });

  if (existCartItem) {
    await cart.updateOne(
      { _id: existCartItem._id },
      { $inc: { quantity: quantity } },
    );
  } else {
    const days = await deliveryOptions.findOne({ option: "standard" });
    const date = new Date();
    const arrivingDate = date.setDate(date.getDate() + days.days);
    await cart.insertOne({
      productId: new ObjectId(productId),
      quantity: quantity,
      deliveryOption: "standard",
      arrivingDate: arrivingDate,
    });
  }

  const updatedCart = await loadCart();
  res.status(201).json({ message: "Item added to cart", cart: updatedCart });
};

const putCartItem = async (req, res) => {
  const { cart, deliveryOptions } = getCollections();
  const productId = req.params.id;
  const { quantity } = req.body;
  // console.log(quantity);
  if (!quantity || quantity < 1) {
    return res.status(400).json({ mesaage: "Quantity must be at least 1" });
  }

  const existCartItem = await cart.findOne({ _id: new ObjectId(productId) });
  if (!existCartItem) {
    return res.status(404).json({ message: "Cart item not found" });
  }
  // console.log(existCartItem);

  await cart.updateOne(
    { _id: new ObjectId(existCartItem._id) },
    { $set: { quantity: Number(quantity) } },
  );

  const updatedCart = await loadCart();
  const summaryPayment = await calculateCartTotals();
  res.json({
    message: "Cart item updated",
    cart: updatedCart,
    summaryPayment: summaryPayment,
  });
};

const putCartItemDelivery = async (req, res) => {
  const { cart, deliveryOptions } = getCollections();
  const productId = req.params.id;
  const { option } = req.body;
  // console.log('option= ', option);
  const cartItem = await cart.findOne({ _id: new ObjectId(productId) });

  if (!cartItem) {
    return res.status(404).json({ message: "Cart item not found" });
  }

  const deliveryOption = await deliveryOptions.findOne({
    option: option,
  });

  if (!deliveryOption) {
    return res.status(400).json({ mesaage: "Invalid delivery option" });
  }
  const date = new Date();
  const arrivingDate = date.setDate(date.getDate() + deliveryOption.days);
  await cart.updateOne(
    { _id: new ObjectId(productId) },
    { $set: { deliveryOption: option, arrivingDate: arrivingDate } },
  );

  const updatedCart = await loadCart();
  const summaryPayment = await calculateCartTotals();
  res.json({
    message: "Delivery option updated",
    cart: updatedCart,
    summaryPayment: summaryPayment,
  });
};

const deleteCartItem = async (req, res) => {
  const { cart, deliveryOptions } = getCollections();
  const productId = req.params.id;

  const cartItem = await cart.findOne({ _id: new ObjectId(productId) });
  // console.log("cartItem= ", cartItem);
  if (!cartItem) {
    return res.status(404).json({ message: "Item does not exist!" });
  }

  // delete item
  await cart.deleteOne({ _id: new ObjectId(productId) });

  const updatedCart = await loadCart();
  const summaryPayment = await calculateCartTotals();
  res.json({
    message: "Cart item removed",
    cart: updatedCart,
    summaryPayment: summaryPayment,
  });
};

export {
  getCartItem,
  postCartItem,
  putCartItem,
  putCartItemDelivery,
  deleteCartItem,
};
