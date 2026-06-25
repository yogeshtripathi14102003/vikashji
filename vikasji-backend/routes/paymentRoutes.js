import express from "express";
import {
  addPayment,
  getPayments,
  deletePayment,
  getPaymentById, // Added this
  updatePayment
} from "../controllers/paymentController.js";
import upload from "../config/multer.js";

const router = express.Router();

router.post("/add", upload.single("screenshot"), addPayment);
router.get("/all", getPayments);  
router.get("/:id", getPaymentById);
router.put("/update/:id", upload.single("screenshot"), updatePayment);
        // ✅ GET
router.delete("/delete/:id", deletePayment); // ✅ DELETE

export default router;