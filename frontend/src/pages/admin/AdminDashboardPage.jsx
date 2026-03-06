import { Link } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import AdminLayout from "../../components/admin/AdminLayout";
import { getAdminProductsApi } from "../../api/productApi";
import { getAllOrdersApi } from "../../api/orderApi";
import { getUsersApi } from "../../api/adminApi";
import toast from "react-hot-toast";

const AdminDashboardPage = () => {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        const [productsRes, ordersRes, usersRes] = await Promise.all([
          getAdminProductsApi(),
          getAllOrdersApi(),
          getUsersApi()
        ]);
        setProducts(Array.isArray(productsRes.data) ? productsRes.data : []);
        setOrders(Array.isArray(ordersRes.data) ? ordersRes.data : []);
        setUsers(Array.isArray(usersRes.data) ? usersRes.data : []);
      } catch (error) {
        toast.error(error?.response?.data?.message || "Failed to load dashboard data");
      }
    };

    loadDashboardData();
  }, []);

  const stats = useMemo(() => {
    const paidCount = orders.filter((order) => order.paymentStatus === "Paid").length;
    const pendingCount = orders.filter((order) => order.paymentStatus !== "Paid").length;
    return {
      products: products.length,
      orders: orders.length,
      users: users.length,
      paidCount,
      pendingCount
    };
  }, [orders, products, users]);

  const cards = [
    {
      title: "Products",
      value: stats.products,
      note: "Add, edit, and delete products",
      to: "/admin/products",
      action: "Open Product Management"
    },
    {
      title: "Orders",
      value: stats.orders,
      note: "Track and update order status",
      to: "/admin/orders",
      action: "Open Orders Management"
    },
    {
      title: "Users",
      value: stats.users,
      note: "Manage user/admin roles",
      to: "/admin/users",
      action: "Open User Management"
    },
    {
      title: "Payments",
      value: `${stats.paidCount} paid / ${stats.pendingCount} pending`,
      note: "Stripe and COD payment status",
      to: "/admin/payments",
      action: "Open Payments Overview"
    }
  ];

  return (
    <AdminLayout title="Admin Dashboard" subtitle="Manage products, orders, users, and payment status.">
      <div>
        <div className="grid gap-3 md:grid-cols-2">
          {cards.map((card) => (
            <article className="card" key={card.title}>
              <p className="text-sm text-slate-500 dark:text-slate-400">{card.title}</p>
              <p className="mt-1 text-2xl font-bold">{card.value}</p>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{card.note}</p>
              <Link className="mt-4 inline-block btn-primary" to={card.to}>
                {card.action}
              </Link>
            </article>
          ))}
        </div>

        <div className="mt-6 card">
          <h2 className="text-2xl font-bold">Quick Actions</h2>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link to="/admin/products" className="btn-secondary">
              Add / Update Products
            </Link>
            <Link to="/admin/orders" className="btn-secondary">
              Update Order Status
            </Link>
            <Link to="/admin/users" className="btn-secondary">
              Change User Roles
            </Link>
            <Link to="/admin/payments" className="btn-secondary">
              Review Payment Status
            </Link>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminDashboardPage;
