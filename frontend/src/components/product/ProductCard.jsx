import { motion } from "framer-motion";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import QuickViewModal from "./QuickViewModal";
import { getCategoryFallbackImage } from "../../utils/productImageFallbacks";

const ProductCard = ({ product, onAdd }) => {
  const navigate = useNavigate();
  const finalPrice = product.discountPrice || product.price;
  const [quickOpen, setQuickOpen] = useState(false);
  const discountPercent =
    product.discountPrice && product.price > product.discountPrice
      ? Math.round(((product.price - product.discountPrice) / product.price) * 100)
      : 0;

  const openDetails = () => {
    navigate(`/product/${product._id}`);
  };
  const cardImage = product.images?.[0] || product.image || getCategoryFallbackImage(product.category);

  return (
    <>
    <motion.article
      whileHover={{ y: -5 }}
      transition={{ duration: 0.25 }}
      className="card group cursor-pointer overflow-hidden border-[#d8ccb4] bg-[#fffaf2] dark:border-slate-800 dark:bg-slate-900"
      onClick={openDetails}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openDetails();
        }
      }}
      role="button"
      tabIndex={0}
    >
      <div className="relative overflow-hidden rounded-xl">
        {discountPercent > 0 && (
          <span className="absolute left-3 top-3 z-10 rounded-full bg-accent-500 px-2.5 py-1 text-xs font-semibold text-white">
            -{discountPercent}%
          </span>
        )}
        <img
          src={cardImage}
          alt={product.name}
          className="h-64 w-full rounded-xl object-cover transition duration-500 group-hover:scale-105"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = getCategoryFallbackImage(product.category, 1);
          }}
        />
        <button
          className="absolute bottom-3 right-3 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-slate-900 opacity-0 transition duration-300 group-hover:opacity-100"
          onClick={(e) => {
            e.stopPropagation();
            setQuickOpen(true);
          }}
        >
          Quick View
        </button>
      </div>
      <div className="mt-4 flex items-start justify-between gap-3">
        <h3 className="line-clamp-2 text-xl font-semibold">{product.name}</h3>
        {product.isBestSeller && (
          <span className="rounded-full bg-amber-100 px-2 py-1 text-xs font-medium text-amber-700">Best Seller</span>
        )}
      </div>
      <p className="mt-1 inline-block rounded-full bg-slate-100 px-2 py-1 text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-300">
        {product.category}
      </p>
      <p className="mt-2 flex items-center gap-2">
        <span className="text-lg font-bold text-brand-700 dark:text-brand-100">${finalPrice.toFixed(2)}</span>
        {product.discountPrice && (
          <span className="text-sm text-slate-400 line-through">${product.price.toFixed(2)}</span>
        )}
      </p>
      <div className="mt-4">
        <motion.button
          whileTap={{ scale: 0.96 }}
          className="btn-primary w-full"
          onClick={(e) => {
            e.stopPropagation();
            onAdd(product);
          }}
          disabled={product.countInStock < 1}
        >
          Add to Cart
        </motion.button>
      </div>
    </motion.article>
    <QuickViewModal open={quickOpen} product={product} onClose={() => setQuickOpen(false)} onAdd={onAdd} />
    </>
  );
};

export default ProductCard;
