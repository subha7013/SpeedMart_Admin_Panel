import express from "express";
import { getOrders, markDelivered , markCancelled} from "../controllers/orderController.js";
import { adminAuth } from "../middleware/adminAuth.js";

const router = express.Router();

router.get("/orders", adminAuth, getOrders);
router.put("/orders/:id/deliver", adminAuth, markDelivered);
router.put("/orders/:id/cancel", adminAuth, markCancelled);

export default router;
