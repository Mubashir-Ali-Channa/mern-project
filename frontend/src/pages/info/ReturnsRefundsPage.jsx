import { motion } from "framer-motion";
import PageHero from "../../components/common/PageHero";

const ReturnsRefundsPage = () => {
  return (
    <div className="w-full">
      <PageHero
        title="Returns & Refunds"
        subtitle="Simple and transparent process for eligible exchanges and refunds."
        image="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1800"
      />

      <section className="section-shell">
        <motion.div
          className="app-container grid gap-6 md:grid-cols-2"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <article className="card">
            <h2 className="text-2xl font-bold">Return Window</h2>
            <p className="mt-3 text-slate-600 dark:text-slate-300">
              Returns and exchanges must be requested within 7 days of delivery for Pakistan orders and
              10 days for international orders.
            </p>
          </article>
          <article className="card">
            <h2 className="text-2xl font-bold">Condition Requirements</h2>
            <p className="mt-3 text-slate-600 dark:text-slate-300">
              Items must be unused, unwashed, and returned with original tags and packaging. Products with
              stains, perfumes, or alterations are not eligible.
            </p>
          </article>
          <article className="card">
            <h2 className="text-2xl font-bold">Refund Processing</h2>
            <p className="mt-3 text-slate-600 dark:text-slate-300">
              After quality inspection, refunds are issued within 5-10 business days to the original payment method.
              Bank processing times may vary by provider.
            </p>
          </article>
          <article className="card">
            <h2 className="text-2xl font-bold">Non-Refundable Items</h2>
            <p className="mt-3 text-slate-600 dark:text-slate-300">
              Customized stitching services, final-sale items, and promotional gift cards are non-refundable
              unless damaged or incorrect on arrival.
            </p>
          </article>
        </motion.div>
      </section>
    </div>
  );
};

export default ReturnsRefundsPage;
