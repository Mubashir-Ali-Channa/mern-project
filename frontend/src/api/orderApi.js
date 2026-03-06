import api from "./axiosInstance";

export const createCheckoutSessionApi = (payload) =>
  api.post("/payment/create-checkout-session", payload);
export const verifyCheckoutSessionApi = (payload) =>
  api.post("/payment/verify-checkout-session", payload);
export const confirmStripeOrderApi = (payload) =>
  api.post("/orders/confirm-stripe-order", payload);
export const createCashOnDeliveryOrderApi = (payload) =>
  api.post("/orders/cash-on-delivery", payload);
export const createCodOrderApi = createCashOnDeliveryOrderApi;
export const getMyOrdersApi = () => api.get("/orders/my");
export const getOrderApi = (id) => api.get(`/orders/${id}`);
export const getAllOrdersApi = () => api.get("/orders/admin/all/list");
export const updateOrderStatusApi = (id, payload) =>
  api.put(`/orders/admin/${id}/status`, payload);
