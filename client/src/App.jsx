import { Routes, Route } from "react-router-dom";
import { HomePage } from "./pages/HomePage.jsx";
import { Checkout } from "./pages/Checkout.jsx";
import { OrderPage } from "./pages/OrderPage.jsx";
import axios from "axios";
import { useState, useEffect } from "react";

export function App() {
  const [cart, setCart] = useState([]);
  // useEffect(() => {
  //   axios.get("/api/cart-items").then((response) => {
  //     setCart(response.data);
  //   });
  // }, []);

  // const loadCart = async () => {
  //   const response = await axios.get("/api/cart-items");
  //   setCart(response.data);
  // };

  useEffect(() => {
    const loadCart = async () => {
      const response = await axios.get("/api/cart-items");
      setCart(response.data);
    };
    loadCart();
    // };
    //   loadCart();
  }, []);

  return (
    <Routes>
      <Route index element={<HomePage cart={cart} setCart={setCart} />}></Route>
      <Route
        path="checkout"
        element={<Checkout cart={cart} setCart={setCart} />}
      ></Route>
      <Route
        path="orders"
        element={<OrderPage cart={cart} setCart={setCart} />}
      ></Route>
      <Route path="/" element={<HomePage />}></Route>
    </Routes>
  );
}
