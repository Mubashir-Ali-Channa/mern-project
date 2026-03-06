import { motion } from "framer-motion";
import PageHero from "../../components/common/PageHero";

const AboutPage = () => {
  return (
    <div className="w-full">
      <PageHero
        title="About Smart Cart"
        subtitle="Rooted in South Asian craft, designed for modern wardrobes."
        image="https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=1800"
      />

      <section className="section-shell">
        <motion.div
          className="app-container grid gap-6 md:grid-cols-2"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <article className="card">
            <h2 className="text-3xl font-bold">Our Story</h2>
            <p className="mt-3 text-slate-600 dark:text-slate-300">
              Smart Cart began with a simple purpose: celebrate South Asian style with dignity, quality,
              and contemporary relevance. We work with local artisans and textile specialists to design
              everyday essentials and festive silhouettes that feel timeless.
            </p>
          </article>
          <article className="card">
            <h2 className="text-3xl font-bold">Mission & Vision</h2>
            <p className="mt-3 text-slate-600 dark:text-slate-300">
              Our mission is to make elevated desi fashion accessible without compromising craftsmanship.
              Our vision is to become a global South Asian label known for fit, fabric integrity, and
              cultural authenticity.
            </p>
          </article>
          <article className="card">
            <h2 className="text-3xl font-bold">Craftsmanship</h2>
            <p className="mt-3 text-slate-600 dark:text-slate-300">
              From fabric sourcing to final finishing, each piece passes through strict quality checks.
              We prioritize breathable weaves, clean stitching, and tailoring that flatters real daily life.
            </p>
          </article>
          <article className="card">
            <h2 className="text-3xl font-bold">Cultural Inspiration</h2>
            <p className="mt-3 text-slate-600 dark:text-slate-300">
              Our collections are inspired by regional traditions, wedding palettes, and urban South Asian
              streetwear. We blend classic silhouettes like Shalwar Kameez with refined modern cuts.
            </p>
          </article>
        </motion.div>
      </section>
    </div>
  );
};

export default AboutPage;
