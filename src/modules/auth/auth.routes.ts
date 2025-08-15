//masir haye marbot be log/register

import { Router } from "express";
import { registerUser, loginUser } from "./auth.service";
import { validateRegister, validateLogin } from "../../middleware/validate-request";
import { asyncHandler } from "../../utils/async-handler";

const router = Router();

// estefade az middleware etebar sanji ghabl service
// dar har do baksh log/register
router.post(
  "/register",
  validateRegister,
  asyncHandler(async (req, res) => {
    const result = await registerUser(req.body);
    res.status(result.success ? 200 : 400).json(result);
  })
);

router.post(
  "/login",
  validateLogin,
  asyncHandler(async (req, res) => {
    const result = await loginUser(req.body);
    res.status(result.success ? 200 : 401).json(result);
  })
);

export default router;
