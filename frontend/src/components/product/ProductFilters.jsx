const categories = ["All", "Shalwar Kameez", "T-Shirts", "Hoodies", "Pants", "Shirts", "Jackets"];

const ProductFilters = ({ filters, onChange, onReset }) => {
  return (
    <aside className="card space-y-4 border-[#d9ceb8] bg-[#fbf7ef] dark:border-slate-800 dark:bg-slate-900">
      <h3 className="text-lg font-semibold text-[#153a30] dark:text-slate-100">Filters</h3>

      <div>
        <label className="mb-1 block text-sm font-medium">Category</label>
        <select
          className="input border-[#d9ceb8] bg-white dark:border-slate-700 dark:bg-slate-950"
          value={filters.category}
          onChange={(e) => onChange({ ...filters, category: e.target.value, page: 1 })}
        >
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium">Sort by</label>
        <select
          className="input border-[#d9ceb8] bg-white dark:border-slate-700 dark:bg-slate-950"
          value={filters.sort}
          onChange={(e) => onChange({ ...filters, sort: e.target.value, page: 1 })}
        >
          <option value="newest">Newest</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
          <option value="rating_desc">Top Rated</option>
        </select>
      </div>

      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={filters.bestSeller}
          onChange={(e) => onChange({ ...filters, bestSeller: e.target.checked, page: 1 })}
        />
        <span>Best Sellers</span>
      </label>

      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={filters.inStock}
          onChange={(e) => onChange({ ...filters, inStock: e.target.checked, page: 1 })}
        />
        <span>In Stock Only</span>
      </label>

      <button className="btn-secondary w-full" onClick={onReset}>
        Reset Filters
      </button>
    </aside>
  );
};

export default ProductFilters;
