// import dayjs from "dayjs";
import { DisplayPrice } from "../utils/DisplayPrice";
import "./CheckoutCard.css";
import { useState } from "react";
import axios from "axios";
import { InfoDelivery } from "./InfoDelivery";

export function CheckoutCard({ setCart, setSummary, item, deliveryOptions }) {
  const [updatedQuantity, setUpdatedQuantity] = useState(false);
  const [quantity, setQuantity] = useState(item.quantity);

  function displayDate(option) {
    const delivery = deliveryOptions.find(
      (delivery) => delivery.option === option,
    );
    const estimatedDate = delivery?.estimatedDate;
    return estimatedDate;
  }

  async function saveQuantity() {
    setCart((prevCart) =>
      prevCart.map((cartItem) =>
        cartItem._id === item._id
          ? { ...cartItem, quantity: quantity }
          : cartItem,
      ),
    );

    const response = await axios.put(`/api/cart-items/${item._id}`, {
      quantity: quantity,
    });
    setCart(response.data.cart);
    setSummary(response.data.summaryPayment);
    setUpdatedQuantity(false);
  }

  async function deleteItem() {
    const response = await axios.delete(`/api/cart-items/${item._id}`);
    setCart(response.data.cart);
    setSummary(response.data.summaryPayment);
  }

  return (
    <div className="card-checkout-wrapper">
      <div className="delivery-date">
        Delivery date: {displayDate(item.deliveryOption)}
      </div>

      <div className="info-checkout-wrapper">
        <div className="info-item">
          <img className="info-image" src={item.product.image}></img>
          <div className="info-details">
            <div className="info-name">{item.product.name}</div>
            <div className="info-price">
              {DisplayPrice(item.product.priceCents * item.quantity)}
            </div>
            <div className="info-quantity-wrapper">
              <span className="info-title-quantity">Quanity: </span>
              <span
                className={`info-quantity ${updatedQuantity ? "hidden" : ""}`}
              >
                {item.quantity}
              </span>
              <input
                type="number"
                className={`input-quantity ${!updatedQuantity ? "hidden" : ""}`}
                value={quantity}
                // onChange={(e) => setQuantity(e.target.value)}
                onChange={(e) => setQuantity(Number(e.target.value))}
                min="1"
                name={`quantity-change-${item._id}`}
              />

              <button
                className={`btn-save ${!updatedQuantity ? "hidden" : ""}`}
                onClick={saveQuantity}
              >
                Save
              </button>
              <button
                className={`btn-update ${updatedQuantity ? "hidden" : ""}`}
                onClick={() => setUpdatedQuantity(true)}
              >
                Update
              </button>
              <button className="btn-delete" onClick={deleteItem}>
                Delete
              </button>
            </div>
          </div>
        </div>
        <InfoDelivery
          setCart={setCart}
          item={item}
          deliveryOptions={deliveryOptions}
          setSummary={setSummary}
        />
        {/* <div className="info-delivery">
          <div className="info-delivery-title">Choose a delivery option:</div>
          <>
            {deliveryOptions.map((deliveryOption) => {
              return (
                <div
                  key={deliveryOption._id}
                  className="delivery-option-wrapper"
                  onClick={() => updateShipping(deliveryOption.option)}
                >
                  <input
                    type="radio"
                    className="radio-delivery"
                    name={`delivery-options ${item._id}`}
                    checked={item.deliveryOption === deliveryOption.option}
                    onChange={() => {}}
                  />
                  <div className="detail-shipping">
                    <div className="delivery-option-date">
                      {displayDate(deliveryOption.option)}
                    </div>
                    <div className="price-shipping">
                      {deliveryOption.priceCents > 0
                        ? `${DisplayPrice(deliveryOption.priceCents)} - Shipping`
                        : "FREE Shipping"}
                    </div>
                  </div>
                </div>
              );
            })}
          </>
        </div> */}
      </div>
    </div>
  );
}
