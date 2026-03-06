import { useEffect, useState } from "react";
import ProductCard from "../../components/product/ProductCard";
import { getProductsApi } from "../../api/productApi";
import HeroSlider from "../../components/home/HeroSlider";
import CategoryQuickLinks from "../../components/home/CategoryQuickLinks";
import PromoBanner from "../../components/home/PromoBanner";
import ProductSkeleton from "../../components/common/ProductSkeleton";
import { useContext } from "react";
import { CartContext } from "../../context/CartContext";
import toast from "react-hot-toast";
import Reveal from "../../components/common/Reveal";

const HomePage = () => {
  const [featured, setFeatured] = useState([]);
  const [bestSellers, setBestSellers] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useContext(CartContext);
  const toList = (data) => (Array.isArray(data) ? data : Array.isArray(data?.products) ? data.products : []);

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const [featuredRes, bestRes] = await Promise.all([
          getProductsApi({ sort: "newest", limit: 8, page: 1 }),
          getProductsApi({ bestSeller: true, limit: 4, page: 1 })
        ]);
        setFeatured(toList(featuredRes.data));
        setBestSellers(toList(bestRes.data));
      } catch (error) {
        setFeatured([]);
        setBestSellers([]);
        toast.error(error?.response?.data?.message || "Failed to load products");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <section className="w-full bg-[#f8f3ea] dark:bg-slate-950">
      <HeroSlider />
      <CategoryQuickLinks />
      <PromoBanner />

      <section className="section-shell">
        <div className="app-container">
          <Reveal>
            <div className="mb-6 flex items-end justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[#1d5a4b]">Curated Picks</p>
                <h2 className="text-4xl font-bold text-[#102f27] dark:text-slate-100">Featured Products</h2>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {loading
                ? Array.from({ length: 8 }).map((_, idx) => <ProductSkeleton key={idx} />)
                : featured.map((product) => (
                    <ProductCard key={product._id} product={product} onAdd={addToCart} />
                  ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-shell bg-[#efe6d7] dark:bg-slate-900/40">
        <div className="app-container">
          <Reveal>
            <div className="mb-6 flex items-end justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[#7f4f2b]">Loved by Customers</p>
                <h2 className="text-4xl font-bold text-[#102f27] dark:text-slate-100">Best Sellers</h2>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {loading
                ? Array.from({ length: 4 }).map((_, idx) => <ProductSkeleton key={idx} />)
                : bestSellers.map((product) => (
                    <ProductCard key={product._id} product={product} onAdd={addToCart} />
                  ))}
            </div>
          </Reveal>
        </div>
      </section>
    </section>
  );
};

export default HomePage;
