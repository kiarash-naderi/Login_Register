import { Router } from "express";
import { registerUser, loginUser } from "../logic/authService";
import { validateRegister, validateLogin } from "../middleware/validation";

const router = Router();

router.post("/register", validateRegister, async (req, res) => {
  const result = await registerUser(req.body);
  res.status(result.success ? 200 : 400).json(result);
});

router.post("/login", validateLogin, async (req, res) => {
  const result = await loginUser(req.body);
  res.status(result.success ? 200 : 401).json(result);
});

export default router;
