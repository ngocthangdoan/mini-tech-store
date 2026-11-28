import dayjs from "dayjs";
import { DisplayPrice } from "../utils/DisplayPrice";
import { OrderCartItem } from "./OrderCartItem";

export function OrderCard({ setCart, order }) {
  // console.log(order);
  const items = order.items;
  return (
    <div className="order-card-wrapper">
      <div className="card-header">
        <div className="header-left">
          <div className="order-placed row1">Order Placed:</div>
          <div className="order-placed-date row2">
            {dayjs(order.createdAt).format("MMMM d")}
          </div>
        </div>
        <div className="header-middle">
          <div className="total row1">Total:</div>
          <div className="total-number row2">
            {DisplayPrice(order.detailTotals.totalCents)}
          </div>
        </div>
        <div className="header-right">
          <div className="orderId row1">Order ID:</div>
          <div className="orderID-number row2">{order.id}</div>
        </div>
      </div>

      <div className="card-body">
        <>
          {items.map((item) => (
            <OrderCartItem key={item._id} setCart={setCart} item={item} />
          ))}
        </>
      </div>
    </div>
  );
}
