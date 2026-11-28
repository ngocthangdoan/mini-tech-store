import { getCollections } from "../models/collections.js";

const TAX = 0.15;

async function loadCart() {
  const { cart } = getCollections();
  const detailsCart = await cart
    .aggregate([
      {
        $lookup: {
          from: "products",
          localField: "productId",
          foreignField: "_id",
          as: "product",
        },
      },

      // convert product array -> object
      {
        $unwind: "$product",
      },
    ])
    .toArray();
  return detailsCart;
}

async function calculateCartTotals() {
  const { deliveryOptions } = getCollections();
  let itemsTotalCents = 0;
  let shippingTotalCents = 0;
  let itemCount = 0;

  const deliveryOptionsData = await deliveryOptions.find().toArray();
  const cartItems = await loadCart();

  // const itemCount = cartItems.reduce((tong, item) => tong + item.qu,0)
  cartItems.forEach((cartItem) => {
    const deliveryOption = deliveryOptionsData.find(
      (delivery) => delivery.option === cartItem.deliveryOption,
    );

    if (cartItem.product) {
      itemsTotalCents += cartItem.product.priceCents * cartItem.quantity;
    }

    itemCount += cartItem.quantity;

    if (deliveryOption) {
      shippingTotalCents += deliveryOption.priceCents;
    }
  });

  const taxCents = Math.round((itemsTotalCents + shippingTotalCents) * TAX);
  const totalCents = itemsTotalCents + shippingTotalCents + taxCents;

  return {
    itemCount,
    itemsTotalCents,
    shippingTotalCents,
    taxCents,
    totalCents,
  };
}

export { loadCart, calculateCartTotals };
