import { DisplayPrice } from "../utils/DisplayPrice";
import "./PaymentSummary.css";
import style from "../components/Button.module.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export function PaymentSummary({ setCart, summary }) {
  const navigate = useNavigate();

  async function setOrder() {
    try {
      console.log("Before run post ORDER");
      const response = await axios.post("/api/orders");
      console.log(response.data.message);
      setCart(response.data.cart);
      navigate("/orders");
    } catch (err) {
      console.error("Error", err);
      // alert("Cart may be empty.");
    }
  }

  return (
    <div className="main-summary">
      <section className="summary-container">
        <div className="info-summary">
          <h3 className="summary-title">Payment Summary</h3>
          <div className="item-price item-summary">
            <span>Items ({summary.itemCount}):</span>
            <span>{DisplayPrice(summary.itemsTotalCents)}</span>
          </div>
          <div className="item-shipping item-summary">
            <span>Shipping & handling:</span>
            <span>{DisplayPrice(summary.shippingTotalCents)}</span>
          </div>
          <div className="item-total-not-tax item-summary">
            <span>Total before tax:</span>
            <span>
              {DisplayPrice(
                summary.itemsTotalCents + summary.shippingTotalCents,
              )}
            </span>
          </div>
          <div className="item-tax item-summary">
            <span>Estimate tax (15%):</span>
            <span>{DisplayPrice(summary.taxCents)}</span>
          </div>
          <div className="item-total item-summary">
            <span>Order total:</span>
            <span>{DisplayPrice(summary.totalCents)}</span>
          </div>
        </div>
        <button
          className={`${style.mybutton} ${style.primary} order-btn`}
          onClick={setOrder}
        >
          Place your order
        </button>
      </section>
    </div>
  );
}
