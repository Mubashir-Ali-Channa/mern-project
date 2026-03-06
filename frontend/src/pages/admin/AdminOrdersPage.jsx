import { useEffect, useState } from "react";
import { getAllOrdersApi, updateOrderStatusApi } from "../../api/orderApi";
import AdminLayout from "../../components/admin/AdminLayout";
import toast from "react-hot-toast";

const statuses = ["Processing", "Shipped", "Delivered"];
const formatPaymentMethod = (method) => {
  if (method === "cash_on_delivery" || method === "cod") return "Cash on Delivery";
  if (method === "stripe") return "Stripe (Card)";
  return (method || "stripe").toUpperCase();
};

const AdminOrdersPage = () => {
  const [orders, setOrders] = useState([]);

  const loadOrders = async () => {
    const { data } = await getAllOrdersApi();
    setOrders(data);
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const updateStatus = async (id, status) => {
    await updateOrderStatusApi(id, { orderStatus: status });
    await loadOrders();
    toast.success("Order status updated");
  };

  return (
    <AdminLayout title="Manage Orders" subtitle="Review orders and update order progress.">
      <div>
        <div className="grid gap-3">
          {orders.map((order) => (
            <div className="card" key={order._id}>
              <h4 className="font-semibold">Order: {order._id}</h4>
              <p>User: {order.user?.name || "N/A"}</p>
              <p>Total: ${order.totalPrice.toFixed(2)}</p>
              <p>Method: {formatPaymentMethod(order.paymentMethod)}</p>
              <p>Payment: {order.paymentStatus || (order.isPaid ? "Paid" : "Pending")}</p>
              <p>Current Status: {order.orderStatus || order.status}</p>
              <select
                className="input mt-2"
                value={order.orderStatus || "Processing"}
                onChange={(e) => updateStatus(order._id, e.target.value)}
              >
                {statuses.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminOrdersPage;
