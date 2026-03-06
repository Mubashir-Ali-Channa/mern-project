import { useContext } from "react";
import { Link } from "react-router-dom";
import CartItem from "../../components/cart/CartItem";
import { CartContext } from "../../context/CartContext";
import toast from "react-hot-toast";

const CartPage = () => {
  const { cartItems, updateQty, removeFromCart, totals } = useContext(CartContext);

  return (
    <section className="section-shell">
      <div className="app-container">
      <h1 className="mb-6 text-3xl font-bold">Shopping Cart</h1>
      {cartItems.length === 0 ? (
        <p className="text-slate-500 dark:text-slate-400">Your cart is empty.</p>
      ) : (
        <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
          <div className="space-y-3">
            {cartItems.map((item, idx) => (
              <CartItem
                key={`${item.cartKey}-${idx}`}
                item={item}
                onQty={updateQty}
                onRemove={(cartKey) => {
                  removeFromCart(cartKey);
                  toast.success("Item removed");
                }}
              />
            ))}
          </div>

          <aside className="card h-fit space-y-3">
            <h3 className="text-xl font-semibold">Order Summary</h3>
            <p className="flex justify-between">
              <span>Items:</span> <span>${totals.itemsPrice.toFixed(2)}</span>
            </p>
            <p className="flex justify-between">
              <span>Shipping:</span> <span>${totals.shippingPrice.toFixed(2)}</span>
            </p>
            <p className="flex justify-between">
              <span>Tax:</span> <span>${totals.taxPrice.toFixed(2)}</span>
            </p>
            <p className="flex justify-between border-t border-slate-200 pt-3 font-semibold dark:border-slate-700">
              <span>Total:</span> <span>${totals.totalPrice.toFixed(2)}</span>
            </p>
            <Link to="/checkout" className="block">
              <button className="btn-primary w-full">Proceed to Checkout</button>
            </Link>
          </aside>
        </div>
      )}
      </div>
    </section>
  );
};

export default CartPage;
