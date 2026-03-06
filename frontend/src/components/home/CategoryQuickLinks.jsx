import { Link } from "react-router-dom";
import Reveal from "../common/Reveal";

const categories = ["Shalwar Kameez", "T-Shirts", "Hoodies", "Pants", "Shirts", "Jackets"];

const CategoryQuickLinks = () => (
  <section className="section-shell bg-[#f6f0e5] dark:bg-slate-950/50">
    <div className="app-container">
      <Reveal>
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-[#1a5144]">Browse Collection</p>
            <h2 className="text-4xl font-bold text-[#0f2f27] dark:text-slate-100">Shop by Category</h2>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {categories.map((category) => (
            <Link
              key={category}
              to={`/products?category=${encodeURIComponent(category)}`}
              className="rounded-2xl border border-[#d8cdb8] bg-[#fbf8f1] px-4 py-6 text-center font-semibold text-[#193c33] shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-card dark:border-slate-800 dark:bg-slate-900"
            >
              {category}
            </Link>
          ))}
        </div>
      </Reveal>
    </div>
  </section>
);

export default CategoryQuickLinks;
