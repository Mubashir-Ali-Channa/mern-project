import { useContext, useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { confirmStripeOrderApi, verifyCheckoutSessionApi } from "../../api/orderApi";
import { CartContext } from "../../context/CartContext";

const OrderSuccessPage = () => {
  const [searchParams] = useSearchParams();
  const [orderId, setOrderId] = useState("");
  const [message, setMessage] = useState("Verifying payment...");
  const { clearCart } = useContext(CartContext);

  useEffect(() => {
    const handleSuccess = async () => {
      try {
        const sessionId = searchParams.get("session_id");
        if (!sessionId) {
          setMessage("Session not found in URL.");
          return;
        }

        const pending = localStorage.getItem("pendingCheckout");
        if (!pending) {
          setMessage("Checkout data missing. Please contact support.");
          return;
        }

        const { cartItems, shippingAddress } = JSON.parse(pending);
        const verify = await verifyCheckoutSessionApi({ sessionId });
        if (!verify.data.paid) {
          setMessage("Payment not completed.");
          return;
        }

        const { data } = await confirmStripeOrderApi({
          sessionId,
          cartItems,
          shippingAddress
        });

        setOrderId(data._id);
        clearCart();
        localStorage.removeItem("pendingCheckout");
        setMessage("Payment successful and order created.");
      } catch (error) {
        setMessage(error?.response?.data?.message || "Order confirmation failed.");
      }
    };

    handleSuccess();
  }, [searchParams, clearCart]);

  return (
    <section className="py-16 text-center">
      <h1 className="text-4xl font-bold text-brand-700 dark:text-brand-100">Order Success</h1>
      <p className="mx-auto mt-4 max-w-xl text-slate-600 dark:text-slate-300">{message}</p>
      {orderId && (
        <p className="mt-3">
          Order ID: <strong>{orderId}</strong>
        </p>
      )}
      <Link to="/orders" className="mt-6 inline-block">
        <button className="btn-primary">Go to My Orders</button>
      </Link>
    </section>
  );
};

export default OrderSuccessPage;
