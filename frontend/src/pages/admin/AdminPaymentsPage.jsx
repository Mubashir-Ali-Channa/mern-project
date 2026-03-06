import { useEffect, useMemo, useState } from "react";
import { getAllOrdersApi } from "../../api/orderApi";
import AdminLayout from "../../components/admin/AdminLayout";
import toast from "react-hot-toast";

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD"
});

const AdminPaymentsPage = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const loadOrders = async () => {
      try {
        const { data } = await getAllOrdersApi();
        setOrders(Array.isArray(data) ? data : []);
      } catch (error) {
        toast.error(error?.response?.data?.message || "Failed to load payments");
      }
    };

    loadOrders();
  }, []);

  const stats = useMemo(() => {
    const paidOrders = orders.filter((order) => order.paymentStatus === "Paid");
    const pendingOrders = orders.filter((order) => order.paymentStatus !== "Paid");
    const paidTotal = paidOrders.reduce((sum, order) => sum + Number(order.totalPrice || 0), 0);
    return {
      paidCount: paidOrders.length,
      pendingCount: pendingOrders.length,
      paidTotal
    };
  }, [orders]);

  return (
    <AdminLayout title="Payment Status" subtitle="Track Stripe and Cash on Delivery payment outcomes.">
      <div className="grid gap-4">
        <div className="grid gap-3 sm:grid-cols-3">
          <article className="card">
            <p className="text-sm text-slate-500 dark:text-slate-400">Paid Orders</p>
            <p className="mt-2 text-2xl font-bold">{stats.paidCount}</p>
          </article>
          <article className="card">
            <p className="text-sm text-slate-500 dark:text-slate-400">Pending Orders</p>
            <p className="mt-2 text-2xl font-bold">{stats.pendingCount}</p>
          </article>
          <article className="card">
            <p className="text-sm text-slate-500 dark:text-slate-400">Collected Revenue</p>
            <p className="mt-2 text-2xl font-bold">{currency.format(stats.paidTotal)}</p>
          </article>
        </div>

        <div className="grid gap-3">
          {orders.map((order) => (
            <article key={order._id} className="card">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="font-semibold">Order #{order._id}</h4>
                <p className="font-semibold">{currency.format(Number(order.totalPrice || 0))}</p>
              </div>
              <div className="mt-2 flex flex-wrap gap-4 text-sm text-slate-600 dark:text-slate-300">
                <p>Method: {order.paymentMethod === "cash_on_delivery" ? "Cash on Delivery" : "Stripe"}</p>
                <p>Status: {order.paymentStatus || (order.isPaid ? "Paid" : "Pending")}</p>
                <p>Order: {order.orderStatus || order.status}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminPaymentsPage;
