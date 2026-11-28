import { Header } from "../components/Header.jsx";
import { OrderMainPage } from "./OrderMainPage.jsx";

export function OrderPage({cart, setCart}) {
  return (
    <div className="order-page">
      <Header cart={cart} />
      <OrderMainPage setCart={setCart}/>
    </div>
  );
}
