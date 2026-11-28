import { Search } from "lucide-react";
import "./Header.css";
import cartIcon from "../assets/images/cart-icon.png";
import logo from "../assets/images/logo.png";
import { useNavigate, Link } from "react-router-dom";
import { useState } from "react";

export function Header({ cart }) {
  const [searchText, setSearchText] = useState("");
  const navigate = useNavigate();

  function totalCartItems() {
    return cart.reduce((tong, item) => tong + item.quantity, 0);
  }

  return (
    <div className="header-container">
      <header className="header">
        <Link className="header-logo" to="/">
          <button className="image-logo">
            <img src={logo} alt="logo website" />
          </button>
          <div className="text-logo">e-Commerce</div>
        </Link>

        <div className="search-header">
          <input
            type="text"
            className="search-input"
            placeholder="Search"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />
          <button className="search-button">
            <Search
              className="search-icon"
              onClick={() => navigate(`/?search=${searchText}`)}
            />
          </button>
        </div>

        <div className="cart-header">
          <div className="order-header" onClick={() => navigate("/orders")}>
            Orders
          </div>
          <Link to="/checkout">
            <button className="checkout-header">
              <img src={cartIcon} alt="cart-icon" className="cart-icon" />
              <div className="cart-quantity">{totalCartItems()}</div>
              <div className="text-cart">Cart</div>
            </button>
          </Link>
        </div>
      </header>
    </div>
  );
}
