import "./Card.css";
import { DisplayPrice } from "../utils/DisplayPrice";
import styles from "../components/Button.module.css";
import { useState } from "react";
import axios from "axios";

export function ProductsCard({ product, setCart }) {
  const [quantity, setQuantity] = useState(1);

  // function updateQuantity(e) {
  //   setQuantity(Number(e.target.value));
  // }

  async function addToCart() {
    const response = await axios.post("/api/cart-items", {
      productId: product._id,
      quantity: quantity,
    });
    setCart(response.data.cart);
  }

  return (
    <>
      <div className="card-container">
        <div className="card-information">
          <img src={product.image} alt={product.name} className="image-item" />
          <div className="product-name">{product.name}</div>
          <div className="rating">
            <span className="rating-number">{product.rating}</span>
            <div className="rating-image">
              <div className="rating-background">★★★★★</div>
              <div
                className="rating-foreground"
                style={{ width: `${(product.rating / 5) * 100}%` }}
              >
                ★★★★★
              </div>
            </div>
          </div>
          <div className="product-price">
            {DisplayPrice(product.priceCents)}
          </div>
          <div className="product-quantity-container">
            <select
              value={quantity}
              onChange={(e) => {setQuantity(Number(e.target.value))}}
            >
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5">5</option>
              <option value="6">6</option>
              <option value="7">7</option>
              <option value="8">8</option>
              <option value="9">9</option>
              <option value="10">10</option>
            </select>
          </div>
        </div>
        <button
          className={`add-to-cart ${styles.mybutton} ${styles.primary}`}
          onClick={addToCart}
        >
          Add to Cart
        </button>
      </div>
    </>
  );
}
