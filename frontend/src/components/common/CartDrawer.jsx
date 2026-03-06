import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../../context/CartContext";

const CartDrawer = ({ open, onClose }) => {
  const { cartItems, totals } = useContext(CartContext);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.button
            className="fixed inset-0 z-[60] bg-black/35"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.aside
            className="fixed right-0 top-0 z-[61] flex h-full w-full max-w-md flex-col border-l border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-950"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 30 }}
          >
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-2xl font-bold">Your Cart</h3>
              <button className="btn-secondary" onClick={onClose}>
                Close
              </button>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto">
              {cartItems.length === 0 ? (
                <p className="text-slate-500 dark:text-slate-400">No items in cart.</p>
              ) : (
                cartItems.map((item) => (
                  <div key={item.cartKey} className="card p-3">
                    <p className="font-medium">{item.name}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      {item.quantity} x ${item.price.toFixed(2)}
                    </p>
                  </div>
                ))
              )}
            </div>

            <div className="mt-4 border-t border-slate-200 pt-4 dark:border-slate-800">
              <p className="mb-3 flex justify-between font-semibold">
                <span>Total</span>
                <span>${totals.totalPrice.toFixed(2)}</span>
              </p>
              <div className="grid gap-2">
                <Link to="/cart" onClick={onClose} className="btn-secondary text-center">
                  View Cart
                </Link>
                <Link to="/checkout" onClick={onClose} className="btn-primary text-center">
                  Checkout
                </Link>
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
