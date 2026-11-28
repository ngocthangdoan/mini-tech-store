import logo from "../assets/images/logo.png";
import checkoutIcon from "../assets/images/font-awesome-money-check.svg";
import { Link } from "react-router-dom";
import "./CheckoutHeader.css";

export function CheckoutHeader({ itemCount }) {
  // const navigate = useNavigate();
  return (
    <div className="header-checkout-container">
      <header className="header-checkout">
        <Link className="header-logo" to="/">
          <button className="image-logo">
            <img src={logo} alt="logo website" />
          </button>
          <div className="text-logo">e-Commerce</div>
        </Link>
        <div className="title-header">
          Checkout (
          <span>
            {itemCount} item{itemCount > 1 ? "s" : ""}
          </span>
          )
        </div>
        <img src={checkoutIcon} alt="checkout icon" />
      </header>
    </div>
  );
}
