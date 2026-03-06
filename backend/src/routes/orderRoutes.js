import express from "express";
import {
  createCodOrder,
  createOrderFromStripeSession,
  getAllOrders,
  getMyOrders,
  getOrderById,
  updateOrderStatus
} from "../controllers/orderController.js";
import { adminOnly, protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/confirm-stripe-order", protect, createOrderFromStripeSession);
router.post("/cash-on-delivery", protect, createCodOrder);
router.post("/cod", protect, createCodOrder);
router.get("/my", protect, getMyOrders);
router.get("/admin/all/list", protect, adminOnly, getAllOrders);
router.put("/admin/:id/status", protect, adminOnly, updateOrderStatus);
router.get("/:id", protect, getOrderById);

export default router;
