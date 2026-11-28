import axios from "axios";
// import dayjs from "dayjs";
import { DisplayPrice } from "../utils/DisplayPrice";
// import { useEffect } from "react";

export function InfoDelivery({ setCart, item, deliveryOptions, setSummary }) {
  async function updateShipping(deliveryOption) {

    setCart((prevCart) =>
      prevCart.map((cartItem) =>
        cartItem._id === item._id
          ? { ...cartItem, deliveryOption: deliveryOption }
          : cartItem,
      ),
    );

    const response = await axios.put(
      `/api/cart-items/${item._id}/delivery-option`,
      {
        option: deliveryOption,
      },
    );
    setCart(response.data.cart);
    setSummary(response.data.summaryPayment);
  }

  return (
    <div className="info-delivery">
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
                  {/* {displayDate(deliveryOption.days)} */}
                  {deliveryOption.estimatedDate}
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
    </div>
  );
}
