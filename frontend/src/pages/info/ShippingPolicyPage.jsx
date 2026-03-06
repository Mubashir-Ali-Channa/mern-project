import { motion } from "framer-motion";
import PageHero from "../../components/common/PageHero";

const ShippingPolicyPage = () => {
  return (
    <div className="w-full">
      <PageHero
        title="Shipping Policy"
        subtitle="Clear timelines and delivery expectations for local and international orders."
        image="https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=1800"
      />

      <section className="section-shell">
        <motion.div
          className="app-container grid gap-6 md:grid-cols-2"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <article className="card">
            <h2 className="text-2xl font-bold">Order Processing</h2>
            <p className="mt-3 text-slate-600 dark:text-slate-300">
              Orders are processed within 1-2 business days. During festive launches and sale periods,
              processing may extend by an additional 1-2 days.
            </p>
          </article>
          <article className="card">
            <h2 className="text-2xl font-bold">Delivery Timelines</h2>
            <p className="mt-3 text-slate-600 dark:text-slate-300">
              Pakistan: 2-5 business days. Major cities are generally faster. Remote areas may take longer
              depending on courier routes and weather conditions.
            </p>
          </article>
          <article className="card">
            <h2 className="text-2xl font-bold">International Shipping</h2>
            <p className="mt-3 text-slate-600 dark:text-slate-300">
              International delivery takes 7-14 business days on average. Import duties and taxes, if applicable,
              are the customer’s responsibility and depend on destination customs policies.
            </p>
          </article>
          <article className="card">
            <h2 className="text-2xl font-bold">Delays Disclaimer</h2>
            <p className="mt-3 text-slate-600 dark:text-slate-300">
              Delays can occur due to customs checks, public holidays, weather disruptions, or courier limitations.
              We will share tracking updates promptly in such cases.
            </p>
          </article>
        </motion.div>
      </section>
    </div>
  );
};

export default ShippingPolicyPage;
