import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import PageHero from "../../components/common/PageHero";

const SupportPage = () => {
  return (
    <div className="w-full">
      <PageHero
        title="Support Center"
        subtitle="Get assistance for orders, payments, product care, and account issues."
        image="https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=1800"
      />

      <section className="section-shell">
        <motion.div
          className="app-container grid gap-6 lg:grid-cols-3"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <article className="card">
            <h2 className="text-2xl font-bold">Help Categories</h2>
            <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
              <li>Order and payment support</li>
              <li>Delivery and shipping updates</li>
              <li>Exchange and return assistance</li>
              <li>Sizing and fit consultation</li>
            </ul>
          </article>
          <article className="card">
            <h2 className="text-2xl font-bold">Quick Links</h2>
            <div className="mt-3 grid gap-2 text-sm">
              <Link className="btn-secondary text-center" to="/faq">FAQ</Link>
              <Link className="btn-secondary text-center" to="/shipping-policy">Shipping Policy</Link>
              <Link className="btn-secondary text-center" to="/returns-refunds">Returns & Refunds</Link>
            </div>
          </article>
          <article className="card">
            <h2 className="text-2xl font-bold">Contact Support</h2>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">Email: support@zariyaatelier.com</p>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">Response Time: within 24 business hours</p>
            <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
              For urgent order issues, include your order ID in the subject line.
            </p>
          </article>
        </motion.div>
      </section>
    </div>
  );
};

export default SupportPage;
