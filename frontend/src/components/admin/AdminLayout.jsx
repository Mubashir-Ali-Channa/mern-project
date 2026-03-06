import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import AdminSidebar from "./AdminSidebar";
import { useNavigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";

const AdminLayout = ({ title, subtitle, stats = [], children }) => {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const { isAdmin, isAdminView, toggleAdminView } = useAuth();

  return (
    <section className="section-shell">
      <div className="app-container">
        <div className="mb-6 flex items-center justify-between gap-3">
          <div>
            <h1 className="text-4xl font-bold">{title}</h1>
            {subtitle && <p className="mt-1 text-slate-500 dark:text-slate-400">{subtitle}</p>}
          </div>
          <div className="flex items-center gap-2">
            {isAdmin && (
              <button
                className="btn-secondary"
                onClick={() => {
                  toggleAdminView();
                  if (isAdminView) navigate("/");
                }}
              >
                {isAdminView ? "Switch to User View" : "Switch to Admin View"}
              </button>
            )}
            <button className="btn-secondary lg:hidden" onClick={() => setOpen(true)}>
              Admin Menu
            </button>
          </div>
        </div>

        {stats.length > 0 && (
          <div className="mb-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => (
              <article key={stat.label} className="card">
                <p className="text-sm text-slate-500 dark:text-slate-400">{stat.label}</p>
                <p className="mt-2 text-2xl font-bold">{stat.value}</p>
              </article>
            ))}
          </div>
        )}

        <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
          <div className="hidden lg:block">
            <AdminSidebar />
          </div>
          <div className="min-w-0">{children}</div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <>
            <motion.button
              className="fixed inset-0 z-[62] bg-black/35 lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.aside
              className="fixed left-0 top-0 z-[63] h-full w-80 max-w-[90vw] border-r border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950 lg:hidden"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
            >
              <button className="btn-secondary mb-3 w-full" onClick={() => setOpen(false)}>
                Close
              </button>
              <AdminSidebar onLinkClick={() => setOpen(false)} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </section>
  );
};

export default AdminLayout;
