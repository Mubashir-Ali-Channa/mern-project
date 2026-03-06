import { useEffect, useState } from "react";
import { getMyOrdersApi } from "../../api/orderApi";

const formatPaymentMethod = (method) => {
  if (method === "cash_on_delivery" || method === "cod") return "Cash on Delivery";
  if (method === "stripe") return "Stripe (Card)";
  return (method || "stripe").toUpperCase();
};

const OrdersPage = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    getMyOrdersApi().then(({ data }) => setOrders(data));
  }, []);

  return (
    <section className="section-shell">
      <div className="app-container">
      <h1 className="mb-6 text-3xl font-bold">My Orders</h1>
      {orders.length === 0 ? (
        <p className="text-slate-500 dark:text-slate-400">No orders yet.</p>
      ) : (
        <div className="grid gap-4">
          {orders.map((order) => (
            <div key={order._id} className="card">
              <h4 className="font-semibold">Order #{order._id}</h4>
              <p className="mt-2">Total: ${order.totalPrice.toFixed(2)}</p>
              <p>Method: {formatPaymentMethod(order.paymentMethod)}</p>
              <p>Payment: {order.paymentStatus || (order.isPaid ? "Paid" : "Pending")}</p>
              <p>Order: {order.orderStatus || order.status}</p>
            </div>
          ))}
        </div>
      )}
      </div>
    </section>
  );
};

export default OrdersPage;
