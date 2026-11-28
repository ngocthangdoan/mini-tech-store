import "./Checkout.css";
import axios from "axios";
import { useState, useEffect } from "react";
import { CheckoutHeader } from "./CheckoutHeader";
import { PaymentSummary } from "./PaymentSummary";
import { CheckoutCard } from "./CheckoutCard";

export function Checkout({ cart, setCart }) {
  const [summary, setSummary] = useState({});
  const [deliveryOptions, setDeliveryOptions] = useState([]);

  useEffect(() => {
    axios.get("/api/cart-summary").then((response) => {
      setSummary(response.data);
    });
    axios.get("/api/delivery-options").then((response) => {
      setDeliveryOptions(response.data);
    });
  }, [summary]);
  // console.log(summary);
  return (
    <div className="checkout">
      <CheckoutHeader itemCount={summary?.itemCount} />
      <div className="main-checkout">
        <h2>Reivew your order</h2>
        <div className="main-container">
          <PaymentSummary setCart={setCart} summary={summary} />
          <div className="cards-checkout">
            <>
              {cart.map((item) => (
                <CheckoutCard
                  key={item._id}
                  setCart={setCart}
                  setSummary={setSummary}
                  item={item}
                  deliveryOptions={deliveryOptions}
                />
              ))}
            </>
          </div>
        </div>
      </div>
    </div>
  );
}
