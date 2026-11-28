let products = [
  {
    id: "p1",
    name: "Wireless Mouse Wireless Mouse Wireless Mouse Wireless Mouse",
    priceCents: 2499,
    image: "/images/mouse.jpg",
    category: "Accessories",
    rating: 4.5,
    stock: 15,
  },
  {
    id: "p2",
    name: "Mechanical Keyboard",
    priceCents: 7999,
    image: "/images/keyboard.jpg",
    category: "Accessories",
    rating: 4.8,
    stock: 10,
  },
  {
    id: "p3",
    name: "USB-C Hub",
    priceCents: 4599,
    image: "/images/usb-hub.jpg",
    category: "Adapters",
    rating: 4.3,
    stock: 20,
  },
  {
    id: "p4",
    name: "27-inch Monitor",
    priceCents: 24999,
    image: "/images/monitor.jpg",
    category: "Displays",
    rating: 4.7,
    stock: 7,
  },
  {
    id: "p5",
    name: "Laptop Stand",
    priceCents: 3299,
    image: "/images/laptop-stand.jpg",
    category: "Accessories",
    rating: 4.4,
    stock: 18,
  },
  {
    id: "p6",
    name: "Noise Cancelling Headphones",
    priceCents: 12999,
    image: "/images/headphones.jpg",
    category: "Audio",
    rating: 4.6,
    stock: 8,
  },
];

let cart = [
  {
    productId: "p2",
    quantity: 3,
    deliveryOption: "standard",
  },
  {
    productId: "p4",
    quantity: 2,
    deliveryOption: "standard",
  },
];

let orders = [
  {
    id: "order-1778809333423",
    createdAt: "2026-05-15T01:42:13.423Z",
    items: [
      {
        productId: "p2",
        quantity: 3,
        deliveryOptionId: "standard",
        product: {
          id: "p2",
          name: "Mechanical Keyboard",
          priceCents: 7999,
          image: "/images/keyboard.jpg",
          category: "Accessories",
          rating: 4.8,
          stock: 10,
        },
      },
      {
        productId: "p4",
        quantity: 2,
        deliveryOptionId: "standard",
        product: {
          id: "p4",
          name: "27-inch Monitor",
          priceCents: 24999,
          image: "/images/monitor.jpg",
          category: "Displays",
          rating: 4.7,
          stock: 7,
        },
      },
    ],
    detailTotals: {
      itemsTotalCents: 73995,
      shippingTotalCents: 0,
      taxCents: 11099,
      totalCents: 85094,
    },
  },
  {
    id: "order-1778809386991",
    createdAt: "2026-05-15T01:43:06.991Z",
    items: [
      {
        productId: "p5",
        quantity: 7,
        deliveryOptionId: "standard",
        product: {
          id: "p5",
          name: "Laptop Stand",
          priceCents: 3299,
          image: "/images/laptop-stand.jpg",
          category: "Accessories",
          rating: 4.4,
          stock: 18,
        },
      },
    ],
    detailTotals: {
      itemsTotalCents: 23093,
      shippingTotalCents: 0,
      taxCents: 3464,
      totalCents: 26557,
    },
  },
];

const deliveryOptions = [
  {
    option: "standard",
    name: "Standard Shipping",
    days: 7,
    priceCents: 0,
  },
  {
    option: "fast",
    name: "Fast Shipping",
    days: 3,
    priceCents: 499,
  },
  {
    option: "express",
    name: "Express Shipping",
    days: 1,
    priceCents: 999,
  },
];

module.exports = {
  products,
  cart,
  orders,
  deliveryOptions,
};
