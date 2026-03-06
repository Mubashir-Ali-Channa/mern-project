import { NavLink } from "react-router-dom";

const AdminSidebar = ({ onLinkClick }) => {
  const linkClass = ({ isActive }) =>
    `block w-full rounded-xl px-3 py-2 text-sm transition ${
      isActive
        ? "bg-brand-100 text-brand-700 dark:bg-slate-800 dark:text-white"
        : "hover:bg-slate-100 dark:hover:bg-slate-800"
    }`;

  return (
    <aside className="card h-fit w-full space-y-3">
      <h3 className="mb-2 text-lg font-semibold">Admin</h3>
      <nav className="flex w-full flex-col gap-1">
        <NavLink className={linkClass} to="/admin" onClick={onLinkClick}>
          Dashboard
        </NavLink>
        <NavLink className={linkClass} to="/admin/products" onClick={onLinkClick}>
          Products
        </NavLink>
        <NavLink className={linkClass} to="/admin/orders" onClick={onLinkClick}>
          Orders
        </NavLink>
        <NavLink className={linkClass} to="/admin/users" onClick={onLinkClick}>
          Users
        </NavLink>
        <NavLink className={linkClass} to="/admin/payments" onClick={onLinkClick}>
          Payments
        </NavLink>
      </nav>
    </aside>
  );
};

export default AdminSidebar;
