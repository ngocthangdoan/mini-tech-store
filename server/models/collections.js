import { getDB } from "../config/db.js";

function getCollections() {
  const db = getDB();
  console.log(db);
  return {
    products: db.collection("products"),
    cart: db.collection("cart"),
    orders: db.collection("orders"),
    deliveryOptions: db.collection("deliveryOptions"),
  };
}

export { getCollections };
