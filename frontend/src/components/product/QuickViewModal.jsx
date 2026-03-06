import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
import { getCategoryFallbackImage } from "../../utils/productImageFallbacks";

const QuickViewModal = ({ open, product, onClose, onAdd }) => {
  if (!product) return null;
  const finalPrice = product.discountPrice || product.price;
  const modalImage = product.images?.[0] || product.image || getCategoryFallbackImage(product.category);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.button
            className="fixed inset-0 z-[70] bg-black/45"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            className="fixed left-1/2 top-1/2 z-[71] w-[92vw] max-w-3xl -translate-x-1/2 -translate-y-1/2 rounded-3xl border border-slate-200 bg-white p-5 shadow-card dark:border-slate-800 dark:bg-slate-950"
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
          >
            <div className="grid gap-4 md:grid-cols-2">
              <img
                src={modalImage}
                alt={product.name}
                className="h-64 w-full rounded-2xl object-cover"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = getCategoryFallbackImage(product.category, 1);
                }}
              />
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-brand-600">{product.category}</p>
                <h3 className="mt-2 text-3xl font-bold">{product.name}</h3>
                <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">{product.description}</p>
                <p className="mt-4 text-2xl font-bold text-brand-700 dark:text-brand-100">${finalPrice.toFixed(2)}</p>
                <div className="mt-5 flex gap-2">
                  <button className="btn-primary" onClick={() => onAdd(product)}>
                    Add to Cart
                  </button>
                  <Link to={`/product/${product._id}`} className="btn-secondary" onClick={onClose}>
                    View Details
                  </Link>
                  <button className="btn-secondary" onClick={onClose}>
                    Close
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default QuickViewModal;
