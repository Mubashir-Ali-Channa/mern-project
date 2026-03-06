import { useContext, useState } from "react";
import { createCashOnDeliveryOrderApi, createCheckoutSessionApi } from "../../api/orderApi";
import { CartContext } from "../../context/CartContext";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const CheckoutPage = () => {
  const { cartItems, shippingAddress, saveShippingAddress, totals, clearCart } = useContext(CartContext);
  const [form, setForm] = useState(shippingAddress);
  const [paymentMethod, setPaymentMethod] = useState("stripe");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const submitHandler = async (e) => {
    e.preventDefault();
    saveShippingAddress(form);
    setLoading(true);
    try {
      if (paymentMethod === "cash_on_delivery") {
        await createCashOnDeliveryOrderApi({
          cartItems,
          shippingAddress: form
        });
        clearCart();
        localStorage.removeItem("pendingCheckout");
        toast.success("Cash on Delivery order placed");
        navigate("/orders");
        return;
      }

      localStorage.setItem(
        "pendingCheckout",
        JSON.stringify({
          cartItems,
          shippingAddress: form
        })
      );
      const { data } = await createCheckoutSessionApi({ cartItems });
      window.location.href = data.url;
    } catch (error) {
      toast.error(error?.response?.data?.message || "Checkout failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="section-shell">
      <div className="app-container">
      <h1 className="mb-6 text-3xl font-bold">Checkout</h1>
      <form onSubmit={submitHandler} className="card mx-auto grid max-w-2xl gap-3">
        <input
          className="input"
          placeholder="Full Name"
          value={form.fullName}
          onChange={(e) => setForm({ ...form, fullName: e.target.value })}
          required
        />
        <input
          className="input"
          placeholder="Address"
          value={form.address}
          onChange={(e) => setForm({ ...form, address: e.target.value })}
          required
        />
        <input
          className="input"
          placeholder="City"
          value={form.city}
          onChange={(e) => setForm({ ...form, city: e.target.value })}
          required
        />
        <input
          className="input"
          placeholder="Postal Code"
          value={form.postalCode}
          onChange={(e) => setForm({ ...form, postalCode: e.target.value })}
          required
        />
        <input
          className="input"
          placeholder="Country"
          value={form.country}
          onChange={(e) => setForm({ ...form, country: e.target.value })}
          required
        />
        <input
          className="input"
          placeholder="Phone"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          required
        />
        <div className="grid gap-2 rounded-xl border border-slate-200 p-3 dark:border-slate-700">
          <p className="font-medium">Payment Method</p>
          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="paymentMethod"
              value="stripe"
              checked={paymentMethod === "stripe"}
              onChange={(e) => setPaymentMethod(e.target.value)}
            />
            <span>Stripe (Card)</span>
          </label>
          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="paymentMethod"
              value="cash_on_delivery"
              checked={paymentMethod === "cash_on_delivery"}
              onChange={(e) => setPaymentMethod(e.target.value)}
            />
            <span>Cash on Delivery</span>
          </label>
        </div>
        <p className="font-semibold">Order Total: ${totals.totalPrice.toFixed(2)}</p>
        <button className="btn-primary" disabled={loading || cartItems.length === 0} type="submit">
          {loading
            ? "Processing..."
            : paymentMethod === "stripe"
              ? "Pay with Stripe"
              : "Place Cash on Delivery Order"}
        </button>
      </form>
      </div>
    </section>
  );
};

export default CheckoutPage;
