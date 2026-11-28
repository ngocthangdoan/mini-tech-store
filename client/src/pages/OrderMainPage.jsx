import "./OrderMainPage.css";
import { useEffect, useState } from "react";
import axios from "axios";
import { OrderCard } from "./OrderCard.jsx";

export function OrderMainPage({ setCart }) {
  const [orders, setOrders] = useState([]);
  useEffect(() => {
    axios.get("/api/orders").then((response) => {
      setOrders(response.data);
    });
  }, []);
  // console.log("orders= ", orders);
  return (
    <main className="order-page-container">
      <h2 className="title-orderpage">Your Orders</h2>
      <section className="order-details">
        {orders.map((order) => (
          <OrderCard key={order.id} setCart={setCart} order={order} />
        ))}
      </section>
    </main>
  );
}
