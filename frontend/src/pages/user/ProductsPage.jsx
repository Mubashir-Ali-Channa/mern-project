import { useContext, useEffect, useState } from "react";
import { getProductsApi } from "../../api/productApi";
import ProductCard from "../../components/product/ProductCard";
import { CartContext } from "../../context/CartContext";
import ProductFilters from "../../components/product/ProductFilters";
import ProductSkeleton from "../../components/common/ProductSkeleton";
import { useSearchParams } from "react-router-dom";
import toast from "react-hot-toast";
import { AnimatePresence, motion } from "framer-motion";
import Reveal from "../../components/common/Reveal";

const ProductsPage = () => {
  const [searchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [meta, setMeta] = useState({ page: 1, pages: 1, total: 0 });
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    search: "",
    category: searchParams.get("category") || "All",
    sort: "newest",
    bestSeller: false,
    inStock: false,
    page: 1,
    limit: 12
  });
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    const timer = setTimeout(async () => {
      try {
        setLoading(true);
        const { data } = await getProductsApi({
          search: filters.search,
          category: filters.category,
          sort: filters.sort,
          bestSeller: filters.bestSeller,
          inStock: filters.inStock,
          page: filters.page,
          limit: filters.limit
        });

        if (Array.isArray(data)) {
          setProducts(data);
          setMeta({ page: 1, pages: 1, total: data.length });
        } else {
          setProducts(Array.isArray(data?.products) ? data.products : []);
          setMeta({
            page: Number(data?.page) || 1,
            pages: Number(data?.pages) || 1,
            total: Number(data?.total) || 0
          });
        }
      } catch (error) {
        setProducts([]);
        setMeta({ page: 1, pages: 1, total: 0 });
        toast.error(error?.response?.data?.message || "Failed to load products");
      } finally {
        setLoading(false);
      }
    }, 350);

    return () => clearTimeout(timer);
  }, [filters]);

  const resetFilters = () =>
    setFilters({
      search: "",
      category: "All",
      sort: "newest",
      bestSeller: false,
      inStock: false,
      page: 1,
      limit: 12
    });

  return (
    <section className="section-shell bg-[#f8f3ea] dark:bg-slate-950">
      <div className="app-container">
        <Reveal>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#1e5a4b]">Editorial Storefront</p>
              <h1 className="text-4xl font-bold text-[#102f27] dark:text-slate-100">Our Collection</h1>
            </div>
            <button className="btn-secondary lg:hidden" onClick={() => setShowFilters((prev) => !prev)}>
              {showFilters ? "Close Filters" : "Open Filters"}
            </button>
          </div>

          <div className="mb-4">
            <input
              className="input border-[#d9ceb8] bg-[#fcf8ef] dark:border-slate-700 dark:bg-slate-900"
              placeholder="Search products..."
              value={filters.search}
              onChange={(e) => setFilters((prev) => ({ ...prev, search: e.target.value, page: 1 }))}
            />
          </div>

          <div className="grid gap-6 lg:grid-cols-[320px_minmax(0,1fr)] 2xl:gap-10">
            <div className="hidden lg:block">
              <ProductFilters filters={filters} onChange={setFilters} onReset={resetFilters} />
            </div>

            <AnimatePresence>
              {showFilters && (
                <>
                  <motion.button
                    className="fixed inset-0 z-[57] bg-black/30 md:hidden"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setShowFilters(false)}
                  />
                  <motion.div
                    className="fixed left-0 top-0 z-[58] h-full w-80 max-w-[90vw] lg:hidden"
                    initial={{ x: "-100%" }}
                    animate={{ x: 0 }}
                    exit={{ x: "-100%" }}
                  >
                    <div className="h-full overflow-y-auto border-r border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950">
                      <button className="btn-secondary mb-3 w-full" onClick={() => setShowFilters(false)}>
                        Close
                      </button>
                      <ProductFilters filters={filters} onChange={setFilters} onReset={resetFilters} />
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>

            <div>
              <p className="mb-3 text-sm text-slate-600 dark:text-slate-300">{meta.total} products found</p>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {loading
                  ? Array.from({ length: 8 }).map((_, idx) => <ProductSkeleton key={idx} />)
                  : products.map((product) => (
                      <ProductCard key={product._id} product={product} onAdd={addToCart} />
                    ))}
              </div>

              <div className="mt-6 flex items-center justify-center gap-2">
                <button
                  className="btn-secondary"
                  disabled={filters.page <= 1}
                  onClick={() => setFilters((prev) => ({ ...prev, page: prev.page - 1 }))}
                >
                  Previous
                </button>
                <span className="rounded-xl border border-slate-300 px-4 py-2 text-sm dark:border-slate-700">
                  Page {meta.page} of {meta.pages}
                </span>
                <button
                  className="btn-secondary"
                  disabled={filters.page >= meta.pages}
                  onClick={() => setFilters((prev) => ({ ...prev, page: prev.page + 1 }))}
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default ProductsPage;
