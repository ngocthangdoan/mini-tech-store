import dayjs from "dayjs";
import styles from "../components/Button.module.css";
import axios from "axios";

export function OrderCartItem({ setCart, item }) {
  async function addToCart() {
    // console.log("Add to Cart");
    // setCart((preCart) =>
    //   preCart.push({
    //     productId: product._id,
    //     quantity: quantity,
    //     deliveryOption: "standard",
    //   }),
    // );
    try {
      const response = await axios.post("/api/cart-items", {
        productId: product._id,
        quantity: 1,
      });
      setCart(response.data.cart);
    } catch (error) {
      console.log("Error: ", error);
    }
  }
  const product = item.product;
  const arrivingDate = dayjs(item.arrivingDate).format("MMMM D");

  return (
    <div className="order-item-wrapper">
      <img src={product.image} alt="" />
      <div className="order-item-details">
        <div className="order-item-info">
          <div className="name">{product.name}</div>
          <div className="deliveredDate">
            Delivered on: <span>{arrivingDate}</span>
          </div>
          <div className="quantity">
            Quantity: <span>{item.quantity}</span>
          </div>
          <button
            className={`add-to-cart ${styles.mybutton} ${styles.primary}`}
            onClick={addToCart}
          >
            Add to Cart
          </button>
        </div>
        <div className="order-item-tracking">
          <button
            className={`add-to-cart ${styles.mybutton} ${styles.secondary}`}
            onClick={addToCart}
          >
            Track package
          </button>
        </div>
      </div>
    </div>
  );
}
