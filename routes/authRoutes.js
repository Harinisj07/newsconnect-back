import express from "express";
import { registerUser, loginUser } from "../controllers/authController.js";

const router = express.Router();

// ❗ DO NOT add /auth here
router.post("/register", registerUser);
router.post("/login", loginUser);

export default router;
router.post("/test", (req, res) => {
  res.json({ message: "Auth route working" });
});
