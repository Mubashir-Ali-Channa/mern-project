import { Navigate, Route, Routes } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { useLocation } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import ProtectedRoute from "../components/common/ProtectedRoute";
import AdminRoute from "../components/admin/AdminRoute";
import HomePage from "../pages/user/HomePage";
import ProductsPage from "../pages/user/ProductsPage";
import ProductDetailsPage from "../pages/user/ProductDetailsPage";
import CartPage from "../pages/user/CartPage";
import CheckoutPage from "../pages/user/CheckoutPage";
import OrderSuccessPage from "../pages/user/OrderSuccessPage";
import OrdersPage from "../pages/user/OrdersPage";
import ProfilePage from "../pages/user/ProfilePage";
import LoginPage from "../pages/user/LoginPage";
import RegisterPage from "../pages/user/RegisterPage";
import AdminLoginPage from "../pages/admin/AdminLoginPage";
import AdminDashboardPage from "../pages/admin/AdminDashboardPage";
import AdminProductsPage from "../pages/admin/AdminProductsPage";
import AdminOrdersPage from "../pages/admin/AdminOrdersPage";
import AdminUsersPage from "../pages/admin/AdminUsersPage";
import AdminPaymentsPage from "../pages/admin/AdminPaymentsPage";
import NotFound from "../components/common/NotFound";
import AboutPage from "../pages/info/AboutPage";
import ContactPage from "../pages/info/ContactPage";
import FAQPage from "../pages/info/FAQPage";
import SupportPage from "../pages/info/SupportPage";
import ShippingPolicyPage from "../pages/info/ShippingPolicyPage";
import ReturnsRefundsPage from "../pages/info/ReturnsRefundsPage";

const AppRoutes = () => {
  const location = useLocation();
  const { isAdmin, isAuthenticated, isAdminView } = useAuth();
  const showAdminOnly = isAuthenticated && isAdmin && isAdminView;

  return (
    <>
      {!showAdminOnly && <Navbar />}
      <main className="min-h-[80vh] w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
          >
            <Routes location={location}>
              {showAdminOnly ? (
                <>
                  <Route element={<AdminRoute />}>
                    <Route path="/admin" element={<AdminDashboardPage />} />
                    <Route path="/admin/products" element={<AdminProductsPage />} />
                    <Route path="/admin/orders" element={<AdminOrdersPage />} />
                    <Route path="/admin/users" element={<AdminUsersPage />} />
                    <Route path="/admin/payments" element={<AdminPaymentsPage />} />
                  </Route>
                  <Route path="*" element={<Navigate to="/admin" replace />} />
                </>
              ) : (
                <>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/products" element={<ProductsPage />} />
                  <Route path="/product/:id" element={<ProductDetailsPage />} />
                  <Route path="/products/:id" element={<ProductDetailsPage />} />
                  <Route path="/cart" element={<CartPage />} />
                  <Route path="/about" element={<AboutPage />} />
                  <Route path="/contact" element={<ContactPage />} />
                  <Route path="/faq" element={<FAQPage />} />
                  <Route path="/support" element={<SupportPage />} />
                  <Route path="/shipping-policy" element={<ShippingPolicyPage />} />
                  <Route path="/returns-refunds" element={<ReturnsRefundsPage />} />
                  <Route path="/login" element={<LoginPage />} />
                  <Route path="/register" element={<RegisterPage />} />
                  <Route path="/admin/login" element={<AdminLoginPage />} />

                  <Route element={<ProtectedRoute />}>
                    <Route path="/checkout" element={<CheckoutPage />} />
                    <Route path="/order-success" element={<OrderSuccessPage />} />
                    <Route path="/orders" element={<OrdersPage />} />
                    <Route path="/profile" element={<ProfilePage />} />
                  </Route>

                  <Route element={<AdminRoute />}>
                    <Route path="/admin" element={<AdminDashboardPage />} />
                    <Route path="/admin/products" element={<AdminProductsPage />} />
                    <Route path="/admin/orders" element={<AdminOrdersPage />} />
                    <Route path="/admin/users" element={<AdminUsersPage />} />
                    <Route path="/admin/payments" element={<AdminPaymentsPage />} />
                  </Route>

                  <Route path="*" element={<NotFound />} />
                </>
              )}
            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>
      {!showAdminOnly && <Footer />}
    </>
  );
};

export default AppRoutes;
